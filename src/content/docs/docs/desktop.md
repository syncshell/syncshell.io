---
title: Desktop (GUI)
description: A small desktop application for working with Syncthing.
summary:
  Folders, devices, files and conflicts in a window of their own, with the state
  of every file.
order: 4
availability: Available
statusNote: For Linux, macOS, and Windows.
sourceUrl: https://github.com/syncshell/syncshell-gui
releaseUrl: https://github.com/syncshell/syncshell-gui/releases
videos:
  - src: /media/desktop/demo-2026-12-29.mp4
    poster: /media/desktop/demo-2026-12-29.webp
    title: A look at the desktop app
    description:
      Files with their state, a download, a conflict copy, a new folder,
      settings, themes, and languages.
    width: 1920
    height: 1200
screenshots:
  - src: /media/desktop/file-tree-2026-12-29.png
    alt: File tree with the local and the global version of a file
    caption: File Tree
    width: 1200
    height: 760
  - src: /media/desktop/folders-2026-12-29.png
    alt: List of folders and the details of one
    caption: Folders
    width: 1200
    height: 760
  - src: /media/desktop/devices-2026-12-29.png
    alt: List of devices and the folders shared with one
    caption: Devices
    width: 1200
    height: 760
  - src: /media/desktop/activity-light-2026-12-29.png
    alt: A running download and recent changes
    caption: Activity
    width: 1184
    height: 751
  - src: /media/desktop/conflicts-light-2026-12-29.png
    alt: Two files that have conflict copies
    caption: Conflicts
    width: 1184
    height: 751
  - src: /media/desktop/notifications-light-2026-12-29.png
    alt: A device that wants to connect, an offered folder, and an error
    caption: Notifications
    width: 1184
    height: 751
---

## What it shows

- **File Tree:** what is in sync, down to the single file. Hover over a dot to
  read what it means.
- **Folders and devices:** add, share, pause, and remove them.
- **Activity:** running downloads and the latest changes.
- **Conflicts:** conflict copies in all folders.
- **Notifications:** devices that want to connect, offered folders, and errors.

It can be used without a mouse, with arrows or with the keys of Neovim. Press
`?` in the app for the list. It speaks 17 languages.

The app talks to the Syncthing you already have. On Omarchy, its colors follow
your theme. For everything else it opens the [Web UI](/docs/web/).

## Get it

The app is a single file for Linux, macOS, or Windows. It needs an existing
Syncthing on the same computer and, on Linux, WebKitGTK. On Debian and Ubuntu,
`apt` installs it and keeps it up to date. The
[README](https://github.com/syncshell/syncshell-gui#install) shows how to
install and remove it.

## Bring your own TUI or Web UI

**Open TUI** and **Open Web UI** are not tied to Syncshell. Choose any terminal
application, or any Web UI that your Syncthing serves, including your own. See
the
[README](https://github.com/syncshell/syncshell-gui#bring-your-own-tui-or-web-ui).
