import { SITE } from "./site.mjs"
import { latestVersion } from "./releases.mjs"

// {latest:syncshell-webui} in a code block becomes the version of its newest
// release, so that no command asks for an old one.
export const latestInCode = {
  name: "latest-in-code",
  hooks: {
    async preprocessCode({ codeBlock }) {
      for (const line of codeBlock.getLines()) {
        const matches = [...line.text.matchAll(/\{latest:([\w-]+)\}/g)]
        // from the end, so that the earlier positions stay right
        for (const match of matches.reverse()) {
          const version = await latestVersion(`${SITE.source}/${match[1]}/releases`)
          line.editText(match.index, match.index + match[0].length, version)
        }
      }
    },
  },
}
