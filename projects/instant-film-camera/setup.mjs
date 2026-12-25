import {copyFile} from 'node:fs/promises';
await copyFile('node_modules/three/build/three.module.min.js','dist/three.module.js');
await copyFile('node_modules/three/build/three.core.min.js','dist/three.core.min.js');
