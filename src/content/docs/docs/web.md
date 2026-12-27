---
title: Web UI
description:
  A clearer view of Syncthing folders, devices, notifications, and conflicts.
summary:
  Manage folders and devices in a redesigned interface served by Syncthing
  itself.
order: 2
availability: Available
statusNote:
  Latest version 0.1.4, as a download of its own and included with the plugin.
  The pictures show invented data in the Nord theme.
sourceUrl: https://github.com/syncshell/syncshell-webui
releaseUrl: https://github.com/syncshell/syncshell-webui/releases
screenshots:
  - src: /media/web/overview-v0.1.4.png
    alt:
      Syncshell Web UI with three folders, the details of this device, and two
      remote devices
    caption: Folders and devices
    width: 1920
    height: 1170
  - src: /media/web/notifications-v0.1.4.png
    alt:
      Syncshell Web UI notifications with an offered folder and a hint to set a
      password
    caption: Notifications
    width: 1920
    height: 1170
  - src: /media/web/conflicts-v0.1.4.png
    alt:
      Syncshell Web UI conflict review with current files and their conflict
      copies
    caption: Conflict review (beta)
    width: 1920
    height: 1170
---

## Two ways to get it

- **With the plugin:** install the [shell plugin](/docs/plugin/) and select
  **Web UI**. The Omarchy profile follows your desktop colors.
- **On its own:** download it and add it to any Syncthing, see
  [below](#install-it-on-its-own).

Either way Syncthing itself serves the page and handles the login.

## What it shows

- **Overview:** folders and devices, with current activity separated from
  configuration and identification details.
- **Notifications:** messages and pending actions in one place.
- **Conflict review (beta):** discover conflict files in Syncthing's index and
  recheck folders. File actions need the optional desktop connection.

## Install it on its own

Syncthing can use a complete replacement for its interface from its **GUI
override directory**. Download the archive and its checksum from the
[releases](https://github.com/syncshell/syncshell-webui/releases), then:

```bash
sha256sum --check syncshell-webui-v0.1.4.tar.gz.sha256
tar -xzf syncshell-webui-v0.1.4.tar.gz
syncthing paths
bash syncshell-webui-v0.1.4/install.sh /absolute/gui-override-directory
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
