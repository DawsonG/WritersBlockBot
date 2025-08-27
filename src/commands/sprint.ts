import { setTimeout as wait } from 'node:timers/promises';
import { SlashCommandBuilder, ChatInputCommandInteraction  } from 'discord.js';
import { Database } from 'sqlite';
import { DateTime as dt } from 'luxon';

import Sprint from '../models/Sprint';
import SprintsController from '../controllers/Sprints';

export const data = new SlashCommandBuilder()
    .setName('sprint')
    .setDescription('Starts a new writing sprint!')
    .addStringOption(option => option
        .setName('options')
        .setDescription('used to define the length and terms of the sprint')
    );

export async function execute(interaction: ChatInputCommandInteraction, db: Database) {
    const opts = parseOptionsInput(interaction.options.getString('options'));
    const start_time = dt.now().toJSDate();
    const end_time = dt.now().plus({ minutes: opts.length }).toJSDate();

    const sprint: Sprint = await Sprint.create({
        guild_id: interaction.guildId!,
        channel_id: interaction.channelId!,
        duration: opts.length,
        start_time,
        end_time
    }, db);

    await interaction.deferReply();
    interaction.followUp(`The sprint will start in ${opts.delay} minutes! Type /join to to participate.`);
    
    await wait(opts.delay * 60 * 1000);
    
    interaction.followUp(`The Sprint is Starting!  I'll check-in in ${opts.length} minutes.`);
    await sprint.startSprint();

    await wait(opts.length * 60 * 1000);
    
    interaction.followUp('The sprint has ended!');
    await sprint.endSprint();
}

function parseOptionsInput(input: string | null) {
    const parsedOptions = {
        length: 5,
        delay: 2,
    };
    if (!input) return parsedOptions;

    const inputs = input.split(' ');
    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i] === 'for') {
            parsedOptions.length = Number(inputs[i+1]);
        } else if (inputs[i] === 'in') {
            parsedOptions.delay = Number(inputs[i+1]);
        }
    }

    return parsedOptions;
}