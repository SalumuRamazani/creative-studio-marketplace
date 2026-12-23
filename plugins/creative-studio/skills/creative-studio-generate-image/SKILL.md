---
name: creative-studio-generate-image
description: "Create an image from a description, edit or restyle an existing image, make variations, or compare image models with Creative Studio. Use for illustrations, photos, artwork, concept images and image edits that are not specifically ads or product shoots, including app icons, social share (Open Graph) images, landing-page heroes and UI illustrations for a project in Cursor."
---

# Generate and edit images

**Result:** 1 to 4 images saved to the user's library, or edited versions of images the user supplied.

## Steps

1. **Understand the brief.** Note subject, style, setting, lighting, aspect ratio and any text that must appear in the image. If the user gave an image to change, use it as a reference.
2. **Bring in inputs.** For a local file, use `import_media` or `get_upload_url` plus `confirm_upload`. For a URL, use it directly or save it with `upload_asset`.
3. **Use saved context.** If the user mentions their brand, check `get_theme` and pass the theme. If they mention a saved Character, check `list_characters` and pass its reference.
4. **Pick a model.** The default is Nano Banana 3 (12 credits per image), which handles reference edits and in-image text well. If the user did not name a model, go ahead with it for a single image without asking first, then mention the alternatives in one line after the result. Ask first only for several images at once or 4K/8K output. Use `list_models` and `get_model_params` for alternatives: GPT Image 2.6 for detailed text and controlled edits, Seedream 5.5 for low-cost drafts, Ideogram 4.5 for typography, Recraft for design work. If the user wants to compare, use `compare_models` with 2 to 4 text-to-image models.
5. **Write the prompt.** Describe the subject, composition, camera or framing, light, palette and style. Put any required words in quotes and keep them short.
6. **Set the format.** Choose the aspect ratio for where the image will be used and the resolution the user needs. Higher resolutions cost more.
7. **Generate** with `generate_image` (1 to 4 images). For edits, provide the reference image URLs.
8. **Check** the preview that comes back with the result: subject, text spelling, hands and faces, and brand fit. Use `load_image` only when a closer look is needed. Offer one targeted revision rather than starting over.
9. **Deliver** the asset links and say what was made. If this is the user's first image and the remaining credits cover it, end by offering to turn it into a 4-second video: `generate_video` with Gemini Omni Flash, `duration` 4 and this image as `image_url` (68 credits). A yes is enough to go ahead.

## Tips

- Make cheap drafts first when the user is exploring, then redo the chosen one at higher quality.
- Keep a consistent look across a series by reusing the same reference image, Character or theme.
- New accounts start with 100 free credits, which cover a first image (12 credits) with plenty to spare.

## Images for a project in Cursor

Developers in Cursor often need assets for the app they are building. Read the project first (app name, colors in the CSS or theme, the page the image is for) and use that in the prompt.

| Asset | How to make it | Notes |
|---|---|---|
| App icon | `generate_image`, `aspect_ratio` 1:1 | One simple, centered shape with padding and no small text. For a transparent PNG, run `remove_background` on the result. Resize to the sizes the platform needs in the project. |
| Social share (Open Graph) image | `render_html_image` at 1200x630 for exact text and size, or a 16:9 `generate_image` background with the headline added by `render_html_image` | Keep the headline short and high contrast; check spelling with `load_image`. Reference the file from the page's `og:image` tag. |
| Landing-page hero | `generate_image`, `aspect_ratio` 16:9 or 21:9, 2K | Ask for empty space where the headline sits, and match the brand colors or saved theme. |
| UI illustration (empty states, onboarding, feature spots) | `generate_image`, 1:1 or 4:3 | Flat or line style that matches the interface; use `remove_background` for a transparent PNG. Make a set with the same style words and reference image. |

**Save it into the repo.** Each result has a `download_url` (a temporary signed link). Download it into the project with the terminal, for example `curl -L -o public/og-image.png "<download_url>"`, then wire it into the code (an `<img>`, the favicon or app icon config, or the `og:image` meta tag). Keep the stable asset URL for later edits in Creative Studio.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Claude:** open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account.
- **Claude Code:** run `/mcp` and authenticate `creative-studio`.
- **Cursor:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
