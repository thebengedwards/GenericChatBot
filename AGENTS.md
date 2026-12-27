## Application structure

- This is a Discord Gateway worker, not an HTTP server. Keep the bot lightweight.
- Use strict TypeScript and discord.js; request only the Gateway intents needed.
- Add slash commands under `src/commands` and export them from its index. Register
  the complete guild command set with `npm run register` after building.
- Keep secrets in environment variables, never in source control or Docker images.

## Validation and deployment

- Run `npm test` after code changes. The test command builds the TypeScript first.
- The Docker image runs as a non-root user and is intended for a Render background
  worker. Keep the Node version consistent with `package.json`.
- No database, external API or scheduler is currently required.
