#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"
npm install --ignore-scripts --no-audit --no-fund
cp ../dist/src/posters.js posters.mjs
node decode-vat.mjs
node render-tex.mjs
g++ -std=c++17 -O3 vat-raster.cpp -o vat-raster
./vat-raster
python3 pack-atlas.py
