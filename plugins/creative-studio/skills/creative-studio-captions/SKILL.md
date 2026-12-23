---
name: creative-studio-captions
description: "Add burned-in subtitles or captions to a video with Creative Studio, with word-by-word highlighting, or get a transcript of a video or audio file."
---

# Captions and subtitles

## Burn in captions

1. Get the video (upload it or find it with `search_assets`).
2. Ask about style only if the user cares: font, colours, stroke, position, words per line. Otherwise use readable defaults: bold text, strong contrast, placed away from platform buttons (lower middle for vertical video).
3. Run `add_subtitles`. It transcribes the speech and burns in captions with word-by-word highlighting. Poll `check_job` if it returns a job.
4. Check a few frames with `extract_frames` and `load_image` for spelling of names and brands, and offer corrections.

## Transcript only

Use `transcribe` with exactly one of `audio_url` or `video_url` to get text, language, word timings and speakers without changing the media.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Claude:** open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account.
- **Claude Code:** run `/mcp` and authenticate `creative-studio`.
- **Cursor:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
