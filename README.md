# A Little Memory Archive

A birthday website built from the supplied one-page PDF, player mock-up and 21-video archive.

## Set it up

1. Extract this project ZIP.
2. Extract your original `Videos.rar` into the extracted project folder. It should create a `Videos` folder containing `1.mp4` through `21.mp4`.
3. Double-click `prepare-videos.bat`. It copies any videos that are not already in `assets/videos`.
4. Open `index.html` in Chrome or Edge.
5. Select any numbered tile to play that memory.

**Videos 2, 3, 6, 14, 16 and 21 are already included in `assets/videos` in the corrected landscape orientation (rotated 90° counter-clockwise).** The setup script deliberately keeps these corrected versions and copies the other 15 original clips from your extracted `Videos` folder.

If your browser restricts local video playback from `file://`, open the folder in VS Code and use Live Server, or run a local static server from this folder.

## Project structure

- `index.html` — page content and player markup.
- `styles.css` — layout, colours, responsive rules and animations.
- `script.js` — creates the 21 numbered cards and controls the video player.
- `prepare-videos.bat` — fills in any missing original MP4s without overwriting the six corrected landscape clips.
- `assets/hero-dog.jpg` — hero photo extracted from the supplied PDF.
- `assets/posters/1.jpg` through `21.jpg` — poster frames shown while a video loads.
- `assets/tiles/1.jpg` through `21.jpg` — previews shown in the memory grid.
- `assets/videos/` — contains the six corrected MP4s; the setup script fills in the other 15 from `Videos.rar`.

## Editing

- Change the text directly in `index.html`.
- Adjust the visual style in `styles.css` (the main colours are near the top in `:root`).
- Replace a clip by replacing the matching file in `assets/videos/` and its poster in `assets/posters/` / `assets/tiles/`.
- The order is numeric: `1.mp4` appears as `( 1 )`, and so on.
