# The Meridian Ledger

A daily geopolitics and global finance brief, built as a fast static site with live market data. By [Prateek](https://x.com/prati_eek).

- Newspaper-style front page with a lead story and three sections
- Filter, search, and expandable analysis on every story
- Live ticker, a real-time crypto and gold feed, and a global markets panel
- Light and dark themes, mobile layout, print styles
- No build step and no dependencies: plain HTML, CSS and JavaScript

## Files

```
index.html        Page structure and meta tags
css/style.css     All styling
js/data.js        Daily content: the only file you edit each day
js/app.js         Page logic, filters, live markets
favicon.svg       Site icon
og-image.png      Preview image used when the link is shared on X
404.html          Not-found page
.nojekyll         Tells GitHub Pages to serve files as they are
robots.txt, LICENSE, .gitignore
```

## Publish on GitHub Pages

1. Create a new public repository on GitHub, for example `meridian-ledger`.
2. Upload every file and folder from this project, keeping the folder structure. Include the hidden files `.nojekyll` and `.gitignore`.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.
5. Open `index.html` and replace `YOUR-USERNAME` and `YOUR-REPO` in the five meta tags near the top (canonical, `og:url`, `og:image`, `twitter:image`). Commit the change. This makes the link preview show the image when you share on X.
6. Put the site link in your X bio and pin a post that links to it.

## Publish a new issue every day

1. Open `js/data.js` on GitHub and click the pencil icon.
2. Update `ISSUE` (increase by one) and `ISSUE_DATE` (YYYY-MM-DD).
3. Replace `LEAD` (the main story), the stories in `STORIES`, and the `NEXT` list. Each story needs a `cat` of `geo`, `fin` or `brief`, and a `src` list of source links in the form `[["Reuters","https://..."],["EIA","https://..."]]`. Sources show under every story.
4. Commit the change. The site updates within a minute or two.

Tips: check every number against a primary source before you publish, name your sources in each story, and say plainly when a claim is unverified.

## Live market data

- **Ticker and Global markets panel:** TradingView free widgets. Some exchanges delay quotes.
- **Live feed (Bitcoin, Ethereum, gold token PAXG):** tries Binance's public WebSocket first (updates every second), then Coinbase (Bitcoin and Ethereum only), and checks CoinGecko every 30 seconds to keep gold and any missing prices fresh. The status label shows which source is active: "Live · Binance", "Live · Coinbase" or "Delayed · CoinGecko".
- If every source is blocked, the page shows a clear message with a "Try again" button instead of an empty box. TradingView widgets show a similar message if they cannot load.
- Change the instruments by editing `mountTV()` in `js/app.js`, using TradingView symbols such as `TVC:UKOIL`.

## Customise

- Colours and fonts: the variables at the top of `css/style.css`.
- Contact details: the contact box in `index.html`.
- Site name: search for "The Meridian Ledger" in `index.html` and `404.html`.

## Disclaimer

Content is analysis and commentary, not investment advice. Market data is provided by third parties and may be delayed or inaccurate.

## Licence

MIT. See `LICENSE`.
