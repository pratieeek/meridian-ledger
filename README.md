# The Meridian Ledger

A daily geopolitics and global finance brief with live market data and a searchable archive. By [Prateek](https://x.com/prati_eek).
Live site: https://pratieeek.github.io/meridian-ledger/

## Files (all in the main folder, no subfolders)

- `index.html` is the whole site: page, styling, all issues and logic.
- `og-image.png` is the preview image shown when the link is shared on X.
- `favicon.svg`, `404.html`, `robots.txt`, `.nojekyll`, `LICENSE`, `.gitignore` are supporting files.

## Add a new issue every day

1. Open `index.html` on GitHub and click the pencil icon.
2. Press Ctrl+F and search for `const ISSUES = [`.
3. Copy the first `{ ... }` block (the newest issue) and paste it right after `[`, with a comma after it. The newest issue must always be first.
4. In the new block, change `issue` (add one), `date` (YYYY-MM-DD), `takeaways`, `snapshot`, `lead`, `stories` and `next`.
5. Each story needs a `cat` of `geo`, `fin` or `brief`, and `src` links: `[["Reuters","https://..."]]`.
6. Click Commit changes. The new issue appears on the front page and in the Archive within a minute or two.

Older issues stay below it, appear in the Archive automatically, and can be opened at addresses like `.../meridian-ledger/#issue-2`.

## Archive

- Every past issue shows as a card with its date, lead headline and top stories.
- Visitors can search across all issues, sort newest or oldest first, and open any issue in place.
- Arrow links move between neighbouring issues, and archived issues show a notice with a link to the latest one.

## Live data

- Ticker and Global markets panel: TradingView free widgets (some quotes can be delayed).
- Live feed: Binance WebSocket, then Coinbase, then CoinGecko every 30 seconds. If every source is blocked (for example by an ad blocker or VPN), the page shows a message with a "Try again" button.

Content is analysis and commentary, not investment advice. Market data comes from third parties and may be delayed or inaccurate. MIT licence.

## Security and custom domain

- The site is plain static files, with no logins, forms, databases or secrets, so there is nothing for visitors to break into.
- `index.html` includes a Content Security Policy that only allows the page to use its own files plus Google Fonts, TradingView and the three price feeds.
- GitHub Pages serves every site over HTTPS. After adding a custom domain, tick Enforce HTTPS in Settings, then Pages.
- Verify your domain with GitHub (profile Settings, then Pages) before adding it, to prevent domain takeover.
- Turn on two-factor authentication for GitHub and for your domain registrar.
- Never put passwords, API keys or private data in this repository. It is public.
- After the domain works, replace `pratieeek.github.io/meridian-ledger` in the canonical, `og:url`, `og:image` and `twitter:image` tags in `index.html` with your new address.
