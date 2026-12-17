# MCP Registry entry

`server.json` is the Official MCP Registry entry for `com.creativesagents/creative-studio`, a remote Streamable HTTP server at https://creativesagents.com/mcp. The `com.creativesagents` namespace is verified by domain ownership of creativesagents.com.

The registry's `repository` field is optional. Once this repository is public, it can be added as:

```json
"repository": { "url": "https://github.com/SalumuRamazani/creative-studio-marketplace", "source": "github" }
```

Several MCP directories (for example mcp.directory and MCP Pub) ask for a GitHub repository URL, and this folder gives them one.

Validate with `mcp-publisher validate` from this folder.
