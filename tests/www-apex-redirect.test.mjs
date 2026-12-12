// www.sparklang.dev returns 200 for the same pages as the apex.
// One Pages middleware must 301 every www path to sparklang.dev.

import { test } from "node:test";
import assert from "node:assert/strict";

import { onRequest } from "../website/functions/_middleware.js";

test("www host 301s every path to the apex", async () => {
  const res = await onRequest({
    request: new Request("https://www.sparklang.dev/docs/architecture?x=1"),
    async next() {
      return new Response("page", { status: 200 });
    },
  });
  assert.equal(res.status, 301);
  assert.equal(
    res.headers.get("location"),
    "https://sparklang.dev/docs/architecture?x=1",
  );
});

test("apex host is served, not redirected", async () => {
  const res = await onRequest({
    request: new Request("https://sparklang.dev/about"),
    async next() {
      return new Response("page", { status: 200 });
    },
  });
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "page");
});

test("www root 301s to the apex root", async () => {
  const res = await onRequest({
    request: new Request("https://www.sparklang.dev/"),
    async next() {
      return new Response("home", { status: 200 });
    },
  });
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://sparklang.dev/");
});
