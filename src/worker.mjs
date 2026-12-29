// Workers' static assets always send the whole file, and a video then only
// jumps within what has loaded already.
async function part(request, response) {
  if (response.status !== 200 || !response.headers.get("content-type")?.startsWith("video/")) return response
  const headers = new Headers(response.headers)
  headers.set("accept-ranges", "bytes")
  const [, from, to] = request.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/) ?? []
  const known = request.headers.get("if-range")
  if (request.method !== "GET" || !(from || to) || (known && known !== headers.get("etag")))
    return new Response(response.body, { status: 200, headers })

  const file = await response.arrayBuffer()
  const size = file.byteLength
  const start = from ? Number(from) : Math.max(0, size - Number(to))
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1
  if (start > end) {
    headers.delete("content-length")
    headers.set("content-range", `bytes */${size}`)
    return new Response(null, { status: 416, headers })
  }
  headers.set("content-range", `bytes ${start}-${end}/${size}`)
  headers.set("content-length", String(end - start + 1))
  return new Response(file.slice(start, end + 1), { status: 206, headers })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (["syncshell.ai", "www.syncshell.io"].includes(url.hostname)) {
      url.protocol = "https:"
      url.hostname = "syncshell.io"
      url.port = ""

      return Response.redirect(url, 301)
    }

    return part(request, await env.ASSETS.fetch(request))
  },
}
