/* The Meridian Ledger: page logic. Content lives in data.js. */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const srcLinks = list => list.map(s => `<a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a>`).join(", ");
const now = typeof ISSUE_DATE==="string" && ISSUE_DATE ? new Date(ISSUE_DATE+"T12:00:00") : new Date();
$("today").textContent = now.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
$("issue").textContent = "Issue no. " + ISSUE;
$("yr").textContent = now.getFullYear();
const tick = () => { const d = new Date(), f = tz => d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:tz}); $("clock").textContent = "UTC " + f("UTC") + " · IST " + f("Asia/Kolkata"); };
tick(); setInterval(tick, 20000);

let cat = "all", term = "";
$("chips").innerHTML = [["all","All"],...Object.entries(CATS)].map(([k,v]) => `<button class="chip" data-k="${k}" aria-pressed="${k==="all"}">${v}</button>`).join("");
$("chips").addEventListener("click", e => { const b = e.target.closest(".chip"); if(!b) return; cat = b.dataset.k; document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c===b)); render(); });
$("q").addEventListener("input", e => { term = e.target.value.trim().toLowerCase(); render(); });

const hl = t => { if(!term) return esc(t); const re = new RegExp("(" + term.replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + ")","gi"); return esc(t).replace(re,"<mark>$1</mark>"); };
const matches = s => !term || [s.title,s.dek,s.region,s.body.join(" ")].join(" ").toLowerCase().includes(term);

function storyHTML(s){ return `<details class="story"><summary><span class="region">${hl(s.region)}</span><h4>${hl(s.title)}</h4><p class="dek">${hl(s.dek)}</p><p class="src">Sources: ${srcLinks(s.src)}</p><span class="more"></span></summary><div class="full">${s.body.map(p=>`<p>${hl(p)}</p>`).join("")}<p class="watch"><b>What to watch:</b> ${hl(s.watch)}</p></div></details>`; }

function render(){
  let shown = 0;
  $("sections").innerHTML = Object.entries(CATS).map(([k,label]) => {
    const list = STORIES.filter(s => s.cat===k && (cat==="all"||cat===k) && matches(s));
    shown += list.length;
    return list.length ? `<div class="sechead" id="${k}"><h3 class="sec">${label}</h3><span>${list.length} ${list.length===1?"story":"stories"}</span></div><div class="cols">${list.map(storyHTML).join("")}</div>` : "";
  }).join("");
  const leadOK = (cat==="all"||cat==="geo"||cat==="fin") && matches({title:LEAD.title,dek:LEAD.dek,region:LEAD.region,body:LEAD.body});
  $("front").style.display = leadOK ? "" : "none";
  $("empty").style.display = (shown===0 && !leadOK) ? "block" : "none";
  $("toggle").textContent = "Expand all";
}

$("front").innerHTML = `<article class="lead"><span class="tag">${esc(LEAD.tag)}</span><h2>${esc(LEAD.title)}</h2><p class="dek">${esc(LEAD.dek)}</p><div class="body">${LEAD.body.map(p=>`<p>${esc(p)}</p>`).join("")}</div><p class="meta">${esc(LEAD.region)} · ${esc(LEAD.read)} · Sources: ${srcLinks(LEAD.sources)}</p></article>
<aside class="side" aria-label="Today at a glance"><h3 class="sec">Watchlist</h3>
<div class="box"><div class="lh"><h5>Live feed</h5><span id="stat" class="stat">Connecting…</span></div><ul id="live"></ul><div class="err" id="liveMsg" style="display:none">Live prices could not load. This is usually an ad blocker, VPN or network restriction. <button class="pill" id="retry" type="button">Try again</button></div><p class="note">Updates every second. Gold is shown through PAXG, a gold-backed token that trades around the clock.</p></div>
<div class="box tvbox"><h5>Global markets</h5><div id="tvq"></div><p class="note">Oil, indices, dollar and yields from TradingView. Some quotes can be delayed by the exchange.</p></div>
<div class="box"><h5>Next on the desk</h5><ul>${NEXT.map(n=>`<li><span>${esc(n)}</span></li>`).join("")}</ul></div></aside>`;

/* ===== Live markets ===== */
function tv(el,file,cfg){el.innerHTML="";const box=document.createElement("div");box.className="tradingview-widget-container";const w=document.createElement("div");w.className="tradingview-widget-container__widget";box.appendChild(w);const sc=document.createElement("script");sc.src="https://s3.tradingview.com/external-embedding/embed-widget-"+file+".js";sc.async=true;sc.text=JSON.stringify(cfg);box.appendChild(sc);el.appendChild(box);}
function mountTV(){
  const dark=root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches, theme=dark?"dark":"light";
  tv($("tvtape"),"ticker-tape",{symbols:[{proName:"TVC:UKOIL",title:"Brent"},{proName:"TVC:USOIL",title:"WTI"},{proName:"TVC:GOLD",title:"Gold"},{proName:"TVC:DXY",title:"Dollar index"},{proName:"TVC:US10Y",title:"US 10Y"},{proName:"FOREXCOM:SPXUSD",title:"S&P 500"},{proName:"NSE:NIFTY",title:"Nifty 50"},{proName:"FX_IDC:USDINR",title:"USD/INR"}],showSymbolLogo:false,colorTheme:theme,isTransparent:true,displayMode:"adaptive",locale:"en"});
  tv($("tvq"),"market-quotes",{width:"100%",height:430,symbolsGroups:[{name:"Energy and metals",symbols:[{name:"TVC:UKOIL",displayName:"Brent crude"},{name:"TVC:USOIL",displayName:"WTI crude"},{name:"TVC:GOLD",displayName:"Gold"}]},{name:"Rates and currencies",symbols:[{name:"TVC:US10Y",displayName:"US 10-year yield"},{name:"TVC:DXY",displayName:"Dollar index"},{name:"FX_IDC:USDINR",displayName:"USD/INR"}]},{name:"Equities",symbols:[{name:"FOREXCOM:SPXUSD",displayName:"S&P 500"},{name:"NSE:NIFTY",displayName:"Nifty 50"}]}],showSymbolLogo:false,colorTheme:theme,isTransparent:true,locale:"en"});
  setTimeout(checkTV,12000);
}
const LIVE=[["BTC","Bitcoin","bitcoin"],["ETH","Ethereum","ethereum"],["PAXG","Gold (PAXG)","pax-gold"]];
$("live").innerHTML=LIVE.map(l=>`<li id="r-${l[0]}"><span>${l[1]}</span><span><b class="px">–</b> <small class="ch"></small></span></li>`).join("");
const SOURCES=["Binance","Coinbase"], last={}, prev={};
let ws, srcIdx=0, gotData=false, liveAt=0, wd, retryT;
const setStat=(t,on)=>{$("stat").textContent=t;$("stat").className="stat"+(on?" on":"");};
const showMsg=v=>{$("liveMsg").style.display=v?"block":"none";};
function paint(key,price,pct,label){
  const li=$("r-"+key); if(!li||!isFinite(price)) return;
  const px=li.querySelector(".px"),ch=li.querySelector(".ch"),live=label.indexOf("Live")===0;
  px.textContent="$"+price.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
  if(prev[key]!=null&&price!==prev[key]){px.className="px "+(price>prev[key]?"fu":"fd");setTimeout(()=>px.className="px",600);}
  prev[key]=price; last[key]=Date.now();
  ch.textContent=(pct>=0?"+":"")+pct.toFixed(2)+"%";ch.className="ch "+(pct>=0?"up":"down");
  if(live){liveAt=Date.now();gotData=true;}
  if(live||Date.now()-liveAt>20000){setStat(label+" · "+new Date().toLocaleTimeString("en-GB"),live);}
  showMsg(false);
}
/* Source chain: Binance, then Coinbase, then a slower CoinGecko poll (see poll below). */
function connect(){
  clearTimeout(wd);clearTimeout(retryT);
  if(ws){ws.onclose=ws.onerror=ws.onmessage=null;try{ws.close();}catch(e){}}
  if(srcIdx>=SOURCES.length){srcIdx=0;retryT=setTimeout(connect,60000);return;}
  const name=SOURCES[srcIdx];let moved=false;
  const fail=()=>{if(moved)return;moved=true;if(gotData){gotData=false;srcIdx=0;retryT=setTimeout(connect,3000);return;}srcIdx++;connect();};
  try{
    if(name==="Binance"){
      ws=new WebSocket("wss://stream.binance.com:9443/stream?streams="+LIVE.map(l=>l[0].toLowerCase()+"usdt@miniTicker").join("/"));
      ws.onmessage=e=>{const d=JSON.parse(e.data).data;if(!d)return;const c=+d.c,o=+d.o;paint(d.s.replace("USDT",""),c,(c-o)/o*100,"Live · Binance");};
    }else{
      ws=new WebSocket("wss://ws-feed.exchange.coinbase.com");
      ws.onopen=()=>ws.send(JSON.stringify({type:"subscribe",product_ids:["BTC-USD","ETH-USD"],channels:["ticker"]}));
      ws.onmessage=e=>{const d=JSON.parse(e.data);if(d.type!=="ticker")return;const p=+d.price,o=+d.open_24h;paint(d.product_id.split("-")[0],p,(p-o)/o*100,"Live · Coinbase");};
    }
    ws.onerror=fail;ws.onclose=fail;
    wd=setTimeout(()=>{if(!gotData)fail();},8000);
  }catch(e){fail();}
}
async function poll(){
  try{
    const r=await fetch("https://api.coingecko.com/api/v3/simple/price?ids="+LIVE.map(l=>l[2]).join(",")+"&vs_currencies=usd&include_24hr_change=true");
    if(!r.ok)throw new Error("status "+r.status);
    const j=await r.json();
    LIVE.forEach(l=>{const d=j[l[2]];if(d&&(!last[l[0]]||Date.now()-last[l[0]]>20000))paint(l[0],d.usd,d.usd_24h_change||0,"Delayed · CoinGecko");});
  }catch(e){if(!Object.keys(last).length){setStat("Offline",false);showMsg(true);}}
}
function startLive(){connect();poll();setInterval(poll,30000);}
$("retry").addEventListener("click",()=>{srcIdx=0;showMsg(false);setStat("Connecting…",false);connect();poll();});
function checkTV(){["tvtape","tvq"].forEach(id=>{const el=$(id);if(el&&!el.querySelector("iframe")&&!el.querySelector(".tv-err"))el.insertAdjacentHTML("beforeend",'<p class="err tv-err">Market widgets could not load. An ad blocker or network restriction may be blocking TradingView.</p>');});}
$("toggle").addEventListener("click", () => { const all = [...document.querySelectorAll("details.story")], open = all.some(d=>!d.open); all.forEach(d => d.open = open); $("toggle").textContent = open ? "Collapse all" : "Expand all"; });

window.addEventListener("scroll", () => { const h = document.documentElement; $("prog").style.width = (h.scrollTop / Math.max(1,h.scrollHeight - h.clientHeight) * 100) + "%"; }, {passive:true});

const root = document.documentElement;
try { const t = localStorage.getItem("ml-theme"); if(t) root.dataset.theme = t; } catch(e){}
$("theme").addEventListener("click", () => { const dark = root.dataset.theme ? root.dataset.theme==="dark" : matchMedia("(prefers-color-scheme: dark)").matches; root.dataset.theme = dark ? "light" : "dark"; try{ localStorage.setItem("ml-theme", root.dataset.theme); }catch(e){} mountTV(); });
render(); mountTV(); startLive();
