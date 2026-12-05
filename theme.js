// the look of the reference room (clear frosted glass, white type, white main button) and a side dock that tucks itself away
(() => {
  const css = `
:root:root{--glass:rgba(168,160,156,.34);--blue:#fff;--label:#fff;--sep:rgba(255,255,255,.2);--fill:rgba(255,255,255,.12)}
:root:root body nav.glass,:root:root body .drawer.glass,:root:root body #livePanel.glass,:root:root body #panel.glass,:root:root body #closer,:root:root body #notice.glass,:root:root body #tools.glass,:root:root body #toast.glass,:root:root body #liveBar button,:root:root body #tools button,:root:root body #musicBtn,:root:root body #countdown,:root:root body #nogl.glass{background:rgba(168,160,156,.34)!important;color:#fff!important;border:1px solid rgba(255,255,255,.5)!important;-webkit-backdrop-filter:blur(24px) saturate(1.25)!important;backdrop-filter:blur(24px) saturate(1.25)!important;box-shadow:0 8px 28px rgba(0,0,0,.22)!important;text-shadow:0 1px 3px rgba(0,0,0,.45)}
:root:root body #tools.glass{border-radius:99px!important}
:root:root body #countdown *,:root:root body #countdown .cdRow b{color:#fff!important}
:root:root body .drawer.glass,:root:root body #panel.glass{background:rgba(128,118,116,.46)!important;border-radius:32px!important}
:root:root body .drawer,:root:root body .drawer :is(h2,h3,h4,p,b,span,label,small,li,.soft,.msg),:root:root body #livePanel :is(h2,h3,p,b,span,label,li,.soft){color:#fff!important}
:root:root body .drawer :is(.subcard,.pane,.card,#eventBox,.reveal,.mini-wish,article),:root:root body #livePanel ul{background:rgba(255,255,255,.12)!important;border:1px solid rgba(255,255,255,.34)!important;border-radius:24px;box-shadow:none!important;color:#fff}
:root:root body .drawer :is(input:not([type=file]),textarea){background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.3)!important;color:#fff!important;border-radius:14px}
:root:root body .drawer :is(input,textarea)::placeholder{color:rgba(255,255,255,.6)}
:root:root body .drawer button:not(.primary):not([style*="--c"]):not(.grab),:root:root body .drawer :is(.photoPick,.linkSong),:root:root body #musicHost button,:root:root body #notice button{background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.24)!important;color:#fff!important;border-radius:99px;box-shadow:none!important}
:root:root body .drawer button[aria-pressed=true]:not([style*="--c"]):not(.grab),:root:root body .seg button[aria-pressed=true]{background:rgba(255,255,255,.92)!important;color:#1b1820!important;text-shadow:none}
:root:root body .drawer button[aria-pressed=true] :is(span,b,small){color:#1b1820!important;text-shadow:none}
:root:root body .drawer #icons button.in{border:2px solid #fff!important}
:root:root body button.primary,:root:root body #closer button,:root:root body .drawer button.primary{background:#fff!important;color:#1b1820!important;border:0!important;border-radius:99px!important;box-shadow:0 8px 22px rgba(0,0,0,.28)!important;text-shadow:none}
:root:root body button.primary *{color:#1b1820!important}
:root:root body nav.glass{border-radius:99px!important}
:root:root body nav.glass #links a{color:#fff!important;background:transparent!important;box-shadow:none!important;border-radius:99px!important}
:root:root body nav.glass #links a[aria-current]{background:rgba(255,255,255,.92)!important;color:#1b1820!important;text-shadow:none}
:root:root body .grab{opacity:.7}
:root:root body #toast{border-radius:99px;font-weight:500}
:root:root body #iosAlert{background:rgba(128,118,116,.55);color:#fff;border:1px solid rgba(255,255,255,.24);border-radius:26px;-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px)}
:root:root body #iosAlert :is(h2,p){color:#fff}
:root:root body #iosAlert button{background:#fff!important;color:#1b1820!important;width:calc(100% - 2rem);margin:0 1rem 1rem;border:0;border-radius:99px}
/* the side capsules keep their shape: rounded column of words, round buttons in a track */
:root:root body nav.glass{border-radius:30px!important;padding:5px!important}
:root:root body nav.glass #links a{min-height:56px!important;border-radius:22px!important;font-size:.74rem!important}
:root:root body #tools button{border-radius:50%!important}
:root:root body #closer{border-radius:99px!important}
@media (max-width:860px){:root:root body #closer{border-radius:34px!important}}
:root:root body #countdown{border-radius:99px!important}
/* the character page stays hidden; headings are white too */
:root:root:root body nav.glass #links a[href="#me"]{display:none!important}
:root:root:root body .drawer.glass :is(h1,h2,h3,header b){color:#fff!important}
/* the chosen ornament: one fine ring around it, nothing over it */
:root:root:root body .ring.on i{left:-34px;top:-34px;width:68px;height:68px;border:1.5px solid rgba(255,236,200,.85)!important;background:transparent!important;box-shadow:0 0 10px rgba(255,214,140,.35)}
:root:root:root body .ring.on i::before,:root:root:root body .ring.on i::after{display:none}
/* one capsule per control, like the reference bar: no boxes inside boxes */
:root:root:root:root body .drawer.glass :is(.row[role=group],.row.mini),:root:root:root:root body #eventSet,:root:root:root:root body #panel .seg{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:2px!important;width:100%!important;max-width:26rem!important;box-sizing:border-box;margin-inline:auto!important;padding:5px!important;border-radius:99px!important;background:rgba(168,160,156,.34)!important;border:1px solid rgba(255,255,255,.5)!important}
:root:root:root:root body .drawer.glass :is(.row[role=group],.row.mini) button:not(.primary):not(.grab),:root:root:root:root body #panel .seg button{flex:1 1 0;min-width:0;min-height:40px!important;padding:0 .4rem!important;border:0!important;border-radius:99px!important;background:transparent!important;box-shadow:none!important;white-space:nowrap;color:#fff!important}
:root:root:root:root body .drawer.glass :is(.row[role=group],.row.mini) button[aria-pressed=true]:not(.primary):not(.grab),:root:root:root:root body #panel .seg button[aria-pressed=true]{background:#fff!important;color:#1b1820!important;text-shadow:none}
:root:root:root:root body .drawer.glass #eventBox{background:transparent!important;border:0!important;padding:0!important;text-align:center}
:root:root:root:root body #eventSet[hidden]{display:none!important}
:root:root:root:root body #eventSet{margin-top:.6rem!important}
:root:root:root:root body .drawer.glass #eventSet input{flex:1;min-width:0;width:auto!important;min-height:40px!important;margin:0!important;padding:0 .9rem!important;background:transparent!important;border:0!important;border-radius:99px!important;color-scheme:dark}
:root:root:root:root body .drawer.glass #eventSet button:not(.primary):not(.grab){flex:none;min-height:40px!important;margin:0!important;padding:0 1.1rem!important;border:0!important;border-radius:99px!important;background:#fff!important;color:#1b1820!important;text-shadow:none}
:root:root:root:root body .row[role=group] button,:root:root:root:root body .seg button{transform:none!important;translate:none!important;margin:0!important}
:root:root:root:root body #panel :is(input[type=text],input:not([type]),textarea){background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.4)!important;color:#fff!important;border-radius:99px!important;padding-inline:1.1rem!important}
:root:root:root:root body #panel textarea{border-radius:24px!important}
:root:root:root:root body #panel :is(input,textarea)::placeholder{color:rgba(255,255,255,.6)}
:root:root:root:root body .drawer.glass #wall>p,:root:root:root:root body .drawer.glass .empty{color:#fff!important;opacity:.9}
:root:root body #backTree{position:fixed;z-index:60;left:.7rem;top:calc(.7rem + env(safe-area-inset-top,0px));display:none;align-items:center;gap:.35rem;min-height:44px;padding:0 1.1rem 0 .85rem;border-radius:99px;background:#fff;color:#1b1820;font:600 .9rem Prompt,sans-serif;text-decoration:none;box-shadow:0 8px 22px rgba(0,0,0,.28)}
:root:root body[data-view]:not([data-view=tree]) #backTree{display:flex}
#backTree:active{scale:.96}
/* side dock */
:root:root body :is(nav.glass,#tools,#musicBtn){transition:transform .45s cubic-bezier(.32,.72,0,1),opacity .3s,visibility 0s}
:root:root body.tucked :is(nav.glass,#tools,#musicBtn){transform:translateX(calc(100% + 2rem))!important;opacity:0;visibility:hidden;pointer-events:none;transition:transform .45s cubic-bezier(.32,.72,0,1),opacity .3s,visibility 0s .45s}
#dockTab{position:fixed;z-index:24;right:0;top:42%;width:30px;height:96px;padding:0;border:0;background:transparent;cursor:pointer;display:none;touch-action:none}
#dockTab::after{content:"";position:absolute;right:5px;top:14px;width:6px;height:68px;border-radius:6px;background:rgba(255,255,255,.88);box-shadow:0 2px 10px rgba(0,0,0,.45)}
body.tucked #dockTab{display:block}
@media (max-width:600px){
:root:root:root body nav.glass{width:3.5rem!important;padding:3px!important;border-radius:24px!important;right:.4rem!important}
:root:root:root body nav.glass #links{gap:2px}
:root:root:root body nav.glass #links a{min-height:42px!important;border-radius:20px!important;font-size:.64rem!important;padding:0 .1rem!important}
:root:root:root body #tools.glass{width:auto!important;min-width:0!important;padding:3px!important;gap:3px!important;right:.4rem!important}
:root:root:root body #tools.glass button{width:38px!important;height:38px!important;min-width:0!important;min-height:0!important;padding:0!important;font-size:1.05rem!important;line-height:1.1!important}
:root:root:root body #tools.glass button:last-child{font-size:.52rem!important}
:root:root:root body #musicBtn{zoom:.85}
}`;
  document.head.append(Object.assign(document.createElement('style'), { id: 'refTheme', textContent: css }));
  const tab = Object.assign(document.createElement('button'), { type: 'button', id: 'dockTab', ariaLabel: document.documentElement.lang === 'th' || (typeof LANG !== 'undefined' && LANG === 'th') ? 'แสดงปุ่มด้านข้าง' : 'Show side buttons' });
  document.body.append(tab);
  // no alert box: every message is the same small bubble in the middle, and it leaves by itself
  let hush;
  window.iosAlert = (title, text) => { const t = document.getElementById('toast'); t.textContent = text; t.classList.add('on'); clearTimeout(hush); hush = setTimeout(() => t.classList.remove('on'), 2800); };
  const back = Object.assign(document.createElement('a'), { id: 'backTree', href: '#tree', innerHTML: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>' });
  back.append(Object.assign(document.createElement('span'), { textContent: typeof LANG !== 'undefined' && LANG === 'en' ? 'Back to the tree' : 'กลับไปที่ต้นไม้' }));
  document.body.append(back);
  const speak = Object.assign(document.createElement('button'), { type: 'button', id: 'langBtn', textContent: LANG === 'th' ? '🌐 EN' : '🌐 ไทย' });
  speak.onclick = () => { try { localStorage.setItem('xmas-lang', LANG === 'th' ? 'en' : 'th'); } catch {}
    // fade to the same cover the next page opens with, then reload underneath it
    const c = Object.assign(document.createElement('div'), { id: 'cover', className: 'new', innerHTML: '<b>Christmas Together</b><i></i>' });
    speak.disabled = true; document.body.append(c); setTimeout(() => location.reload(), 260); };
  document.getElementById('liveBar').append(speak);
  if (window.GFX) {
    const g = Object.assign(document.createElement('button'), { type: 'button', id: 'gfxBtn', textContent: GFX.label() });
    g.onclick = () => GFX.open(); document.getElementById('liveBar').append(g);
    // first visit: offer the choice once, with the recommendation marked
    // first visit: the sheet is already up (opened by the page itself); keep the keyboard from popping up behind it
    if (!GFX.saved) addEventListener('load', () => { if (document.getElementById('gfxSheet')) document.activeElement?.blur(); });
  }
  let timer;
  const rest = () => { clearTimeout(timer); timer = setTimeout(() => document.body.classList.add('tucked', 'tuckedL'), window.DOCK_IDLE ?? 180000); };
  const show = () => { document.body.classList.remove('tucked'); rest(); };
  tab.onclick = show;
  tab.onpointermove = e => { if (e.buttons) show(); };
  for (const type of ['pointerdown', 'keydown', 'focusin']) addEventListener(type, e => { if (e.target.closest?.('nav,#tools,#musicBtn,#liveBar,#livePanel,#quick')) rest(); }, true);
  rest();
})();

// playful motion on the upload (gift) page, matching the tree page: snow, fairy lights, a lively photo picker
(() => {
  const view = document.getElementById('v-gifts'), box = document.getElementById('giftBox');
  if (!view || !box) return;
  const css = document.createElement('style'); css.id = 'upMotion';
  css.textContent = `
#upSnow{position:fixed;inset:0;z-index:30;pointer-events:none;overflow:hidden}
#upSnow i{position:absolute;top:-12px;border-radius:50%;background:#fff;box-shadow:0 0 6px #fff;animation:upFall linear infinite}
@keyframes upFall{to{transform:translate3d(var(--dx),105vh,0)}}
#upLights{display:flex;justify-content:space-between;height:22px;margin:0 6px 4px;position:relative;pointer-events:none}
#upLights::before{content:"";position:absolute;left:0;right:0;top:4px;height:1px;background:rgba(255,255,255,.35)}
#upLights i{width:8px;height:11px;margin-top:5px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--c);box-shadow:0 0 10px 2px var(--c);animation:upBlink 2.4s ease-in-out infinite;animation-delay:var(--d)}
@keyframes upBlink{50%{opacity:.35;box-shadow:0 0 3px var(--c)}}
:root:root:root body #giftBox label.photoPick{position:relative;overflow:hidden;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:112px;border:1.5px dashed rgba(255,255,255,.7)!important;border-radius:22px!important;background:rgba(255,255,255,.12)!important;color:#fff!important;transition:transform .2s,background .2s}
:root:root:root body #giftBox label.photoPick::before{content:"🎄  🎁  ⭐";white-space:pre;font-size:1.5rem;animation:upBob 2.2s ease-in-out infinite}
:root:root:root body #giftBox label.photoPick::after{content:"";position:absolute;inset:0 auto 0 -60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent);animation:upShine 3.6s ease-in-out infinite;pointer-events:none}
:root:root:root body #giftBox label.photoPick:active{transform:scale(.97);background:rgba(255,255,255,.22)!important}
@keyframes upBob{50%{transform:translateY(-6px)}}
@keyframes upShine{55%,100%{left:130%}}
#giftBox #cardPad:not([hidden]){display:block;width:calc(100% - 20px);margin:14px auto;border:8px solid #fff;border-bottom-width:24px;border-radius:6px;box-shadow:0 14px 28px rgba(0,0,0,.4);box-sizing:border-box;transform-origin:50% 0;animation:upPop .7s cubic-bezier(.2,1.5,.4,1),upSway 4.5s ease-in-out .7s infinite}
@keyframes upPop{from{opacity:0;transform:scale(.6) rotate(-9deg)}}
@keyframes upSway{0%,100%{transform:rotate(0)}25%{transform:rotate(1.2deg)}75%{transform:rotate(-1.2deg)}}
@media (prefers-reduced-motion:reduce){#upSnow{display:none}#upLights i,#giftBox label.photoPick::before,#giftBox label.photoPick::after,#giftBox #cardPad{animation:none!important}}`;
  document.head.append(css);
  const make = (id, n, each) => { const d = document.createElement('div'); d.id = id; d.setAttribute('aria-hidden', 'true');
    for (let k = 0; k < n; k++) { const i = document.createElement('i'); each(i.style, k); d.append(i); } return d; };
  view.append(make('upSnow', 28, (s, k) => { const size = 2 + (k * 7) % 5; s.left = (k * 37) % 100 + '%'; s.width = s.height = size + 'px';
    s.opacity = .35 + (k % 5) * .12; s.animationDuration = 7 + (k * 3) % 8 + 's'; s.animationDelay = -((k * 11) % 14) + 's'; s.setProperty('--dx', ((k % 7) - 3) * 14 + 'px'); }));
  box.prepend(make('upLights', 14, (s, k) => { s.setProperty('--c', ['#ff6b7a', '#ffd76a', '#7be8a8', '#7fc0ff'][k % 4]); s.setProperty('--d', -(k % 4) * .6 + 's'); }));
  const pad = document.getElementById('cardPad');
  if (pad) new MutationObserver(() => { if (pad.hidden || !pad.offsetWidth || typeof FX === 'undefined') return; const r = pad.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, FX.GOLD, 40, 200, .1); })
    .observe(pad, { attributes: true, attributeFilter: ['hidden'] });
})();

// tidy button columns: nothing overlaps on phones, both sides line up
(() => {
  const css = document.createElement('style'); css.id = 'tidyButtons';
  css.textContent = `
@media (max-width:600px){
:root:root:root body #liveBar{gap:6px;align-items:stretch;width:7rem;left:.5rem}
:root:root:root body #liveBar button{width:100%;min-height:36px!important;height:36px;margin:0!important;padding:0 .6rem!important;font-size:.76rem!important;display:flex;align-items:center;justify-content:flex-start;gap:.25rem;white-space:nowrap}
:root:root:root body #tools.glass{width:3.5rem!important;display:flex!important;flex-direction:column;align-items:center!important}
:root:root:root body[data-view=tree] #musicBtn{top:var(--music-top,16rem)!important;left:.5rem!important;width:40px!important;height:40px!important;min-width:0!important;min-height:0!important;zoom:1!important}
}
/* only the right-hand buttons tuck away */
:root:root:root body.tucked #musicBtn{transform:none!important;opacity:1;visibility:visible;pointer-events:auto}`;
  document.head.append(css);
  const bar = document.getElementById('liveBar');
  const place = () => { const r = bar.getBoundingClientRect(); if (r.height) document.documentElement.style.setProperty('--music-top', Math.round(r.bottom + 6) + 'px'); };
  new ResizeObserver(place).observe(bar); addEventListener('resize', place); addEventListener('hashchange', () => requestAnimationFrame(place)); setTimeout(place, 1500);
})();

// each side folds away on demand: a small arrow tucks it, the white handle at the edge brings it back
(() => {
  const css = document.createElement('style'); css.id = 'foldSides';
  css.textContent = `
:root:root:root body :is(#foldL,#foldR){position:fixed;z-index:24;width:34px;height:34px;min-width:0;min-height:0;padding:0;margin:0;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.2);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#fff;font:600 20px/1 system-ui,sans-serif;display:none;place-items:center;cursor:pointer}
#foldL{left:.5rem;top:var(--fold-l,18rem)}
#foldR{right:calc(.4rem + 11px);top:var(--fold-r,15rem)}
:root:root:root body[data-view=tree]:not(.tucked) #foldR,:root:root:root body[data-view=tree]:not(.tuckedL) #foldL{display:grid}
:root:root:root body:has(#p-compose:not([hidden]),#p-read:not([hidden])) :is(#foldL,#foldR,#dockTabL){display:none}
:root:root:root body :is(#liveBar,#musicBtn){transition:transform .45s cubic-bezier(.32,.72,0,1),opacity .3s,visibility 0s}
:root:root:root body.tuckedL :is(#liveBar,#musicBtn){transform:translateX(calc(-100% - 2rem))!important;opacity:0;visibility:hidden;pointer-events:none;transition:transform .45s cubic-bezier(.32,.72,0,1),opacity .3s,visibility 0s .45s}
:root:root:root body.tuckedL #livePanel{display:none}
#dockTabL{position:fixed;z-index:24;left:0;top:34%;width:30px;height:96px;padding:0;border:0;background:transparent;cursor:pointer;display:none;touch-action:none}
#dockTabL::after{content:"";position:absolute;left:5px;top:14px;width:6px;height:68px;border-radius:6px;background:rgba(255,255,255,.88);box-shadow:0 2px 10px rgba(0,0,0,.45)}
body.tuckedL[data-view=tree] #dockTabL{display:block}`;
  document.head.append(css);
  const th = typeof LANG !== 'undefined' && LANG === 'th';
  const make = (id, text, label) => { const b = Object.assign(document.createElement('button'), { type: 'button', id, textContent: text, ariaLabel: label }); document.body.append(b); return b; };
  const hideName = th ? 'พับปุ่มเก็บ' : 'Fold buttons away', showName = th ? 'แสดงปุ่มด้านข้าง' : 'Show side buttons';
  make('foldL', '\u2039', hideName).onclick = () => document.body.classList.add('tuckedL');
  make('foldR', '\u203a', hideName).onclick = () => document.body.classList.add('tucked');
  const tab = make('dockTabL', '', showName), open = () => document.body.classList.remove('tuckedL');
  tab.onclick = open; tab.onpointermove = e => { if (e.buttons) open(); };
  // the arrows sit right under whatever their column holds
  const place = () => { const set = (name, el) => { if (!el || !el.offsetHeight) return; const v = Math.round(el.offsetTop + el.offsetHeight + 6) + 'px', s = document.documentElement.style; if (s.getPropertyValue(name) !== v) s.setProperty(name, v); }; // write only on change: no restyle every second
    const music = document.getElementById('musicBtn'); set('--fold-l', music && !music.hidden ? music : document.getElementById('liveBar')); set('--fold-r', document.querySelector('nav.glass')); };
  const watch = new ResizeObserver(place); for (const el of document.querySelectorAll('#liveBar,#musicBtn,nav.glass')) watch.observe(el);
  addEventListener('resize', place); addEventListener('hashchange', () => requestAnimationFrame(place)); setInterval(place, 1000);
})();

// long labels never run into each other
(() => {
  const css = document.createElement('style'); css.id = 'noOverlap';
  css.textContent = `
:root:root:root body .drawer .row.mini.row.mini:not(:has([aria-pressed][data-tab],[role=tab],[aria-selected])):has(button:nth-child(3)){display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:4px!important;width:100%!important;padding:5px!important;border-radius:24px!important;box-sizing:border-box}
:root:root:root body .drawer .row.mini.row.mini:has(button:nth-child(3)) button:not([hidden]){width:100%!important;flex:none!important;min-width:0!important;min-height:44px;white-space:normal!important;overflow-wrap:anywhere;line-height:1.3;padding:.4rem .8rem!important;box-sizing:border-box}
:root:root:root body .drawer :is(.row,[role=group]) button{min-width:0;overflow-wrap:anywhere}
:root:root:root body .drawer button[data-f]{padding-left:.35rem!important;padding-right:.35rem!important;white-space:normal;line-height:1.25;font-size:.76rem!important}
:root:root:root body:not([data-view=tree]) #musicBtn{left:auto!important;right:.6rem!important;top:calc(.6rem + env(safe-area-inset-top,0px))!important}`;
  document.head.append(css);
})();

// smoother over the moving 3D scene: a light blur costs the phone's graphics chip far less than a deep one
(() => {
  const css = document.createElement('style'); css.id = 'smooth';
  css.textContent = `
:root:root:root body :is(nav.glass,.drawer.glass,#livePanel.glass,#panel,#closer,#notice.glass,#tools.glass,#toast.glass,#countdown){-webkit-backdrop-filter:blur(12px) saturate(1.25)!important;backdrop-filter:blur(12px) saturate(1.25)!important}
:root:root:root body :is(#liveBar button,#tools button,#musicBtn,#foldL,#foldR){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
:root:root:root body :is(button,a,label){touch-action:manipulation;-webkit-tap-highlight-color:transparent}
:root:root:root body .drawer{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
:root:root:root body #musicBtn svg{fill:#fff}`;
  document.head.append(css);
})();

// liquid glass: one capsule, icon + label, and a white pill that flows to whatever is chosen
(() => {
  const css = document.createElement('style'); css.id = 'liquid';
  const R = ':root:root:root:root body';
  css.textContent = `
${R} :is(nav.glass,#links,.liqBox,#tools.glass){box-sizing:border-box}
${R} nav.glass,${R} .liqBox,${R} #tools.glass{background:linear-gradient(160deg,rgba(255,255,255,.30),rgba(255,255,255,.08) 45%,rgba(255,255,255,.18))!important;border:1px solid rgba(255,255,255,.45)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.65),inset 0 -6px 12px rgba(255,255,255,.08),0 10px 26px rgba(0,0,0,.28)!important}
${R} .liqBox{position:relative;isolation:isolate}
${R} nav.glass #links{position:relative;isolation:isolate}
${R} nav.glass #links #dot{display:none!important}
${R} nav.glass #links a[href]:not([href="#me"]){position:relative;z-index:1;display:flex!important;flex-direction:column!important;align-items:center;justify-content:center;gap:2px;min-height:50px!important;transition:color .3s,transform .2s}
${R} nav.glass #links a svg{display:block!important;width:20px!important;height:20px!important;margin:0!important;flex:none}
${R} nav.glass #links a[aria-current],${R} .liqBox button[aria-pressed=true]{background:transparent!important;box-shadow:none!important;color:#1b1820!important;text-shadow:none!important}
${R} .liqBox button{position:relative;z-index:1;background:transparent!important;box-shadow:none!important;border-color:transparent!important;transition:color .3s,transform .2s}
${R} :is(nav.glass #links a,.liqBox button,#tools button):active{transform:scale(.93)}
.liqPill{position:absolute;left:0;top:0;z-index:0;pointer-events:none;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.97),rgba(255,250,240,.84));box-shadow:inset 0 1px 0 #fff,0 4px 14px rgba(0,0,0,.24);transition:transform .5s cubic-bezier(.34,1.35,.5,1),width .4s cubic-bezier(.34,1.35,.5,1),height .4s cubic-bezier(.34,1.35,.5,1),opacity .2s}
${R} nav.glass #links a[href="#me"]{display:none!important}
nav .liqPill{border-radius:20px}
@media (max-width:600px){${R} nav.glass #links a[href] span:not(.liqPill){font-size:.6rem!important;white-space:nowrap}}
@media (prefers-reduced-motion:reduce){.liqPill{transition:none}}`;
  document.head.append(css);
  const glide = (box, chosen) => {
    if (!box) return;
    const pill = Object.assign(document.createElement('span'), { className: 'liqPill' }); pill.setAttribute('aria-hidden', 'true'); box.append(pill); // last, so position-based rules still count the buttons
    const move = () => { const t = box.querySelector(chosen); if (!t || !t.offsetWidth) { pill.style.opacity = 0; return; }
      pill.style.opacity = 1; pill.style.width = t.offsetWidth + 'px'; pill.style.height = t.offsetHeight + 'px'; pill.style.transform = `translate(${t.offsetLeft}px,${t.offsetTop}px)`; };
    new MutationObserver(move).observe(box, { subtree: true, attributes: true, attributeFilter: ['aria-current', 'aria-pressed', 'hidden'] });
    const size = new ResizeObserver(move); size.observe(box); for (const c of box.children) size.observe(c);
    addEventListener('hashchange', () => requestAnimationFrame(move)); move();
  };
  glide(document.getElementById('links'), 'a[aria-current]');
  for (const box of [document.getElementById('wPrivacy'), document.querySelector('#extras [role=group]'), document.querySelector('#wallBox [role=group]')]) {
    if (!box) continue; box.classList.add('liqBox'); glide(box, 'button[aria-pressed=true]'); }
})();

// page layout after the owner's mock: big title, one info pill, menu button, stacked tiles, people pill, snowy action card
(() => {
  const th = typeof LANG !== 'undefined' && LANG === 'th', $ = id => document.getElementById(id);
  const node = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const R = ':root:root:root:root:root body', css = node('style', { id: 'mockLayout' });
  const glass = 'background:linear-gradient(160deg,rgba(255,235,225,.34),rgba(120,50,40,.30))!important;border:1px solid rgba(255,255,255,.45)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.55),0 8px 20px rgba(40,8,4,.28)!important;color:#fff!important';
  css.textContent = `
${R} #brandTitle{position:fixed!important;z-index:22;left:50%!important;right:auto!important;translate:-50% 0!important;transform:none!important;top:calc(.75rem + env(safe-area-inset-top,0px))!important;width:max-content!important;max-width:calc(100% - 1rem);margin:0!important;padding:0!important;white-space:nowrap;font:italic 500 clamp(1.05rem,5.6vw,1.7rem)/1.4 Georgia,'Times New Roman',serif!important;color:#fff7ea!important;text-shadow:0 2px 10px rgba(40,5,5,.7)!important;background:none!important;border:0!important;box-shadow:none!important}
${R} #brandTitle::before{content:"🎄 ";font-style:normal;font-size:.9em}
${R} #brandTitle::after{content:" ✦";font-style:normal;font-size:.7em;color:#ffe3a0}
${R} #countdown{top:calc(3.5rem + env(safe-area-inset-top,0px))!important;height:34px!important;width:max-content;max-width:calc(100% - 1rem);gap:.45rem;padding:0 .8rem!important;white-space:nowrap;${glass}}
${R} #countdown .cdName{display:flex;align-items:center;gap:.35rem;font:500 .74rem/1 Prompt,sans-serif;padding-right:.5rem;border-right:1px solid rgba(255,255,255,.4)}
${R} #countdown .cdName::before{content:"";width:9px;height:9px;border-radius:50%;background:#4dfa86;box-shadow:0 0 7px #4dfa86}
${R} #countdown .cdRow::before{content:"🕐";font-size:.8rem;margin-right:.3rem}
${R} #countdown :is(.cdRow b,.cdRow small,.cdRow>span::before){color:#fff!important;font-size:.76rem!important}
${R}[data-view=tree] #menuBtn{display:grid}
${R} #menuBtn{display:none;position:fixed;z-index:25;right:.6rem;top:calc(.7rem + env(safe-area-inset-top,0px));width:42px;height:42px;min-width:0;min-height:0;padding:0;margin:0;border-radius:50%;place-items:center;font:600 20px/1 system-ui,sans-serif;cursor:pointer;${glass}}
${R} :is(#liveBar,#tools,#musicBtn,#foldL,#dockTabL){display:none!important}
${R}.menu[data-view=tree] #liveBar{display:flex!important;flex-direction:column;position:fixed!important;z-index:27;left:auto!important;right:5.2rem!important;top:calc(6.2rem + env(safe-area-inset-top,0px))!important;width:8rem!important;gap:6px;opacity:1!important;visibility:visible!important;transform:none!important;pointer-events:auto!important}
${R}.menu[data-view=tree] #tools{display:flex!important;flex-direction:row!important;position:fixed!important;z-index:27;left:auto!important;right:5.2rem!important;top:calc(11.6rem + env(safe-area-inset-top,0px))!important;bottom:auto!important;width:8rem!important;justify-content:space-between;align-items:center;padding:3px!important;translate:none!important;opacity:1!important;visibility:visible!important;transform:none!important;pointer-events:auto!important}
${R}.menu[data-view=tree] #musicBtn:not([hidden]){display:grid!important;position:fixed!important;left:auto!important;right:5.2rem!important;top:calc(15rem + env(safe-area-inset-top,0px))!important;opacity:1!important;visibility:visible!important;transform:none!important;pointer-events:auto!important}
${R}:not([data-view=tree]) #musicBtn:not([hidden]){display:grid!important}
${R} nav.glass{background:none!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:0!important;width:4rem!important;right:.5rem!important;top:calc(6.4rem + env(safe-area-inset-top,0px))!important}
${R} nav.glass #links{gap:3px!important}
${R} nav.glass #links :is(a[href]:not([href="#me"]),#peopleTile){display:flex!important;flex-direction:column!important;align-items:center;justify-content:center;gap:3px;width:100%!important;height:60px;min-height:60px!important;margin:0!important;padding:0!important;border-radius:20px!important;font:500 .62rem/1.1 Prompt,sans-serif!important;${glass}}
${R} nav.glass #links a[href][aria-current]{background:transparent!important;color:#1b1820!important}
${R} nav.glass #links #peopleTile{position:relative;z-index:1;cursor:pointer}
${R} nav.glass #peopleTile svg{width:22px;height:22px}
nav .liqPill{border-radius:20px}
@media (max-height:720px){${R}:not([data-view=tree]) nav.glass{top:calc(3.7rem + env(safe-area-inset-top,0px))!important;width:3.4rem!important}${R}:not([data-view=tree]) nav.glass #links :is(a[href]:not([href="#me"]),#peopleTile){height:40px;min-height:40px!important;border-radius:14px!important;gap:0}${R}:not([data-view=tree]) nav.glass #links svg{width:17px!important;height:17px!important}${R}:not([data-view=tree]) nav.glass #links #peopleTile#peopleTile{display:none!important}}
${R} #liveBtn{position:fixed;z-index:22;left:.6rem;bottom:calc(7.4rem + env(safe-area-inset-bottom,0px));top:auto;width:auto!important;height:40px;min-height:0;display:flex!important;align-items:center;gap:.3rem;padding:0 .85rem!important;border-radius:99px!important;font:500 .76rem/1 Prompt,sans-serif!important;${glass}}
${R} #liveBtn::before{content:"";width:9px;height:9px;border-radius:50%;background:#4dfa86;box-shadow:0 0 7px #4dfa86;margin-right:.1rem}
${R} #liveBtn::after{content:"${th ? 'ร่วมตกแต่ง' : 'decorating'}"}
${R}:not([data-view=tree]) #liveBtn,${R}:has(#p-compose:not([hidden]),#p-read:not([hidden])) :is(#liveBtn,#menuBtn,#liveBar,#tools){display:none!important}
${R} #livePanel{top:auto!important;left:.6rem!important;bottom:calc(10.2rem + env(safe-area-inset-bottom,0px))!important;max-height:40dvh}
${R} #closer{position:fixed!important;left:50%!important;right:auto!important;translate:-50% 0!important;transform:none!important;bottom:calc(.8rem + env(safe-area-inset-bottom,0px))!important;width:min(30rem,calc(100% - 1.2rem))!important;height:5.4rem;box-sizing:border-box;display:flex!important;flex-direction:row!important;align-items:center;gap:.7rem;padding:.5rem .8rem!important;border-radius:34px!important;background:linear-gradient(180deg,#fff6ef,#f6ddd2)!important;border:1px solid #fff!important;box-shadow:inset 0 -5px 10px rgba(170,90,70,.14),0 12px 26px rgba(40,8,4,.35)!important;color:#241a1c!important;overflow:visible!important;cursor:pointer;pointer-events:auto!important}
${R} #closer::before{content:"";position:absolute;left:2rem;right:2rem;top:-5px;height:9px;pointer-events:none;border-radius:50%;background:radial-gradient(ellipse 18% 100% at 12% 100%,#fff 96%,transparent),radial-gradient(ellipse 26% 70% at 40% 100%,#fff 96%,transparent),radial-gradient(ellipse 20% 90% at 74% 100%,#fff 96%,transparent),radial-gradient(ellipse 14% 60% at 94% 100%,#fff 96%,transparent)}
${R} #closer>p{display:none!important}
${R} #closer .holly{flex:none;width:3.1rem;height:3.1rem}
${R} #closer .words{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;text-align:left}
${R} #closer .words b{display:block!important;font:600 clamp(.9rem,4.4vw,1.12rem)/1.25 Prompt,sans-serif;color:#241a1c!important;text-shadow:none}
${R} #closer .words small{font:400 .72rem/1.3 Prompt,sans-serif;color:#5b4a4c!important;text-shadow:none}
${R} #closer>button{flex:none;width:3.5rem!important;height:3.5rem!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!important;border-radius:50%!important;border:2px solid #f6b9b4!important;background:radial-gradient(circle at 35% 30%,#e0545c,#a5121f 70%)!important;box-shadow:inset 0 -4px 8px rgba(70,0,0,.4),0 5px 12px rgba(120,10,20,.45)!important;font-size:0!important;color:#fff!important}
${R}:not([data-view=tree]) #closer,${R}:has(#p-compose:not([hidden]),#p-read:not([hidden])) #closer{display:none!important}
${R} #closer>button::after{content:"+";font:300 2.3rem/1 Prompt,sans-serif}`;
  document.head.append(css);

  const brand = $('brandTitle'); if (brand) brand.textContent = 'Christmas Together';
  $('countdown')?.prepend(node('span', { className: 'cdName', textContent: 'Christmas Together' }));

  const live = $('liveBtn'), card = $('closer');
  if (live) document.body.append(live);
  const links = $('links');
  if (links && live) {
    const people = node('button', { type: 'button', id: 'peopleTile' });
    people.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M16 5a3.5 3.5 0 010 6.5M17.5 14.5c2.2.7 3.5 2.800 3.5 5.5"/></svg>';
    people.append(node('span', { textContent: th ? 'ผู้คน' : 'People' }));
    people.onclick = () => { if (document.body.dataset.view !== 'tree') location.hash = 'tree'; setTimeout(() => live.click(), 80); };
    links.append(people);
  }
  if (card) {
    const holly = node('span', { className: 'holly' });
    holly.innerHTML = '<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true"><path d="M30 34C22 36 8 32 4 18c6 3 8-1 8-6 4 5 8 3 11-1 0 7 8 12 7 23z" fill="#2f7a45"/><path d="M34 34c2-11 8-22 24-24-4 5 0 7 4 8-6 3-5 7-2 11-8-1-14 8-26 5z" fill="#3d9154"/><g fill="#c4212f"><circle cx="27" cy="40" r="7"/><circle cx="39" cy="40" r="7"/><circle cx="33" cy="49" r="7"/></g><g fill="#fff" opacity=".7"><circle cx="25" cy="37" r="2"/><circle cx="37" cy="37" r="2"/><circle cx="31" cy="46" r="2"/></g></svg>';
    const words = node('span', { className: 'words' }, node('b', { textContent: th ? 'แขวนของตกแต่ง' : 'Hang an ornament' }), node('small', { textContent: th ? 'เลือกชิ้นที่คุณชอบได้เลย!' : 'Choose your favorite ornament!' }));
    card.prepend(holly, words);
    card.addEventListener('click', e => { if (!e.target.closest('button')) card.querySelector('button').click(); });
  }
})();


// two matching columns: tools for the tree on the left, pages on the right
(() => {
  const th = typeof LANG !== 'undefined' && LANG === 'th', $ = id => document.getElementById(id), s = (a, b) => th ? a : b;
  const node = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const R = ':root:root:root:root:root:root body', css = node('style', { id: 'quickStyle' });
  const glass = 'background:linear-gradient(160deg,rgba(255,235,225,.34),rgba(120,50,40,.30))!important;border:1px solid rgba(255,255,255,.45)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.55),0 8px 20px rgba(40,8,4,.28)!important;color:#fff!important';
  css.textContent = `
${R} #quick{position:fixed;z-index:23;left:.5rem;top:calc(6.4rem + env(safe-area-inset-top,0px));width:3.8rem;display:none;flex-direction:column;gap:4px;transition:transform .45s cubic-bezier(.32,.72,0,1),opacity .3s,visibility 0s}
${R}[data-view=tree] #quick{display:flex}
${R}.tuckedL #quick{transform:translateX(calc(-100% - 2rem));opacity:0;visibility:hidden;pointer-events:none;transition:transform .45s cubic-bezier(.32,.72,0,1),opacity .3s,visibility 0s .45s}
${R}:has(#p-compose:not([hidden]),#p-read:not([hidden])) #quick{display:none}
${R} #quick button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:100%;height:52px;min-width:0;min-height:0;margin:0;padding:0 2px;border-radius:18px;font:500 .6rem/1.15 Prompt,sans-serif;text-align:center;cursor:pointer;-webkit-backdrop-filter:none;backdrop-filter:none;transition:transform .2s;${glass}}
${R} #quick button[hidden]{display:none}
${R} #quick button:active{transform:scale(.93)}
${R} #quick i{font:normal 1.15rem/1.1 system-ui,sans-serif}
${R} nav.glass{width:3.8rem!important}
${R} nav.glass #links :is(a[href]:not([href="#me"]),#peopleTile){height:52px!important;min-height:52px!important;border-radius:18px!important}
${R}[data-view=tree]:not(.tuckedL) #foldL{display:grid!important;left:calc(.5rem + 1.9rem - 17px)!important}
${R}.tuckedL[data-view=tree] #dockTabL{display:block!important}
@media (max-height:640px){${R} #quick button{height:44px}${R} #quick i{font-size:1rem}}`;
  document.head.append(css);
  const bar = node('div', { id: 'quick' }); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', s('เครื่องมือต้นไม้', 'Tree tools'));
  const add = (id, icon, label, run) => { const name = node('span', { textContent: label }), b = node('button', { type: 'button', id, onclick: run }, node('i', { textContent: icon }), name); bar.append(b); return { b, name }; };
  const press = id => $(id)?.click();
  add('qShake', '❄️', s('เขย่า', 'Shake'), () => press('shake'));
  const drapeName = () => Tree.curtain() ? s('เปิดม่าน', 'Open') : s('ปิดม่าน', 'Close');
  const drape = add('qCurtain', '', drapeName(), () => { Tree.curtain(true); drape.name.textContent = drapeName(); drape.b.setAttribute('aria-pressed', String(Tree.curtain())); });
  // drawn here: the window emoji is missing on many computers
  drape.b.querySelector('i').innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 3h18v2H3z" fill="#d3a64c"/><path d="M4 5h7c0 5-2 9-3 10l2 6H4zM20 5h-7c0 5 2 9 3 10l-2 6h6z" fill="#b3202f"/></svg>';
  const light = add('qLights', '💡', s('สีไฟ', 'Lights'), () => press('lights'));
  light.b.title = $('lights')?.textContent.trim() || '';
  add('qLang', '🌐', th ? 'EN' : 'ไทย', () => press('langBtn'));
  if (window.GFX) add('qGfx', '⚙️', s('กราฟิก', 'Graphics'), () => GFX.open());
  const quiet = () => { try { return localStorage.getItem('xmas-mute') === '1'; } catch { return false; } };
  const music = add('qMusic', '🎵', s('เพลง', 'Music'), () => { press('musicBtn'); setTimeout(sync, 60); });
  function sync() { const m = $('musicBtn'); music.b.hidden = !m || m.hidden; const off = m ? m.getAttribute('aria-pressed') !== 'true' : true; music.b.classList.toggle('muted', off); music.b.setAttribute('aria-pressed', String(!off)); }
  document.body.append(bar);
  const m = $('musicBtn'); if (m) new MutationObserver(sync).observe(m, { attributes: true, attributeFilter: ['hidden', 'aria-pressed'] }); sync();
  bar.addEventListener('pointerdown', () => document.body.classList.remove('tuckedL'));
  const place = () => { if (bar.offsetHeight) { const v = bar.offsetTop + bar.offsetHeight + 6 + 'px', st = document.body.style; if (st.getPropertyValue('--fold-l') !== v) st.setProperty('--fold-l', v); } };
  new ResizeObserver(place).observe(bar); addEventListener('hashchange', () => requestAnimationFrame(place));
})();

// two more pages: wrapping a gift apart from the exchange, and the list of people who decorated
(() => {
  const th = typeof LANG !== 'undefined' && LANG === 'th', $ = id => document.getElementById(id), s = (a, b) => th ? a : b;
  const node = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const R = ':root:root:root:root:root:root body', css = node('style', { id: 'pagesStyle' });
  css.textContent = `
${R} #giftTabs{display:flex;gap:4px;padding:4px;margin:.2rem 0 .8rem;border-radius:99px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.4);position:sticky;top:0;z-index:6;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
${R} #giftTabs button{flex:1;min-width:0;min-height:44px;margin:0;border:0;border-radius:99px;background:none;box-shadow:none;color:#fff;font:600 .88rem Prompt,sans-serif;cursor:pointer}
${R} #giftTabs button[aria-pressed=true]{background:#fff;color:#1b1820}
${R} #giftBox[data-tab=wrap] .split>.stage,${R} #giftBox[data-tab=swap] #giftForm{display:none!important}
${R} #giftBox .split{grid-template-columns:minmax(0,1fr)!important}
${R} #folkPage{position:fixed;inset:0;z-index:60;overflow:auto;overscroll-behavior:contain;background:linear-gradient(180deg,#5a1620,#2c0f19 55%,#1c0c14);color:#fff;padding:calc(.8rem + env(safe-area-inset-top,0px)) .9rem calc(1.4rem + env(safe-area-inset-bottom,0px));font-family:Prompt,sans-serif;animation:folkIn .3s ease-out}
${R} #folkPage[hidden]{display:none}
@keyframes folkIn{from{opacity:0;transform:translateY(24px)}}
${R} #folkPage .wrap{max-width:30rem;margin:0 auto}
${R} #folkPage header{display:flex;align-items:center;gap:.7rem}
${R} #folkPage h2{margin:0;font-size:1.2rem;color:#fff}
${R} #folkClose{width:42px;height:42px;min-width:0;min-height:0;padding:0;margin:0;border-radius:50%;border:0;background:#fff;color:#1b1820;font:600 24px/1 system-ui,sans-serif;cursor:pointer}
${R} #folkPage .total{margin:1rem 0;padding:1rem;text-align:center;border-radius:24px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28)}
${R} #folkPage .total b{display:block;font-size:2.6rem;line-height:1.1;color:#ffe3a0}
${R} #folkPage h3{margin:1.1rem .5rem .4rem;font-size:.85rem;font-weight:500;color:#ffd9b8}
${R} #folkPage ul{list-style:none;margin:0;padding:0;border-radius:22px;overflow:hidden;background:rgba(255,255,255,.1)}
${R} #folkPage li{display:flex;justify-content:space-between;align-items:center;gap:.8rem;min-height:50px;padding:.4rem .9rem;border-bottom:1px solid rgba(255,255,255,.12);overflow-wrap:anywhere}
${R} #folkPage li:last-child{border:0}
${R} #folkPage small{color:#ffe3c4;white-space:nowrap}
${R} #folkPage .none{margin:.2rem .5rem;font-size:.85rem;color:#e9cfc4}`;
  document.head.append(css);

  // wrap / exchange tabs on the gift page
  const box = $('giftBox');
  if (box) {
    const tabs = node('div', { id: 'giftTabs' }); tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', s('หน้าของขวัญ', 'Gift pages'));
    const choose = name => { box.dataset.tab = name; for (const b of tabs.children) b.setAttribute('aria-pressed', String(b.dataset.tab === name)); box.scrollTop = 0; dispatchEvent(new Event('resize')); };
    for (const [name, text] of [['wrap', s('🎀 ห่อของขวัญ', '🎀 Wrap a gift')], ['swap', s('🎁 แลกของขวัญ', '🎁 Exchange')]]) { const b = node('button', { type: 'button', textContent: text, onclick: () => choose(name) }); b.dataset.tab = name; tabs.append(b); }
    (box.querySelector('header') || box.firstElementChild).after(tabs); choose('wrap');
  }

  // the people page; names appear for the site owner only, everyone else sees how many
  const total = node('b', { textContent: '0' }), list = node('ul'), live = node('ul'), liveTitle = node('h3'), doneTitle = node('h3'), liveNone = node('p', { className: 'none' }), feed = node('ul'), note = node('p', { className: 'none' });
  const feedTitle = node('h3', { textContent: s('ความเคลื่อนไหว', 'Activity') });
  const names = node('section', {}, node('div', { className: 'two' }, node('div', {}, liveTitle, live, liveNone), node('div', {}, doneTitle, list, note)), feedTitle, feed);
  const page = node('div', { id: 'folkPage', hidden: true }); page.setAttribute('role', 'dialog'); page.setAttribute('aria-modal', 'true'); page.setAttribute('aria-label', s('ผู้ตกแต่งต้นไม้', 'Tree decorators'));
  const shut = node('button', { type: 'button', id: 'folkClose', textContent: '‹', ariaLabel: s('กลับ', 'Back'), onclick: () => { page.hidden = true; } });
  const hidden = node('p', { className: 'none', textContent: s('รายชื่อเห็นได้เฉพาะเจ้าของเว็บ', 'Only the site owner can see names.') });
  page.append(node('div', { className: 'wrap' }, node('header', {}, shut, node('h2', { textContent: s('ผู้ตกแต่งต้นไม้', 'Tree decorators') })),
    node('div', { className: 'total' }, total, node('span', { textContent: s('คนร่วมตกแต่ง', 'people joined') })), names, hidden));
  document.body.append(page);
  function fill() {
    const panel = $('livePanel'), owner = !!panel?.classList.contains('owner');
    const count = $('liveN')?.textContent || '0'; if (total.textContent !== count) total.textContent = count; names.hidden = false; hidden.hidden = true; feedTitle.hidden = feed.hidden = !owner;
    // rewrite only when something really changed: the live panel ticks often and rebuilding made the sheet jitter
    const copy = (to, from) => { if (to.innerHTML !== (from?.innerHTML ?? '')) to.replaceChildren(...(from ? [...from.children].map(li => li.cloneNode(true)) : [])); };
    copy(live, $('onlineList')); copy(list, $('memberList')); copy(feed, $('feed'));
    const say = (h, text) => { if (h.textContent !== text) h.textContent = text; };
    say(liveTitle, `${s('🟢 ออนไลน์', '🟢 Online')} ${live.children.length}`); say(doneTitle, `${s('🎄 ตกแต่งแล้ว', '🎄 Decorated')} ${list.children.length}`);
    say(liveNone, live.children.length ? '' : s('ยังไม่มีใคร', 'No one yet'));
    say(note, list.children.length ? '' : s('ยังไม่มีใครตกแต่ง', 'Nobody has decorated yet.'));
  }
  const watch = new MutationObserver(() => { if (!page.hidden) fill(); });
  for (const e of [$('liveN'), $('onlineList'), $('memberList'), $('feed'), $('livePanel')]) if (e) watch.observe(e, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] });
  const show = () => { page.hidden = false; fill(); shut.focus(); };
  const tile = $('peopleTile'); if (tile) tile.onclick = show;
  addEventListener('keydown', e => { if (e.key === 'Escape') page.hidden = true; });
  addEventListener('hashchange', () => { page.hidden = true; });
})();

// on the other pages the menu stays above the panel
(() => {
  const R = ':root:root:root:root:root:root:root body', css = document.createElement('style'); css.id = 'navClear';
  css.textContent = `@media (max-width:600px){${R}:not([data-view=tree]) nav.glass{top:calc(.5rem + env(safe-area-inset-top,0px))!important}${R}:not([data-view=tree]) nav.glass #links :is(a[href]:not([href="#me"]),#peopleTile){height:44px!important;min-height:44px!important}${R}:not([data-view=tree]) #musicBtn{right:5rem!important}}`;
  document.head.append(css);
})();

// one frosted glass for every button
(() => {
  const R = ':root:root:root:root:root:root:root:root body', css = document.createElement('style'); css.id = 'oneFrost';
  const all = ['#quick button', 'nav.glass #links a[href]', '#peopleTile', '#liveBtn', '#countdown', '#foldL', '#foldR', '#musicBtn', '#backTree'].map(x => R + ' ' + x).join(',');
  css.textContent = `
${all}{background:rgba(255,255,255,.18)!important;border:1px solid rgba(255,255,255,.45)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.5),0 6px 16px rgba(20,6,4,.25)!important;-webkit-backdrop-filter:blur(12px) saturate(1.3)!important;backdrop-filter:blur(12px) saturate(1.3)!important;color:#fff!important;text-shadow:0 1px 3px rgba(0,0,0,.45)}
${R} nav.glass #links a[href][aria-current]{background:transparent!important;color:#1b1820!important;text-shadow:none;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
${R} #musicBtn svg{fill:#fff}`;
  document.head.append(css);
})();

// every button in one column on the right, all the same size
(() => {
  const nav = document.querySelector('nav.glass'), quick = document.getElementById('quick'); if (!nav || !quick) return;
  nav.append(quick);
  const R = ':root:root:root:root:root:root:root:root:root body', css = document.createElement('style'); css.id = 'oneColumn';
  const every = `${R} nav.glass#nav0, ${R} nav.glass #links a[href]:not([href="#me"]):not(#z1):not(#z2), ${R} nav.glass #links #peopleTile:not(#z1):not(#z2), ${R} nav.glass #quick button:not(#z1):not(#z2)`.replace(`${R} nav.glass#nav0, `, '');
  css.textContent = `
${every}{width:3.8rem!important;height:48px!important;min-height:48px!important;max-height:48px!important;margin:0!important;border-radius:17px!important;gap:2px!important;font-size:.6rem!important;box-sizing:border-box!important}
${R} nav.glass #links svg{width:19px!important;height:19px!important}
${R} nav.glass #links{gap:4px!important}
${R} nav.glass{width:3.8rem!important;height:max-content!important;max-height:none!important;overflow:visible!important}
${R} nav.glass #quick{position:static!important;width:3.8rem!important;margin:8px 0 0!important;gap:4px!important;transform:none!important;opacity:1!important;visibility:inherit!important;pointer-events:auto!important}
${R}:not([data-view=tree]) nav.glass #quick{display:none!important}
${R} :is(#foldL,#dockTabL){display:none!important}
@media (max-height:720px){${every}{height:43px!important;min-height:43px!important;max-height:43px!important}${R} nav.glass #quick{margin-top:6px!important}}
@media (max-width:600px){${R}:not([data-view=tree]) nav.glass #links a[href]:not([href="#me"]):not(#z1):not(#z2),${R}:not([data-view=tree]) nav.glass #links #peopleTile:not(#z1):not(#z2){height:44px!important;min-height:44px!important;max-height:44px!important}}`;
  document.head.append(css);
})();

// every button answers the same way: a springy pop, and a small popup beside it saying what happened
(() => {
  const th = typeof LANG !== 'undefined' && LANG === 'th', s = (a, b) => th ? a : b;
  const R = ':root:root:root:root:root:root:root:root:root body', css = document.createElement('style'); css.id = 'popUps';
  const glass = 'background:rgba(60,22,24,.72)!important;border:1px solid rgba(255,255,255,.5)!important;-webkit-backdrop-filter:blur(12px)!important;backdrop-filter:blur(12px)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.4),0 10px 24px rgba(20,4,4,.35)!important;color:#fff!important';
  css.textContent = `
#pop{position:fixed;z-index:70;max-width:min(60vw,15rem);padding:.55rem .85rem;border-radius:18px;font:500 .8rem/1.35 Prompt,sans-serif;pointer-events:none;opacity:0;visibility:hidden;transform:translateX(10px) scale(.8);transform-origin:100% 50%;transition:opacity .18s,transform .35s cubic-bezier(.34,1.5,.5,1),visibility 0s .35s}
${R} #pop{${glass}}
#pop.on{opacity:1;visibility:visible;transform:none;transition:opacity .18s,transform .35s cubic-bezier(.34,1.5,.5,1)}
#pop::after{content:"";position:absolute;right:-5px;top:50%;width:10px;height:10px;margin-top:-5px;background:inherit;border-top:1px solid rgba(255,255,255,.5);border-right:1px solid rgba(255,255,255,.5);transform:rotate(45deg)}
.popped{animation:popped .38s cubic-bezier(.34,1.6,.5,1)}
@keyframes popped{35%{scale:.88}70%{scale:1.07}}
${R} #toast{border-radius:22px!important;${glass}}
${R} :is(button,a){touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
@media (prefers-reduced-motion:reduce){.popped{animation:none}#pop{transition:none}}`;
  document.head.append(css);
  const pop = Object.assign(document.createElement('div'), { id: 'pop' }); pop.setAttribute('role', 'status'); document.body.append(pop);
  let timer;
  const hide = () => pop.classList.remove('on');
  const show = (button, text) => {
    const r = button.getBoundingClientRect(); if (!r.width || !text) return;
    pop.textContent = text; pop.style.right = innerWidth - r.left + 10 + 'px';
    pop.style.top = Math.round(r.top + r.height / 2 - pop.offsetHeight / 2) + 'px';
    pop.classList.add('on'); clearTimeout(timer); timer = setTimeout(hide, 1600);
  };
  const say = {
    qShake: () => s('เขย่าต้นแล้ว หิมะร่วงเลย ❄️', 'Shaken! Snow is falling ❄️'),
    qLights: () => '💡 ' + (document.getElementById('lights')?.textContent.trim() || ''),
    qMusic: b => b.getAttribute('aria-pressed') === 'true' ? s('เปิดเพลงแล้ว 🎵', 'Music on 🎵') : s('ปิดเพลงแล้ว 🔇', 'Music off 🔇'),
    qLang: () => s('กำลังเปลี่ยนภาษา…', 'Switching language…'),
  };
  // listen after the button's own handler has run, so the popup reports the new state
  document.addEventListener('click', e => {
    const b = e.target.closest?.('button,#links a'); if (!b) return;
    b.classList.remove('popped'); void b.offsetWidth; b.classList.add('popped');
    if (say[b.id]) setTimeout(() => show(b, say[b.id](b)), 90); else hide();
  });
  document.addEventListener('animationend', e => { if (e.animationName === 'popped') e.target.classList.remove('popped'); });
  addEventListener('hashchange', hide); addEventListener('resize', hide);
})();

// one theme everywhere on the tree screen: the snowy cream of the "hang an ornament" card
(() => {
  const R = ':root:root:root:root:root:root:root:root:root:root:root body', css = document.createElement('style'); css.id = 'snowTheme';
  const ink = '#241a1c', red = 'radial-gradient(circle at 35% 30%,#e0545c,#a5121f 75%)';
  const cream = `background:linear-gradient(180deg,#fff8f2,#f6ddd2)!important;border:1px solid #fff!important;box-shadow:inset 0 -4px 8px rgba(170,90,70,.14),0 7px 16px rgba(40,8,4,.32)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:${ink}!important;text-shadow:none!important`;
  const all = ['nav.glass #links a[href]:not(#z1):not(#z2)', 'nav.glass #links #peopleTile:not(#z1):not(#z2)', 'nav.glass #quick button:not(#z1):not(#z2)', '#liveBtn', '#countdown', '#foldR', '#musicBtn', '#backTree', '#pop', '#toast'];
  const each = f => all.map(x => `${R} ${x}${f}`).join(',');
  // snow resting on the wider pieces, like on the card
  const snow = 'radial-gradient(ellipse 18% 100% at 12% 100%,#fff 96%,transparent),radial-gradient(ellipse 26% 70% at 40% 100%,#fff 96%,transparent),radial-gradient(ellipse 20% 90% at 74% 100%,#fff 96%,transparent),radial-gradient(ellipse 14% 60% at 94% 100%,#fff 96%,transparent)';
  css.textContent = `
${each('')}{${cream}}
${each(' *:not(.liqPill)')}{color:${ink}!important;text-shadow:none!important}
${R} nav.glass{background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
${R} #countdown{overflow:visible!important}
${R} #countdown::after{content:"";position:absolute;left:1.1rem;right:1.1rem;top:-5px;height:8px;pointer-events:none;background:${snow}}
${R} #countdown .cdName{border-right-color:rgba(36,26,28,.25)!important}
${R} #countdown .cdName::before{background:#1f9d57;box-shadow:none}
${R} nav .liqPill{background:${red}!important;box-shadow:inset 0 -3px 6px rgba(70,0,0,.35),0 4px 10px rgba(120,10,20,.4)!important}
${R} nav.glass #links a[href][aria-current]:not(#z1):not(#z2){background:${red}!important;border:2px solid #f6b9b4!important;color:#fff!important}
${R} nav.glass #links a[href][aria-current]:not(#z1):not(#z2) *:not(.liqPill){color:#fff!important}
${R} #quick button[aria-pressed=true]:not(#z1):not(#z2){border:2px solid #d9404a!important}
${R} #musicBtn svg{fill:${ink}!important}
${R} #pop::after{background:#fbece3!important;border-color:#fff!important}
${R} :is(.drawer,#livePanel,#panel,#folkPage){background:linear-gradient(180deg,#fff8f2,#f4dcd1)!important;border-color:#fff!important;color:${ink}!important;text-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
${R} :is(.drawer,#livePanel,#panel,#folkPage) *{color:${ink}!important;text-shadow:none!important}
${R} :is(.drawer,#livePanel,#panel,#folkPage) :is(input,textarea,select){background:#fff!important;border:1px solid #e3c3b8!important}
${R} :is(.drawer,#livePanel,#panel,#folkPage) ::placeholder{color:#8d7478!important}
${R} :is(.drawer,#livePanel,#panel,#folkPage) button:not(.liqPill){background:#fff!important;border:1px solid #e3c3b8!important}
${R} :is(.drawer,#livePanel,#panel,#folkPage) :is(button.primary,button[type=submit],button[aria-pressed=true],button[aria-selected=true],button[aria-checked=true]):not(#z1){background:${red}!important;border:2px solid #f6b9b4!important;color:#fff!important}
${R} :is(.drawer,#livePanel,#panel,#folkPage) :is(button.primary,button[type=submit],button[aria-pressed=true],button[aria-selected=true],button[aria-checked=true]) *{color:#fff!important}
${R} :is(.drawer,#livePanel,#panel,#folkPage) .liqPill{background:${red}!important}
${R} :is(.drawer,#panel) button.grab:not(#z1):not(#z2){background:transparent!important;border:0!important;box-shadow:none!important}
${R} :is(.drawer,#panel) .actions:not(#z1):not(#z2){background:#f8e5db!important;border:0!important;border-top:1px solid #e3c3b8!important}`;
  document.head.append(css);
})();

// the owner asked: no shake button and no people button in the column; the pill at bottom left opens the list
(() => {
  const css = document.createElement('style'); css.id = 'lessButtons';
  const R = ':root:root:root:root:root:root:root:root:root:root:root:root body';
  css.textContent = `${R} :is(#peopleTile,#qShake,#shake):not(#z1):not(#z2):not(#z3){display:none!important}`;
  document.head.append(css);
  const tile = document.getElementById('peopleTile'), live = document.getElementById('liveBtn');
  if (tile && live) live.onclick = () => tile.click();
})();

// the list of decorators is a sheet that slides up over the tree; every floating piece gets a faint soft shadow
(() => {
  const page = document.getElementById('folkPage'), shut = document.getElementById('folkClose'); if (!page || !shut) return;
  const R = ':root:root:root:root:root:root:root:root:root:root:root:root:root:root body', css = document.createElement('style'); css.id = 'folkSheet';
  css.textContent = `
${R} #folkPage{background:rgba(14,6,12,.46)!important;display:flex;align-items:flex-end;justify-content:center;padding:0!important;overflow:hidden!important;animation:folkDim .25s ease both}
${R} #folkPage[hidden]{display:none!important}
${R} #folkPage .wrap{box-sizing:border-box;width:100%;max-width:30rem;max-height:82vh;max-height:82dvh;min-height:48vh;overflow-y:auto;overscroll-behavior:contain;margin:0;padding:0 1rem calc(1.4rem + env(safe-area-inset-bottom,0px));border-radius:30px 30px 0 0;background:linear-gradient(180deg,#fff9f4,#f5ded3);box-shadow:0 -10px 40px rgba(10,0,6,.35),inset 0 1px 0 #fff;animation:folkUp .32s ease-out backwards}
${R} #folkPage .wrap::before{content:"";display:block;width:44px;height:5px;border-radius:9px;background:#d9b9ae;margin:.6rem auto .5rem}
${R} #folkPage header{position:sticky;top:0;z-index:2;padding:.35rem 0;background:#fff7f1}
${R} #folkPage h2::after{content:" 🎄"}
${R} #folkPage #folkClose:not(#z1){margin-left:auto;order:2;font-size:0!important;width:40px;height:40px;border-radius:50%!important;box-shadow:0 3px 10px rgba(90,30,20,.14)!important}
${R} #folkPage #folkClose::after{content:"✕";font-size:1rem}
${R} #folkPage :is(.total,ul){box-shadow:0 6px 18px rgba(110,40,30,.09)!important;background:#fffdfb!important;border:1px solid #fff!important}
${R} #folkPage .total b:not(#z1){color:#a5121f!important;animation:none}
${R} #folkPage.leaving{animation:folkDim .24s ease reverse both}
${R} #folkPage.leaving .wrap{animation:folkDown .24s ease-in both}
${R} :is(#countdown,#liveBtn,#closer,#foldR,#backTree,#pop,#toast,nav.glass #links a[href],nav.glass #quick button):not(#z1):not(#z2):not(#z3){box-shadow:inset 0 -3px 7px rgba(170,90,70,.1),0 4px 12px rgba(30,6,6,.2),0 12px 28px rgba(30,6,6,.14)!important}
${R} #folkPage .two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.6rem;align-items:start}
${R} #folkPage .two h3{margin:.4rem .2rem;text-align:center}
${R} #folkPage .two li{flex-direction:column;align-items:flex-start;justify-content:center;gap:0;padding:.4rem .7rem;font-size:.9rem}
${R} #folkPage .two ul:empty{display:none}
${R} #folkPage .none:empty{display:none}
@keyframes folkUp{from{transform:translateY(100%)}to{transform:none}}
@keyframes folkDown{to{transform:translateY(100%)}}
@keyframes folkDim{from{opacity:0}to{opacity:1}}
@keyframes folkIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes folkPop{from{scale:.5;opacity:0}to{scale:1;opacity:1}}
${R} #folkPage .wrap{scrollbar-width:thin;scrollbar-color:#d9b4a8 transparent;scrollbar-gutter:stable;contain:paint;transform:translateZ(0)}
${R} #folkPage header:not(#z1){background:#fff8f2!important}
@media (prefers-reduced-motion:reduce){#folkPage,#folkPage *{animation:none!important}}`;
  document.head.append(css);
  let timer;
  const leave = () => { if (page.hidden) return; page.classList.add('leaving'); clearTimeout(timer); timer = setTimeout(() => { page.hidden = true; page.classList.remove('leaving'); }, 500); };
  shut.onclick = leave; shut.setAttribute('aria-label', typeof LANG !== 'undefined' && LANG === 'th' ? 'ปิด' : 'Close');
  page.addEventListener('click', e => { if (e.target === page) leave(); });
  // pulling the sheet down from its top closes it too
  const wrap = page.querySelector('.wrap'); let from = null;
  wrap.addEventListener('touchstart', e => { from = wrap.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  wrap.addEventListener('touchend', e => { if (from !== null && e.changedTouches[0].clientY - from > 80) leave(); from = null; }, { passive: true });
})();

// the owner asked: no frosted panes on the controls
(() => {
  const css = document.createElement('style'); css.id = 'noFrost';
  const R = ':root'.repeat(13) + ' body';
  css.textContent = `${R} *,${R} *::before,${R} *::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}`;
  document.head.append(css);
})();

// title in Prompt with a Christmas flourish, plus the custom-ornament and sign-up controls
(() => {
  const css = document.createElement('style'); css.id = 'festive';
  const R = ':root'.repeat(14) + ' body';
  css.textContent = `
${R} #brandTitle{font-family:Prompt,sans-serif!important;font-style:normal!important;font-weight:700!important;font-size:clamp(1.35rem,6.4vw,2.1rem)!important;letter-spacing:.01em;white-space:nowrap;
 background:linear-gradient(180deg,#fff 0 36%,#ffe7ab 52%,#d99a2b 78%,#fff0c2)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent;text-shadow:none!important;
 filter:drop-shadow(0 1px 0 #7d0f1e) drop-shadow(0 2px 0 #7d0f1e) drop-shadow(0 4px 8px rgba(0,0,0,.55));padding:.1rem .2rem!important;overflow:visible!important}
${R} #brandTitle::before{content:"🎅";-webkit-text-fill-color:initial;margin-right:.18em;font-size:.82em}
${R} #brandTitle::after{content:"❄";-webkit-text-fill-color:#fff;margin-left:.2em;font-size:.7em;vertical-align:super}
${R} .anyColour{position:relative;display:grid;place-items:center;width:2.4rem;height:2.4rem;border-radius:50%;border:3px solid #fff;background:conic-gradient(#f44,#fc0,#4c4,#3bf,#85f,#f4a,#f44);overflow:hidden;cursor:pointer}
${R} .anyColour input{position:absolute;inset:0;opacity:0;width:100%;height:100%;padding:0;cursor:pointer}
${R} .picPick{position:relative;display:flex;align-items:center;justify-content:center;min-height:48px;margin:.5rem 0;border-radius:16px;border:1.5px dashed #c9887a;background:#fff;font-weight:600;cursor:pointer}
${R} .picPick input{position:absolute;inset:0;opacity:0;width:100%;height:100%;padding:0}
${R} .picRow{display:flex;gap:.6rem;align-items:center}
${R} #wPicView{width:64px;height:64px;border-radius:50%;border:3px solid #e2b04a;object-fit:cover}
${R} #wPicView[hidden],${R} .picRow button[hidden]{display:none!important}
${R} #joinBox{display:grid;gap:.4rem;justify-items:center;margin:.4rem 0 .8rem}
${R} #joiners{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center;align-items:center}
${R} #musicBtn{display:none!important}
${R} #swatches button[hidden]{display:none!important}`;
  document.head.append(css);
})();


// colour samples must show their colour, whatever the button theme says
(() => {
  const css = document.createElement('style'); css.id = 'swatchColour';
  const R = ':root'.repeat(26) + ' body';
  css.textContent = `${R} .swatches button:not(#z1):not(#z2){background:radial-gradient(circle at 32% 28%,#fff 0 6%,var(--c) 34%,var(--c) 70%,#0007 150%)!important;border:3px solid #fff!important;box-shadow:0 3px 8px #4a2e2455!important}
${R} .swatches button[aria-pressed=true]:not(#z1):not(#z2){box-shadow:0 0 0 3px #7d0f1e!important}`;
  document.head.append(css);
})();

// drawn, glossy icons for the column (no emoji), and no frosted strip behind it
(() => {
  const css = document.createElement('style'); css.id = 'clearColumn';
  const R = ':root'.repeat(30) + ' body', hi = ':not(#z1):not(#z2):not(#z3)';
  css.textContent = `${R} *${hi},${R} *${hi}::before,${R} *${hi}::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
${R} nav.glass${hi}{background:none!important;box-shadow:none!important;border:0!important}
${R} nav #links a[href] > svg:not(.ico3d)${hi}{display:none!important}
${R} .ico3d${hi}{display:block!important;width:25px!important;height:25px!important;flex:none;margin:0 auto;fill:initial;stroke:none;filter:drop-shadow(0 2px 2px rgba(60,20,10,.38));opacity:1!important}
${R} #quick button i${hi}{display:grid!important;place-items:center;font-size:0!important;line-height:0}
${R} #quick button .ico3d .slash{display:none}
${R} #quick button.muted .ico3d .slash{display:inline}`;
  document.head.append(css);
  const g = (id, a, b, c) => `<radialGradient id="${id}" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const defs = document.createElement('div');
  defs.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs>${g('i3g','#9be08a','#2f8f4a','#0f4a28')}${g('i3r','#ff9a8f','#cf2f3c','#74101c')}${g('i3y','#fff6c4','#f4bd3c','#a86b0c')}${g('i3b','#c4ecff','#3f97d6','#164a80')}${g('i3w','#ffffff','#f3e3cf','#c9a88c')}</defs></svg>`;
  document.body.append(defs.firstChild);
  const svg = body => `<svg class="ico3d" viewBox="0 0 32 32" aria-hidden="true">${body}</svg>`, f = id => `fill="url(#${id})"`;
  const ICON = {
    tree: svg(`<rect x="13.8" y="25" width="4.4" height="5" rx="1" fill="#7a4a24"/><path ${f('i3g')} d="M16 4 23 13h-3l6 8h-3.5L28 27H4l5.500-6H6l6-8H9z"/><path ${f('i3y')} d="m16 .8 1.2 2.6 2.800.3-2.100 1.900.6 2.800L16 7l-2.500 1.400.6-2.800L12 3.700l2.800-.3z"/><circle cx="13" cy="19" r="1.7" ${f('i3r')}/><circle cx="19.5" cy="23.5" r="1.7" ${f('i3y')}/><circle cx="18" cy="14" r="1.4" ${f('i3b')}/>`),
    wishes: svg(`<rect x="3" y="7" width="26" height="19" rx="3" ${f('i3w')}/><path d="m4 24 9-8m15 8-9-8" stroke="#b99a80" stroke-width="1.2" fill="none"/><path d="M4 8.500 16 18 28 8.500" stroke="#b08a6e" stroke-width="1.4" fill="none"/><circle cx="16" cy="18" r="4.600" ${f('i3r')}/><path d="M16 20.800c-4-2.600-2-5.600 0-3.600 2-2 4 1 0 3.600z" fill="#ffe3dc"/>`),
    gifts: svg(`<rect x="5" y="14" width="22" height="15" rx="2" ${f('i3r')}/><rect x="3.500" y="10" width="25" height="6" rx="1.800" ${f('i3r')}/><path d="M5 16h22v1.600H5z" fill="#000" opacity=".18"/><rect x="13.600" y="10" width="4.800" height="19" ${f('i3y')}/><path ${f('i3y')} d="M16 10C12 2 5 5 9.500 9.500zm0 0c4-8 11-5 6.500-.5z"/>`),
    qLights: svg(`<path ${f('i3y')} d="M16 2.500a9.500 9.500 0 0 0-5.500 17.200c1 .8 1.5 1.800 1.5 3.300h8c0-1.500.5-2.500 1.5-3.300A9.500 9.500 0 0 0 16 2.500z"/><rect x="11.800" y="23" width="8.400" height="5" rx="1.500" ${f('i3w')}/><path d="M12 25h8M12 27h8" stroke="#8d7358" stroke-width=".9"/><rect x="13.500" y="28" width="5" height="2.400" rx="1" fill="#6d5844"/><ellipse cx="12.600" cy="8.500" rx="2.200" ry="3.300" fill="#fff" opacity=".75" transform="rotate(35 12.600 8.500)"/>`),
    qLang: svg(`<circle cx="16" cy="16" r="13" ${f('i3b')}/><g fill="none" stroke="#fff" stroke-width="1.2" opacity=".85"><ellipse cx="16" cy="16" rx="6" ry="13"/><path d="M3 16h26M5.500 9h21M5.500 23h21M16 3v26"/></g><ellipse cx="10.500" cy="9" rx="3.500" ry="2.200" fill="#fff" opacity=".55" transform="rotate(-35 10.500 9)"/>`),
    qMusic: svg(`<path ${f('i3r')} d="M11 7.500 27 3.500v18h-3V10l-10 2.500V25h-3z"/><ellipse cx="9" cy="25" rx="5" ry="4" ${f('i3r')}/><ellipse cx="22" cy="21.500" rx="5" ry="4" ${f('i3r')}/><ellipse cx="7.600" cy="23.500" rx="1.8" ry="1.100" fill="#fff" opacity=".6"/><path class="slash" d="M4 4 28 29" stroke="#3a2a2a" stroke-width="3" stroke-linecap="round"/>`)
  };
  ICON.qGfx = svg(`<g ${f('i3b')}>${[0,45,90,135].map(a => `<rect x="13.4" y="2.5" width="5.2" height="27" rx="2" transform="rotate(${a} 16 16)"/>`).join('')}<circle cx="16" cy="16" r="10"/></g><circle cx="16" cy="16" r="4.2" fill="#fff3e2"/>`);
  const put = () => {
    document.querySelectorAll('nav #links a[href]').forEach(a => { const k = a.getAttribute('href').slice(1); if (ICON[k] && !a.querySelector('.ico3d')) a.insertAdjacentHTML('afterbegin', ICON[k]); });
    for (const k of ['qLights', 'qLang', 'qGfx', 'qMusic']) { const i = document.querySelector('#' + k + ' i'); if (i && !i.querySelector('.ico3d')) i.innerHTML = ICON[k]; }
  };
  put(); const nav = document.querySelector('nav'); if (nav) new MutationObserver(put).observe(nav, { childList: true, subtree: true, characterData: true });
})();

// the first-version typeface (Prompt) again, and buttons with a little raised, bouncy shadow
(() => {
  const css = document.createElement('style'); css.id = 'type';
  const R = ':root'.repeat(31) + ' body', hi = ':not(#z1):not(#z2):not(#z3)';
  const col = `${R} nav.glass #links :is(a[href]:not([href="#me"]),#peopleTile)${hi},${R} #quick button${hi},${R} #liveBtn${hi}`;
  const flat = `${R} button${hi}:not(#quick button):not(#liveBtn):not(.swatches button):not(#giftTabs button):not(#peopleTile)`;
  css.textContent = `${R} #brandTitle${hi}::before,${R} #brandTitle${hi}::after{content:none!important}
${R} #brandTitle${hi}{top:calc(.6rem + env(safe-area-inset-top,0px))!important;line-height:1.4!important}
${R} #countdown${hi}{top:calc(.6rem + clamp(1.35rem,6.4vw,2.1rem) * 1.4 + 1rem + env(safe-area-inset-top,0px))!important}
${col}{box-shadow:inset 0 1px 1px rgba(255,255,255,.65),inset 0 -3px 5px rgba(60,15,10,.22),0 4px 0 rgba(70,25,18,.42),0 9px 14px rgba(30,6,4,.34)!important;transition:transform .18s cubic-bezier(.34,1.6,.5,1),box-shadow .18s!important}
${flat}{box-shadow:0 3px 0 rgba(70,25,18,.3),0 6px 12px rgba(40,10,8,.2)!important;transition:transform .18s cubic-bezier(.34,1.6,.5,1),box-shadow .18s!important}
${R} nav.glass #links :is(a[href]:not([href="#me"]),#peopleTile)${hi}:active,${R} #quick button${hi}:active,${R} #liveBtn${hi}:active{transform:translateY(3px) scale(.96)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.5),0 1px 0 rgba(70,25,18,.42),0 3px 6px rgba(30,6,4,.3)!important}
${flat}:active{transform:translateY(2px) scale(.97)!important;box-shadow:0 1px 0 rgba(70,25,18,.3),0 2px 5px rgba(40,10,8,.2)!important}`;
  document.head.append(css);
})();

// short landscape screens: keep the side menu on screen and out of the panels' way
(() => {
  const R = ':root:root:root:root:root:root:root:root:root:root:root:root:root:root:root:root body', css = document.createElement('style'); css.id = 'shortScreen';
  css.textContent = `@media (max-height:520px) and (orientation:landscape){
${R} nav.glass:not(#z1){top:.4rem!important;bottom:auto!important;transform:none!important;max-height:calc(100dvh - .8rem)!important;overflow-y:auto!important;scrollbar-width:none}
${R} nav.glass :is(#links a[href],#peopleTile,#quick button):not(#z1):not(#z2){height:44px!important;min-height:0!important;padding-block:1px!important}
${R} nav.glass :is(#links a[href],#peopleTile,#quick button):not(#z1):not(#z2) :is(svg,img):not(#z3){width:22px!important;height:22px!important}
${R} .view .drawer:not(#z1){right:5.2rem!important;width:auto!important}
${R} #foldR:not(#z1){display:none!important}
}`;
  document.head.append(css);
})();

// no live blur: costly over the moving 3D (button sizes stay as the owner had them)
(() => {
  const css = document.createElement('style');
  css.textContent = '*,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';
  document.head.append(css);
})();

// the owner asked: the right-hand buttons leave and return as one piece, and the people popup only ever slides straight up and down
(() => {
  const css = document.createElement('style'); css.id = 'steady';
  const R = ':root'.repeat(15) + ' body', both = 'nav.glass, #foldR';
  const move = d => `transition:transform .42s cubic-bezier(.32,.72,0,1),visibility 0s ${d}!important`;
  css.textContent = `
${R} :is(${both}){opacity:1!important;will-change:transform;${move('0s')}}
${R}.tucked :is(${both}){transform:translate3d(calc(100% + 2rem),0,0)!important;visibility:hidden!important;pointer-events:none!important;${move('.42s')}}
${R} nav.glass :is(#links,#quick){transition:none!important}
${R}[data-view=tree] #foldR{display:grid!important}
${R}:has(#p-compose:not([hidden]),#p-read:not([hidden])) #foldR{display:none!important}
${R} #folkPage{animation:none!important;background:transparent!important}
${R} #folkPage::before{content:"";position:absolute;inset:0;background:rgba(14,6,12,.46);pointer-events:none;animation:folkDim .7s ease both}
${R} #folkPage .wrap{position:relative;scale:none!important;translate:none!important;height:82vh!important;height:82dvh!important;max-height:none!important;min-height:0!important;transform:none!important;contain:none!important;will-change:auto!important;animation:sheetRise .55s cubic-bezier(.35,.1,.4,1) backwards!important}
@keyframes sheetRise{from{bottom:-82vh;bottom:-82dvh}to{bottom:0}}
${R} #folkPage.leaving::before{animation:folkDim .6s ease reverse forwards}
${R} #folkPage.leaving .wrap{animation:sheetSink .5s cubic-bezier(.45,0,.55,1) forwards!important}
@keyframes sheetSink{from{bottom:0}to{bottom:-82vh;bottom:-82dvh}}
@media (prefers-reduced-motion:reduce){${R} :is(${both}){transition:none!important}${R} #folkPage::before,${R} #folkPage .wrap{animation:none!important}}`;
  // a slow computer can stall while the popup is first drawn, which swallowed the slide and made it jump in:
  // keep it waiting below the screen until frames flow again, then let it rise
  css.textContent += `
${R} #folkPage.waiting::before{animation:none!important;opacity:0}
${R} #folkPage.waiting .wrap{animation:none!important;visibility:hidden}`;
  const page = document.getElementById('folkPage');
  if (page) new MutationObserver(() => {
    if (page.hidden) return page.classList.remove('waiting');
    if (page.dataset.open) return;
    page.dataset.open = '1'; page.classList.add('waiting');
    let last = performance.now(), calm = 0, done = false;
    const go = () => { if (done) return; done = true; page.classList.remove('waiting'); };
    const step = () => { const now = performance.now(); calm = now - last < 50 ? calm + 1 : 0; last = now; if (calm >= 3) go(); else if (!done) requestAnimationFrame(step); };
    requestAnimationFrame(step); setTimeout(go, 900);
  }).observe(page, { attributes: true, attributeFilter: ['hidden'] });
  if (page) new MutationObserver(() => { if (page.hidden) delete page.dataset.open; }).observe(page, { attributes: true, attributeFilter: ['hidden'] });
  document.head.append(css);
})();

// the right-hand column: one even gap all the way down, with the fold arrow centred under it
(() => {
  const css = document.createElement('style'); css.id = 'evenColumn';
  const R = ':root'.repeat(32) + ' body';
  css.textContent = `${R} nav.glass:not(#z1){gap:6px!important}
${R} nav.glass :is(#links,#quick):not(#z1){gap:6px!important;margin:0!important}`;
  document.head.append(css);
  const nav = document.querySelector('nav.glass'), fold = document.getElementById('foldR');
  if (!nav || !fold) return;
  // layout offsets ignore the slide-away transform, so the arrow stays put while the column is tucked
  const place = () => { if (!nav.offsetWidth) return; const right = innerWidth - nav.offsetLeft - nav.offsetWidth;
    fold.style.setProperty('right', right + (nav.offsetWidth - 34) / 2 + 'px', 'important'); };
  new ResizeObserver(place).observe(nav); addEventListener('resize', place); addEventListener('hashchange', () => requestAnimationFrame(place)); place();
})();
