# Creative Studio: AI Video & Image

Creative Studio turns Claude into an AI media studio. It pairs a hosted MCP server with a set of skills, so you can ask in plain language for images, short videos, voiceovers, music and edits, and get finished files back in the conversation.

Operated by Creative MCP Studio. Homepage: https://creativesagents.com

## What it does

- **Images:** generate and edit images, product photos, ad creatives, and compare image models side by side.
- **Video:** text-to-video and image-to-video clips, short-form social and product videos, talking avatars, motion transfer and lip sync.
- **Audio:** voiceovers with ElevenLabs and other speech models, transcription, voice isolation, music, songs with lyrics, and sound effects.
- **Editing:** trim, resize and reframe, merge clips, add audio to video, remove backgrounds, upscale, extract frames, and burn in subtitles.
- **Reuse:** saved Characters (with an optional consented voice clone), brand themes, templates and HTML graphics, and multi-shot film projects.
- **Library:** every result is saved to the user's private asset library.

## Contents

- `.mcp.json`: one remote MCP server, `creative-studio`, at `https://creativesagents.com/mcp`.
- `skills/`: 17 skills. `creative-studio` routes mixed requests and handles the library; `creative-studio-setup` covers connecting; the other 15 cover one job each (images, ad creatives, product photos, video clips, short videos, voiceover, music and sound, editing, captions, talking avatars, Characters, brand themes, templates, film projects, credits).

The plugin contains no executables, hooks, scripts or API keys.

## Install

### From Claude's plugin directory

1. In Claude, open **Customize > Plugins** and search for **Creative Studio: AI Video & Image**, then press **Add**.
2. Open the plugin's **Connectors** tab and press **Connect**. If an **Add custom connector** dialog opens, press **Add**.
3. Sign in to your Creative Studio account in the browser, then start a new chat.

### From this marketplace (Claude Code)

```text
claude plugin marketplace add SalumuRamazani/creative-studio-marketplace
claude plugin install creative-studio@creative-studio-marketplace
```

Then run `/mcp` and authenticate `creative-studio`.

### As a custom connector only

In Claude, open **Customize > Connectors**, choose **Add custom connector**, and enter:

- Name: Creative Studio
- URL: `https://creativesagents.com/mcp`

Press **Add**, then **Connect**, and sign in. This gives the tools without the skills. Do not add the server twice, once through the plugin and once as a custom connector.

## Example prompts

- "Make a square product photo of a cold brew bottle on a sunny marble counter."
- "Turn this product photo into a 4-second vertical video ad."
- "Record this script as a warm voiceover and add it to my video."

## Authentication and credits

Sign-in uses OAuth 2.0 through the user's Creative Studio account (Clerk), with dynamic client registration and client ID metadata documents. No provider API keys are needed.

New accounts get 100 free credits. Credits are prepaid and never expire. The tools can show the balance and estimate costs. Credit purchases happen on the Creative Studio website through a checkout link the user opens; the plugin never completes a payment. Pricing: https://creativesagents.com/pricing

## Network and data

The plugin connects to:

- `https://creativesagents.com/mcp`: Creative Studio's Streamable HTTP MCP endpoint.
- `https://clerk.creativesagents.com`: the OAuth sign-in service, discovered through the MCP endpoint's protected-resource metadata.

Requests to the server can include the prompts, uploaded or referenced media, brand settings and tool options needed for the task. Generated media and asset details are stored in the user's Creative Studio account. Generation runs on third-party AI model providers through Creative Studio. Some tools create, update or delete assets, Characters, themes and templates, and Claude applies its normal permission prompts to them.

## Policies and support

- Privacy policy: https://creativesagents.com/privacy
- Terms of service: https://creativesagents.com/terms
- Support: https://creativesagents.com/support or support@creativesagents.com

MIT License. See [LICENSE](./LICENSE).
