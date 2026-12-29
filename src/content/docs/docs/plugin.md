---
title: Quickshell plugins
description:
  Syncthing activity and everyday folder controls in your desktop shell.
summary:
  Follow file activity, manage folders and devices, and open the Web UI from
  your bar. For Quickshell desktops, and for Noctalia and Waybar.
order: 1
statusNote: Stable on Omarchy, in beta on the other shells.
sourceUrl: https://github.com/syncshell/syncshell
releaseUrl: https://github.com/syncshell/syncshell/releases
videos:
  - src: /media/plugin/activity-2026-10.mp4
    poster: /media/plugin/activity-2026-10.webp
    title: File activity
    description: Copy and remove files while the panel follows.
    width: 1920
    height: 1200
  - src: /media/plugin/folders-2026-10.mp4
    poster: /media/plugin/folders-2026-10.webp
    title: Folder controls
    description: Unlink, relink, and forget a folder while its local files stay.
    width: 1920
    height: 1200
  - src: /media/plugin/devices-2026-10.mp4
    poster: /media/plugin/devices-2026-10.webp
    title: Devices and sharing
    description:
      Pause a device, remove it and add it again by its ID, and share folders
      with it.
    width: 1920
    height: 1200
  - src: /media/plugin/colors-2026-10.mp4
    poster: /media/plugin/colors-2026-10.webp
    title: Colors of your desktop
    description: The panel and the Web UI follow the theme of the shell.
    width: 1920
    height: 1200
videosFirst: true
screenshots:
  - src: /media/plugin/webui-modern-dark-2026-12-29.png
    alt:
      The files with their state on the left, the folders with their activity on
      the right
    caption: "Web UI: modern, dark"
    width: 2176
    height: 1360
  - src: /media/plugin/webui-modern-light-2026-12-29.png
    alt: The same page in its light theme
    caption: "Web UI: modern, light"
    width: 2176
    height: 1360
  - src: /media/plugin/webui-syncthing-2026-12-29.png
    alt:
      Syncthing's own Web UI with folders on the left and devices on the right
    caption: "Web UI: Syncthing's own"
    width: 2176
    height: 1360
  - src: /media/plugin/webui-tokyo-night-2026-12-29.png
    alt: The Syncshell Web UI in the colors of Tokyo Night
    caption: "In your colors: Tokyo Night"
    width: 2176
    height: 1360
  - src: /media/plugin/webui-gruvbox-2026-12-29.png
    alt: The Syncshell Web UI in the colors of Gruvbox
    caption: "In your colors: Gruvbox"
    width: 2176
    height: 1360
  - src: /media/plugin/webui-catppuccin-latte-2026-12-29.png
    alt: The Syncshell Web UI in the colors of Catppuccin Latte
    caption: "In your colors: Catppuccin Latte"
    width: 2176
    height: 1360
---

## What it shows

- **Folders:** each one with its state, live while files move.
- **Devices:** who is connected, and what they share.
- **Problems:** errors of folders, and what is out of sync.

Each one uses the controls and colors of its shell, and all of them share one
core, so a status means the same everywhere. On Waybar it is an icon with the
status, without a panel.

## Install

| Shell             | Built on   | Status  |
| ----------------- | ---------- | ------- |
| Omarchy           | Quickshell | Stable  |
| Dux Shell (DMS)   | Quickshell | Beta    |
| Caelestia         | Quickshell | Beta    |
| Illogical Impulse | Quickshell | Beta    |
| Noctalia          | Its own    | Beta    |
| Waybar            | Its own    | Beta    |
| Ambxst, iNiR      | Quickshell | Planned |

**Omarchy**, with one command:

```bash
omarchy plugin add https://github.com/syncshell/syncshell.git --enable
```

Open the panel from the bar and expand **More**. Existing Syncthing
installations are detected. The
[README](https://github.com/syncshell/syncshell#readme) has the details, also
for aarch64 and Apple Silicon.

**The shells in beta**: install the plugin by hand from the
[source](https://github.com/syncshell/syncshell/tree/main/hosts). Every folder
there has its own guide.

## How to use it

- Select a folder card to open its directory.
- Use **+** to add a folder, and choose the devices to share it with.
- **Rescan** looks for changes right now.
- **Unlink** pauses a folder, **Link** resumes it. **Forget** removes it from
  Syncthing. Your files stay where they are.
- **Web UI** opens everything else.

Keys in the panel: `r` rescans all folders, `w` opens the Web UI, `p` starts or
stops Syncthing, `s` opens the settings.

The switch at the top starts and stops Syncthing if it runs as your own user
service. If something else starts it, the panel works all the same, only without
the switch.

## Settings

The gear or `s` opens the settings. Pick an icon in Syncthing's colors or in
those of your theme, and what **Web UI** opens: Syncthing's own page, ours
(called `modern`), or ours in the colors of your desktop. The pictures at the
top show all three.

## Update or remove

For the shells in beta, the guide in their folder tells you how. On Omarchy:

```bash
omarchy plugin update io.github.ilyazar.syncthing
omarchy-restart-shell
```

To remove it, select **Cleanly remove Syncthing plugin** in its settings.
Syncthing, its settings, and your files stay as they are, and you get
Syncthing's own Web UI back.

## Good to know

The panel is for the everyday things. For encrypted sharing, untrusted devices,
and advanced settings there is the [Web UI](/docs/web/).
