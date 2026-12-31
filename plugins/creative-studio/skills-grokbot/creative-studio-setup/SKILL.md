---
name: creative-studio-setup
description: "Help a user connect, sign in to, try out or get started with the Creative Studio plugin in Grok Bot or Cursor, show what they can make with their free credits, check that the connector works, or fix a connection or sign-in problem."
---

# Set up Creative Studio

## Check the connection

1. Call `get_credits_balance`. If it returns a balance, the connector works. Give the balance in one line, not the pack list.
2. Take the user to a first result:
   - **They already asked for something:** carry on with it now.
   - **They asked to try or test Creative Studio, with no subject:** make one image for what they are working on with `generate_image` and the default model, and say it cost 12 credits.
   - **They only asked whether it works, or about credits:** do not spend credits. Offer three numbered ideas written for what they are working on, with costs: an image (12 credits), a short song (20) or a short voiceover (20). If the result has `first_run`, use its ideas and prices. When they pick one, start it without asking again.

   After a first image, offer to turn it into a 4-second video (52 credits). Offer the ideas once per conversation, and skip them for users who have already made something.
3. If the call fails with an authentication error, or no Creative Studio tools are listed, follow the connection steps below.

## Connect in Grok Bot

The plugin adds the `creative-studio` connector (`https://creativesagents.com/mcp`). No API key is needed.

1. If it is not connected, sign in to Creative Studio when Grok Bot asks, with the in-chat **Connect** card. If no card appears, open **Connect apps**, select Creative Studio and choose **Authenticate** (**Authorize** on the phone).
2. Finish the sign-in in the browser window that opens, then return to Grok Bot and ask again.

## Connect in Cursor

The plugin's server list (`mcp.json`) adds one remote server, `creative-studio`, at `https://creativesagents.com/mcp`. Sign-in happens in the browser; no API key is needed.

1. Open **Cursor Settings → MCP** and find `creative-studio`. Turn it on if it is off.
2. Select **Connect** (or **Needs login**) next to it. A browser window opens.
3. Sign in to the Creative Studio account (and allow access if asked), then return to Cursor.
4. When the dot next to `creative-studio` is green, open the Agent chat and ask for something, for example a first image for the project.

Without the plugin, the same server can be added by hand to `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project), then connected as in steps 1 to 3:

```json
{ "mcpServers": { "creative-studio": { "url": "https://creativesagents.com/mcp" } } }
```

If sign-in does not finish or the tools do not appear, turn `creative-studio` off and on again in **Cursor Settings → MCP**. Avoid adding the server twice (through the plugin and by hand).

## First things to try

- "Make a square product photo of a cold brew bottle on a sunny marble counter."
- "Turn this product photo into a 4-second vertical video ad."
- "Record this script as a warm voiceover and add it to my video."

In Cursor or Grok Bot, for the project the user is building (see `creative-studio-generate-image` for sizes and how to save files into the repo):

- "Make an app icon for this habit-tracker app: a rounded green check mark on a soft gradient, flat style, no text."
- "Make a 1200x630 social share image for this landing page with the headline from the hero section."
- "Make a wide hero image for the landing page in our brand colors, with empty space on the left for the headline."
- "Make a friendly empty-state illustration for the dashboard with a transparent background."

## Account

Sign-in uses OAuth through the user's Creative Studio account. No provider API keys are needed. For the balance, account details and buying credits, see `creative-studio-credits`.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Cursor / Grok Bot:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat. In Grok Bot, sign in from the in-chat **Connect** card, or open **Connect apps**, select Creative Studio and choose **Authenticate**.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
