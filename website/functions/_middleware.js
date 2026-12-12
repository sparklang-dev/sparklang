// One host for every public page. www.sparklang.dev was returning 200
// with the same HTML as the apex, so Google could split the URLs.

const APEX_HOST = "sparklang.dev";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www." + APEX_HOST) {
    url.hostname = APEX_HOST;
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
