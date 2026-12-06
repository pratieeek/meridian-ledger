/* The Meridian Ledger: daily content.
   Sources: give each story at least one link as [["Name","https://..."],["Name 2","https://..."]].
   Edit this file for each new issue, then commit. Nothing else needs to change. */
const ISSUE = 1;
const ISSUE_DATE = "2026-12-06"; // YYYY-MM-DD, the date printed on the front page
const CATS = { geo:"Geopolitics", fin:"Markets and finance", brief:"In brief" };

const LEAD = {
  tag:"Lead analysis", region:"Middle East · Energy",
  title:"Hormuz keeps the world’s oil on a short fuse",
  dek:"Brent has slipped back to the low $90s even as Iran claims new tanker strikes. Traders are watching shipping volumes, not headlines.",
  body:[
    "Iran’s Revolutionary Guards said in the first days of December that naval mines hit several tankers in the Strait of Hormuz. Reuters said it could not verify the claims, and no ship was named in most of them.",
    "Oil still fell. Brent touched about $96 early in the week, then settled near $92 on 4 December, helped by a 3.3 million barrel rise in US crude stocks. The pattern is a market that prices a risk premium but refuses to panic without proof of lost barrels.",
    "That matters because roughly a fifth of the world’s oil passes through the strait, and Brent is still up by around half this year. A confirmed closure, or an attack on Gulf energy sites, would change the picture within hours.",
    "What to watch: independent tanker-tracking data on daily transits, any verified ship names, the Houthi strikes on Saudi energy plants, and whether US–Iran talks move beyond repeated rounds that have produced no deal."
  ],
  read:"4 min read", sources:[["3News (citing Reuters)","https://3news.com/news/world/iran-hormuz-tanker-mines-oil-falls"],["TT News","https://www.ttnews.com/articles/oil-prices-fighting-hormuz"],["US EIA","https://www.eia.gov/petroleum/weekly/"],["Wisevoter","https://wisevoter.com/world/2026/12/04/oil-falls-hormuz-attack-claims"]]
};

const STORIES = [
 {cat:"geo",region:"Middle East",title:"US and Iran trade strikes while talks stall",
  dek:"Washington and Tehran keep talking about an exit, and keep fighting.",
  body:["Reports describe a US strike on an Iranian missile site on Qeshm Island, and Iranian attacks aimed at Bahrain, while President Pezeshkian says Iran is seeking a diplomatic way out.","The gap between rhetoric and action is the story. Each exchange is calibrated, yet repeated rounds of talks have produced no settlement."],
  watch:"Any shift from calibrated strikes to attacks on civilian or energy infrastructure, which Iran has threatened.",src:[["Energies Media (US–Iran exchanges)","https://energiesmedia.com/brent-crude-oil-prices-hormuz/"],["3News (citing Reuters)","https://3news.com/news/world/iran-hormuz-tanker-mines-oil-falls"]]},
 {cat:"geo",region:"Gulf",title:"Houthi strikes put Saudi energy sites in the crossfire",
  dek:"The conflict is no longer confined to the strait.",
  body:["Yemen’s Houthis have escalated attacks on Saudi energy plants while Iran keeps up pressure on tanker traffic. Together they stress both the supply and the export routes of the Gulf.","For importers, the risk is cumulative: insurance costs, rerouting and a thinner safety margin in spare capacity."],
  watch:"Damage assessments at Saudi facilities and war-risk insurance rates for Gulf shipping.",src:[["3News (citing Reuters)","https://3news.com/news/world/iran-hormuz-tanker-mines-oil-falls"]]},
 {cat:"geo",region:"Asia-Pacific",title:"US–China: a summit without a settlement",
  dek:"Autumn talks left the hard questions open.",
  body:["The World Economic Forum’s September–October review noted that the US–China summit left many questions unresolved, from tariffs to technology controls.","Open questions mean planning risk. Firms and governments are still hedging supply chains rather than assuming a stable truce."],
  watch:"Export-control updates, tariff schedules and chip supply-chain announcements.",src:[["World Economic Forum","https://www.weforum.org/stories/geo-economics-and-politics/iran-conflict-and-other-geopolitical-stories-to-know-this-month/"]]},
 {cat:"fin",region:"Central banks",title:"The Fed under Warsh: hiking, then waiting",
  dek:"A rare tightening cycle, a divided committee and a 10-year yield near 5%.",
  body:["After raising rates in September, the Fed held at 3.75%–4.00% on 28 October. Two officials dissented in favour of another quarter-point hike, and long-term yields stayed near 5%.","Chair Warsh has favoured sparse communication, and the Fed plans fewer decision meetings from 2027. Markets leaned toward a December hike after October, so the next meeting is a real test."],
  watch:"The December FOMC decision and dissents (confirm the date and outcome before relying on this note), plus the next inflation print.",src:[["Schwab","https://workplace.schwab.com/resource-center/insights/story/fomc-meeting"],["Morningstar","https://www.morningstar.com/markets/what-expect-october-2026-fed-meeting"],["KPMG","https://www.kpmg.com/us/en/articles/2026/october-2026-fed-primer.html"],["XTB","https://www.xtb.com/en/market-analysis/warsh-changes-the-game-fed-catches-its-breath-post-fomc-comment"]]},
 {cat:"fin",region:"Energy and inflation",title:"From the pump to the policy rate",
  dek:"Oil up about 50% this year is a problem for every central bank.",
  body:["Higher crude feeds headline inflation, then expectations, then wages. That is why the oil shock and rate decisions belong in the same story.","Importers with weak currencies feel it twice: a bigger import bill and a costlier dollar."],
  watch:"Fuel price pass-through in CPI releases and any signal that central banks look through the energy spike.",src:[["Energies Media","https://energiesmedia.com/brent-crude-oil-prices-hormuz/"],["KPMG Fed primer","https://www.kpmg.com/us/en/articles/2026/october-2026-fed-primer.html"]]},
 {cat:"fin",region:"India",title:"Why India watches Hormuz as closely as Washington",
  dek:"A large oil importer is exposed to both the barrel and the dollar.",
  body:["India buys most of its crude abroad, so a sustained oil price near $90 raises the import bill, pressures the rupee and complicates the RBI’s inflation task.","Foreign portfolio flows also respond to US yields near 5%, which makes emerging markets compete with Treasuries."],
  watch:"The rupee, foreign investor flows and the RBI’s next policy statement.",src:[["Reserve Bank of India","https://www.rbi.org.in/"],["Energies Media","https://energiesmedia.com/brent-crude-oil-prices-hormuz/"]]},
 {cat:"brief",region:"Oil",title:"OPEC+ rifts and a 2027 surplus",
  dek:"Standard Chartered warns divisions could weaken the oil floor; ING sees a surplus next year.",body:["The bearish case rests on supply returning and cohesion fraying. The bullish case rests on the strait."],watch:"Quota talks and compliance data.",src:[["Oil & Gas Middle East (ING view)","https://www.oilandgasmiddleeast.com/news/brent-crude-hormuz-opec-iran"],["Wisevoter (Standard Chartered note)","https://wisevoter.com/world/2026/12/04/oil-falls-hormuz-attack-claims"]]},
 {cat:"brief",region:"US data",title:"Crude stocks rise for a fourth week",
  dek:"The 3.3 million barrel build helped cap the rally.",body:["Rising US inventories are the main reason Hormuz headlines did not push Brent higher."],watch:"Next week’s EIA report.",src:[["US EIA weekly report","https://www.eia.gov/petroleum/weekly/"],["Oil & Gas Middle East","https://www.oilandgasmiddleeast.com/news/brent-crude-hormuz-opec-iran"]]},
 {cat:"brief",region:"Shipping",title:"Hormuz traffic still well below pre-war levels",
  dek:"One report puts clearances near half of the earlier 17 million barrels a day.",body:["Treat single-source volume figures with care and compare them with tanker-tracking providers."],watch:"Weekly transit counts.",src:[["Wisevoter (single source)","https://wisevoter.com/world/2026/12/04/oil-falls-hormuz-attack-claims"]]}
];

const NEXT = ["Russia–Ukraine: talks, front lines and sanctions","US tariffs and the courts","Gold, the dollar and central bank buying","China’s economy and export controls","India–US trade and the rupee","Europe’s defence spending and energy security","Japan’s rate path and the yen","Red Sea and global shipping insurance"];
