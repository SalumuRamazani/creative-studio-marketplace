---
name: creative-studio-characters
description: "Create, reuse, update or remove a Creative Studio Character: a saved person, mascot or product persona with a description and reference image, optionally with a consented voice clone, so it looks and sounds the same across images, videos and voiceovers."
---

# Characters

## Create a Character

1. Get a clear reference image and a short description (appearance, outfit, style). Save the image first if it is local.
2. Call `manage_character` with the name, description and reference image.
3. **Optional voice.** To clone a voice, pass `audio_url` with a clean sample and `consent: true`. Only do this when the user confirms they are the voice owner or have the owner's permission. A voice clone costs 300 credits, so confirm first. Otherwise save a preset voice name.

## Reuse

- `list_characters` shows saved Characters, their reference images and whether a voice is attached.
- Pass the Character to `generate_image` so it appears consistently, and use its `character_id` with `generate_speech` to speak in its voice.
- Characters can be cast in film projects (`create_film_project`).

## Update or delete

- Update with `manage_character`.
- Delete with `delete_character` only when the user asks, after confirming which Character.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Claude:** open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account.
- **Claude Code:** run `/mcp` and authenticate `creative-studio`.
- **Cursor:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
