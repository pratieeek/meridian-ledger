# The Meridian Ledger

A daily geopolitics and global finance brief with live market data, a searchable archive, reader reviews and a Write for us page. By [Prateek](https://x.com/prati_eek).
Live site: https://pratieeek.github.io/meridian-ledger/

## Files (all in the main folder, no subfolders)

- `index.html` is the whole site: pages, styling, all issues and logic.
- `og-image.png` is the preview image shown when the link is shared on X.
- `favicon.svg`, `404.html`, `robots.txt`, `.nojekyll`, `LICENSE`, `.gitignore` are supporting files.

## Pages

The site has five pages, all inside `index.html`: Latest (`#home`), Archive (`#archive`), Topics (`#topics`), About (`#about`) and Write for us (`#contribute`). Any past issue opens at `#issue-3`, `#issue-4` and so on, and each issue has a Copy link button for sharing.

**Topics** groups stories from every issue by subject (Iran and Hormuz, the Fed and rates, oil, Russia and Ukraine, US stocks and AI, China and Asia, India, Israel and Gaza). It sorts stories automatically by the words in each headline, summary and article, so you never need to tag anything. To add or rename a topic, edit the `TOPICS` list in `index.html`.

## Add a new issue every day

1. Open `index.html` on GitHub and click the pencil icon.
2. Press Ctrl+F and search for `const ISSUES = [`.
3. Copy the first `{ ... }` block (the newest issue) and paste it right after `[`, with a comma after it. The newest issue must always be first.
4. Change `issue` (add one), `date` (YYYY-MM-DD), `takeaways`, `snapshot`, `lead`, `stories` and `next`.
5. Each story needs a `cat` of `geo`, `fin` or `brief`, and `src` links: `[["Reuters","https://..."]]`.
6. Optional, for weekend editions: add a `week` object with `review` and `ahead` lists of `["Mon 14 Dec","what happens"]` pairs. They appear as "The week in review" and "The week ahead" panels, and a Week ahead link is added to the jump bar.
7. Reading times are calculated for you: each story shows its minutes, and the issue shows its total (about 200 words per minute). Longer issues simply show longer times.
8. Click Commit changes. The new issue appears on the front page and in the Archive within a minute or two.

## Reader reviews

- Under every story, readers can open "Write a review", pick a star rating and write a comment.
- Reviews are moderated: they reach you first, and nothing appears on the site until you publish it.
- To publish a review, find `const COMMENTS = {};` and add it under the story id (issue number and story position, so `i5-s2` is Issue 5, story 2):
  `"i5-s2":[{"name":"Asha","rating":5,"date":"11 Dec 2026","text":"Clear and well sourced.","reply":"Thank you!"}]`
- Published reviews show a star average on the story card.

## Receiving messages

- By default, reviews and Write for us messages open the reader's email app with the message ready to send to your inbox.
- For a smoother experience, create a free form at formspree.io, copy the form address, and paste it into `formEndpoint` in `SITE_CONFIG` (near the bottom of the data block). Messages then arrive in your inbox without the reader needing an email app.
- Both forms include a hidden spam trap and a short cooldown.

## Live data

- Ticker and Global markets panel: TradingView free widgets (some quotes can be delayed).
- Live feed: Binance WebSocket, then Coinbase, then CoinGecko every 30 seconds. If every source is blocked (for example by an ad blocker or VPN), the page shows a message with a "Try again" button.

## Google Search Console

- The page already contains your Google verification tag (`google-site-verification`) in the `<head>`. Keep it there, or Google may un-verify the site.
- In Search Console, open Sitemaps and submit `sitemap.xml`. It lists the home page; the issues, archive and topics are views inside the same page.
- Update `lastmod` in `sitemap.xml` when you want to signal a fresh issue (optional).
- Google needs a few days to crawl a new site. Search results may take a while to appear.

## Reader tools

- **Saved stories:** each story and lead has a bookmark button. Readers can open their list from the Saved button at the top (or `#saved`). Saved stories are kept in the reader's own browser only and are never sent to you.
- **Text size:** the Aa button at the top opens a small panel with Small, Medium and Large text. The choice is remembered on that device.
- **Edition label:** the masthead shows the weekday of each issue, for example "Sunday edition".
- Saved stories are remembered by issue number and story position (for example `i8-s3`), so keep new stories in the same order once an issue is published.

## Design

The site uses an iOS-style liquid glass look: frosted translucent panels, a floating tab bar on phones that shrinks as you scroll, a segmented filter control with a sliding glass thumb (tap it, or press and drag it across the options, as on iOS), the same sliding thumb in the tab bar and archive sort, and swipe-to-close review sheets. Readers who turn on "reduce transparency" or "reduce motion" in their device settings get a solid, calm version automatically.

## Security and custom domain

- The site is plain static files, with no logins or databases. Reviews are never published automatically, so readers cannot post code or links to your page.
- `index.html` includes a Content Security Policy that only allows the page to use its own files plus Google Fonts, TradingView, the three price feeds and Formspree.
- GitHub Pages serves every site over HTTPS. After adding a custom domain, tick Enforce HTTPS in Settings, then Pages.
- Turn on two-factor authentication for GitHub and for your domain registrar. Never put passwords or API keys in this public repository.

Content is analysis and commentary, not investment advice. Market data comes from third parties and may be delayed or inaccurate. MIT licence.
