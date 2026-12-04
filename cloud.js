// Shared storage for the copy hosted outside claude.ai: a Supabase table behind the same
// small interface the page already uses. Inside claude.ai this file does nothing.
(() => {
  if (window.claude?.use) return;
  const URL_ = 'https://saadtqqrlwpdtgxjgtwk.supabase.co';
  const KEY = 'sb_publishable_NKCpGIKkMD2JumpM4xhc6w_TxhxezPX'; // public by design; the database rules do the guarding

  // each browser keeps its own secret, so a visitor can change only what they made; nobody owns the site
  const hex = bytes => [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
  let secret = '';
  try { secret = localStorage.getItem('xmas-id') || ''; } catch {}
  if (!secret) secret = hex(crypto.getRandomValues(new Uint8Array(24)));
  try { localStorage.setItem('xmas-id', secret); } catch {}

  async function api(path, body) {
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 15000);
    try {
      const res = await fetch(URL_ + '/rest/v1/' + path, { method: body ? 'POST' : 'GET', signal: stop.signal, cache: 'no-store',
        headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
      const text = await res.text(), out = text ? JSON.parse(text) : null;
      if (!res.ok) throw Object.assign(new Error(out?.message || res.status), { code: out?.code === '42501' ? 'permission_denied' : out?.code === '22023' ? 'invalid_argument' : 'unavailable' });
      return out;
    } finally { clearTimeout(timer); }
  }

  const cache = new Map(), watchers = new Set(); // path -> { at, data }
  let loaded = false, running = null, again = false, writes = 0;
  const touched = new Map(); // path -> number of the last local write, so an older read cannot undo it
  const docSnap = path => ({ exists: cache.has(path), data: () => structuredClone(cache.get(path)?.data), metadata: { fromCache: false } });
  const listSnap = coll => ({ docs: [...cache].filter(([p]) => p.startsWith(coll + '/')).map(([p, v]) => ({ id: p.slice(coll.length + 1), data: () => structuredClone(v.data) })), metadata: { fromCache: false } });
  function emit(changed, all) {
    for (const w of watchers) if (all || changed.some(p => w.coll ? p.startsWith(w.key + '/') : p === w.key)) {
      try { w.ok(w.coll ? listSnap(w.key) : docSnap(w.key)); } catch (e) { console.error(e); }
    }
  }
  async function pull() {
    const since = writes, newer = p => (touched.get(p) || 0) > since;
    const index = await api('docs?select=path,updated_at&limit=2000');
    const live = new Set(index.map(r => r.path));
    const stale = index.filter(r => cache.get(r.path)?.at !== r.updated_at).map(r => r.path);
    const changed = [...cache.keys()].filter(p => !live.has(p) && !p.startsWith('data/') && !newer(p));
    for (const p of changed) cache.delete(p);
    for (let i = 0; i < stale.length; i += 40) {
      const rows = await api('docs?select=path,data,updated_at&path=in.(' + stale.slice(i, i + 40).map(p => encodeURIComponent('"' + p + '"')).join(',') + ')');
      for (const r of rows) if (!newer(r.path)) { cache.set(r.path, { at: r.updated_at, data: r.data }); changed.push(r.path); }
    }
    const first = !loaded; loaded = true;
    if (first || changed.length) emit(changed, first);
  }
  function sync() {
    if (running) { again = true; return running; }
    running = pull().catch(e => console.warn('sync', e.message)).finally(() => { running = null; if (again) { again = false; sync(); } });
    return running;
  }

  let started = false, nudge = 0, live = false;
  function start() {
    if (started) return; started = true;
    sync();
    // live updates push a refresh at once; the timer covers networks where that is blocked
    let ticks = 0;
    setInterval(() => { if (!document.hidden && (!loaded || !live || ++ticks % 5 === 0)) sync(); }, 4000);
    addEventListener('visibilitychange', () => document.hidden || sync());
    addEventListener('online', sync);
    const lib = document.createElement('script'); lib.async = true;
    lib.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
    lib.onload = () => { try {
      window.supabase.createClient(URL_, KEY).channel('tree')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'docs' }, () => { clearTimeout(nudge); nudge = setTimeout(sync, 150); })
        .subscribe(state => { live = state === 'SUBSCRIBED'; if (live) sync(); });
    } catch (e) { console.warn('live', e.message); } };
    document.head.append(lib);
  }

  const mine = path => path.startsWith('data/');
  function watch(key, coll, ok) {
    const w = { key, coll, ok }; watchers.add(w);
    if (mine(key)) {
      const load = () => api('rpc/get_private', { p_path: key, p_secret: secret }).then(data => { if (data) cache.set(key, { at: '', data }); ok(docSnap(key)); }, () => setTimeout(load, 5000));
      load();
    } else if (loaded) ok(coll ? listSnap(key) : docSnap(key));
    start();
    return () => watchers.delete(w);
  }
  // show a change at once, put the old value back if the store refuses it
  async function change(path, next, call, body) {
    const before = cache.get(path), put = v => { if (v) cache.set(path, v); else cache.delete(path); };
    touched.set(path, Infinity); put(next); emit([path]);
    try { await api(call, body); touched.set(path, ++writes); }
    catch (e) { touched.delete(path); put(before); emit([path]); throw e; }
    finally { sync(); }
  }
  const db = {
    collection: name => ({ get: async () => { await sync(); return listSnap(name); }, onSnapshot: ok => watch(name, true, ok) }),
    doc: path => ({
      get: async () => { await sync(); return docSnap(path); },
      set: body => change(path, { at: '', data: structuredClone(body) }, 'rpc/put_doc', { p_path: path, p_data: body, p_secret: secret }),
      delete: () => change(path, null, 'rpc/del_doc', { p_path: path, p_secret: secret }),
      onSnapshot: ok => watch(path, false, ok)
    })
  };
  db.runDraw = async () => { await api('rpc/run_draw', { p_secret: secret }); await sync(); };
  const user = {
    id: async () => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret))).slice(0, 24),
    isOwner: async () => false, canEdit: async () => false
  };
  window.claude = { use: async name => name === 'db' ? db : name === 'user' ? user : null };
})();
