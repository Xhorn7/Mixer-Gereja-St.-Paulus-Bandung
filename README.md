<div align="center">

<img src="desktop/icon.png" width="96" alt="">

# Church Mixer Simulator

A 3D digital mixing console for training church sound teams, with sound you can hear and problems you can fix.

[![Latest release](https://img.shields.io/github/v/release/Xhorn7/Mixer-Gereja-St.-Paulus-Bandung?label=release&color=ff6a3d)](https://github.com/Xhorn7/Mixer-Gereja-St.-Paulus-Bandung/releases/latest)
[![Build](https://img.shields.io/github/actions/workflow/status/Xhorn7/Mixer-Gereja-St.-Paulus-Bandung/release.yml?branch=main&label=build)](https://github.com/Xhorn7/Mixer-Gereja-St.-Paulus-Bandung/actions/workflows/release.yml)

**[Open in the browser](https://xhorn7.github.io/Mixer-Gereja-St.-Paulus-Bandung/)** ·
**[Download for Windows](https://github.com/Xhorn7/Mixer-Gereja-St.-Paulus-Bandung/releases/latest/download/Mixer-Gereja-Setup.exe)**

</div>

![The simulator: a 3D console on a wooden table, with the training panel on the left](docs/overview.jpg)

The console is modelled on the Yamaha QL1 at St. Paulus Church, Bandung, using its channel names and layout. Volunteers can practise on it without touching the real desk. The interface is in Indonesian.

## What you can do

| Mode | What it teaches |
| --- | --- |
| **Kenalan dulu** (Tour) | What each part of the console does |
| **Misi** (Missions) | 14 guided jobs, such as removing hiss from the lector's mic or stopping feedback |
| **Cari masalah** (Troubleshooting) | 12 hidden faults to find and fix |
| **Kuis tombol** (Quiz) | Finding the right control quickly |
| **Main bebas** (Free play) | Your own mix, with your own audio files if you like |
| **Multitrack** | Mixing several parts together |
| **Sound system** | How speakers and the room change what people hear |

The preamp hiss, air-conditioner rumble, wireless crackle and feedback all respond to gain, gate, EQ and faders.

| Touchscreen | Channel strips |
| --- | --- |
| ![The console touchscreen](docs/screen.jpg) | ![Close-up of the channel strips](docs/faders.jpg) |

## Install on Windows

1. Download [Mixer-Gereja-Setup.exe](https://github.com/Xhorn7/Mixer-Gereja-St.-Paulus-Bandung/releases/latest/download/Mixer-Gereja-Setup.exe) (Windows 10 or 11, 64-bit).
2. Run it. The installer is not code-signed, so Windows may show a SmartScreen warning. Choose **More info**, then **Run anyway**.

The app works offline. When it is online it checks for a new release at startup and every hour, downloads it in the background, and asks before restarting. To check by hand, use **Aplikasi → Cek update**.

## Controls

| Action | Mouse | Touch |
| --- | --- | --- |
| Move a fader or knob | Drag up or down | Drag up or down |
| Fine adjustment | Hold <kbd>Shift</kbd> while dragging | |
| Reset a control | Double-click | |
| Rotate the console | Drag an empty area | Twist with two fingers |
| Pan | Right-drag | Drag with one finger |
| Zoom | Scroll, or <kbd>+</kbd> <kbd>−</kbd> <kbd>0</kbd> | Pinch |

## Development

The simulator is plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser to run it.

```sh
npm ci
npm start             # run the desktop app
npm run dist          # build the installer (on Windows)
python3 pack.py       # bundle the web version into one HTML file
```

| File | Purpose |
| --- | --- |
| `state.js` | Channel names, starting settings, scenes |
| `audio.js` | Audio engine and noise |
| `ui.js` | Console layout, controls and touchscreen |
| `kamera.js` | Rotate, pan and zoom |
| `gl.js` | 3D console (WebGL) |
| `latihan.js` | Missions, troubleshooting, quiz, multitrack, sound system |
| `desktop/main.js` | Windows app and updater |

### Releases

Pushing a change to the app files on `main` updates the website and starts [the release workflow](.github/workflows/release.yml). It builds the installer, checks that the app opens, and creates a release. A second job then installs the previous release and checks that it updates itself. Version numbers are set automatically. Changes to this README do not create a release.

## Differences from the real console

- Only the LECTOR channel uses settings taken from the real desk. The other channels hold example values.
- Rack effects other than the graphic EQ, Dante, and some gate and compressor types are not included.
- Voices, choir and organ are computer-generated.

## Credits

[three.js](https://threejs.org) (MIT, `three.LICENSE`), [Barlow](https://github.com/jpt/barlow) (SIL OFL 1.1, `fonts.LICENSE`) and [Electron](https://www.electronjs.org).

This is an unofficial training tool. It is not affiliated with or endorsed by Yamaha.
