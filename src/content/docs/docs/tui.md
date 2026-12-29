---
title: Terminal (TUI)
description: A keyboard-first Syncthing interface for your terminal and for SSH.
summary:
  Every file with its state, folders, devices, conflicts and all settings,
  without leaving the terminal.
order: 3
statusNote: For Linux, macOS, Windows, and FreeBSD.
sourceUrl: https://github.com/syncshell/syncshell-tui
releaseUrl: https://github.com/syncshell/syncshell-tui/releases
videos:
  - src: /media/tui/demo-2026-12.mp4
    poster: /media/tui/demo-2026-12.webp
    title: A look at the TUI
    description:
      The file tree, a sync conflict, devices, notifications, and themes.
    width: 1920
    height: 1200
screenshots:
  - src: /media/tui/overview-2026-12.png
    alt: Folders with their state on the left, details of one on the right
    caption: Folders
    width: 1800
    height: 1040
  - src: /media/tui/files-2026-12.png
    alt: The file tree with the state of every file, and four photos arriving
    caption: Files
    width: 1800
    height: 1160
  - src: /media/tui/conflicts-2026-12.png
    alt: A file and its conflict copy with their paths, and what to do with them
    caption: Resolve sync conflicts (beta)
    width: 1800
    height: 1160
  - src: /media/tui/devices-2026-12.png
    alt: Three devices, and why one of them is not connected
    caption: Devices
    width: 1800
    height: 1160
  - src: /media/tui/notifications-2026-12.png
    alt: A new device that can be added or ignored
    caption: Notifications
    width: 1800
    height: 1160
---

## What it shows

- **Files:** every file with its state, and why one is missing or newer
  elsewhere. The search goes through all folders.
- **Folders and devices:** add, share, pause, and rescan them, with live rates.
  If one is offline, you see why.
- **Notifications:** new devices, offered folders, and messages in one place.
- **Resolve sync conflicts (beta):** both versions with their path, size, and
  date. Open them in their program and keep one. The other goes to the trash.
- **Settings:** folders, devices, ignore patterns, versioning, and encrypted
  folders.

It asks before it removes or overwrites anything. Syncthing can run on this
computer or on another one, and you don't need the rest of Syncshell for it.

## Install

**Omarchy, Arch, and any other Linux or macOS**, with
[mise](https://mise.jdx.dev):

```bash
mise use -g github:syncshell/syncshell-tui
```

**Debian and Ubuntu**:

```bash
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://syncshell.github.io/packages/syncshell.asc |
  sudo tee /etc/apt/keyrings/syncshell.asc > /dev/null
echo "deb [signed-by=/etc/apt/keyrings/syncshell.asc] https://syncshell.github.io/packages/deb stable main" |
  sudo tee /etc/apt/sources.list.d/syncshell.list
sudo apt update && sudo apt install syncshell-tui
```

**Fedora**:

```bash
curl -fsSL https://syncshell.github.io/packages/rpm/syncshell.repo |
  sudo tee /etc/yum.repos.d/syncshell.repo
sudo dnf install syncshell-tui
```

**macOS and Linux**, with Homebrew:

```bash
brew install syncshell/tap/syncshell-tui
```

**Windows**, with Scoop:

```powershell
scoop bucket add syncshell https://github.com/syncshell/scoop-bucket
scoop install syncshell-tui
```

Single files for every system, FreeBSD included, are in the
[releases](https://github.com/syncshell/syncshell-tui/releases).

## How to use it

```bash
syncshell-tui
```

It finds a local Syncthing by itself. If none has ever run, it offers to start
it. The terminal needs at least 44 columns and 16 rows.

The keys to know:

| Key          | What it does                        |
| ------------ | ----------------------------------- |
| `1` `2` `3`  | overview, notifications, conflicts  |
| `Tab`        | next view: Files, Folders, Devices  |
| `j` `k`      | down and up                         |
| `l` `h`      | to the details and back             |
| `Enter`      | to the details; there choose        |
| `Ctrl-Enter` | open in the file manager or program |
| `a`          | everything the selection can do     |
| `p`          | pause or resume                     |
| `/`          | filter the list or search all files |
| `Ctrl-P`     | add folders and devices, settings   |
| `?`          | the full list                       |

Arrow keys and the mouse work, too.

## A remote Syncthing

The simplest way is to run it over SSH on the other computer. It can also
connect directly. Keep the API key in a file that only you can read:

```bash
chmod 600 ~/.config/syncthing-api-key
syncshell-tui -endpoint https://host.example:8384 \
  -api-key-file ~/.config/syncthing-api-key
```

## Settings

You don't like the logo at the start, or want other tabs first? Then make a
settings file. It also has the theme, the icons, the mouse, and a read-only
mode. This writes one with every setting explained:

```bash
mkdir -p ~/.config/syncshell
syncshell-tui -default-config > ~/.config/syncshell/tui.toml
```

## Update or remove

With `apt` and `dnf`, updates come with those of the system. Otherwise:

```bash
mise upgrade github:syncshell/syncshell-tui
brew upgrade syncshell-tui
scoop update syncshell-tui
```

To remove it, use the line for how you installed it:

```bash
mise unuse -g github:syncshell/syncshell-tui
sudo apt remove syncshell-tui
sudo dnf remove syncshell-tui
brew uninstall syncshell-tui
scoop uninstall syncshell-tui
```

Your settings stay in `~/.config/syncshell`, delete them if you like. Syncthing
and your files are not touched.

## Good to know

All systems have the same features, except that resolving conflicts works on
Linux only. The TUI uses the colors of your terminal and follows them when they
change, for example with an Omarchy theme. The
[README](https://github.com/syncshell/syncshell-tui#readme) has all options, and
the [project overview](/docs/) lists the other interfaces.
