export async function onRequestPost({ request }) {
  const headers = new Headers(request.headers);
  headers.delete("Origin");
  headers.delete("Host");

  const upstream = await fetch("https://aquest-upload.yosepabdulm.workers.dev", {
    method: "POST",
    headers,
    body: request.body
  });

  const responseHeaders = new Headers();
  responseHeaders.set("Content-Type", upstream.headers.get("Content-Type") || "application/json; charset=utf-8");
  responseHeaders.set("Cache-Control", "no-store");

  return new Response(upstream.body, {
    status: upstream.status,
    headers: responseHeaders
  });
}
