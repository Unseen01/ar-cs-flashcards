# AR-CS Flashcards

A lightweight, 100% free, browser-based **WebAR** college project for visualizing core Computer Science & IT concepts in 3D using **A-Frame** and **AR.js**—with zero build tools, zero paid SDKs, and a built-in **No-Camera 3D Preview** safety net for classroom demos.

## Features

- **4 Interactive Procedural 3D CS/IT Models** (built with pure A-Frame primitives—zero external `.glb` downloads):  
  - **Card 0 (`barcode 0`) — OSI 7-Layer Model:** 7 color-coded stacked layers with an animated packet demonstrating encapsulation/decapsulation.  
  - **Card 1 (`barcode 1`) — Star Network Topology:** Central router/switch with pulsing LED connected to 4 PCs with animated data packets.  
  - **Card 2 (`barcode 2`) — Firewall & Packet Filtering:** Translucent glowing firewall letting green legitimate packets reach the server while blocking/bouncing red malicious packets.  
  - **Card 3 (`barcode 3`) — CPU Architecture:** Control Unit (CU), ALU, Registers, and RAM connected by system buses with fetch–decode–execute signal pulses.  
- **Interactive HUD:** Viva-ready bullet facts, Play/Pause animation toggle, clamped Scale (`0.5×`–`1.8×`), and a 1-question Mini-Quiz per card with instant feedback.  
- **No-Camera 3D Preview (`preview.html`):** Drag-to-rotate 3D studio fallback so your demo works on any projector or lab PC even without a webcam.  
- **Printable 3×3 Barcode Flashcards (`cards.html`):** Crisp vector ARToolKit `MATRIX_CODE_3x3` markers (values `0`–`3`) ready to print or show on a second screen.

## Project Structure

```
ar-cs-flashcards/
├── index.html               # Landing page & quick links
├── ar.html                  # Live WebAR camera scene (A-Frame 1.3.0 + AR.js 3.4.5)
├── preview.html             # No-Camera 3D Preview with drag-to-rotate & card switcher
├── cards.html               # Printable 2x2 flashcard sheet (exact 3x3 barcode SVGs)
├── css/style.css            # Responsive glassmorphic HUD + @media print styles
├── js/
│   ├── cards-data.js        # Card metadata, 3 facts, and 1-question mini-quiz per card
│   ├── models.js            # Shared procedural 3D A-Frame builders (zero duplication)
│   ├── hud.js               # Shared HUD state reducer & DOM renderer
│   └── barcode-svg.js       # Verified ARToolKit 3x3 barcode SVG renderer
└── tests/                   # Unit tests (run with `node --test tests/*.test.mjs`)
```

## How to Run Locally

Because ES modules (`<script type="module">`) and browser camera APIs require HTTP/HTTPS (not `file://`), run any static server from inside `ar-cs-flashcards/`:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. *(Note: `localhost` is treated as a secure context for webcam access; for testing on a phone over Wi-Fi, deploy to GitHub Pages for free HTTPS.)*

## Free 2-Minute Deployment (GitHub Pages)

1. Create a new public GitHub repository (e.g., `ar-cs-flashcards`).  
2. Upload the contents of `ar-cs-flashcards/` to the root of the repository.  
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/ (root)`)**.  
4. Open your live `https://<username>.github.io/ar-cs-flashcards/` link on your phone and scan the markers from `cards.html`\!

## Viva Q\&A Cheat Sheet

1. **Why WebAR instead of Unity/Android APK?**  
   WebAR runs directly in any smartphone or laptop browser via WebGL \+ WebRTC—zero app installation, cross-platform (Android/iOS/Desktop), and 100% free open-source code.  
2. **What is A-Frame?**  
   A-Frame is a declarative web framework built on top of Three.js (WebGL) that lets us compose 3D scenes and animations using readable HTML tags like `<a-scene>`, `<a-box>`, and `<a-entity>`.  
3. **How do AR.js 3×3 Barcode Markers work?**  
   AR.js uses jsartoolkit5 to detect a high-contrast black square border in the webcam feed, computes its 3D pose (position & rotation), and reads the inner 3×3 binary matrix (`0`–`3`) to decide which 3D model to anchor on top.  
4. **Why procedural 3D primitives instead of `.glb` files?**  
   Procedural geometry loads instantaneously with zero external file dependencies, zero CORS issues, and makes every 3D coordinate and animation easy to read and modify directly in code.  
5. **Why separate `ar.html` and `preview.html`?**  
   Isolating the AR.js camera scene prevents webcam stream leaks and viewport scaling bugs when toggling between live AR and 3D Preview, while `js/models.js` and `js/hud.js` keep all 3D and UI logic shared (DRY).  
6. **How is the code tested?**  
   Core logic (card lookup, exact 3×3 barcode border/matrix validation, 3D model markup generation, HUD scale clamping, quiz reset, and `markerLost` filtering) is verified with zero-dependency Node unit tests (`node --test tests/*.test.mjs`).