---
title: Overview
description: One Syncthing. Focused interfaces for the places you work.
---

Syncshell is a small family of interfaces around
[Syncthing](https://syncthing.net/). Start with a plugin for quick controls in
your desktop shell, or the Web UI for a fuller view of files, folders, and
devices. If you live in a terminal, there is a TUI. A desktop application is in
beta.

## The idea

Syncthing keeps your files in sync. Syncshell makes its activity easier to
understand and its everyday controls easier to reach.

- **One engine.** Each interface works with your existing Syncthing instance.
- **Independent interfaces.** Each one installs on its own. None needs another.
- **Consistent actions.** Status and controls should mean the same thing in the
  shell, browser, terminal, and desktop application.

## Find your interface

| Interface                           | For                          | Status    |
| ----------------------------------- | ---------------------------- | --------- |
| [Quickshell plugins](/docs/plugin/) | Activity and quick controls  | Available |
| [Web UI](/docs/web/)                | Folder and device management | Available |
| [Terminal](/docs/tui/)              | Keyboard workflows and SSH   | Available |
| [Desktop](/docs/desktop/)           | A window of its own          | Beta      |

The plugins are for Quickshell desktops such as Omarchy, Dux Shell (DMS),
Caelestia, and Illogical Impulse, and for Noctalia and Waybar.
[See the status of each one](/docs/plugin/#your-shell). They bring the Web UI
along, which is also a download of its own for any Syncthing.

## What comes next

Stable plugins for the shells in beta, and the desktop application out of beta.
New versions appear on [GitHub](https://github.com/syncshell).

## Built around Syncthing

Syncshell is an independent project, and the browser interface builds on
Syncthing's GUI. Syncthing remains responsible for synchronization, device
connections, and your files. Use the
[Syncthing documentation](https://docs.syncthing.net/) for synchronization
concepts and troubleshooting the engine itself.

For Syncshell questions, bug reports, and contributions, visit
[GitHub](https://github.com/syncshell/syncshell).
