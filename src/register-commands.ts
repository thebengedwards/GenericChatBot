import { REST, Routes } from "discord.js";
import { commands } from "./commands/index.js";
import { requireEnv } from "./config.js";

const token = requireEnv("DISCORD_TOKEN");
const clientId = requireEnv("CLIENT_ID");
const guildId = requireEnv("GUILD_ID");
const rest = new REST().setToken(token);

try {
  await rest.put(Routes.applicationGuildCommands(clientId, guildId), {
    body: [...commands.values()].map((command) => command.data.toJSON()),
  });
  console.log("Registered guild commands.");
} catch (error) {
  console.error("Failed to register guild commands:", error);
  process.exitCode = 1;
}
