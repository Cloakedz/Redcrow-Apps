<p align="center">
  <img src=".github/redcrow/crow.png?v=5" width="300" alt="Redcrow">
</p>

<h1 align="center">Redcrow</h1>

<p align="center">Apps for Windows 10 and 11.<br>
<a href="https://redcrows.app"><b>redcrows.app</b></a></p>

## Download

Every app has its own installer:

| App | What it does | Download |
| --- | --- | --- |
| **Dusk** | Your gaming command deck. | [Dusk-Setup.exe](https://redcrows.app/dl/Dusk-Setup.exe) |
| **Blackwall** | A fast web browser. | [Blackwall-Setup.exe](https://redcrows.app/dl/Blackwall-Setup.exe) |
| **Afterimage** | Edit your clips and your images in one app. | [Afterimage-Setup.exe](https://redcrows.app/dl/Afterimage-Setup.exe) |
| **Relic** | Keeps your Downloads folder sorted by itself, and backs up your game saves and settings so nothing is lost. | [Relic-Setup.exe](https://redcrows.app/dl/Relic-Setup.exe) |
| **Flatline** | Every app and game on your PC as a tile, sorted by drive and by type, uninstalled cleanly with its own uninstaller. | [Flatline-Setup.exe](https://redcrows.app/dl/Flatline-Setup.exe) |
| **Nyx** | Instant replay that works with anti-cheat games and in fullscreen, powered by OBS. | [Nyx-Setup.exe](https://redcrows.app/dl/Nyx-Setup.exe) |

All of them install for your Windows user only, so no admin is needed. Windows may show "Windows protected your PC" the first time, because the installers aren't code-signed: click **More info → Run anyway**.

## The apps

<table>
<tr>
<td width="120" align="center"><img src=".github/redcrow/dusk.png?v=9" width="88" alt="Dusk logo"></td>
<td><h3>Dusk</h3>Your gaming command deck. Every game, ROM and modlist in one library, with music, ranked stats and your Discord call up top.<br><br><a href="https://redcrows.app/dl/Dusk-Setup.exe"><b>⬇ Download Dusk</b></a> &nbsp;·&nbsp; version 2.2.0</td>
</tr>
<tr>
<td width="120" align="center"><img src=".github/redcrow/blackwall.png?v=9" width="88" alt="Blackwall logo"></td>
<td><h3>Blackwall</h3>A fast web browser. Ads and trackers are blocked before they load, and streaming sites play like they should.<br><br><a href="https://redcrows.app/dl/Blackwall-Setup.exe"><b>⬇ Download Blackwall</b></a> &nbsp;·&nbsp; version 1.6.3</td>
</tr>
<tr>
<td width="120" align="center"><img src=".github/redcrow/afterimage.png?v=9" width="88" alt="Afterimage logo"></td>
<td><h3>Afterimage</h3>Edit your clips and your images in one app. Video and Image tabs, instant replay on F10, a screen-record pill, one-click crops for TikTok and YouTube, Photoshop .psd files and a thumbnail maker.<br><br><a href="https://redcrows.app/dl/Afterimage-Setup.exe"><b>⬇ Download Afterimage</b></a> &nbsp;·&nbsp; version 2.0.0</td>
</tr>
<tr>
<td width="120" align="center"><img src=".github/redcrow/relic.png?v=9" width="88" alt="Relic logo"></td>
<td><h3>Relic</h3>Keeps your Downloads folder sorted by itself, and backs up your game saves and settings so nothing is lost.<br><br><a href="https://redcrows.app/dl/Relic-Setup.exe"><b>⬇ Download Relic</b></a> &nbsp;·&nbsp; version 2.0.0</td>
</tr>
<tr>
<td width="120" align="center"><img src=".github/redcrow/flatline.png?v=9" width="88" alt="Flatline logo"></td>
<td><h3>Flatline</h3>Every app and game on your PC as a tile, sorted by drive and by type, uninstalled cleanly with its own uninstaller. Plus one switch for each thing that starts with Windows.<br><br><a href="https://redcrows.app/dl/Flatline-Setup.exe"><b>⬇ Download Flatline</b></a> &nbsp;·&nbsp; version 2.0.0</td>
</tr>
<tr>
<td width="120" align="center"><img src=".github/redcrow/nyx.png?v=9" width="88" alt="Nyx logo"></td>
<td><h3>Nyx</h3>Instant replay that works with anti-cheat games and in fullscreen. Installs OBS for you, sets it up with the best settings for your PC, and saves the last minute whenever you press your clip key. Clips are named after the game, with a live preview of what's being recorded.<br><br><a href="https://redcrows.app/dl/Nyx-Setup.exe"><b>⬇ Download Nyx</b></a> &nbsp;·&nbsp; version 1.0.7</td>
</tr>
</table>

## Your data stays on your PC

Settings, sign-ins, notes, play stats and game saves stay in your own `%APPDATA%` folder. Nothing personal is in this repository, and updates only replace the app files, never your settings. Secrets are encrypted with Windows' own per-user protection.

## Updates

Dusk checks for updates a few times a day and keeps your other Redcrow apps up to date too. Your settings and sign-ins are never touched.

## Credits

- Retro games in Dusk play your own game files with [EmulatorJS](https://github.com/EmulatorJS/EmulatorJS) (GPL-3.0, see `emu/LICENSE-EmulatorJS.txt`). No games are included. Game identification uses the [libretro database](https://github.com/libretro/libretro-database).
- Mic noise suppression uses an RNNoise model from [rnnoise-models](https://github.com/GregorR/rnnoise-models) (`noise-model.rnnn`).
