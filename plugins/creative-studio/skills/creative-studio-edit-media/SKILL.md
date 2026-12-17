---
name: creative-studio-edit-media
description: "Edit existing images or videos with Creative Studio: trim or cut clips, resize or reframe for another platform, merge clips, add or replace audio, remove backgrounds, upscale, or extract frames and thumbnails."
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

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect: in Claude, open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account. In Claude Code they run `/mcp` and authenticate `creative-studio`. Then they ask again. Do not use other tools in its place, and do not describe a result that was not generated.
