---
title: Quickshell plugins, keys and settings
description: Every key, every color and every setting.
sourceUrl: https://github.com/syncshell/syncshell
releaseUrl: https://github.com/syncshell/syncshell/releases
---

## Keybindings

Also shown in the panel footer. Which programs `t` and `g` open is set in the
settings, on Omarchy under `[apps]`.

| Key     | Action                    |
| ------- | ------------------------- |
| `r`     | rescan all folders        |
| `w`     | open the Web UI           |
| `t`     | open the TUI              |
| `g`     | open the GUI              |
| `p`     | start or stop the service |
| `s`     | open plugin settings      |
| `q/esc` | close the panel           |

## Manage folders and devices from the panel

- The **link/unlink icon** resumes or pauses a folder without changing its path
  or sharing.
- **FORGET** removes an unlinked folder's configuration, keeping its files.
- **+** adds a local folder with a generated Folder ID. Missing directories
  require confirmation; overlapping paths are rejected. Select devices to share
  with, or leave it local only.
- Under **Folders**, use the **share icon** to choose the selected folder's
  devices.
- Under **Devices**, use the **folder icon** to review or remove existing
  shares.

Incoming unencrypted folder offers can fill in the setup form for you. Shared
folders need the same Folder ID on every device, so accept an offer rather than
generate a new ID. For encrypted sharing, untrusted devices, or more advanced
options, use the Web UI. See Syncthing's
[folder guide](https://docs.syncthing.net/intro/gui.html) for more on setting up
shared folders.

## File activity

The colors tell you what happens to a file:

- **Blue:** it is syncing, or it was added.
- **Red:** it was deleted.
- **Green:** another device is downloading it from this one.

A file you rename or move shows up as deleted and added, because Syncthing
reports it that way.

## Settings

The gear or `s` opens the settings. Pick an icon in Syncthing's colors or in
those of your theme, and what **Web UI** opens: Syncthing's own page, ours
(called `modern`), or ours in the colors of your desktop. There are
[more flavors](/docs/web/comparison/#flavors).

### Settings on Omarchy

Settings opens `~/.config/omarchy/ilyazar.syncthing/settings.toml` in your
editor. Saves are validated; invalid edits show an error and leave the session's
last valid settings active.

Older settings offer **Auto-port**, **Manual port** and **Cancel**. Auto-port
previews the migration to schema `2`, preserves valid preferences and comments,
and keeps an exact backup beside the original. Unrecognized or invalid settings
need manual correction.

- `style.icon_style = "themed"` follows the bar foreground. Use `"branded"` for
  the classic Syncthing icon.
- `style.web_ui_theme = "default"` uses Syncthing's own Web UI.
- `style.web_ui_theme = "modern"` uses the bundled Syncshell Web UI.
- `style.web_ui_theme = "omarchy"` applies the Omarchy palette to that same UI.
  This is the default.

Omarchy theme changes apply live. Reload the page when switching Web UI
profiles; `modern` keeps its own appearance.
