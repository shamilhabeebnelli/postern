# PosterN

![PosterN logo](logo.svg)

A free, in-browser **product spec poster** maker. No photo, no sign-up, no server. Type a model number, load its real specs, and download a clean PNG.

Live: https://postern.denelli.in/

## How it works
- **Fetch** looks the model up in the open [SpecFinder](https://specfinder.denelli.in/) data, which comes from official brand pages, and fills the spec cards. You can edit every line.
- Or type your own specs, one per line as `Label | Value`.
- Pick the format (feed 4:5, story 9:16, square), a theme (Cream, Sky, Slate) and an optional warranty bar.
- Download draws a PNG on a canvas in your browser.

## Honest limits
- Only specs that exist in SpecFinder are loaded. If a model is missing, nothing is invented. Type the specs yourself.
- Poster text is English.
- No AI image or copy generation.

## Run locally
Open `index.html`, or run `python3 -m http.server`.

## License
Licensed under the GNU Lesser General Public License v3.0 or later (see [COPYING](COPYING) for GPL-3.0 and [COPYING.lesser](COPYING.lesser) for LGPL-3.0). Copyright (c) 2026 shamilhabeebnelli.
