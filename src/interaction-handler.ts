import { MessageFlags, type Interaction, type InteractionReplyOptions } from "discord.js";
import { commands } from "./commands/index.js";

export async function handleInteraction(interaction: Interaction): Promise<void> {
  if (!interaction.isChatInputCommand()) return;

  const command = commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error("Command failed:", error);
    const response: InteractionReplyOptions = {
      content: "The command failed.",
      flags: MessageFlags.Ephemeral,
    };
    try {
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(response);
      } else {
        await interaction.reply(response);
      }
    } catch (replyError) {
      console.error("Could not send command error response:", replyError);
    }
  }
}
