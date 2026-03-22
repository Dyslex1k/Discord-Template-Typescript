import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";
import { BotCommand } from "../lib/types.js";

export const hello: BotCommand = {
  data: new SlashCommandBuilder()
    .setName("hello")
    .setDescription("Say hello to the bot"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply(`Hello, ${interaction.user.username}! 👋`);
  },
};
