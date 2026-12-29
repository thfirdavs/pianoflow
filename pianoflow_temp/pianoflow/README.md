# PianoFlow 0.2 — Android + Desktop PWA

PianoFlow is an installable browser app for piano practice. It is designed for desktop and Android phone/tablet layouts.

## Run locally (Kali Linux)

Requirements: Node.js 20+ and npm.

```bash
cd pianoflow
npm install
npm run dev
```

Open the localhost URL printed by Vite. For microphone and service-worker testing, use localhost or deploy behind HTTPS.

## Install on Android

1. Deploy the production build to an HTTPS host, or expose the development server securely on your local network.
2. Open the site in Chrome on Android.
3. Use the browser menu → **Install app** / **Add to Home screen**. If Chrome offers the in-page Install app control, use it.
4. Launch PianoFlow from the Android home screen.

The PWA shell and static assets are cached for repeat visits. MIDI song files are currently loaded locally and are not synced to a cloud account.

## Current 0.2 additions

- PWA manifest, service worker and app icons.
- Installable standalone app experience for compatible Android browsers.
- Responsive touch layout and 88-key virtual keyboard.
- Touching a virtual key feeds the same note-checking path as MIDI/microphone input.
- Microphone input includes a basic autocorrelation pitch estimate for one clear note at a time.
- MIDI input remains available on compatible desktop Chromium browsers.

## Known limitations (important)

- Android Web MIDI support varies by browser, Android version, piano and USB/Bluetooth adapter. Do not assume all Android devices support it.
- Acoustic microphone recognition is a basic monophonic pitch estimator. It does not reliably identify chords, overlapping notes, heavy room reverberation or noisy environments.
- The 88-key display is an interactive practice keyboard, not a full multi-touch piano instrument yet.
- Wait-for-note and scoring are early prototypes. Chord-aware matching, note-off duration, calibration, latency compensation and robust timing are future work.
- Offline mode caches the app shell; MIDI import and microphone access still depend on browser/device permissions and capabilities.

## Build

```bash
npm run build
npm run preview
```

Stack: React, TypeScript, Vite, Tone.js MIDI parser, Web Audio API, Web MIDI API, PWA service worker.
