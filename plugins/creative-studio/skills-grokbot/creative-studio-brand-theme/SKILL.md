---
name: creative-studio-brand-theme
description: "Set up, view, update or delete a saved Creative Studio brand theme (colours, fonts, style, logo and tone) and apply it so generated images and videos stay on brand."
---

# Brand themes

## View

- `list_themes` shows saved themes and which is the default.
- `get_theme` fetches the default or a named theme. If no default is saved, it returns `theme: null`; offer to create one.

## Create or update

1. Collect the brand details the user wants saved: colours, fonts, visual style, logo, tone of voice, and things to avoid.
2. Call `update_theme`. Data is merged into the existing theme unless `override` is true, so say when a full replacement is intended.
3. Confirm what was saved.

## Use

Pass the theme when generating images with `generate_image`, and attach it to film projects with `create_film_project`.

## Delete

Delete with `delete_theme` only when the user asks. If the deleted theme was the default, the oldest remaining theme becomes the default.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Cursor / Grok Bot:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat. In Grok Bot, sign in from the in-chat **Connect** card, or open **Connect apps**, select Creative Studio and choose **Authenticate**.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
