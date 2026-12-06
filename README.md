# The Meridian Ledger

A daily geopolitics and global finance brief with live market data. By [Prateek](https://x.com/prati_eek).
Live site: https://pratieeek.github.io/meridian-ledger/

## Files (all in the main folder, no subfolders)

- `index.html` is the whole site: page, styling, content and logic.
- `og-image.png` is the preview image shown when the link is shared on X.
- `favicon.svg`, `404.html`, `robots.txt`, `.nojekyll`, `LICENSE`, `.gitignore` are supporting files.

## Publish a new issue

1. Open `index.html` on GitHub and click the pencil icon.
2. Find the block between `DAILY CONTENT` and `END OF DAILY CONTENT`.
3. Update `ISSUE` (add one) and `ISSUE_DATE` (YYYY-MM-DD), then replace `LEAD`, the `STORIES`, and the `NEXT` list.
4. Give every story a `cat` of `geo`, `fin` or `brief`, and a `src` list of links: `[["Reuters","https://..."]]`.
5. Click Commit changes. The site updates within a minute or two.

## Live data

- Ticker and Global markets panel: TradingView free widgets (some quotes can be delayed).
- Live feed: Binance WebSocket, then Coinbase, then CoinGecko every 30 seconds. If every source is blocked (for example by an ad blocker or VPN), the page shows a message with a "Try again" button.

Content is analysis and commentary, not investment advice. Market data comes from third parties and may be delayed or inaccurate. MIT licence.
