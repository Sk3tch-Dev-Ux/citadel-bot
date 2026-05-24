/**
 * Bot configuration from environment variables.
 *
 * Reads .env from the bot's own directory. (Previously this loaded ../.env
 * because the bot lived inside the Citadel Agent monorepo and shared the
 * Agent's .env file. Now that citadel-bot is its own repo, .env lives next
 * to bot.js.)
 */
require('dotenv').config();

const CONFIG = {
  token: process.env.DISCORD_BOT_TOKEN,
  clientId: process.env.DISCORD_CLIENT_ID,
  guildId: process.env.DISCORD_GUILD_ID,
  adminRoleId: process.env.DISCORD_ADMIN_ROLE_ID,
  apiUrl: process.env.PANEL_API_URL || 'http://localhost:3001',
  apiKey: process.env.DISCORD_BOT_API_KEY || (() => {
    console.error('FATAL: DISCORD_BOT_API_KEY environment variable is required. Set it in .env');
    process.exit(1);
  })(),
};

module.exports = CONFIG;
