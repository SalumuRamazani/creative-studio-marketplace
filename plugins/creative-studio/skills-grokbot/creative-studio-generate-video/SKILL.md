---
name: creative-studio-generate-video
description: "Generate a short AI video clip with Creative Studio: text to video, image to video (animate a still image or photo), or a clip between a first and last frame. Use when the user wants an AI video, b-roll, an animated photo or a motion test, or names a video model: Kling 4.5 Preview, Kling 4, Seedance 2.6, Veo 3.1 Fast, Wan 3.0, MiniMax H3, Hailuo 2.3, HappyHorse 1.1, PixVerse V7, LTX 2.3 Fast, Muse Video 2 or Gemini Omni Flash."
---

# Generate video clips

**Result:** one generated clip saved to the user's library.

## Steps

1. **Take the brief.** What happens in the shot, camera movement, mood, length, aspect ratio, and whether sound is wanted. Note any starting image or end frame.
2. **Prepare frames.** For image-to-video, use the supplied image. If there is none but the look matters, make a strong first frame with `generate_image` and get approval before animating it.
3. **Pick a model.** The default is Gemini Omni Flash. Others include Seedance 2.5, Kling 4, Veo 3.1 Fast, Wan 3.0 and MiniMax H3. Use `list_models` to see which support text-to-video, image-to-video, first and last frame, or native audio, and `get_model_params` for allowed durations, resolutions and price per second. Use a cheaper, faster model for drafts. If the user did not name a model, check `get_credits_balance`, offer only options the balance covers (its `choices`, when present), and recommend one so a simple yes is enough. For a user's first video, ask one yes-or-no question about the recommended clip and its cost instead of listing models. If they already accepted a suggestion, go ahead without asking again. If nothing fits, say so and share the buy-credits link from the balance result (see `creative-studio-credits`). On the 100 free credits, suggest Gemini Omni Flash with `duration` 4 (52 credits at 720p) or MiniMax H3 Max Turbo (40 credits for 5 seconds). Seedance 2.5, Kling 4, Veo 3.1 Fast, Wan 3.0 and MiniMax H3 are flagship models that work once the account has bought a credit pack, so do not offer them as ready to run on a free account.
4. **Write the prompt.** Describe subject, action, camera move, lighting and pacing in one continuous shot. Keep it concrete.
5. **Estimate** with `get_credits_balance` (it can estimate a model operation) when the clip is long or high resolution.
6. **Generate** with `generate_video`. It returns a `job_id`; poll `check_job` until the clip is ready.
7. **Check** frames with `extract_frames` and `load_image` for artefacts, and confirm length and ratio.
8. **Finish** as needed: `trim_video`, `scale_video`, `upscale_media`, `add_subtitles`, or add audio with `merge_media`.
9. **Deliver** the link and a one-line summary.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Cursor / Grok Bot:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat. In Grok Bot, sign in from the in-chat **Connect** card, or open **Connect apps**, select Creative Studio and choose **Authenticate**.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
