---
title: Web UI, comparison
description: What is different from the Web UI that comes with Syncthing.
sourceUrl: https://github.com/syncshell/syncshell-webui
releaseUrl: https://github.com/syncshell/syncshell-webui/releases
---

Both use the same API of Syncthing. What is different in ours:

- **Clearer layout:** files and folders sit side by side on wide screens and
  stack on smaller ones. Current activity stays visible; configuration and
  details fold away.
- **Every file with its state:** Syncthing's own page shows the state of whole
  folders, ours goes down to the single file.
- **Resolve sync conflicts (beta):** a tab lists the conflict files of all
  folders. **Autoresolve** gives a conflict copy its original name back if that
  name is free, and never overwrites a file.
- **Notifications:** a tab of their own instead of boxes above everything. Its
  dot has the color of the most urgent message and goes when all are answered.
- **Smaller frontend:** the small [Preact](https://github.com/preactjs/preact)
  replaces [AngularJS, whose support ended in 2022](https://angularjs.org/), and
  most of the old JavaScript libraries are gone.

## Size

Version 0.1.9 next to the Web UI of
[Syncthing v2.1.3](https://github.com/syncthing/syncthing/releases/tag/v2.1.3):

| Measure               | Syncthing | Syncshell | Less |
| --------------------- | --------- | --------- | ---- |
| Lines, with libraries | 53,096    | 19,942    | 62%  |
| HTML, CSS, JavaScript | 2.79 MB   | 0.51 MB   | 82%  |
| Everything together   | 6.58 MB   | 2.12 MB   | 68%  |

Lines are counted without blanks, comments and translations, sizes are
uncompressed. Everything together includes translations, fonts and images.

The [flavors](/docs/web/#flavors) show both side by side.
