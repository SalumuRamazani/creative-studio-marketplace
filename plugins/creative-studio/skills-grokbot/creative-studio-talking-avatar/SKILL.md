---
name: creative-studio-talking-avatar
description: "Make a talking avatar from a photo and a voice track, lip sync a video to new speech, or transfer motion from a driving video with Creative Studio. Use when the user wants lip sync, a talking head, an AI presenter, UGC ads, UGC-style spokesperson videos or video translation. Models: HeyGen Avatar 6, MiniMax H3 Max Lip-Sync, Sync 3 Lip-Sync, PixVerse Lip-Sync, HeyGen Video Translate, Kling 3 Motion Control and DreamActor v2."
---

# Talking avatars and lip sync

## Talking avatar from a still

1. Get the portrait or character image and the script or audio.
2. If there is no audio, record the script with `generate_speech` (or a Character's saved voice).
3. Run `animate_avatar` in talking mode with the image and the speech track. HeyGen Avatar 6 Turbo is the default (10 credits per second); HeyGen Avatar 6, Avatar IV and MiniMax H3 Max Lip-Sync are alternatives. It is billed per second of audio. On the 100 free credits keep the script under about 7 seconds: the speech costs 20 credits and the avatar up to 70.
4. Poll `check_job`, check the result, and deliver.

## Motion transfer

`animate_avatar` can also drive a still image with the motion of a driving video. DreamActor v2 works on free credits; Kling 3 Motion Control is a flagship model that needs a credit pack. Use only footage and likenesses the user has the right to use.

## Lip sync an existing video

1. Get the video and the new speech track.
2. Pick a model. HeyGen Lip-Sync (Speed) is the default (10 credits per second) and works on free credits, as does PixVerse; Sync 3 is a flagship model that needs a credit pack. Lengths do not have to match: for HeyGen and PixVerse the video is looped or trimmed to the speech first (2 credits per step), and Sync 3 loops a shorter video itself.
3. Run `lip_sync`. HeyGen and PixVerse are billed per second of speech, Sync 3 per second of the longer input; failed runs are refunded.
4. Poll `check_job`, check mouth movement and audio, and deliver.

Only animate real people with their consent.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Cursor / Grok Bot:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat. In Grok Bot, sign in from the in-chat **Connect** card, or open **Connect apps**, select Creative Studio and choose **Authenticate**.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
