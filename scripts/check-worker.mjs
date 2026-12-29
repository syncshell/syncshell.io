import assert from "node:assert/strict"
import worker from "../src/worker.mjs"

for (const host of ["syncshell.ai", "www.syncshell.io"]) {
  const redirect = await worker.fetch(new Request(`https://${host}/docs/?from=test`), {
    ASSETS: {
      fetch() {
        throw new Error("redirect requests must not reach the asset worker")
      },
    },
  })
  assert.equal(redirect.status, 301)
  assert.equal(redirect.headers.get("location"), "https://syncshell.io/docs/?from=test")
}

const request = new Request("https://syncshell.io/docs/")
let forwardedRequest
const response = await worker.fetch(request, {
  ASSETS: {
    fetch(value) {
      forwardedRequest = value
      return new Response("ok")
    },
  },
})

assert.equal(forwardedRequest, request)
assert.equal(await response.text(), "ok")

// A video can be asked for in parts, everything else passes unchanged.
const video = {
  ASSETS: {
    fetch: async () => new Response("0123456789", { headers: { "content-type": "video/mp4", etag: '"v1"' } }),
  },
}
async function ask(headers) {
  const answer = await worker.fetch(new Request("https://syncshell.io/media/demo.mp4", { headers }), video)
  return [answer.status, answer.headers.get("content-range"), await answer.text()]
}
assert.deepEqual(await ask({}), [200, null, "0123456789"])
assert.deepEqual(await ask({ range: "bytes=0-" }), [206, "bytes 0-9/10", "0123456789"])
assert.deepEqual(await ask({ range: "bytes=4-6" }), [206, "bytes 4-6/10", "456"])
assert.deepEqual(await ask({ range: "bytes=8-99" }), [206, "bytes 8-9/10", "89"])
assert.deepEqual(await ask({ range: "bytes=-3" }), [206, "bytes 7-9/10", "789"])
assert.deepEqual(await ask({ range: "bytes=10-" }), [416, "bytes */10", ""])
assert.deepEqual(await ask({ range: "bytes=4-6", "if-range": '"old"' }), [200, null, "0123456789"])
