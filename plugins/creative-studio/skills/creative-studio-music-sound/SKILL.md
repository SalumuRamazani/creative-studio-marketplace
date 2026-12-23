---
name: creative-studio-music-sound
description: "Create music tracks, songs with lyrics, instrumentals, jingles, sound effects, Foley, ambience or loops with Creative Studio, or add a soundtrack to a video."
---

# Music and sound effects

## Music

1. **Brief.** Mood, genre, tempo, instruments, length, and whether there are vocals. Use the user's lyrics if given; otherwise offer to draft some and confirm.
2. **Model.** Lyria 3.5 is the default. ElevenLabs Music 2.5 lets you set the length, MiniMax Music 3 works from your lyrics, and Mureka V9.5 makes songs with lyrics. Check `list_models` and `get_model_params`.
3. **Generate** with `generate_music`. It returns a `job_id` while rendering; poll `check_job`.
4. **Deliver** the track link.

## Sound effects

`generate_sound_effect` makes effects, Foley, ambience and seamless loops with ElevenLabs Sound Effects v2. For a soundtrack synced to a silent video, use the Mirelo SFX 2.0 option with the video.

## Put audio on a video

Use `merge_media` with `merge_audio_video` to lay a track under a video. Match lengths first with `trim_video` if needed. For several tracks end to end use `merge_audios`.

Remind users to use only music and sounds they have the rights to publish.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Claude:** open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account.
- **Claude Code:** run `/mcp` and authenticate `creative-studio`.
- **Cursor:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
