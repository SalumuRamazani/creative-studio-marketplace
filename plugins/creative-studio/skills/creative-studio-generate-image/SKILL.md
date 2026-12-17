---
name: creative-studio-generate-image
description: "Create an image from a description, edit or restyle an existing image, make variations, or compare image models with Creative Studio. Use for illustrations, photos, artwork, concept images and image edits that are not specifically ads or product shoots."
---

# Generate and edit images

**Result:** 1 to 4 images saved to the user's library, or edited versions of images the user supplied.

## Steps

1. **Understand the brief.** Note subject, style, setting, lighting, aspect ratio and any text that must appear in the image. If the user gave an image to change, use it as a reference.
2. **Bring in inputs.** For a local file, use `import_media` or `get_upload_url` plus `confirm_upload`. For a URL, use it directly or save it with `upload_asset`.
3. **Use saved context.** If the user mentions their brand, check `get_theme` and pass the theme. If they mention a saved Character, check `list_characters` and pass its reference.
4. **Pick a model.** The default is Nano Banana 3, which handles reference edits and in-image text well. Use `list_models` and `get_model_params` for alternatives: GPT Image 2.6 for detailed text and controlled edits, Seedream 5.5 for low-cost drafts, Ideogram 4.5 for typography, Recraft for design work. If the user wants to compare, use `compare_models` with 2 to 4 text-to-image models.
5. **Write the prompt.** Describe the subject, composition, camera or framing, light, palette and style. Put any required words in quotes and keep them short.
6. **Set the format.** Choose the aspect ratio for where the image will be used and the resolution the user needs. Higher resolutions cost more.
7. **Generate** with `generate_image` (1 to 4 images). For edits, provide the reference image URLs.
8. **Check** the result with `load_image`: subject, text spelling, hands and faces, and brand fit. Offer one targeted revision rather than starting over.
9. **Deliver** the asset links and say what was made.

## Tips

- Make cheap drafts first when the user is exploring, then redo the chosen one at higher quality.
- Keep a consistent look across a series by reusing the same reference image, Character or theme.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect: in Claude, open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account. In Claude Code they run `/mcp` and authenticate `creative-studio`. Then they ask again. Do not use other tools in its place, and do not describe a result that was not generated.
