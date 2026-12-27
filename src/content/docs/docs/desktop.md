---
title: Desktop (GUI)
description: A small desktop application for working with Syncthing.
summary:
  Folders, devices, files and conflicts in a window of their own, with the state
  of every file.
order: 4
availability: Beta
statusNote:
  In beta and without a release yet. The pictures show the development version
  with invented data, in the Nord theme.
screenshots:
  - src: /media/desktop/file-tree.png
    alt: Syncshell GUI file tree with the local and the global version of a file
    caption: File Tree
    width: 1200
    height: 760
  - src: /media/desktop/folders.png
    alt: Syncshell GUI list of folders and the details of one
    caption: Folders
    width: 1200
    height: 760
  - src: /media/desktop/devices.png
    alt: Syncshell GUI list of devices and the folders shared with one
    caption: Devices
    width: 1200
    height: 760
  - src: /media/desktop/activity.png
    alt: Syncshell GUI with a running download and recent changes
    caption: Activity
    width: 1200
    height: 760
  - src: /media/desktop/conflicts.png
    alt: Syncshell GUI with two files that have conflict copies
    caption: Conflicts
    width: 1200
    height: 760
  - src: /media/desktop/notifications.png
    alt:
      Syncshell GUI with a device that wants to connect, an offered folder, and
      an error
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

## Where it stands

The app is developed and tested on Linux. Builds for Windows and macOS exist,
but nobody has tried them on a real machine yet. There is no download or release
date yet.

Until then, the [Omarchy plugin](/docs/plugin/) and its [Web UI](/docs/web/) are
ready to use. The [project overview](/docs/) lists all interfaces.
