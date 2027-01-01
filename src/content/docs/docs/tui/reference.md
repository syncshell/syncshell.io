---
title: Terminal (TUI), keys and options
description: Every key and every option.
sourceUrl: https://github.com/syncshell/syncshell-tui
releaseUrl: https://github.com/syncshell/syncshell-tui/releases
---

## Keybindings

Press `?` in the TUI to see this list. The mouse works, too.

| Key          | Action                                                                                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `1` `2` `3`  | Overview, Notifications, Conflicts                                                                                                     |
| `Tab`        | next view: Files, Folders, Devices; `Shift-Tab` goes back, and `]` `[` do the same; from the details all of them lead back to the list |
| `h` `l`      | to the list and to its details, also with the arrow keys; in the file tree fold and unfold                                             |
| `Ctrl-Left`  | make the list narrower, `Ctrl-Right` wider; also `<` `>`, as macOS uses these keys itself                                              |
| `j` `k`      | move up and down, also with the arrow keys                                                                                             |
| `Enter`      | go from a list to its details; there, open the selected entry, such as a folder in the other view                                      |
| `Ctrl-Enter` | open a folder in the file manager, or a file in its app; `o` does the same in every terminal                                           |
| `/`          | filter the list; in the file tree search all files                                                                                     |
| `a`          | actions for the selection                                                                                                              |
| `p`          | pause or resume; on this device all folders                                                                                            |
| `s`          | rescan the selected folder or directory                                                                                                |
| `r`          | refresh                                                                                                                                |
| `Ctrl-P`     | global actions                                                                                                                         |
| `Ctrl-S`     | save a form                                                                                                                            |
| `Esc`        | go back                                                                                                                                |
| `q`          | quit                                                                                                                                   |

## Options

| Option                             | Use                                    |
| ---------------------------------- | -------------------------------------- |
| `-config FILE`                     | choose one of several local Syncthings |
| `-endpoint URL -api-key-file FILE` | connect to a remote one                |
| `-expected-device-id ID`           | refuse to connect to any other device  |
| `-tls-certificate FILE`            | trust exactly this certificate         |
| `-theme NAME`                      | `auto`, `dark`, `light`, theme `nord`  |
| `-icons NAME`                      | `auto`, `nerd`, `unicode` or `ascii`   |
| `-color MODE`                      | `auto`, `always` or `never`            |
| `-intro=false`                     | start without the logo                 |
| `-read-only`                       | look around without changing anything  |
| `-default-config`                  | print a settings file to start from    |

By default the TUI uses the colors of your terminal and follows them when they
change, for example with an Omarchy theme. `Ctrl-P` switches the theme while it
runs. Your own themes go to `~/.config/syncshell/themes/<name>/colors.toml`.

If your terminal or an installed font has
[Nerd Fonts](https://www.nerdfonts.com) icons, the TUI uses them. Otherwise it
shows plain Unicode symbols. If you see boxes instead of icons, press `Ctrl-P`
and choose **Icons**.

For a remote Syncthing, keep the API key in a file that only you can read:

```bash
chmod 600 ~/.config/syncthing-api-key
syncshell-tui -endpoint https://host.example:8384 \
  -api-key-file ~/.config/syncthing-api-key
```
