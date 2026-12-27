---
title: Desktop (GUI)
description: A small desktop application for working with Syncthing.
summary:
  Folders, devices, files and conflicts in a window of their own, with the state
  of every file.
order: 4
availability: Beta
statusNote:
  In beta, for Linux, macOS, and Windows. The pictures show invented data in the
  Nord theme.
sourceUrl: https://github.com/syncshell/syncshell-gui
releaseUrl: https://github.com/syncshell/syncshell-gui/releases
screenshots:
  - src: /media/desktop/file-tree.png
    alt:
      Syncshell Desktop file tree with the local and the global version of a
      file
    caption: File Tree
    width: 1200
    height: 760
  - src: /media/desktop/folders.png
    alt: Syncshell Desktop list of folders and the details of one
    caption: Folders
    width: 1200
    height: 760
  - src: /media/desktop/devices.png
    alt: Syncshell Desktop list of devices and the folders shared with one
    caption: Devices
    width: 1200
    height: 760
  - src: /media/desktop/activity.png
    alt: Syncshell Desktop with a running download and recent changes
    caption: Activity
    width: 1200
    height: 760
  - src: /media/desktop/conflicts.png
    alt: Syncshell Desktop with two files that have conflict copies
    caption: Conflicts
    width: 1200
    height: 760
  - src: /media/desktop/notifications.png
    alt:
      Syncshell Desktop with a device that wants to connect, an offered folder,
      and an error
    caption: Notifications
    width: 1200
    height: 760
---

## What it shows

- **File Tree:** what is in sync, down to the single file. Hover over a dot to
  read what it means.
- **Folders and devices:** add, share, pause, and remove them.
- **Activity:** running downloads and the latest changes.
- **Conflicts:** conflict copies in all folders.
- **Notifications:** devices that want to connect, offered folders, and errors.

It can be used without a mouse, with arrows or with the keys of Neovim. Press
`?` in the app for the list.

The app uses your existing Syncthing instance and says and does the same as the
other interfaces. On Omarchy, its colors follow the active theme. It opens the
[Web UI](/docs/web/) for everything else.

## Get it

The app is a single file for Linux, macOS, or Windows. It needs an existing
Syncthing on the same computer and, on Linux, WebKitGTK 6. The
[README](https://github.com/syncshell/syncshell-gui#install) shows how to
install and remove it.

## Bring your own TUI or Web UI

**Open TUI** and **Open Web UI** are not tied to Syncshell. Choose any terminal
application, or any Web UI that your Syncthing serves, including your own. See
the
[README](https://github.com/syncshell/syncshell-gui#bring-your-own-tui-or-web-ui).

## Where it stands

Every release is started on six Linux systems, macOS, and Windows beside a real
Syncthing. Only Linux on x86_64 is in daily use so far. The
[project overview](/docs/) lists all interfaces.
