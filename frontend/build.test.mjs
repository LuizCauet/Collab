import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "vite";
import { readFile } from "node:fs/promises";

test("the production bundle keeps the API setting and SPA fallback", async () => {
  const api = "https://api.example.test";
  const result = await build({
    logLevel: "error",
    define: { "import.meta.env.REACT_APP_API_URL": JSON.stringify(api) },
    build: { write: false },
  });
  const files = [result].flat().flatMap(bundle => bundle.output);
  assert.ok(files.some(file => file.fileName === "index.html"));
  assert.ok(files.some(file => file.type === "chunk" && file.code.includes(api)));
  assert.equal((await readFile("public/_redirects", "utf8")).trim(), "/* /index.html 200");
});
