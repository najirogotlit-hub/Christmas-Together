// a countdown card to Christmas; tap it for fireworks
const Countdown = (() => {
  const mk = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const nums = [], card = mk('button', { type: 'button', id: 'countdown' });
  function left() { const n = new Date(); let t = new Date(n.getFullYear(), 11, 25); const today = n.getMonth() === 11 && n.getDate() === 25; if (!today && n > t) t = new Date(n.getFullYear() + 1, 11, 25); return today ? 0 : Math.max(0, t - n); }
  function tick() {
    const s = Math.floor(left() / 1000), v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    card.classList.toggle('today', !s);
    nums.forEach((b, i) => { const t = String(v[i]).padStart(2, '0'); if (b.textContent === t) return; b.textContent = t; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); });
  }
  let hide;
  function say(text) { const t = document.getElementById('toast'); t.textContent = text; t.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => t.classList.remove('on'), 2600); }
  function party() {
    const r = card.getBoundingClientRect(), s = left();
    FX.burst(r.left + r.width / 2, r.top, FX.GOLD, 60, 240);
    for (let i = 0; i < 3; i++) setTimeout(() => FX.firework(innerWidth * (.2 + Math.random() * .6), innerHeight * (.18 + Math.random() * .25)), i * 260);
    say(s ? `เหลืออีก ${Math.ceil(s / 864e5)} คืน ก็ถึงคริสต์มาส` : 'ถึงวันแล้ว ขอให้เป็นวันที่อบอุ่น');
  }
  return {
    mount() {
      card.append(mk('span', { className: 'cdTitle', textContent: 'นับถอยหลังคริสต์มาส' }), mk('span', { className: 'cdRow' }, ...['วัน', 'ชม.', 'นาที', 'วินาที'].map(name => { const b = mk('b', {}); nums.push(b); return mk('span', {}, b, mk('small', { textContent: name })); })), mk('span', { className: 'cdDay', textContent: 'สุขสันต์วันคริสต์มาส!' }));
      card.onclick = party; document.body.append(card); tick(); setInterval(tick, 500);
    }
  };
})();
