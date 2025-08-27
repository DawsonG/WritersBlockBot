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
    // const sprintController = new SprintsController(db);
    const userStatisticsController = new UserStatisticsController(db);

    //const sprint = await sprintController.getSprintByChannelId(interaction.channelId, 'open');
    //if (!sprint) {
        //interaction.reply('No sprint to join.  You can start one with /sprint');
        //return;
    //}
/*
    await userStatisticsController.createRecord({
        user_id: interaction.user.id,
        word_count: 0,
        sprints: JSON.stringify([{ id: sprint.id! }]),
    });*/
    interaction.reply(`${interaction.user.displayName} has joined the sprint!`);
}