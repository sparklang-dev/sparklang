// Pages direct upload runs this file, not functions/_middleware.js.
// www.sparklang.dev was returning 200 for the same HTML as the apex.

const APEX_HOST = "sparklang.dev";

export async function handleAssetRequest(request, env) {
  const url = new URL(request.url);
  if (url.hostname === "www." + APEX_HOST) {
    url.hostname = APEX_HOST;
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  return env.ASSETS.fetch(request);
}

export default {
  fetch(request, env) {
    return handleAssetRequest(request, env);
  },
};
