# GenericChatBot v3

A minimal Discord Gateway bot built with TypeScript and discord.js. It currently
provides one slash command: `/ping`.

## Local setup

1. Install Node.js 26 and run `npm ci`.
2. Copy `.env.example` to `.env`. Set `DISCORD_TOKEN` to your bot token,
   `CLIENT_ID` to your application ID, and `GUILD_ID` to your test server ID.
3. Invite the application to that server with the `bot` and
   `applications.commands` scopes.
4. Run `npm run build`, then `npm run register` to register the commands in
   that server. Registration replaces that application's guild command set.
5. Run `npm start` and try `/ping`. Run `npm test` for the focused tests.

The worker only needs `DISCORD_TOKEN` at runtime. Registration is a separate
operation and requires all three variables. Commands are guild-scoped for now;
global registration can be added when needed.
Existing global commands from an older bot are not removed by this guild
registration.

## Docker and Render

Start Docker Desktop, set up `.env` as described above, then run `npm run docker`
to build and start the bot. Stop it with `Ctrl+C`. Register commands separately
using the local steps above or the image with `node dist/register-commands.js`
as its command.

On Render, create a **Background Worker** using the repository's Dockerfile and
set `DISCORD_TOKEN` as a runtime environment variable. The worker does not
listen on a port. Register guild commands separately whenever they change.
