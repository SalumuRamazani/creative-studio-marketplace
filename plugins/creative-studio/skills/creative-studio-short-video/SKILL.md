---
name: creative-studio-short-video
description: "Produce a short-form social video or product video with Creative Studio for TikTok, Instagram Reels, YouTube Shorts or ads: several shots, voiceover, music, sound effects and burned-in captions assembled into one vertical or square video. Use for reels, ads and product showcases."
---

# Short-form and product videos

**Result:** a finished short video, usually 9:16, made of several shots with optional voiceover, music, sound effects and captions.

## Steps

1. **Brief.** Product or topic, goal, audience, platform, length (often 6 to 30 seconds), tone, call to action, and available photos or clips. Work from what the user gave and state your assumptions; ask only when the product or topic itself is missing.
2. **Plan the shots.** Write a shot list: hook in the first 1 to 2 seconds, 2 to 5 shots, closing call to action. Include the voiceover script if there is one. Share the plan and a cost estimate before generating. If the balance does not cover the whole video (a new account's 100 free credits do not), do not stop at the estimate: offer the opening shot now, one key frame (12 credits) animated for 4 seconds with Gemini Omni Flash (68 credits), and share the buy-credits link for the full version.
3. **Key frames.** Make or collect a still for each shot with `generate_image`, reusing the product photo, a Character or the brand theme for consistency. Get approval on frames.
4. **Animate** each frame with `generate_video` (image-to-video). Poll each `job_id` with `check_job`.
5. **Voice.** Record the script with `generate_speech`, or use a Character's saved voice. Clean noisy recordings with `isolate_audio` (clips must be at least 4.6 seconds).
6. **Music and effects.** `generate_music` for a bed, `generate_sound_effect` for hits and ambience.
7. **Assemble.** Join shots with `merge_media` (`merge_videos`), then lay audio under the video (`merge_audio_video`). Check that the audio is not cut short when clips and tracks have different lengths; trim or extend first if needed.
8. **Format.** `scale_video` to 1080x1920 (9:16), 1080x1080 (1:1) or 1920x1080 (16:9). `add_subtitles` burns in captions with word highlighting.
9. **Check** the final cut with `extract_frames` and `load_image`, and confirm the duration.
10. **Deliver** the final link plus the shot assets, so the user can swap one shot later.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Claude:** open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account.
- **Claude Code:** run `/mcp` and authenticate `creative-studio`.
- **Cursor:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
