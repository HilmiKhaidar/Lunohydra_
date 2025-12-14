# PWA Icons for Lunohydra

This directory should contain the following icon files for PWA functionality:

## Required Icons:
- icon-72x72.png (72x72 pixels)
- icon-96x96.png (96x96 pixels) 
- icon-128x128.png (128x128 pixels)
- icon-144x144.png (144x144 pixels)
- icon-152x152.png (152x152 pixels) - iOS
- icon-192x192.png (192x192 pixels) - Android
- icon-384x384.png (384x384 pixels)
- icon-512x512.png (512x512 pixels) - Android

## Design Specifications:
- Background: Gradient from #FBBF24 to #F59E0B (Lunotes brand colors)
- Icon: White water/hydration symbol
- Corner radius: 12.5% (64px for 512px icon)
- Format: PNG with transparency support
- Purpose: maskable any (supports adaptive icons)

## Generation:
Use the SVG template in `/src/utils/generateIcons.js` to generate all required sizes.

## iOS Specific:
- 152x152 for iOS home screen
- Should work with iOS Safari "Add to Home Screen"

## Android Specific:
- 192x192 minimum for Android
- 512x512 for Play Store and high-res displays
- Supports adaptive/maskable icons