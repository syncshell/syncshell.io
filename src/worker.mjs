export default {
  fetch(request, env) {
    const url = new URL(request.url)

    if (url.hostname === "syncshell.ai") {
      url.protocol = "https:"
      url.hostname = "syncshell.io"
      url.port = ""

      return Response.redirect(url, 301)
    }

    return env.ASSETS.fetch(request)
  },
}
