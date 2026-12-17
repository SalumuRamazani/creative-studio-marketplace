# Creative Studio plugin marketplace

This repository holds the Claude plugin for **Creative Studio: AI Video & Image**, a hosted AI media studio (MCP server) at https://creativesagents.com operated by Creative MCP Studio.

| Path | What it is |
|---|---|
| `.claude-plugin/marketplace.json` | Claude plugin marketplace listing this plugin |
| `plugins/creative-studio/` | The plugin: manifest, remote MCP connector, 17 skills, README, license and icon |
| `registry/server.json` | Official MCP Registry entry for `com.creativesagents/creative-studio` |

## Install in Claude

1. **Plugin directory:** in Claude, open **Customize > Plugins**, find **Creative Studio: AI Video & Image** and press **Add**. Open the plugin's **Connectors** tab, press **Connect** (then **Add** if asked), and sign in.
2. **Marketplace:** in Claude Code, run `claude plugin marketplace add SalumuRamazani/creative-studio-marketplace` and `claude plugin install creative-studio@creative-studio-marketplace`, then `/mcp` to sign in. In Claude, you can also add `SalumuRamazani/creative-studio-marketplace` under **Customize > Plugins > Personal plugins > + > Add marketplace**.
3. **Custom connector:** in Claude, open **Customize > Connectors > Add custom connector**, enter `https://creativesagents.com/mcp`, press **Add**, then **Connect**, and sign in.

Full details, data disclosure and policies are in [plugins/creative-studio/README.md](plugins/creative-studio/README.md).

## Validate

```text
claude plugin validate .
claude plugin validate plugins/creative-studio
```

## License

MIT License, copyright Creative MCP Studio. See [LICENSE](LICENSE).
