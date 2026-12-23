---
name: creative-studio
description: "Start here for Creative Studio requests that mix several media types, are vague about the result, or are about the user's library: saved assets, past jobs, uploads, model choice and comparing models. For one clear result such as a single image, video or voiceover, prefer the matching focused Creative Studio skill."
---

# Creative Studio

Creative Studio is a remote media studio reached through the `creative-studio` connector (https://creativesagents.com/mcp). It makes and edits images, video, speech, music and sound effects, and keeps every result in the user's private library.

## New users

New accounts start with 100 free credits. If the user is new or unsure where to start, suggest a first image (Nano Banana 3, 12 credits): a product shot, a logo idea or a social post, or in Cursor an app icon, a social share image, a landing-page hero or a UI illustration for their project. Make it without asking them to pick a model first. Then offer to turn it into a 4-second video (Gemini Omni Flash, `duration` 4, 68 credits): both fit in the free credits. If they say yes, go ahead without asking again.

## Pick the focused skill

When the request has one clear outcome, use the skill for that outcome:

| The user wants | Skill |
|---|---|
| Connect, sign in, first steps | `creative-studio-setup` |
| An image, illustration or edit of an image | `creative-studio-generate-image` |
| App icons, social share images, heroes and UI illustrations for a project | `creative-studio-generate-image` |
| Still ad creatives, banners, social posts | `creative-studio-ad-creative` |
| Product photos or lifestyle shots | `creative-studio-product-photos` |
| A short video clip from text or an image | `creative-studio-generate-video` |
| A short-form social video or product video | `creative-studio-short-video` |
| Narration, text to speech, cleaning or transcribing audio | `creative-studio-voiceover` |
| Music or sound effects | `creative-studio-music-sound` |
| Trim, resize, merge, upscale, remove background, frames | `creative-studio-edit-media` |
| Subtitles and captions | `creative-studio-captions` |
| A talking presenter, avatar or lip sync | `creative-studio-talking-avatar` |
| A reusable Character, or a consented voice clone | `creative-studio-characters` |
| A saved brand look | `creative-studio-brand-theme` |
| Reusable templates and HTML graphics | `creative-studio-templates` |
| A multi-shot film or story | `creative-studio-film-project` |
| Balance, cost estimates, credit packs | `creative-studio-credits` |

## Mixed or multi-part requests

1. Restate the deliverables in a short list, with format and aspect ratio for each (for example 9:16 for TikTok, Reels and Shorts; 1:1 or 4:5 for feed posts; 16:9 for YouTube).
2. Check the balance with `get_credits_balance` if the job has several paid steps, and give one combined plan with an estimate before spending.
3. Work in order: stills first, then motion, then voice and music, then assembly and captions.
4. Reuse earlier outputs by their asset URLs instead of regenerating them.

## Library and assets

- Find earlier work with `search_assets` (by type, text, tags or source); `list_assets` lists recent items.
- Bring an outside file in with `upload_asset` (public URL or one of the user's own Studio links), `import_media` (a file picker the user operates), or `get_upload_url` followed by `confirm_upload` for local or large files.
- Rename, tag or describe with `update_asset`. Delete only when the user asks, with `delete_asset`.
- Look at an image before judging it with `load_image`.

## Models

- `list_models` shows enabled models, what each can do, the tool that runs it and credit prices. `get_model_params` gives one model's parameters, defaults and price by resolution.
- `compare_models` runs one prompt through 2 to 4 text-to-image models so the user can pick.
- Models and prices change; read them live rather than relying on memory.

## Jobs

Video, music, transcription, subtitles, upscaling and film assembly can run in the background and return a `job_id`. Poll `check_job` with that ID until it finishes, then use the returned asset.

## Feedback

If the user reports a bug, a missing feature or praise, offer to send it with `submit_feedback`, using only what the user said.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Claude:** open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account.
- **Claude Code:** run `/mcp` and authenticate `creative-studio`.
- **Cursor:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
