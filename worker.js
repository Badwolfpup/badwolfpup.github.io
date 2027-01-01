// Runs only for the films (see wrangler.jsonc). Cloudflare always sends the whole file,
// but Safari on iPhone asks for a part of it and won't play the film without one.
export default {
  async fetch(request, env) {
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") || "");
    const headers = new Headers(request.headers);
    headers.delete("range");
    const file = await env.ASSETS.fetch(new Request(request.url, { method: request.method, headers }));
    const out = new Headers(file.headers);
    out.set("accept-ranges", "bytes");
    const ifRange = request.headers.get("if-range");
    const changed = ifRange && ifRange !== file.headers.get("etag");
    if (request.method !== "GET" || file.status !== 200 || !range || (!range[1] && !range[2]) || changed) {
      return new Response(file.body, { status: file.status, headers: out });
    }
    const all = await file.arrayBuffer(), size = all.byteLength;
    // "bytes=-500" means the last 500.
    const start = range[1] ? +range[1] : Math.max(0, size - +range[2]);
    const end = range[1] && range[2] ? Math.min(+range[2], size - 1) : size - 1;
    if (start > end) return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
    out.set("content-range", `bytes ${start}-${end}/${size}`);
    out.set("content-length", String(end - start + 1));
    return new Response(all.slice(start, end + 1), { status: 206, headers: out });
  },
};
