#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const canvas = require('canvas');

const assetsDir = path.join(__dirname, 'src', 'assets', 'frontend_assets');

// Create directory if it doesn't exist
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Helper function to create a placeholder image
function createPlaceholder(filename, width, height, text, bgColor) {
  const { createCanvas } = canvas;
  const canvasObj = createCanvas(width, height);
  const ctx = canvasObj.getContext('2d');

  // Background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);

  // Text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);

  // Save image
  const buffer = canvasObj.toBuffer('image/png');
  fs.writeFileSync(path.join(assetsDir, filename), buffer);
  console.log(`Created: ${filename}`);
}

// Missing icon files
const missingIcons = [
  { name: 'remove_icon_red.png', text: '✕', bgColor: '#FF4444' },
  { name: 'rating_starts.png', text: '★★★★★', bgColor: '#FFD700' },
  { name: 'selector_icon.png', text: '✓', bgColor: '#4CAF50' },
  { name: 'profile_icon.png', text: '👤', bgColor: '#2196F3' },
  { name: 'parcel_icon.png', text: '📦', bgColor: '#FF9800' },
  { name: 'play_store.png', text: 'Play Store', bgColor: '#3DDC84' },
  { name: 'twitter_icon.png', text: '𝕏', bgColor: '#000000' },
];

console.log('Generating missing icon placeholders...');
missingIcons.forEach(icon => {
  const filePath = path.join(assetsDir, icon.name);
  if (!fs.existsSync(filePath)) {
    createPlaceholder(icon.name, 200, 200, icon.text, icon.bgColor);
  } else {
    console.log(`Skipping (exists): ${icon.name}`);
  }
});

console.log('Done!');
