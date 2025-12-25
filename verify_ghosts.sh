#!/bin/bash

# Verification Script for GhosTh
echo "👻 Verifying GhosTh Structure and Weirdness..."

# 1. Check for opacity 0.7 in CSS
echo "Checking for opacity: 0.7 rule..."
if grep -r "opacity: 0.7" src/app/globals.css; then
  echo "✅ Opacity rule found!"
else
  echo "❌ Opacity rule MISSING!"
  exit 1
fi

# 2. Check for blur filter
echo "Checking for filter: blur rule..."
if grep -r "filter: blur" src/app/globals.css; then
  echo "✅ Blur filter found!"
else
  echo "❌ Blur filter MISSING!"
  exit 1
fi

# 3. Check for specific ghost names in the built files (source)
echo "Checking for Slimer..."
if grep -r "Slimer" src/data/ghosts.ts; then
  echo "✅ Slimer is here!"
else
  echo "❌ Slimer is missing!"
  exit 1
fi

# 4. Check middleware existence
if [ -f "src/middleware.ts" ]; then
  echo "✅ Middleware exists!"
else
  echo "❌ Middleware MISSING!"
  exit 1
fi

echo "👻 All verification checks passed!"
