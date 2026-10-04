import assert from "node:assert/strict"
import worker from "../src/worker.mjs"

const redirect = await worker.fetch(new Request("https://syncshell.ai/docs/?from=test"), {
  ASSETS: {
    fetch() {
      throw new Error("redirect requests must not reach the asset worker")
    },
  },
})

assert.equal(redirect.status, 301)
assert.equal(redirect.headers.get("location"), "https://syncshell.io/docs/?from=test")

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
