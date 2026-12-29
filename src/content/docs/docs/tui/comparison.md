---
title: Terminal (TUI), comparison
description: Next to the other terminal interfaces for Syncthing.
sourceUrl: https://github.com/syncshell/syncshell-tui
releaseUrl: https://github.com/syncshell/syncshell-tui/releases
---

As of 28 December 2026, checked in the code of each program:
[syncthingtui](https://github.com/Evidlo/syncthingtui) 1.0.3,
[stui](https://github.com/corcoran/stui) 0.16.3 and
[synctui](https://github.com/hertelukas/synctui) at `579b43d`. If something is
wrong or outdated, please
[open an issue](https://github.com/syncshell/syncshell-tui/issues).

|                                      | Syncshell  | syncthingtui | stui    | synctui    |
| ------------------------------------ | ---------- | ------------ | ------- | ---------- |
| Language                             | Go         | Go           | Rust    | Rust       |
| Framework                            | Bubble Tea | Bubble Tea   | Ratatui | Ratatui    |
| License                              | MIT        | GPL-3.0      | MIT     | Apache/MIT |
| **Every day**                        |            |              |         |            |
| Folders and devices, live            | ✅         | ✅           | 🟡 1    | 🟡 2       |
| Pause, resume and rescan             | ✅         | ✅           | 🟡 1    | ❌         |
| Out of sync files                    | ✅         | ❌           | ✅      | ❌         |
| Failed files with the reason         | ✅         | ❌           | ❌      | ❌         |
| Mouse                                | ✅         | ❌           | ❌      | ❌         |
| **Files and conflicts**              |            |              |         |            |
| Browse and search all files          | ✅         | ❌           | ✅      | ❌         |
| Resolve sync conflicts (beta)        | ✅         | ❌           | ❌      | ❌         |
| Restore old versions                 | ✅         | ❌           | ✅      | ❌         |
| Preview files and images             | ❌         | ❌           | ✅      | ❌         |
| Choose the sort order                | ❌         | ❌           | ✅      | ❌         |
| **Set up and configuration**         |            |              |         |            |
| Finds Syncthing by itself            | ✅         | ✅           | ❌      | ❌         |
| Add folders and devices              | ✅         | ✅           | ❌      | 🟡 3       |
| All folder and device settings       | ✅         | 🟡           | 🟡      | 🟡         |
| Syncthing's own settings             | ✅         | ✅           | ❌      | ❌         |
| Encrypted folders                    | ✅         | ❌           | ❌      | ❌         |
| Device ID as a QR code               | ✅         | ✅           | ❌      | ✅         |
| **Safety and verification**          |            |              |         |            |
| Saves only changed fields            | ✅         | ❌           | ❌      | —          |
| Confirms destructive actions         | ✅         | 🟡 4         | ✅      | —          |
| Verifies TLS certificates            | ✅         | ❌           | ✅      | ✅         |
| Formal state-machine models (TLA+)   | ✅         | ❌           | ❌      | ❌         |
| End-to-end tests with real Syncthing | ✅         | ❌           | ❌      | ❌         |

- 1: folders only, no devices.
- 2: every folder starts as "Up to Date" until something changes.
- 3: folders, and devices that ask to connect.
- 4: confirms restart and shutdown, but removes folders and devices without
  asking.
