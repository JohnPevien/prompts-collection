import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import prompts from "../code-prompts.json" with { type: "json" };

const server = new McpServer(
  { name: "prompts-collection", version: "1.0.0" },
  {
    instructions: `Prompts for reviewing and refactoring code. Use them when the user describes a code problem loosely, or asks for a prompt.
1. Call list_prompts and compare the user's words with each prompt's signs.
2. If two or three prompts could fit, ask one question that tells them apart.
3. Call get_prompt, fill in the user's files and details, and tell the user which prompt you used.
4. If nothing fits, say so. Restate the problem in precise technical terms and confirm it with the user. Do not force a match.`,
  },
);

const annotations = { readOnlyHint: true, openWorldHint: false };
const text = (value) => ({ content: [{ type: "text", text: value }] });

server.registerTool(
  "list_prompts",
  {
    description:
      "List every prompt title with its signs: everyday phrases for the problem it addresses. Use this to match a loosely described code problem to a prompt.",
    annotations,
  },
  () =>
    text(
      Object.entries(prompts)
        .map(([title, { signs }]) => `${title}: ${signs.join("; ")}`)
        .join("\n"),
    ),
);

server.registerTool(
  "get_prompt",
  {
    description: "Get the full text of one prompt by its exact title from list_prompts.",
    inputSchema: z.object({ title: z.string() }),
    annotations,
  },
  ({ title }) => {
    if (!Object.hasOwn(prompts, title)) {
      return {
        ...text(`No prompt is titled "${title}". Call list_prompts for the exact titles.`),
        isError: true,
      };
    }
    const { prompt, footNote } = prompts[title];
    return text(`${prompt.trim()}\n\n${footNote}`.trim());
  },
);

await server.connect(new StdioServerTransport());
