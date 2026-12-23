---
name: creative-studio-setup
description: "Help a user connect, sign in to, or get started with the Creative Studio plugin in Claude, Claude Code or Cursor, check that the connector works, or fix a connection or sign-in problem."
---

# Set up Creative Studio

## Check the connection

1. Call `get_credits_balance`. If it returns a balance, the connector works. Tell the user their balance and that new accounts start with 100 free credits, enough for a first image (Nano Banana 3, 12 credits) and a short video.
2. Suggest a first image right away, using one of the ideas under **First things to try** that fits what the user is working on. When they say yes, make it with `generate_image` and the default model; there is no need to pick a model first. After showing it, offer to turn it into a 4-second video (68 credits), which the free credits still cover.
3. If the call fails with an authentication error, or no Creative Studio tools are listed, follow the connection steps below.

## Connect in Claude (web, desktop, mobile)

1. Open the Creative Studio plugin page from **Customize > Plugins** and press **Add** if it is not added yet.
2. Open the plugin's **Connectors** tab and press **Connect**.
3. If an **Add custom connector** dialog opens, press **Add**.
4. Sign in to the Creative Studio account in the browser window that opens, then return to Claude and start a new chat.

## Connect in Claude Code

Run `/mcp`, choose `creative-studio`, and complete the browser sign-in.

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

## Add the server as a custom connector only

If the user does not have the plugin, they can add https://creativesagents.com/mcp under **Customize > Connectors > Add custom connector**. The connector alone gives the tools but not these skills.

Avoid having the same server connected twice (once through the plugin and once as a separate custom connector). If sign-in fails with a connection error, check for a duplicate and remove the extra one.

## First things to try

- "Make a square product photo of a cold brew bottle on a sunny marble counter."
- "Turn this product photo into a 4-second vertical video ad."
- "Record this script as a warm voiceover and add it to my video."

In Cursor, for the project the user is building (see `creative-studio-generate-image` for sizes and how to save files into the repo):

- "Make an app icon for this habit-tracker app: a rounded green check mark on a soft gradient, flat style, no text."
- "Make a 1200x630 social share image for this landing page with the headline from the hero section."
- "Make a wide hero image for the landing page in our brand colors, with empty space on the left for the headline."
- "Make a friendly empty-state illustration for the dashboard with a transparent background."

## Account

Sign-in uses OAuth through the user's Creative Studio account. No provider API keys are needed. Credits are managed on https://creativesagents.com; see `creative-studio-credits`.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect in the app they are using:

- **Claude:** open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account.
- **Claude Code:** run `/mcp` and authenticate `creative-studio`.
- **Cursor:** the plugin adds the `creative-studio` server (`https://creativesagents.com/mcp`). Open **Cursor Settings → MCP**, turn `creative-studio` on if it is off, select **Connect** (or **Needs login**) next to it, and sign in with their Creative Studio account in the browser window that opens. When the dot next to `creative-studio` is green, the tools are ready in the Agent chat.

Then they ask again. New accounts start with 100 free credits, enough to try a first image right away. Do not use other tools in its place, and do not describe a result that was not generated.
