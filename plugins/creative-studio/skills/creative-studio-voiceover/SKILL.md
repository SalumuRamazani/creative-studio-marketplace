---
name: creative-studio-voiceover
description: "Record a voiceover or narration from a script, choose a voice, use a Character's saved or cloned voice, clean up a noisy recording, or transcribe audio or video with Creative Studio."
---

# Voiceovers and audio

## Voiceover

1. **Script.** Use the user's exact words. If they ask you to write it, draft it and confirm before recording. Note language, tone, pace and target length.
2. **Voice.** Use a named voice the user picks, or a Character's cloned or saved voice with `character_id` (see `list_characters`). The default model is ElevenLabs v4; `list_models` shows others, including lower-cost options.
3. **Generate** with `generate_speech`. It saves the narration as an audio asset.
4. **Deliver** the link. If the voiceover goes under a video, continue with `merge_media` (`merge_audio_video`).

## Clean a recording

`isolate_audio` removes background noise, music and reverb from voice in audio or video. The input must be 4.6 seconds to 10 minutes long; shorter clips are rejected before any credits are charged.

## Transcribe

`transcribe` takes exactly one of `audio_url` or `video_url` and returns the text, detected language, word timings and speaker labels. No media file is saved. Poll `check_job` if it returns a job.

## Tips

- Write numbers and abbreviations the way they should be spoken.
- Split very long scripts into sections and join them with `merge_media` (`merge_audios`).

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Claude:** open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account.
- **Claude Code:** run `/mcp` and authenticate `creative-studio`.
- **Cursor:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
