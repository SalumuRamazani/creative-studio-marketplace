---
name: creative-studio-product-photos
description: "Create product photos with Creative Studio: studio shots, lifestyle scenes, seasonal backgrounds, colour or background changes, and sets for e-commerce listings, from a product photo or description. Use when the product itself must stay accurate."
---

# Product photos

**Result:** product images that keep the product's shape, colours, label and logo faithful, in new settings or clean studio styles.

## Steps

1. **Get the product.** Ask for a product photo if none was provided; a real photo keeps the product accurate. Save it with `upload_asset` or `import_media` if needed.
2. **Clarify the shots.** Listing packshot on white, lifestyle scene, seasonal theme, flat lay, detail close-up, or background swap. Ask about aspect ratio and how many images.
3. **Choose the model.** Use an editing-capable model with reference support, such as the default Nano Banana 3, GPT Image 2.6 or Seedream 5.5. Check `get_model_params` for reference limits.
4. **Prompt for fidelity.** Say to keep the product unchanged, then describe the surface, background, props, light and camera angle.
5. **Generate** with `generate_image`, passing the product photo as a reference. Make up to 4 variants per call.
6. **Finish.** `remove_background` gives a transparent PNG for marketplaces. `upscale_media` raises resolution for print or zoom.
7. **Check** with `load_image` that the label text, logo, colours and proportions match the original. Point out any difference honestly.
8. **Deliver** the links, and offer a product video (`creative-studio-short-video`).

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect: in Claude, open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account. In Claude Code they run `/mcp` and authenticate `creative-studio`. Then they ask again. Do not use other tools in its place, and do not describe a result that was not generated.
