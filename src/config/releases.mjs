const tags = new Map()

// releases/latest redirects to the newest tag, which needs no API token
async function readLatestTag(releaseUrl) {
  const response = await fetch(`${releaseUrl}/latest`, { method: "HEAD", redirect: "manual" })
  const tag = response.headers.get("location")?.split("/releases/tag/")[1]
  if (!tag) throw new Error(`No latest release found at ${releaseUrl}`)
  return tag
}

export function latestVersion(releaseUrl) {
  if (!tags.has(releaseUrl)) tags.set(releaseUrl, readLatestTag(releaseUrl))
  return tags.get(releaseUrl)
}
