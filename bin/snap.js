#!/usr/bin/env node
const Builder = require('../src/builder');
const config = require('../snap.config.json');
const path = require('path');

console.log('SnapDocs: Building your documentation...');
Builder.build(path.join(process.cwd(), 'docs'), path.join(process.cwd(), 'dist'), config);
console.log('Build complete! Check the /dist folder.');
