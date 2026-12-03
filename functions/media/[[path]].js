// Byte ranges for /media/* (the HQ demo video). Pages answers every static file with the whole body (200), and
// Safari on iPhone refuses to play video without 206 Partial Content. Only /media/* runs this function (Wrangler's
// generated _routes.json); every other path stays a plain static file. The clip is small, so it is read whole and
// sliced. Same job as worker.js on youssf.waraqa.art.
export async function onRequest({ request, env }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  // A clean GET, so the asset server never answers 304 or applies the range itself
  const res = await env.ASSETS.fetch(new Request(new URL(request.url), { method: "GET" }));
  const headers = new Headers(res.headers);
  headers.set("Accept-Ranges", "bytes");
  const head = request.method === "HEAD";
  const range = request.headers.get("Range");
  if (res.status !== 200 || !range) return new Response(head ? null : res.body, { status: res.status, headers });

  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!m || (m[1] === "" && m[2] === "")) return new Response(head ? null : res.body, { status: 200, headers });
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  let start, end;
  if (m[1] === "") {
    start = Math.max(0, size - Number(m[2])); // suffix: the last n bytes
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}`, "Accept-Ranges": "bytes" } });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(head ? null : buf.slice(start, end + 1), { status: 206, headers });
}
