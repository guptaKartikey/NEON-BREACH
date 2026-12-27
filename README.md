# NEON BREACH

A cinematic, mobile-responsive cybersecurity command-center web interface built with HTML5, CSS3, Vanilla JavaScript, HTML Canvas, and the Web Audio API.

## Features

- **Automatic Startup**: Launches immediately into the active terminal and telemetry command center on page load.
- **Matrix Rain Canvas**: `requestAnimationFrame`-driven falling characters with variable column speeds, DPR capping, visibility pausing, and `prefers-reduced-motion` support.
- **Terminal Engine**: Character-by-character typing, color-coded log categories (`green`, `yellow`, `red`, `white`), blinking cursor, auto-scrolling, and DOM buffer capping (max 130 lines).
- **Security Telemetry Dashboard & Activity Monitor**: 6 live telemetry cards, animated progress bars, and a real-time activity feed.
- **5-Stage Continuous Sequence**: Cycles through Initialization, Terminal Activity, Scanning Effects, Security Alerts (with glitch transitions & red vignette flash), and a 10-to-1 Countdown before seamlessly continuing terminal monitoring.
- **Procedural Web Audio Engine**: Synthesizes keystrokes, notifications, diagnostic beeps, warning alarms, countdown ticks, and low-frequency ambience with a session-persisted mute toggle and autoplay-safe unlock.
- **Optional Fullscreen**: Native Fullscreen API toggle with `ESC` exit support.
- **Mobile-First & Static**: Optimized for Android Chrome, iPhone Safari, tablets, and desktop browsers with zero backend dependencies.

## Project Structure

```text
neon-breach/
├── index.html
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── terminal.js
│   ├── animations.js
│   ├── matrix.js
│   ├── audio.js
│   ├── dashboard.js
│   └── fullscreen.js
├── assets/
│   └── sounds/
├── README.md
└── .gitignore
```

## Running Locally

Serve the `neon-breach` directory using any static HTTP server:

```bash
cd neon-breach
python -m http.server 8080
```

Or using Node.js:

```bash
npx serve neon-breach
```

Then open `http://localhost:8080` in your browser.

## Deployment

### Option 1: Netlify (Drag & Drop or CLI)

1. Go to [Netlify Drop](https://app.netlify.com/drop) and drag the `neon-breach` folder into the upload area.
2. Netlify will immediately provision a public `https://<site-name>.netlify.app` URL.
3. Or deploy via CLI:
   ```bash
   npm install -g netlify-cli
   cd neon-breach
   netlify deploy --prod --dir=.
   ```

### Option 2: GitHub Pages

1. Push the `neon-breach` contents to a GitHub repository.
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your public HTTPS URL will be available at `https://<username>.github.io/<repo-name>/`.

## Sharing via WhatsApp

1. Copy your deployed `https://` URL (from Netlify or GitHub Pages).
2. Paste it into any WhatsApp chat and wait a moment for the link preview to settle, or send directly.
3. Opening the link in Android Chrome or iPhone Safari launches the responsive command-center interface immediately.
