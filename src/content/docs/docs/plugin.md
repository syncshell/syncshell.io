---
title: Quickshell plugins
description:
  Syncthing activity and everyday folder controls in your desktop shell.
summary:
  Follow file activity, manage folders and devices, and open the Web UI from
  your bar. For Quickshell desktops, and for Noctalia and Waybar.
order: 1
availability: Available
statusNote:
  Stable on Omarchy, in beta on the other shells. The videos were recorded on
  Omarchy in October 2026.
sourceUrl: https://github.com/syncshell/syncshell
releaseUrl: https://github.com/syncshell/syncshell/releases
videos:
  - src: /media/plugin/activity-2026-10.mp4
    poster: /media/plugin/activity-2026-10.webp
    title: File activity
    description:
      Copy and remove files while the panel follows. Silent demonstration.
    width: 1920
    height: 1200
  - src: /media/plugin/folders-2026-10.mp4
    poster: /media/plugin/folders-2026-10.webp
    title: Folder controls
    description:
      Unlink, relink, and forget a folder while its local files stay. Silent
      demonstration.
    width: 1920
    height: 1200
  - src: /media/plugin/devices-2026-10.mp4
    poster: /media/plugin/devices-2026-10.webp
    title: Devices and sharing
    description:
      Pause a device, remove it and add it again by its ID, and share folders
      with it. Silent demonstration.
    width: 1920
    height: 1200
  - src: /media/plugin/colors-2026-10.mp4
    poster: /media/plugin/colors-2026-10.webp
    title: Colors of your desktop
    description:
      The panel and the Web UI follow the theme of the shell. Silent
      demonstration.
    width: 1920
    height: 1200
---

## Your shell

| Shell             | Built on   | Status  |
| ----------------- | ---------- | ------- |
| Omarchy           | Quickshell | Stable  |
| Dux Shell (DMS)   | Quickshell | Beta    |
| Caelestia         | Quickshell | Beta    |
| Illogical Impulse | Quickshell | Beta    |
| Noctalia          | Its own    | Beta    |
| Waybar            | Its own    | Beta    |
| Ambxst, iNiR      | Quickshell | Planned |

Each one uses the controls and colors of its shell, and all of them share one
core, so a status means the same everywhere. On Waybar it is an icon with the
status, without a panel.

## Install

If your shell is in beta, install its plugin by hand from the
[source](https://github.com/syncshell/syncshell/tree/main/hosts). Every folder
there has its own guide.

On Omarchy one command is enough:

```bash
omarchy plugin add https://github.com/syncshell/syncshell.git --enable
```

Open the panel from the bar and expand **More**. Existing Syncthing
installations are detected. The
[README](https://github.com/syncshell/syncshell#readme) has the details, also
for aarch64 and Apple Silicon.

## Everyday controls

- Select a folder card to open its directory.
- Use **+** to configure an existing directory, and choose devices to share it
  with. Accept an incoming folder offer to preserve its Folder ID.
- Select **Rescan** to ask Syncthing to scan for local changes.
- **Unlink** pauses a folder; **Link** resumes it. **Forget** removes the
  folder's Syncthing configuration while keeping its local files.
- Open **Web UI** for advanced folder and device options.

The service toggle controls a verified user-service instance. An externally
managed Syncthing instance may work through its API without exposing service
controls. Pause/resume and rescan operate on the selected instance.

## Appearance

Open settings with the gear or `s`. The plugins support branded or themed icons,
Syncthing's default GUI, the Modern Web UI, and the same Web UI in the colors of
your shell.

## Update or remove

In a beta, update and remove the plugin the way its guide describes.

On Omarchy:

```bash
omarchy plugin update io.github.ilyazar.syncthing
omarchy-restart-shell
```

Restart the shell after updating so its panel and bundled core load together. To
remove the plugin, select **Cleanly remove Syncthing plugin** in its settings.
That restores Syncthing's default Web UI and leaves Syncthing itself, its
configuration, and synchronized files in place.

## Limits

The panel covers routine local folder operations. Use the Web UI for encrypted
sharing, untrusted devices, and advanced settings. A plugin runs under your
desktop user and uses that user's permissions. Local browser file actions have
the additional restrictions described in the [Web UI guide](/docs/web/).
