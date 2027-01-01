import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import prompts from "../code-prompts.json" with { type: "json" };

const client = new Client({ name: "test", version: "1.0.0" });
const call = (name, args = {}) => client.callTool({ name, arguments: args });

before(() =>
  client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [fileURLToPath(new URL("./server.mjs", import.meta.url))],
    }),
  ),
);
after(() => client.close());

test("every prompt has at least two signs, and no sign is shared", () => {
  const all = Object.entries(prompts).flatMap(([title, { signs }]) => {
    assert.ok(signs?.length >= 2, title);
    return signs;
  });
  assert.equal(new Set(all).size, all.length);
});

test("list_prompts returns every title with its signs", async () => {
  const lines = (await call("list_prompts")).content[0].text.split("\n");
  assert.deepEqual(
    lines,
    Object.entries(prompts).map(([title, p]) => `${title}: ${p.signs.join("; ")}`),
  );
});

test("get_prompt returns the prompt and its footnote", async () => {
  const { prompt, footNote } = prompts["Optimize Rendering"];
  const result = await call("get_prompt", { title: "Optimize Rendering" });
  assert.equal(result.content[0].text, `${prompt.trim()}\n\n${footNote}`);
});

test("get_prompt reports unknown titles, including inherited keys", async () => {
  for (const title of ["Nope", "constructor"]) {
    const result = await call("get_prompt", { title });
    assert.equal(result.isError, true);
    assert.match(result.content[0].text, /Call list_prompts/);
  }
});
