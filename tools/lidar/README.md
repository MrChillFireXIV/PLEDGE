# LiDAR accuracy pipeline (Dec 2026)

Measures the campus map against the 2021 USGS LiDAR (Ohio Statewide Phase 3, EPSG:6551, US feet) and makes the UC Tour fixes.

1. `get.sh`: download the 26 LAZ tiles from rockyweb.usgs.gov, one at a time (the server rejects parallel downloads).
2. `grid.py`: grid each tile to 1 m cells (surface = highest point, ground = lowest ground-class point).
3. `mosaic.py`: join the tiles, fill the ground under buildings, building mask (tall + no ground returns).
4. `fit.py`: fit game (x, z) to LiDAR metres. Result in `fit.json`: 1 map unit = 1.46 m, rotated about 6 degrees.
5. `report.py`: per-building footprint overlap, roof height, offset, missing buildings and terrain, written to `report.json`.
6. `missing.py`: real buildings the map lacks, written as UCD.B entries. The tour's `lidar-fixes.json` and `tour-terrain.js` were made from these.

Paths in the scripts point at the session's working folders (`/home/claude/gisdata/...`); change them before running elsewhere. Needs `laspy lazrs numpy scipy opencv-python-headless`.
