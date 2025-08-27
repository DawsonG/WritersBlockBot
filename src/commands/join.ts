import { SlashCommandBuilder, ChatInputCommandInteraction  } from 'discord.js';
import { Database } from 'sqlite';
import UserStatisticsController from '../controllers/UserStatistics';

export const data = new SlashCommandBuilder()
    .setName('join')
    .setDescription('Joins a sprint ongoing.')
    .addStringOption(option => option
        .setName('starting_numbers')
        .setDescription('how many words you started with')
    );

export async function execute(interaction: ChatInputCommandInteraction, db: Database) {
    const usc = new UserStatisticsController(db);
    const startTime = new Date();

    usc.upsertRecord({
        user_id: interaction.user.id,
        word_count: 0,
        sprints: JSON.stringify({ start: startTime }),
    });
}