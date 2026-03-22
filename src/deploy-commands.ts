import { REST, Routes } from "discord.js";
import { ping } from "./commands/ping";
import { hello } from "./commands/hello";

const commands = [ping.data.toJSON(), hello.data.toJSON()];
const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN!);

(async () => {
  try {
    console.log("Started refreshing application (/) commands.");
    await rest.put(
      Routes.applicationCommands(process.env.DISCORD_CLIENT_ID!),
      { body: commands }
    );
    console.log("Successfully reloaded application (/) commands.");
  } catch (error) {
    console.error(error);
  }
})();