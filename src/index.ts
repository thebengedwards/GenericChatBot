import { Client, Events, GatewayIntentBits } from "discord.js";
import { requireEnv } from "./config.js";
import { handleInteraction } from "./interaction-handler.js";

const token = requireEnv("DISCORD_TOKEN");
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, (interaction) => {
  void handleInteraction(interaction);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    client.destroy();
  });
}

client.login(token).catch((error: unknown) => {
  console.error("Failed to log in to Discord:", error);
  process.exitCode = 1;
});
