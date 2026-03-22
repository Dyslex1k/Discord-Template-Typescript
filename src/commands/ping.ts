import { SlashCommandBuilder } from "discord.js";
import { BotCommand } from "../lib/types.js";

export const ping: BotCommand = {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check if the bot is alive"),
  async execute(interaction) {
    const latency = Math.round(interaction.client.ws.ping);
    await interaction.reply(`Pong! Latency: ${latency}ms`);
  },
};