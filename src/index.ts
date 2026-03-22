import "dotenv/config";
import { Client, GatewayIntentBits } from "discord.js";
import { loadCommands, loadEvents } from "./lib/loader.js";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

(async () => {
  // Load everything
  const commands = await loadCommands("commands");
  await loadEvents(client, "events");

  // Interaction handler (you can also move this into events/interactionCreate.ts!)
  client.on("interactionCreate", async (interaction) => {
    if (!interaction.isChatInputCommand()) return;
    const command = commands.get(interaction.commandName);
    if (command) await command.execute(interaction).catch(console.error);
  });

  await client.login(process.env.DISCORD_TOKEN);
})();