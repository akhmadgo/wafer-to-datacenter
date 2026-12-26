# Wafer to data center

An interactive 3D look at how a GPU is made, mounted in a rack and put to work in a data center. It follows one real system, NVIDIA's GB200 NVL72, from a blank silicon wafer to a running building.

**[Open it in your browser](https://akhmadgo.github.io/wafer-to-datacenter/)**. Nothing to install.

[![A server tray taken apart, with its boards, cold plates, hoses and front panel labelled](docs/tray.jpg)](https://akhmadgo.github.io/wafer-to-datacenter/#tray)

- **Watch it come together:** each of the ten stages assembles itself, one part at a time.
- **Take it apart:** drag the slider back and forth to explode and rebuild the model.
- **Ask what anything is:** click a part to highlight it and read what it does.
- **Follow the flows:** in the last stages, moving dots trace power, cooling water and data.
- **Sit back:** press **Tour** to play every stage in order.

| | |
|---|---|
| ![Chips being printed on a silicon wafer](docs/wafer.jpg) <br> Wafer: printing the chips | ![Layers of a GPU chip pulled apart](docs/die.jpg) <br> GPU die: cores, cache and wiring |
| ![A GPU package pulled apart](docs/package.jpg) <br> Package: two chips and eight memory stacks become one GPU | ![A circuit board with one CPU and two GPUs](docs/board.jpg) <br> Board: one CPU and two GPUs |
| ![A tray sliding into a rack on rails](docs/mount.jpg) <br> Mounting: power, water and data connect in one push | ![A rack holding 72 GPUs](docs/rack.jpg) <br> Rack: 72 GPUs working as one |
| ![Eight racks with overhead pipes and cables](docs/row.jpg) <br> Row: eight racks with shared power and cooling | ![A data center site with a substation and generators](docs/run.jpg) <br> Site: power in, heat out, data through |

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer and a browser with WebGL 2. There is nothing to build.

```sh
git clone https://github.com/akhmadgo/wafer-to-datacenter.git
cd wafer-to-datacenter
npm start
```

Open http://127.0.0.1:8080.

It has been tested in Chrome on a Mac, including at phone size. Safari, Firefox and real phones are untested, and older phones may be slow.

## What is real and what is not

| Part | How accurate |
|---|---|
| Main tray, rack and row numbers | From NVIDIA's published documents, linked under **Sources and accuracy** in the page |
| Other chip and construction facts | General knowledge, not all checked one by one. Rounded figures say "about" |
| Tray and rack | Laid out after NVIDIA's product photos, simplified |
| Chip, package and board | The parts are right, but exact positions, colors and thicknesses are illustrative |
| Failed chips on the wafer | Examples. Real failure rates are not public |
| Row and building | An invented example with 64 racks. Real sites vary |

Corrections are welcome: open an issue with a source.

## Working on the code

| File | What it does |
|---|---|
| `text.js` | All the words: titles, facts and what each part does |
| `models.js` | Builds the 3D model for each stage |
| `kit.js` | Shared materials, painted textures and shapes |
| `app.js` | Camera, animation, labels, clicks and the soft-shadow renderer |
| `light.js` | The studio lighting photo, packed as text |
| `img/` | Concrete, grass and asphalt photos |
| `lib/` | three.js r147 |

To add a part, call `s.part(...)` in `models.js` and add its words under the same name in `text.js`.

`npm install` once, then `npm test` opens every stage in Chrome and checks it. `npm run shots` retakes the pictures above. If Chrome is not found, set `CHROME` to its path.

## License

The code is [MIT](LICENSE). See [CREDITS.md](CREDITS.md) for everything made by others.

This is an independent project for learning. It is not affiliated with or endorsed by NVIDIA. NVIDIA, Grace, Blackwell, NVLink, ConnectX and BlueField are trademarks of NVIDIA Corporation.
