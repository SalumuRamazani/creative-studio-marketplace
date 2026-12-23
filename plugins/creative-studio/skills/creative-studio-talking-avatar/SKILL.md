---
name: creative-studio-talking-avatar
description: "Make a talking presenter or avatar from a still image and a voice track, transfer motion from a driving video, or re-time a person's lip movements to new speech with Creative Studio. Use for spokesperson videos, talking-head clips and translated or dubbed talking videos."
---

# Talking avatars and lip sync

## Talking avatar from a still

1. Get the portrait or character image and the script or audio.
2. If there is no audio, record the script with `generate_speech` (or a Character's saved voice).
3. Run `animate_avatar` in talking mode with the image and the speech track. HeyGen Avatar 6 is the default; Avatar IV and MiniMax H3 Max Lip-Sync are alternatives. It is billed per second of audio.
4. Poll `check_job`, check the result, and deliver.

## Motion transfer

`animate_avatar` can also drive a still image with the motion of a driving video (Kling 3 Motion Control or DreamActor v2). Use only footage and likenesses the user has the right to use.

## Lip sync an existing video

1. Get the video and the new speech track.
2. Check lengths. HeyGen lip-sync models need audio and video lengths within 20% (or 2 seconds) of each other; mismatches are rejected before credits are charged. Trim the longer input with `trim_video`, or adjust the script, so they match. Sync 3 is the default model.
3. Run `lip_sync`. It is billed per second of the longer input; failed runs are refunded.
4. Poll `check_job`, check mouth movement and audio, and deliver.

Only animate real people with their consent.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Claude:** open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account.
- **Claude Code:** run `/mcp` and authenticate `creative-studio`.
- **Cursor:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
