---
title: Terminal (TUI)
description: A keyboard-first Syncthing interface for your terminal and for SSH.
summary:
  Every file with its state, folders, devices, conflicts and all settings,
  without leaving the terminal.
order: 3
availability: Available
statusNote:
  Latest version 0.1.5, for Linux, macOS, Windows, and FreeBSD. The pictures
  show invented data.
sourceUrl: https://github.com/syncshell/syncshell-tui
releaseUrl: https://github.com/syncshell/syncshell-tui/releases
screenshots:
  - src: /media/tui/folders-v0.1.4.png
    alt: Syncshell TUI with a list of folders and the details of one
    caption: Folders
    width: 2180
    height: 1376
  - src: /media/tui/files-v0.1.4.png
    alt: Syncshell TUI file tree with the state of every file
    caption: Files
    width: 2180
    height: 1376
  - src: /media/tui/compare-v0.1.4.png
    alt: Syncshell TUI with a file and its conflict copy side by side
    caption: Conflict review (beta)
    width: 2180
    height: 1376
---

## What it shows

- **Files:** every file with its state, and why one is missing or newer
  elsewhere.
- **Folders and devices:** add, share, pause, and rescan them, with live rates.
- **Conflicts:** compare both versions side by side, or open them in their
  program, and keep one. The other one goes to the trash.
- **Settings:** folders, devices, ignore patterns, versioning, and encrypted
  folders.

It asks before anything is removed or overwritten. It is one small program that
talks to Syncthing directly, on this computer or on a remote one, and it needs
no other part of Syncshell.

## Install

**Arch and Omarchy**, with mise:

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

## Start

```bash
syncshell-tui
```

It finds a local Syncthing by itself. If none has ever run, it offers to start
it. The terminal needs at least 60 columns and 16 rows.

## The keys to know

| Key          | What it does                        |
| ------------ | ----------------------------------- |
| `Tab`        | next view: Files, Folders, Devices  |
| `j` `k`      | down and up                         |
| `l` `h`      | to the details and back             |
| `Enter`      | a folder's files, or its details    |
| `Ctrl-Enter` | open in the file manager or program |
| `a`          | everything the selection can do     |
| `p`          | pause or resume                     |
| `/`          | filter the list or search all files |
| `2` `3`      | notifications and conflicts         |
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

## Good to know

All systems have the same features, except that resolving conflicts and opening
their folder work on Linux only. The TUI uses the colors of your terminal and
follows them when they change, for example with an Omarchy theme. The
[README](https://github.com/syncshell/syncshell-tui#readme) has all options, and
the [project overview](/docs/) lists the other interfaces.
