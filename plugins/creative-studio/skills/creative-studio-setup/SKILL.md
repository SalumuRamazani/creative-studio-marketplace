---
name: creative-studio-setup
description: "Help a user connect, sign in to, or get started with the Creative Studio plugin in Claude or Claude Code, check that the connector works, or fix a connection or sign-in problem."
---

# Set up Creative Studio

## Check the connection

1. Call `get_credits_balance`. If it returns a balance, the connector works. Tell the user their balance and that new accounts start with 100 free credits.
2. If the call fails with an authentication error, or no Creative Studio tools are listed, follow the connection steps below.

## Connect in Claude (web, desktop, mobile)

1. Open the Creative Studio plugin page from **Customize > Plugins** and press **Add** if it is not added yet.
2. Open the plugin's **Connectors** tab and press **Connect**.
3. If an **Add custom connector** dialog opens, press **Add**.
4. Sign in to the Creative Studio account in the browser window that opens, then return to Claude and start a new chat.

## Connect in Claude Code

Run `/mcp`, choose `creative-studio`, and complete the browser sign-in.

## Add the server as a custom connector only

If the user does not have the plugin, they can add https://creativesagents.com/mcp under **Customize > Connectors > Add custom connector**. The connector alone gives the tools but not these skills.

Avoid having the same server connected twice (once through the plugin and once as a separate custom connector). If sign-in fails with a connection error, check for a duplicate and remove the extra one.

## First things to try

- "Make a square product photo of a cold brew bottle on a sunny marble counter."
- "Turn this product photo into an 8-second vertical video ad."
- "Record this script as a warm voiceover and add it to my video."

## Account

Sign-in uses OAuth through the user's Creative Studio account. No provider API keys are needed. Credits are managed on https://creativesagents.com; see `creative-studio-credits`.

## If Creative Studio is not connected

If none of the Creative Studio tools (for example `list_models`, `generate_image`, `get_credits_balance`) are available, the plugin is installed but its connector is not connected. Stop and tell the user how to connect: in Claude, open the Creative Studio plugin page, go to its **Connectors** tab, press **Connect**, press **Add** if an "Add custom connector" dialog opens, and sign in with their Creative Studio account. In Claude Code they run `/mcp` and authenticate `creative-studio`. Then they ask again. Do not use other tools in its place, and do not describe a result that was not generated.
