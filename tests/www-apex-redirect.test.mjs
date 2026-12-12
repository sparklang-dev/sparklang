// www.sparklang.dev returns 200 for the same pages as the apex.
// Pages direct-upload only runs website/_worker.js, so that file must
// 301 every www path before serving the static asset.

import { test } from "node:test";
import assert from "node:assert/strict";

import { handleAssetRequest } from "../website/_worker.js";

function envWith(body) {
  return {
    ASSETS: {
      fetch: async () => new Response(body, { status: 200 }),
    },
  };
}

test("www host 301s every path to the apex", async () => {
  const res = await handleAssetRequest(
    new Request("https://www.sparklang.dev/docs/architecture?x=1"),
    envWith("page"),
  );
  assert.equal(res.status, 301);
  assert.equal(
    res.headers.get("location"),
    "https://sparklang.dev/docs/architecture?x=1",
  );
});

test("apex host is served from assets", async () => {
  const res = await handleAssetRequest(
    new Request("https://sparklang.dev/about"),
    envWith("page"),
  );
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "page");
});

test("www root 301s to the apex root", async () => {
  const res = await handleAssetRequest(
    new Request("https://www.sparklang.dev/"),
    envWith("home"),
  );
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://sparklang.dev/");
});
