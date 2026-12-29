---
title: Web UI
description: Your files, folders, devices, and conflicts in the browser.
summary:
  Every file with its state, folders, devices, notifications, and conflicts, in
  an interface served by Syncthing itself.
order: 2
statusNote:
  Works with any Syncthing. Comes with the plugin, or as its own download.
sourceUrl: https://github.com/syncshell/syncshell-webui
releaseUrl: https://github.com/syncshell/syncshell-webui/releases
videos:
  - src: /media/web/demo-2026-12-29.mp4
    poster: /media/web/demo-2026-12-29.webp
    title: A look at the Web UI
    description:
      Files with their state, a sync conflict, a new folder, devices, themes,
      and languages.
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
flavors:
  text:
    One Web UI in many looks. It has its own, called modern, in light and dark.
    Opened through the plugin, it also takes the colors of your desktop. The
    third picture is Syncthing's own page for comparison.
  images:
    - src: /media/web/flavor-modern-light-2026-12-29.png
      alt: The Syncshell Web UI in its own light look
      caption: "Modern, light"
      width: 2176
      height: 1360
    - src: /media/web/flavor-modern-dark-2026-12-29.png
      alt: The Syncshell Web UI in its own dark look
      caption: "Modern, dark"
      width: 2176
      height: 1360
    - src: /media/web/flavor-syncthing-2026-12-29.png
      alt:
        Syncthing's own Web UI with folders on the left and devices on the right
      caption: "Syncthing's own"
      width: 2176
      height: 1360
    - src: /media/web/flavor-nord-2026-12-29.png
      alt: The Syncshell Web UI in the colors of Nord
      caption: "Nord"
      width: 2176
      height: 1360
    - src: /media/web/flavor-tokyo-night-2026-12-29.png
      alt: The Syncshell Web UI in the colors of Tokyo Night
      caption: "Tokyo Night"
      width: 2176
      height: 1360
    - src: /media/web/flavor-gruvbox-2026-12-29.png
      alt: The Syncshell Web UI in the colors of Gruvbox
      caption: "Gruvbox"
      width: 2176
      height: 1360
    - src: /media/web/flavor-catppuccin-latte-2026-12-29.png
      alt: The Syncshell Web UI in the colors of Catppuccin Latte
      caption: "Catppuccin Latte"
      width: 2176
      height: 1360
    - src: /media/web/flavor-rose-pine-2026-12-29.png
      alt: The Syncshell Web UI in the colors of Rose Pine
      caption: "Rose Pine"
      width: 2176
      height: 1360
    - src: /media/web/flavor-flexoki-light-2026-12-29.png
      alt: The Syncshell Web UI in the colors of Flexoki Light
      caption: "Flexoki Light"
      width: 2176
      height: 1360
---

## What it shows

- **Files and folders:** every file with its state, live. Open one to see the
  version here beside the latest one, and which devices have it. The search goes
  through all folders.
- **Devices:** this device and the remote ones, with their rates and
  connections.
- **Notifications:** new devices, offered folders, and messages in one place.
- **Resolve sync conflicts (beta):** current files beside their conflict copies.
  Open it through the plugin to act on them.

## Install

**With the plugin**: install a [Quickshell plugin](/docs/plugin/) and select
**Web UI**.

**On its own**, with any Syncthing: Syncthing can load another interface from
its **GUI override directory**. Download the archive and its checksum from the
[releases](https://github.com/syncshell/syncshell-webui/releases), then:

```bash
sha256sum --check syncshell-webui-{latest:syncshell-webui}.tar.gz.sha256
tar -xzf syncshell-webui-{latest:syncshell-webui}.tar.gz
syncthing paths
bash syncshell-webui-{latest:syncshell-webui}/install.sh /absolute/gui-override-directory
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

Either way Syncthing itself serves the page and handles the login.

## How to use it

Open the usual address of Syncthing, normally `http://127.0.0.1:8384/`.

A web page cannot touch the files on your computer. Open it through the plugin,
and it can: a click on a file then opens its directory, and conflicts can be
resolved right there. Syncthing has to run on the same computer, as the same
user. It does not work in containers, through tunnels, or with symlinked paths.

**Autoresolve** gives a conflict copy its original name back if that name is
free. It never merges and never overwrites a file.

If the buttons stop working, open the page through the plugin again. Without the
plugin you still see every conflict.

## Update or remove

If it came with the plugin, the plugin updates and removes it. If you installed
it yourself, run the installer of the new version and reload the page. To remove
it, switch back to Syncthing's default theme first, then delete the directory
you installed. Your folders, devices, and files are not touched.

## Good to know

It comes in 17 languages, with dark and light themes. Tested with Syncthing
2.1.3.
