---
title: Web UI
description:
  A clearer view of Syncthing files, folders, devices, and conflicts in your
  browser.
summary:
  Every file with its state, folders, devices, notifications, and conflicts, in
  an interface served by Syncthing itself.
order: 2
availability: Available
statusNote:
  For any Syncthing, as a download of its own and included with the plugin. The
  pictures show invented data.
sourceUrl: https://github.com/syncshell/syncshell-webui
releaseUrl: https://github.com/syncshell/syncshell-webui/releases
videos:
  - src: /media/web/demo-2026-12.mp4
    poster: /media/web/demo-2026-12.webp
    title: A look at the Web UI
    description:
      Files with their state, a sync conflict, a new folder, devices, themes,
      and languages. Silent demonstration with invented data.
    width: 1920
    height: 1200
screenshots:
  - src: /media/web/overview-2026-12.png
    alt:
      Syncshell Web UI with the files and their state on the left, and the
      folders with their activity on the right
    caption: Files and folders
    width: 2176
    height: 1360
  - src: /media/web/files-2026-12.png
    alt: The version of a file on this device beside the latest one
    caption: One file, two versions
    width: 1984
    height: 1240
  - src: /media/web/devices-2026-12.png
    alt: This device and two remote ones with their rates and connections
    caption: Devices
    width: 1984
    height: 1240
  - src: /media/web/notifications-2026-12.png
    alt: A new device and an offered folder, each with its actions
    caption: Notifications
    width: 1984
    height: 1240
  - src: /media/web/conflicts-2026-12.png
    alt: Current files beside their conflict copies
    caption: Resolve sync conflicts (beta)
    width: 1984
    height: 1240
---

## Two ways to get it

- **On its own:** download it and add it to any Syncthing, see
  [below](#install-it-on-its-own).
- **With the plugin:** install a [Quickshell plugin](/docs/plugin/) and select
  **Web UI**.

Either way Syncthing itself serves the page and handles the login.

## What it shows

- **Files and folders:** every file with its state, live. Open one to see the
  version here beside the latest one, and which devices have it. The search goes
  through all folders.
- **Devices:** this device and the remote ones, with their rates and
  connections.
- **Notifications:** new devices, offered folders, and messages in one place.
- **Resolve sync conflicts (beta):** current files beside their conflict copies.
  File actions need the optional desktop connection.

It comes in 17 languages, with dark and light themes.

## Install it on its own

Syncthing can use a complete replacement for its interface from its **GUI
override directory**. Download the archive and its checksum from the
[releases](https://github.com/syncshell/syncshell-webui/releases), then:

```bash
sha256sum --check syncshell-webui-v0.1.9.tar.gz.sha256
tar -xzf syncshell-webui-v0.1.9.tar.gz
syncthing paths
bash syncshell-webui-v0.1.9/install.sh /absolute/gui-override-directory
```

`syncthing paths` prints the GUI override directory. Use the same user and
configuration options as for the instance you want to change. If it uses
`STGUIASSETS`, that directory counts instead.

Restart Syncthing once and choose **syncshell-modern** as the GUI theme in its
settings. The address stays the same, and no other web server is needed.

The installer needs Bash. On other systems copy `gui/syncshell-modern/` from the
archive into the GUI override directory. The
[README](https://github.com/syncshell/syncshell-webui#readme) also shows how to
build it from source.

## Update or remove

For a plugin-managed profile, update or remove it through the plugin. For a
standalone installation, run the installer of the new version and reload the
page. To remove it, select Syncthing's default theme first, then remove only the
profile directory you installed. Your synchronization configuration and files
are independent of the GUI assets.

## Local file actions

Open the page through the plugin to enable local file actions. Syncthing must
run on the same desktop, as the same user. Containers, tunnels, relative paths,
and symlinked paths are unsupported for these actions.

File links open the containing directory. Autoresolve only restores a conflict
file's original name when that name is absent; it does not merge contents or
replace an existing file. Reopen through the plugin if its core restarts.
Discovery and rechecks remain available without desktop access.

The current interface is tested against Syncthing v2.1.3. It retains Syncthing
attribution and licenses. For engine behavior, see the
[Syncthing documentation](https://docs.syncthing.net/).
