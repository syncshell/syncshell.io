import sitemap from "@astrojs/sitemap"
import starlight from "@astrojs/starlight"
import { defineConfig } from "astro/config"
import { latestInCode } from "./src/config/latest-in-code.mjs"
import { SITE } from "./src/config/site.mjs"

export default defineConfig({
  site: SITE.origin,
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  integrations: [
    sitemap(),
    starlight({
      title: SITE.name,
      description: SITE.description,
      favicon: "/favicon.svg",
      pagefind: true,
      lastUpdated: false,
      pagination: false,
      tableOfContents: false,
      credits: false,
      expressiveCode: { plugins: [latestInCode] },
      customCss: ["./src/styles/global.css"],
      components: {
        Head: "./src/components/starlight/DocsHead.astro",
        Header: "./src/components/starlight/DocsHeader.astro",
        MarkdownContent: "./src/components/starlight/MarkdownContent.astro",
        PageTitle: "./src/components/starlight/PageTitle.astro",
        Sidebar: "./src/components/starlight/DocsSidebar.astro",
        ThemeProvider: "./src/components/starlight/ThemeProvider.astro",
        ThemeSelect: "./src/components/starlight/ThemeSelect.astro",
      },
      sidebar: [
        { label: "Overview", slug: "docs" },
        {
          label: "Interfaces",
          items: [
            {
              label: "Quickshell plugins",
              collapsed: true,
              items: [
                { label: "Overview", slug: "docs/plugin" },
                { label: "Keys and settings", slug: "docs/plugin/reference" },
                { label: "Roadmap and releases", slug: "docs/plugin/releases" },
              ],
            },
            {
              label: "Web UI",
              collapsed: true,
              items: [
                { label: "Overview", slug: "docs/web" },
                { label: "Comparison", slug: "docs/web/comparison" },
              ],
            },
            {
              label: "Terminal (TUI)",
              collapsed: true,
              items: [
                { label: "Overview", slug: "docs/tui" },
                { label: "Keys and options", slug: "docs/tui/reference" },
                { label: "Comparison", slug: "docs/tui/comparison" },
              ],
            },
            { label: "Desktop (GUI)", slug: "docs/desktop" },
          ],
        },
      ],
    }),
  ],
})
