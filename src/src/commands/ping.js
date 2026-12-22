require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');
const ping = require('./commands/ping');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Nova AI online as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    ping.execute(message);
  }
});

client.login(process.env.DISCORD_TOKEN);
