---
name: creative-studio-edit-media
description: "Edit existing images or videos with Creative Studio: trim or cut clips, resize or reframe for another platform, merge clips, add or replace audio, remove backgrounds, upscale, or extract frames and thumbnails. Use when the user wants background removal for an image or video, a transparent PNG, an image upscaler or video upscaler, or a clip resized for TikTok, Reels, Shorts or YouTube."
---

# Edit media

Use the user's existing file. Bring it in with `upload_asset`, `import_media`, or `get_upload_url` plus `confirm_upload`, or find it with `search_assets`. Originals are kept; edits are saved as new assets.

| Task | Tool | Notes |
|---|---|---|
| Cut a clip | `trim_video` | start time plus end time or duration, in seconds |
| Resize or reframe | `scale_video` | exact dimensions by stretching, padding with a colour, or cropping |
| Join clips | `merge_media` | `merge_videos` concatenates in order |
| Put audio on video | `merge_media` | `merge_audio_video`; check lengths so nothing is cut short |
| Join audio files | `merge_media` | `merge_audios` |
| Remove background | `remove_background` | image: transparent PNG; video up to 30 seconds: WebM with alpha or H.264 on black |
| Upscale | `upscale_media` | image or video; priced by output size or length |
| Grab frames | `extract_frames` | first, middle, last, or every Nth frame (up to 100) |
| Subtitles | `add_subtitles` | see `creative-studio-captions` |

## Steps

1. Confirm which file and what change.
2. Apply edits in a sensible order: trim, then resize, then merge, then audio, then captions or upscale.
3. Poll `check_job` for background jobs.
4. Check the output (frames with `extract_frames`, images with `load_image`) and deliver the link.

Common sizes: 1080x1920 (TikTok, Reels, Shorts), 1080x1350 or 1080x1080 (feed), 1920x1080 (YouTube).

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Cursor / Grok Bot:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat. In Grok Bot, sign in from the in-chat **Connect** card, or open **Connect apps**, select Creative Studio and choose **Authenticate**.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
