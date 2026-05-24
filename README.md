# Citadel Bot

Discord bot for DayZ server owners. Pairs with the [Citadel Agent](https://github.com/Sk3tch-Dev-Ux/DayzServerController) and (soon) Citadel Cloud.

The bot itself does not talk to DayZ directly — it routes Discord interactions (slash commands, button panels, modals) into an HTTP API exposed by the Agent or by Citadel Cloud.

## What this bot does

- Slash commands: `/panel`, `/setup`, `/status`, `/players`, `/rcon`, `/broadcast`, `/restart`, `/playerinfo`, `/heal`, `/kill`, `/teleport`, `/spawnitem`, `/unstuck`, `/freeze`, `/strip`, `/explode`, `/dm`
- Persistent button control panel deployable in any channel
- Player select menus, confirmation dialogs, modal inputs for RCON / broadcasts / teleports
- Per-user cooldowns (query 3s, admin 10s, control 30s)
- Role-based permissions (fail-closed against a configurable Discord role)
- Live feeds: chat, killfeed, leaderboard, watchlist, time/weather
- Multi-server presence (status rotates through configured servers)

## Running it

```bash
npm install
cp .env.example .env   # fill in the values
npm start
```

Required env vars:

| Variable | Purpose |
|---|---|
| `DISCORD_BOT_TOKEN` | From the Discord developer portal |
| `DISCORD_CLIENT_ID` | Discord application client ID |
| `DISCORD_BOT_API_KEY` | Shared secret matching the Agent / Cloud API (`DISCORD_BOT_API_KEY` in the Agent's `.env`) |
| `PANEL_API_URL` | Where to find the Agent or Cloud API (default `http://localhost:3001`) |

Optional:

| Variable | Purpose |
|---|---|
| `DISCORD_GUILD_ID` | Pin slash-command registration to one guild (faster than global) |
| `DISCORD_ADMIN_ROLE_ID` | Discord role that gates admin commands (fail-closed) |

See `config.js` for the full configuration surface.

## History

This bot was previously bundled inside the [DayzServerController](https://github.com/Sk3tch-Dev-Ux/DayzServerController) repo (the Citadel Agent). It was extracted in May 2026 as part of splitting the product into two pieces:

- **Citadel Agent** — the local Windows app that installs, configures, mods, and operates DayZ servers on the owner's box.
- **Citadel Cloud** — the connected layer that provides remote control, automations, the Trust Network, and (going forward) hosts this bot.

The bot's API contract still matches the Agent's REST surface, so it can be pointed at either an Agent (for self-hosters) or at Citadel Cloud (managed).
