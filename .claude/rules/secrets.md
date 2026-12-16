# Secrets

- Never write API keys, tokens or personal credentials (including the Figma access token) into any
  file in this repo, docs, commit messages or code comments.
- MCP servers that need credentials are configured at user/local scope (`claude mcp add`), never in a
  committed `.mcp.json`.
- If an env var is ever needed, document it in `.env.example` with a placeholder value only.
