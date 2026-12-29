# Syncshell

Interfaces for controlling Syncthing from the shell, browser, terminal, and
desktop.

**[Visit syncshell.io](https://syncshell.io)** ·
[Documentation](https://syncshell.io/docs/) ·
[Application source](https://github.com/syncshell/syncshell)

- [Quickshell plugins](https://syncshell.io/docs/plugin/): activity and quick
  controls in the bar of your desktop shell. Also for Noctalia and Waybar.
- [Web UI](https://syncshell.io/docs/web/): folder and device management.
  Available on its own and with the plugin.
- [Terminal](https://syncshell.io/docs/tui/): keyboard workflows and SSH.
  Available.
- [Desktop](https://syncshell.io/docs/desktop/): a small desktop application.
  Available.

Syncthing remains responsible for synchronizing your files. See the
[interface guides](https://syncshell.io/docs/) for installation, current
availability, and limitations.

This repository contains the **website and documentation**. Report application
bugs in the
[Syncshell application repository](https://github.com/syncshell/syncshell/issues).
Website corrections and contributions are welcome here.

## Working on the website

The site uses Astro and Starlight. Documentation is Markdown in
`src/content/docs/docs/`; the landing page is `src/pages/index.astro`. Reusable
components live in `src/components/`, and the shared theme lives in
`src/styles/`.

```bash
npm ci
npm run dev
```

Open `http://localhost:4321`. Run `npm run verify` before submitting changes.
Updates to `main` are checked and automatically deployed.

## Branding

The site vendors the generated web and social exports from the local Syncshell
brand release `2.2.0`. Its canonical sources live in `../assets/`; the website
keeps copies so independent clones and CI builds do not depend on a sibling
checkout.

The mixed-case `Syncshell` header remains live HTML text. `Sync` uses the main
foreground, while `shell` and the second file use the exact brand blue `#0891d1`
on every background.

Presentation adapted from Omarchy QOL. See the
[product media attribution](public/media/ATTRIBUTION.md) for source credits.
