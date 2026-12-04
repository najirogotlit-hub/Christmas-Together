// Background music: only the site's owner can switch it on or off (stored in draw/main).
// While it is on, visitors can mute it on their own device.
const Music = (() => {
  let on = false, owner = false, hooks = null, ac = null, muted = false, face = '';
  try { muted = localStorage.getItem('xmas-mute') === '1'; } catch {}
  const button = Object.assign(document.createElement('button'), { type: 'button', id: 'musicBtn', hidden: true });
  // "Christmas Adventure" by BFCMUSIC (Pixabay Content License), looped at 25% volume.
  // The level goes through Web Audio because phones ignore audio.volume.
  let audio = null, playing = false;
  const credit = Object.assign(document.createElement('p'), { id: 'musicCredit', hidden: true, textContent: '♪ Christmas Adventure · BFCMUSIC (Pixabay)' });
  credit.style.cssText = 'position:fixed;z-index:30;left:.6rem;bottom:calc(10.6rem + env(safe-area-inset-bottom,0px));margin:0;padding:.2rem .7rem;border-radius:99px;background:rgba(20,10,14,.7);color:#fff;font-size:.7rem;white-space:nowrap;pointer-events:none';
  document.head.append(Object.assign(document.createElement('style'), { textContent: 'body:has(#panel[data-mode=compose]) #musicCredit{display:none}' }));
  let hide = 0;
  function play() {
    playing = true;
    if (!audio) { audio = new Audio('song.mp3'); audio.loop = true;
      try { ac = new AudioContext(); const g = ac.createGain(); g.gain.value = .25; ac.createMediaElementSource(audio).connect(g).connect(ac.destination); }
      catch { ac = null; audio.volume = .25; } }
    ac?.resume();
    audio.play().then(() => { if (!credit.isConnected) document.body.append(credit); credit.hidden = false; clearTimeout(hide); hide = setTimeout(() => credit.hidden = true, 5000); })
      .catch(() => { playing = false; });
  }
  function halt() { playing = false; audio?.pause(); credit.hidden = true; }
  function sync() {
    button.hidden = !(owner || on);
    const sounding = on && (owner || !muted);
    const next = (owner ? 'o' : 'v') + sounding;
    if (face !== next) { face = next;
      button.innerHTML = '<svg viewBox="0 0 24 24" fill="#111" aria-hidden="true"><ellipse cx="6.5" cy="17.5" rx="3.5" ry="2.8"/><ellipse cx="17.5" cy="16" rx="3.5" ry="2.8"/><path d="M8.4 17.5V5.8L21 3.5V16h-1.6V7.3L10 9v8.5z"/>' + (sounding ? '' : '<path d="M3 3l18 18" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>') + '</svg>';
      button.setAttribute('aria-label', (sounding ? 'ปิดเพลง' : 'เปิดเพลง') + (owner ? ' (สำหรับทุกคน)' : ''));
      button.setAttribute('aria-pressed', String(sounding)); }
    // browsers only allow sound after the visitor has touched the page
    const want = sounding && !document.hidden && !!navigator.userActivation?.hasBeenActive;
    if (want && !playing) play(); else if (!want && playing) halt();
  }
  button.onclick = () => {
    if (owner) { on = !on; hooks.save({ on, id: '' }); }
    else { muted = !muted; try { localStorage.setItem('xmas-mute', muted ? '1' : '0'); } catch {} }
    sync();
  };
  document.addEventListener('pointerup', () => setTimeout(sync, 0));
  document.addEventListener('visibilitychange', sync);
  return {
    mount(h) { hooks = h; document.body.append(button); sync(); },
    update(music, isOwner) { on = !!music?.on; owner = !!isOwner; sync(); }
  };
})();
