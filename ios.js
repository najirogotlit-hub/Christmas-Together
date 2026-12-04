// sheets that follow the finger: pull the handle down to see the tree, pull or tap to bring it back
(() => {
  for (const box of document.querySelectorAll('#wallBox,#giftBox')) {
    const grab = Object.assign(document.createElement('button'), { type: 'button', className: 'grab', ariaLabel: 'ย่อหรือขยายหน้าต่าง', ariaExpanded: 'true' });
    box.prepend(grab);
    const set = peek => { if (peek) box.scrollTop = 0; box.classList.toggle('peek', peek); grab.ariaExpanded = String(!peek); box.style.translate = ''; };
    let start = null, moved = 0, last = 0, speed = 0, dragged = false;
    grab.onpointerdown = e => { if (e.button) return; grab.setPointerCapture(e.pointerId); start = e.clientY; moved = 0; last = e.timeStamp; speed = 0; dragged = false; };
    grab.onpointermove = e => { if (start === null) return; const d = e.clientY - start; speed = (d - moved) / Math.max(1, e.timeStamp - last); moved = d; last = e.timeStamp;
      if (Math.abs(d) < 6 && !dragged) return; dragged = true; box.classList.add('dragging');
      const rest = box.classList.contains('peek') ? box.offsetHeight - 44 : 0; box.style.translate = '0 ' + Math.max(0, Math.min(box.offsetHeight - 44, rest + d)) + 'px'; };
    grab.onpointerup = grab.onpointercancel = () => { if (start === null) return; start = null; box.classList.remove('dragging'); if (!dragged) return;
      set(speed > .4 ? true : speed < -.4 ? false : box.classList.contains('peek') ? moved > -90 : moved > 120); };
    grab.onclick = () => { if (!dragged) set(!box.classList.contains('peek')); dragged = false; };
    addEventListener('hashchange', () => set(false));
  }
})();
// an iOS style alert, used when a present under the tree is tapped
function iosAlert(title, text) {
  let d = document.getElementById('iosAlert');
  if (!d) { d = Object.assign(document.createElement('dialog'), { id: 'iosAlert' });
    d.append(Object.assign(document.createElement('div'), { className: 'icon' }), document.createElement('h2'), document.createElement('p'), Object.assign(document.createElement('button'), { type: 'button', textContent: 'ตกลง', onclick: () => d.close() }));
    d.addEventListener('click', e => { if (e.target === d) d.close(); }); document.body.append(d); }
  const [icon, h, p] = d.children; icon.replaceChildren(Art.icon('giftbox')); h.textContent = title; p.textContent = text;
  if (!d.open) d.showModal();
}
document.body.append(document.getElementById('toast')); // messages show on every page
