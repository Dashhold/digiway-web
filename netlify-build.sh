#!/bin/bash
# Netlify build script for troubleshooting

echo "📦 Starting Netlify build process..."
echo "Node version: $(node --version)"
echo "NPM version: $(npm --version)"

# Clean install
echo "🧹 Installing dependencies..."
npm ci --legacy-peer-deps || npm install --legacy-peer-deps

if [ $? -ne 0 ]; then
  echo "❌ Installation failed, trying without cache..."
  npm cache clean --force
  npm install --legacy-peer-deps
fi

# Build
echo "🏗️ Building Next.js application..."
npm run build

if [ $? -eq 0 ]; then
  echo "✅ Build completed successfully!"
else
  echo "❌ Build failed!"
  exit 1
fi
