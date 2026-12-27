---
title: Overview
description: One Syncthing. Focused interfaces for the places you work.
---

Syncshell is a small family of interfaces around
[Syncthing](https://syncthing.net/). Start with the plugin for quick controls in
your desktop shell, the Web UI for a fuller view of folders and devices, or the
TUI if you live in a terminal. A desktop application is in beta.

## The idea

Syncthing keeps your files in sync. Syncshell makes its activity easier to
understand and its everyday controls easier to reach.

- **One engine.** Each interface works with your existing Syncthing instance.
- **Independent interfaces.** Each one installs on its own. None needs another.
- **Consistent actions.** Status and controls should mean the same thing in the
  shell, browser, terminal, and desktop application.

## Find your interface

| Interface                     | For                          | Status    | Latest |
| ----------------------------- | ---------------------------- | --------- | ------ |
| [Shell plugin](/docs/plugin/) | Activity and quick controls  | Available | 0.2.5  |
| [Web UI](/docs/web/)          | Folder and device management | Available | 0.1.4  |
| [Terminal](/docs/tui/)        | Keyboard workflows and SSH   | Available | 0.1.3  |
| [Desktop](/docs/desktop/)     | A window of its own          | Beta      | 0.1.3  |

The plugin is stable on Omarchy and in beta on Dux Shell (DMS), Illogical
Impulse, Caelestia, Noctalia, and Waybar. It brings the Web UI along, which is
also available as a download of its own.

## What comes next

Stable plugin versions for the five shells in beta, and the desktop application
out of beta. There are no dates. New versions appear on
[GitHub](https://github.com/syncshell).

## Built around Syncthing

The plugin is an independent project, and the browser interface builds on
Syncthing's GUI. Syncthing remains responsible for synchronization, device
connections, and your files. Use the
[Syncthing documentation](https://docs.syncthing.net/) for synchronization
concepts and troubleshooting the engine itself.

For Syncshell questions, bug reports, and contributions, visit
[GitHub](https://github.com/syncshell/syncshell).
