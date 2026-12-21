# Creative Studio plugin marketplace

This repository holds the multi-platform plugin manifests for **Creative Studio: AI Video & Image**, a hosted AI media studio (MCP server) at https://creativesagents.com operated by Creative MCP Studio.

| Path | What it is |
|---|---|
| `.claude-plugin/marketplace.json` | Claude plugin marketplace listing this plugin |
| `.cursor-plugin/marketplace.json` | Cursor Marketplace & Grok Bot plugin catalog manifest |
| `.agents/plugins/marketplace.json` | OpenAI Codex plugin marketplace manifest |
| `plugins/creative-studio/` | The plugin: Claude, Cursor and Codex manifests, remote MCP connector (`https://creativesagents.com/mcp`), 17 skills, README, license and logo |
| `registry/server.json` | Official MCP Registry entry for `com.creativesagents/creative-studio` |

## Install in Claude

1. **Plugin directory:** in Claude, open **Customize > Plugins**, find **Creative Studio: AI Video & Image** and press **Add**. Open the plugin's **Connectors** tab, press **Connect** (then **Add** if asked), and sign in.
2. **Marketplace:** in Claude Code, run `claude plugin marketplace add SalumuRamazani/creative-studio-marketplace` and `claude plugin install creative-studio@creative-studio-marketplace`, then `/mcp` to sign in. In Claude, you can also add `SalumuRamazani/creative-studio-marketplace` under **Customize > Plugins > Personal plugins > + > Add marketplace**.
3. **Custom connector:** in Claude, open **Customize > Connectors > Add custom connector**, enter `https://creativesagents.com/mcp`, press **Add**, then **Connect**, and sign in.

## Install in Cursor & Grok Bot

1. **Cursor Marketplace / Grok Bot catalog:** install **Creative Studio: AI Video & Image** from the marketplace or add this GitHub repository (`SalumuRamazani/creative-studio-marketplace`).
2. **Direct MCP server:** add `https://creativesagents.com/mcp` (HTTP / Streamable HTTP with OAuth) in Cursor MCP settings.

## Install in OpenAI Codex

Add this repo as a Codex plugin marketplace and install Creative Studio:

```text
codex plugin marketplace add SalumuRamazani/creative-studio-marketplace
codex plugin add creative-studio@creative-studio-marketplace
```

Public listings in the shared ChatGPT & Codex plugin directory also connect directly to `https://creativesagents.com/mcp`.

Full details, data disclosure and policies are in [plugins/creative-studio/README.md](plugins/creative-studio/README.md).

## Validate

```text
claude plugin validate .
claude plugin validate plugins/creative-studio
```

## License

MIT License, copyright Creative MCP Studio. See [LICENSE](LICENSE).
