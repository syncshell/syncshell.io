---
title: Desktop (GUI)
description: A small desktop application for working with Syncthing.
summary:
  Folders, devices, files and conflicts in a window of their own, with the state
  of every file.
order: 4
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

The app talks to the Syncthing you already have. On Omarchy, its colors follow
your theme. For everything else it opens the [Web UI](/docs/web/).

## Install

**Debian and Ubuntu**, from Debian 13 and Ubuntu 24.04 on:

```bash
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://syncshell.github.io/packages/syncshell.asc |
  sudo tee /etc/apt/keyrings/syncshell.asc > /dev/null
echo "deb [signed-by=/etc/apt/keyrings/syncshell.asc] https://syncshell.github.io/packages/deb stable main" |
  sudo tee /etc/apt/sources.list.d/syncshell.list
sudo apt update && sudo apt install syncshell-gui
```

**Omarchy, Arch, Fedora, and openSUSE** need WebKitGTK first:

```bash
omarchy pkg add webkitgtk-6.0            # Omarchy
sudo pacman -S webkitgtk-6.0             # Arch
sudo dnf install webkitgtk6.0            # Fedora
sudo zypper install libwebkitgtk-6_0-4   # openSUSE
```

Then get the app with [mise](https://mise.jdx.dev), which Omarchy brings along:

```bash
mise use -g github:syncshell/syncshell-gui
```

**macOS**:

```bash
url=https://github.com/syncshell/syncshell-gui/releases/latest/download
curl -fL "$url/syncshell-gui-macos-$(uname -m)" -o syncshell-gui
chmod +x syncshell-gui && ./syncshell-gui
```

**Windows**: download `syncshell-gui-windows-x86_64.exe` from the
[latest release](https://github.com/syncshell/syncshell-gui/releases/latest) and
start it.

It finds your Syncthing by itself. If none has ever run, it offers to start it.
The [README](https://github.com/syncshell/syncshell-gui#install) also shows how
to install the single file by hand.

## How to use it

Select a folder for its details. Its name or a double click leads to its files,
and `Ctrl` with a click opens it in your file browser.

It also works without a mouse, with arrows or with the keys of Neovim:

| Key             | What it does                       |
| --------------- | ---------------------------------- |
| `h` `j` `k` `l` | move                               |
| `Return`        | open, with `Ctrl` in the file app  |
| `/`             | search on this page                |
| `Ctrl+K`        | search files, folders, and devices |
| `Ctrl+1` to `6` | the pages                          |
| `Ctrl+B`        | hide or show the sidebar           |
| `?`             | the full list                      |

## Settings

The menu at the top left opens the settings of Syncthing and of the app: the
language, and what **Open TUI** and **Open Web UI** open.

**Open TUI** and **Open Web UI** are not tied to Syncshell. Choose any terminal
application, or any Web UI that your Syncthing serves, including your own. See
the
[README](https://github.com/syncshell/syncshell-gui#bring-your-own-tui-or-web-ui).

## Update or remove

On Debian and Ubuntu, `apt` keeps it up to date and removes it. With mise:

```bash
mise upgrade github:syncshell/syncshell-gui
mise unuse -g github:syncshell/syncshell-gui
```

On macOS and Windows, download the new version over the old one. To remove the
app, delete the file and the directory `syncshell-gui` in your configuration
directory. Syncthing and your files are not touched.

## Good to know

The app is not signed by Apple or Microsoft. Windows warns before the first
start, and macOS refuses it if you download it with a browser instead of `curl`.

It speaks 17 languages. `syncshell-gui -read-only` starts it without the right
to change anything, to look around first.
