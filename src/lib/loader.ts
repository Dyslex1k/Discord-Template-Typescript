import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Client, Collection } from "discord.js";
import { BotCommand } from "./types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function loadCommands(dir: string): Promise<Collection<string, BotCommand>> {
  const commands = new Collection<string, BotCommand>();
  const commandsPath = path.join(__dirname, "..", dir);
  
  // Read all files in the directory
  const commandFiles = fs.readdirSync(commandsPath).filter(file => 
    file.endsWith(".js")
  );

  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    // Dynamically import the file
    const commandModule = await import(pathToFileURL(filePath).href);
    
    // Support both 'export const ping' and 'export default'
    const command: BotCommand = commandModule.default || Object.values(commandModule)[0];

    if (command && "data" in command && "execute" in command) {
      commands.set(command.data.name, command);
      console.log(`[LOADER] Loaded command: ${command.data.name}`);
    } else {
      console.warn(`[LOADER] The command at ${filePath} is missing "data" or "execute".`);
    }
  }

  return commands;
}

export async function loadEvents(client: Client, dir: string): Promise<void> {
  const eventsPath = path.join(__dirname, "..", dir);
  const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith(".js"));


  for (const file of eventFiles) {
    const filePath = path.join(eventsPath, file);
    const event = await import(pathToFileURL(filePath).href).then(m => m.default || Object.values(m)[0]);

    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args));
    } else {
      client.on(event.name, (...args) => event.execute(...args));
    }
    console.log(`[LOADER] Registered event: ${event.name}`);
  }
}