# Code Prompts Collection

Prompts for reviewing and refactoring code, mostly React, JavaScript, TypeScript and CSS. Each prompt is saved with everyday phrases for the problem it addresses, so you can find it without knowing the technical term.

There are two ways to use it:

- **Web app:** search the prompts and click a card to copy one.
- **MCP server:** your coding agent looks up a prompt from your own description of the problem.

The reasons behind it are on the "Why this exists" page: [`why/index.html`](why/index.html), served at `/why/`.

## Run the web app

You need Node.js 22 or later and [pnpm](https://pnpm.io).

```sh
git clone https://github.com/JohnPevien/prompts-collection.git
cd prompts-collection
pnpm install
pnpm dev
```

## Use it from a coding agent

The MCP server runs on your computer from a clone of this repository. It needs no account or API key. Run `git clone`, `cd` and `pnpm install` as shown above, then add the server from the repository folder.

**Claude Code**

```sh
claude mcp add prompts-collection --scope user -- node "$(pwd)/mcp/server.mjs"
```

**Codex**

```sh
codex mcp add prompts-collection -- node "$(pwd)/mcp/server.mjs"
```

These commands work in Bash, Zsh and PowerShell.

**Other MCP clients**

Many clients take a JSON config like this one. Use the full path to your clone:

```json
{
  "mcpServers": {
    "prompts-collection": {
      "command": "node",
      "args": ["/full/path/to/prompts-collection/mcp/server.mjs"]
    }
  }
}
```

Then start a new session and describe the problem:

> Use prompts-collection. The page feels slow when I type in the search box.

The server asks the agent to match your words to a prompt, ask one question if more than one could fit, and tell you which prompt it used. The agent makes the choice, so check that the prompt suits your problem.

### Tools

| Tool | Input | Returns |
|---|---|---|
| `list_prompts` | None | Every prompt title with its phrases |
| `get_prompt` | `title` | The full text of one prompt |

Both tools only read `code-prompts.json`. The server doesn't read or change your code.

## Add a prompt

Add an entry to `code-prompts.json`. The web app and the MCP server both read this file.

```json
"Optimize Rendering": {
  "signs": ["the page feels slow when I type", "things flash or update when they shouldn't"],
  "prompt": "Examine the code for unnecessary re-renders and recommend memoization strategies using React.memo or useMemo.",
  "footNote": "Create a wrap-up and list all the changes made / suggested.",
  "codeSelection": true,
  "codebase": false,
  "category": "Coding",
  "tags": ["performance", "react", "memoization"]
}
```

`signs` holds the everyday phrases. Give each prompt at least two, and don't reuse a phrase from another prompt. `pnpm test` checks both rules.

## Checks

```sh
pnpm test   # MCP server and prompt data
pnpm build  # type check and production build
```
