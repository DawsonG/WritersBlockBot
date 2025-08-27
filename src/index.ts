import { ChatInputCommandInteraction, Client } from "discord.js";
import { Database } from "sqlite";

import { config } from "./config";
import { commands } from "./commands";
import { deployCommands } from "./deployCommands";
import { openDatabase } from "./database";


let db: Database;
const client = new Client({
    intents: ["Guilds", "GuildMessages", "DirectMessages"],
});

client.once("clientReady", () => {
    console.log("Discord bot is ready! 🤖");
});

//client.on("guildCreate", async (guild) => {
//    await deployCommands({ guildId: guild.id });
//});

client.on("interactionCreate", async (interaction) => {
    if (!interaction.isCommand()) {
        return;
    }

    const { commandName } = interaction;
    const commandKey = commandName as keyof typeof commands;
    if (commands[commandKey]) {
        commands[commandKey].execute(interaction as ChatInputCommandInteraction, db);
    }
});

client.login(config.DISCORD_TOKEN);

(async () => {
    await deployCommands({});
    db = await openDatabase();
})();