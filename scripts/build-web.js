#!/usr/bin/env node
/**
 * Builds www/ — the folder Capacitor copies into the Android shell.
 * The web app stays a single file at the repo root (index.html);
 * this only collects the files the native shell needs.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');
const FILES = ['index.html', 'tutorial.html', 'training.html'];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

let copied = 0;
for (const file of FILES) {
  const from = path.join(root, file);
  if (!fs.existsSync(from)) throw new Error('Missing required file: ' + file);
  fs.copyFileSync(from, path.join(out, file));
  copied++;
}

const kb = (p) => (fs.statSync(p).size / 1024).toFixed(1);
console.log('www/ built — ' + copied + ' files, index.html ' + kb(path.join(out, 'index.html')) + ' KB');
