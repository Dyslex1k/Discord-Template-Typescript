import "dotenv/config";
import {
  Client,
  GatewayIntentBits,
  Partials,
  REST,
  Routes,
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  Events,
} from "discord.js";

// ── Validate environment ──────────────────────────────────────────────────────
const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;

if (!token) throw new Error("DISCORD_TOKEN is not set");
if (!clientId) throw new Error("DISCORD_CLIENT_ID is not set");

// ── Slash command definitions ─────────────────────────────────────────────────
const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check if the bot is alive"),

  new SlashCommandBuilder()
    .setName("hello")
    .setDescription("Say hello to the bot"),
];

// ── Register slash commands ───────────────────────────────────────────────────
const rest = new REST({ version: "10" }).setToken(token);

async function registerCommands(): Promise<void> {
  console.log("Registering slash commands...");
  await rest.put(Routes.applicationCommands(clientId!), {
    body: commands.map((cmd) => cmd.toJSON()),
  });
  console.log("Slash commands registered.");
}

// ── Command handlers ──────────────────────────────────────────────────────────
async function handlePing(interaction: ChatInputCommandInteraction): Promise<void> {
  const latency = Math.round(interaction.client.ws.ping);
  await interaction.reply(`Pong! Latency: ${latency}ms`);
}

async function handleHello(interaction: ChatInputCommandInteraction): Promise<void> {
  await interaction.reply(`Hello, ${interaction.user}! 👋`);
}

const commandHandlers: Record<
  string,
  (interaction: ChatInputCommandInteraction) => Promise<void>
> = {
  ping: handlePing,
  hello: handleHello,
};

// ── Client setup ──────────────────────────────────────────────────────────────
const client = new Client({
  intents: [GatewayIntentBits.Guilds],
  partials: [Partials.Channel],
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag} (ID: ${readyClient.user.id})`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const handler = commandHandlers[interaction.commandName];
  if (!handler) return;

  try {
    await handler(interaction);
  } catch (error) {
    console.error(`Error handling /${interaction.commandName}:`, error);
    const msg = { content: "An error occurred.", ephemeral: true };
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(msg);
    } else {
      await interaction.reply(msg);
    }
  }
});

// ── Start ─────────────────────────────────────────────────────────────────────
(async () => {
  await registerCommands();
  await client.login(token);
})();
