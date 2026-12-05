// things tucked inside a gift: a photo card and music (a link or a sound clip).
// Everything travels inside the gift record, so sizes are capped under the store's limit per record.
const Extras = (() => {
  const root = document.getElementById('extras');
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const btn = (text, onclick, props = {}) => el('button', { type: 'button', textContent: text, onclick, ...props });
  const press = (row, i) => [...row.children].forEach((x, n) => x.ariaPressed = String(n === i));
  const PIC_MAX = 80000, SECONDS = 8, RATE = 11025, PCM_MAX = 118000;

  // ---------- sound ----------
  let ac = null, playing = [], playTimer = 0, playBtn = null;
  const context = () => { ac ||= new AudioContext(); ac.resume(); return ac; };
  function stop() { clearTimeout(playTimer); playing.forEach(n => { try { n.stop(); } catch {} }); playing = []; if (playBtn) { playBtn.textContent = playBtn.dataset.label; playBtn.ariaPressed = 'false'; playBtn = null; } }
  // only plain https addresses are kept
  function cleanLink(v) { try { let s = String(v || '').trim(); if (!s) return ''; if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = 'https://' + s; const u = new URL(s); return u.protocol === 'https:' && u.hostname.includes('.') && !u.username && u.href.length <= 500 ? u.href : ''; } catch { return ''; } }
  function cleanSong(s) {
    if (s?.k === 'clip' && typeof s.pcm === 'string' && s.pcm.length <= PCM_MAX + 4 && /^[A-Za-z0-9+/]+=*$/.test(s.pcm)) return { k: 'clip', pcm: s.pcm };
    if (s?.k === 'link') { const url = cleanLink(s.url); return url ? { k: 'link', url } : null; }
    return null;
  }
  function play(song, button) {
    const again = button && button === playBtn; stop(); if (again) return; const s = cleanSong(song); if (!s || s.k === 'link') return;
    let total = 0;
    try { const a = context(), t = a.currentTime + .05;
      { const raw = atob(s.pcm), buf = a.createBuffer(1, raw.length, RATE), d = buf.getChannelData(0); for (let i = 0; i < raw.length; i++) d[i] = (raw.charCodeAt(i) - 128) / 128;
        const src = a.createBufferSource(); src.buffer = buf; src.connect(a.destination); src.start(t); playing.push(src); total = buf.duration; }
    } catch { return; }
    if (button) { playBtn = button; button.textContent = 'หยุดเพลง'; button.ariaPressed = 'true'; }
    playTimer = setTimeout(stop, total * 1000 + 100);
  }
  const playButton = (text, song) => { const b = btn(text, () => play(typeof song === 'function' ? song() : song, b)); b.dataset.label = text; return b; };
  const anchor = url => el('a', { className: 'linkSong', href: url, target: '_blank', rel: 'noopener noreferrer', textContent: '🎵 เปิดเพลงจากลิงก์ (' + new URL(url).hostname.replace(/^www\./, '') + ')' });

  // ---------- builder ----------
  let locked = false, song = null, dirty = false, saved = '';
  const tabs = el('div', { className: 'row mini', role: 'group', ariaLabel: 'ของแถม' }), panes = [0, 1].map(i => el('div', { className: 'pane', hidden: !!i }));
  ['รูปของขวัญ', 'ใส่เพลง'].forEach((n, i) => tabs.append(btn(n, () => { press(tabs, i); panes.forEach((p, k) => p.hidden = k !== i); }, { ariaPressed: String(!i) })));
  root.append(el('label', { textContent: 'ของแถมในกล่อง' }), tabs, ...panes);

  // photo card
  const W = 480, H = 360, pad = el('canvas', { width: W, height: H, id: 'cardPad' }); pad.setAttribute('aria-label', 'การ์ดรูปภาพ'); pad.setAttribute('role', 'img');
  const g = pad.getContext('2d', { willReadFrequently: true }), history = [], picMsg = el('p', { className: 'soft', role: 'status' });
  const paper = () => { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); };
  const keep = () => {};
  paper();
  // the input sits on top of the button itself, so phones open their photo album on the tap
  const file = el('input', { type: 'file', accept: 'image/*', ariaLabel: 'เลือกรูปจากอัลบั้ม' });
  // decode without blob: addresses, which the page's security rules may refuse
  async function decode(f) {
    try { return await createImageBitmap(f, { imageOrientation: 'from-image' }); } catch {}
    const url = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });
    const img = new Image(); img.src = url; await img.decode(); return img;
  }
  file.onchange = async () => { const f = file.files[0]; file.value = ''; if (!f || locked) return; if (f.size > 30e6) return picMsg.textContent = 'รูปใหญ่เกินไป เลือกรูปที่เล็กกว่า 30 MB';
    picMsg.textContent = 'กำลังเตรียมรูป…';
    try { const img = await decode(f); keep(); paper(); const k = Math.min((W - 28) / img.width, (H - 28) / img.height), w = img.width * k, h = img.height * k;
      g.drawImage(img, (W - w) / 2, (H - h) / 2, w, h); dirty = true; shown(true); picMsg.textContent = ''; }
    catch { picMsg.textContent = 'เปิดรูปนี้ไม่ได้ ลองใช้ไฟล์ JPG หรือ PNG'; } };
  const drop = btn('เอารูปออก', () => { paper(); dirty = false; saved = ''; picMsg.textContent = ''; shown(false); }, { disabled: false });
  const shown = on => { pad.hidden = drop.hidden = !on; };
  panes[0].append(el('label', { className: 'photoPick' }, '📷 เลือกรูปจากอัลบั้ม', file), pad, picMsg, el('div', { className: 'row mini' }, drop));
  shown(false);
  function picture() {
    if (!dirty) return saved;
    let src = pad;
    for (let k = 0; k < 4; k++) { for (const q of [.82, .68, .54, .42]) { const url = src.toDataURL('image/jpeg', q); if (url.length <= PIC_MAX) return url; }
      const s = el('canvas', { width: src.width * .75, height: src.height * .75 }); s.getContext('2d').drawImage(src, 0, 0, s.width, s.height); src = s; }
    return '';
  }

  // music
  const songMsg = el('p', { className: 'soft', role: 'status' });
  const link = el('input', { type: 'url', inputMode: 'url', maxLength: 500, placeholder: 'วางลิงก์ YouTube, Spotify ฯลฯ', ariaLabel: 'ลิงก์เพลง' });
  const linkTry = el('div');
  const describe = () => { songMsg.textContent = !song ? 'ยังไม่ได้ใส่เพลง' : song.k === 'link' ? 'ใส่ลิงก์เพลงแล้ว' : 'ใส่คลิปเสียงของคุณแล้ว';
    linkTry.replaceChildren(...(song?.k === 'link' ? [anchor(song.url)] : [])); };
  link.oninput = () => { if (locked) return; const url = cleanLink(link.value);
    if (url) { stop(); song = { k: 'link', url }; describe(); }
    else { if (song?.k === 'link') song = null; describe(); if (link.value.trim()) songMsg.textContent = 'ลิงก์ยังไม่ถูกต้อง ต้องขึ้นต้นด้วย https://'; } };
  link.onkeydown = e => { if (e.key === 'Enter') e.preventDefault(); };
  const audioFile = el('input', { type: 'file', accept: 'audio/*', hidden: true });
  audioFile.onchange = async () => { const f = audioFile.files[0]; audioFile.value = ''; if (!f) return; if (f.size > 20e6) return songMsg.textContent = 'ไฟล์เสียงใหญ่เกินไป เลือกไฟล์ที่เล็กกว่า 20 MB';
    songMsg.textContent = 'กำลังเตรียมเสียง…';
    try { const buf = await context().decodeAudioData(await f.arrayBuffer()), ratio = buf.sampleRate / RATE, n = Math.min(RATE * SECONDS, Math.floor(buf.length / ratio)), chans = Array.from({ length: buf.numberOfChannels }, (_, c) => buf.getChannelData(c));
      let bin = ''; for (let i = 0; i < n; i++) { const a = Math.floor(i * ratio), b = Math.max(a + 1, Math.floor((i + 1) * ratio)); let v = 0; for (const d of chans) for (let j = a; j < b; j++) v += d[j] || 0; v /= chans.length * (b - a); v *= Math.min(1, (n - i) / (RATE * .4)); bin += String.fromCharCode(Math.max(0, Math.min(255, Math.round(v * 127) + 128))); }
      song = { k: 'clip', pcm: btoa(bin) }; link.value = ''; describe(); songMsg.textContent += ` (ช่วง ${SECONDS} วินาทีแรก)`;
    } catch { songMsg.textContent = 'อ่านไฟล์เสียงนี้ไม่ได้ ลองใช้ MP3 หรือ WAV'; } };
  panes[1].append(el('label', { textContent: 'ลิงก์เพลง' }), link, linkTry,
    el('div', { className: 'row mini' }, playButton('ลองฟังคลิป', () => song), btn('อัปโหลดคลิปเสียง', () => audioFile.click()), btn('เอาเพลงออก', () => { stop(); song = null; link.value = ''; describe(); })), audioFile, songMsg);
  describe();

  function celebrate(x = innerWidth / 2, y = innerHeight * .4) {
    FX.burst(x, y, ['#ff5a6e', '#ffd24d', '#6fe0a0', '#6fb2ff', '#c79bff'], 80, 320); FX.burst(x, y, FX.GOLD, 36, 160, .18);
  }
  const cleanPic = v => typeof v === 'string' && v.length <= PIC_MAX && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(v) ? v : '';
  let current = null;

  // the giver's photo flies up out of the box; only transform and opacity move, so it stays smooth
  const css = el('style', { textContent: `#photoPop{position:fixed;inset:0;z-index:2147482500;display:grid;place-content:center;justify-items:center;gap:14px;padding:20px;background:rgba(14,6,12,.82);cursor:pointer;animation:ppDim .35s ease both}
#photoPop::before{content:"";position:absolute;left:50%;top:50%;width:150vmax;height:150vmax;margin:-75vmax;background:repeating-conic-gradient(rgba(255,222,140,.2) 0 8deg,transparent 8deg 20deg);-webkit-mask:radial-gradient(closest-side,#000 15%,transparent 70%);mask:radial-gradient(closest-side,#000 15%,transparent 70%);animation:ppSpin 24s linear infinite;pointer-events:none}
#photoPop figure{position:relative;margin:0;padding:10px 10px 12px;background:#fff;border-radius:16px;box-shadow:0 0 0 3px #f0cd7d,0 20px 60px rgba(0,0,0,.6);text-align:center;color:#5a1a1a;font:600 1rem/1.5 Prompt,sans-serif;animation:ppOut .8s cubic-bezier(.2,.9,.25,1.25) .12s both}
#photoPop img{display:block;width:min(86vw,520px,86vh);height:auto;border-radius:9px}
#photoPop small{position:relative;color:#ffe7ab;font:500 .85rem Prompt,sans-serif}
#photoPop.leaving{opacity:0;transition:opacity .25s;pointer-events:none}
@keyframes ppDim{from{opacity:0}}@keyframes ppSpin{to{transform:rotate(360deg)}}
@keyframes ppOut{from{opacity:0;transform:translate3d(0,35vh,0) scale(.08) rotate(-14deg)}}
@media (prefers-reduced-motion:reduce){#photoPop::before,#photoPop figure{animation:none}}` });
  document.head.append(css);
  function popPhoto(src, from) {
    document.getElementById('photoPop')?.remove();
    const en = typeof LANG !== 'undefined' && LANG !== 'th';
    const box = el('div', { id: 'photoPop', role: 'dialog', tabIndex: 0, ariaModal: 'true' }, el('figure', {}, el('img', { src, alt: en ? 'Photo from your giver' : 'รูปจากผู้ให้' }), el('figcaption', { textContent: (en ? '🎁 From ' : '🎁 จาก ') + (String(from || '').slice(0, 30) || (en ? 'a friend' : 'เพื่อน')) })), el('small', { textContent: en ? 'Tap to close' : 'แตะเพื่อปิด' }));
    const shut = () => { box.classList.add('leaving'); setTimeout(() => box.remove(), 260); };
    box.onclick = shut; box.onkeydown = e => { if (['Escape', 'Enter', ' '].includes(e.key)) shut(); };
    document.body.append(box); box.focus();
  }

  return {
    read: () => ({ pic: picture(), song: cleanSong(song) }),
    load(d) { saved = cleanPic(d?.pic); dirty = false; paper(); shown(!!saved); if (saved) { const img = new Image(); img.onload = () => { if (!dirty) g.drawImage(img, 0, 0, W, H); }; img.src = saved; }
      song = cleanSong(d?.song); link.value = song?.k === 'link' ? song.url : ''; describe(); },
    lock(on) { locked = on; file.disabled = link.disabled = on; },
    // what the receiver finds in the box
    show(d) { stop(); current = d; const out = [], pic = cleanPic(d.pic), tune = cleanSong(d.song);
      if (pic) { const img = el('img', { className: 'card', src: pic, alt: 'การ์ดรูปภาพจากผู้ให้' }); img.onclick = () => popPhoto(pic, d.name); out.push(img); }
      if (tune?.k === 'link') out.push(anchor(tune.url));
      else if (tune) { const b = playButton('เล่นเพลงจากเพื่อน', tune); b.id = 'giftSong'; out.push(b); }
      return out; },
    opened() { if (!current) return; celebrate(); const photo = cleanPic(current.pic); if (photo) { const d = current; setTimeout(() => popPhoto(photo, d.name), 450); } const b = document.getElementById('giftSong'); if (b) play(current.song, b); },
    stop
  };
})();
