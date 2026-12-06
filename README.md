# The Meridian Ledger

A static, zero-build daily briefing on **geopolitics and global finance**, edited by **Prateek** and designed for fast mobile and desktop reading on GitHub Pages. Each edition pairs conflict, energy, trade, and policy developments with market reactions, source links, and what to watch next.

## Features

- **Lead Analysis & Categorized Briefings:** Front-page lead story plus filterable stories across **Geopolitics**, **Markets and finance**, and **In brief**.
- **Instant Search & Expandable Cards:** Filter by topic chip, search keywords across the current issue, and expand individual stories or all stories at once.
- **Market Watchlist & Live Feeds:** Embeds TradingView market widgets (crude oil, gold, dollar index, yields, equities, and FX) alongside a live crypto/PAXG feed with fallback and offline handling.
- **Editorial UI & Theme Toggle:** Light and dark mode support (`Fraunces` and `Instrument Sans` typography), UTC + IST clock, reading progress bar, custom `favicon.svg`, and `og-image.png` social card.

## Project Structure

```text
.
├── index.html          # Main page structure, metadata, masthead, and About/Contact block
├── 404.html            # Custom fallback page for missing routes
├── favicon.svg         # Browser tab icon
├── og-image.png        # Open Graph / social preview image
├── css/
│   └── style.css       # Layout, editorial styling, and light/dark theme rules
└── js/
    ├── data.js         # Daily issue metadata, lead story, stories list, and "Next on the desk"
    └── app.js          # Rendering, filtering, search, theme toggle, and market feeds
