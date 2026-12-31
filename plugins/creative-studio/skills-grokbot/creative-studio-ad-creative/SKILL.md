---
name: creative-studio-ad-creative
description: "Make still ad creatives with Creative Studio: product ads, promotional graphics, banners, social posts and sets of headline or format variations. Use when the user wants image ads for Meta, Facebook, Instagram, TikTok, LinkedIn or display, UGC-style photo ads, or marketing graphics, made with models such as Nano Banana 3, GPT Image 2.6 and Ideogram 4.5. For video ads, use creative-studio-short-video."
---

# Ad creatives

**Result:** one or more still ads at the right size for each placement, with a headline, supporting line and call to action, plus variations when asked.

## Steps

1. **Take the brief.** Product or offer, audience, main benefit, call to action, placements, number of variants, and any claims or wording that must or must not be used. Do not invent discounts, prices, reviews or claims. If the product or offer is clear, do not wait for the rest: make one ad with sensible assumptions, say what you assumed, and refine from there.
2. **Gather assets.** Product photos, logo and brand colours. Use `search_assets` for earlier files, `upload_asset` or `import_media` for new ones. Load the brand theme with `get_theme` if one exists.
3. **Plan the set.** Propose the angles (benefit, problem and solution, social proof only if the user supplied it, offer) and the copy for each. Get the user's go-ahead before generating a large set.
4. **Make the visuals.** Use `generate_image` with the product photo as a reference so the product stays accurate. Leave clean space for text. Models that render text well (for example Nano Banana 3, GPT Image 2.6, Ideogram 4.5) can put short headlines in the image.
5. **Lay out exact text when precision matters.** For pixel-exact type, logos and repeated layouts, build the ad with `render_html_image` (HTML and inline CSS to PNG), or save it as a template with `create_template` and produce sizes and variants with `render_template`.
6. **Sizes.** 1080x1080 or 1080x1350 for feed, 1080x1920 for Stories, Reels and TikTok, 1200x628 for link ads and banners, 16:9 for YouTube.
7. **Check** each ad with `load_image`: spelling, product accuracy, contrast and safe margins for platform UI.
8. **Deliver** the links grouped by placement, and offer a video version (`creative-studio-short-video`).

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Cursor / Grok Bot:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat. In Grok Bot, sign in from the in-chat **Connect** card, or open **Connect apps**, select Creative Studio and choose **Authenticate**.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
