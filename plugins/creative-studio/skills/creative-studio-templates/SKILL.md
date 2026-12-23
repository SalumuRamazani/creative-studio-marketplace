---
name: creative-studio-templates
description: "Create reusable templates and exact-layout graphics with Creative Studio: HTML and CSS designs rendered to PNG, templates with placeholders and named sizes, or saved prompt templates for images and video, then render variants for posts, banners, quotes, thumbnails and announcements."
---

# Templates and graphics

## One-off graphic

`render_html_image` renders HTML with inline CSS (flexbox) to a PNG at any size, for 1 credit per image. Inter is built in; other TTF, OTF or WOFF fonts can be added by URL. Use it for exact text, prices, logos and layouts.

## Reusable template

1. `list_templates` to see what exists.
2. `create_template` saves an HTML template with `{{token}}` placeholders, named sizes and typed parameters, or a generative prompt template for image or video.
3. `render_template` renders 1 to 4 variants, for chosen sizes or all sizes, with values per variant.
4. `update_template` edits the HTML or prompt, sizes, parameters, fonts, assets, name or description.

## Steps

1. Clarify the content, sizes and how many variants.
2. Build or pick the template, render, and check with `load_image` for overflow, spelling and contrast.
3. Deliver the links and the template name for reuse.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Claude:** open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account.
- **Claude Code:** run `/mcp` and authenticate `creative-studio`.
- **Cursor:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
