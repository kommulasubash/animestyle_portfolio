import fs from 'fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// Polyfill for GLTFLoader in Node
import { Blob, FileReader } from 'v8';
global.Blob = Blob;
global.FileReader = FileReader;
// Wait, actually GLTFLoader is meant for the browser. 
// A better way is just to read it via @gltf-transform/core or three in a simple HTML/Puppeteer, or just parse the JSON chunk of GLB.
