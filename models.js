// 3D ornament and present models. One set of meshes is used on the tree and for every picture in the page.
// Each vertex carries a colour and a weight telling how much of the chosen tint replaces it.
const Models = (() => {
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const TINT = null;
  const norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
  const sub = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
  const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  let M, Q = 1, NAME = '';
  // surface of a part: 0 lacquer, 1 glitter, 2 baked, 3 metal, 4 felt, 5 glass
  const surface = col => col === '#e7b64a' ? 3 : col === '#b8712f' || col === '#d59a50' ? 2 : col === '#27407e' || NAME === 'icicle' ? 5
    : NAME === 'star' || NAME === 'flake' || NAME === 'tree' && col === null ? 1 : /^(sock|mitten|scarf|bear)$/.test(NAME) && col !== '#2b1710' || NAME === 'snowman' && col === '#f7f3ea' ? 4 : 0;
  const vert = (p, n, col) => { M.P.push(...p); M.N.push(...n); const k = 2*surface(col); M.T.push(...(col === TINT ? [1, 1, 1, 1 + k] : [...rgb(col), k])); };
  const rot = ([x, y, z], [ax, ay, az]) => {
    let c = Math.cos(ax), s = Math.sin(ax); [y, z] = [y*c - z*s, y*s + z*c];
    c = Math.cos(ay); s = Math.sin(ay); [x, z] = [x*c + z*s, -x*s + z*c];
    c = Math.cos(az); s = Math.sin(az); [x, y] = [x*c - y*s, x*s + y*c];
    return [x, y, z]; };
  // a grid of points f(u,v) -> [position, normal]
  function grid(nu, nv, f, col) {
    if (Q < 1) { nu = Math.max(5, Math.round(nu*Q)); if (nv > 1) nv = Math.max(4, Math.round(nv*Q)); }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const q = [f(i/nu, j/nv), f((i+1)/nu, j/nv), f((i+1)/nu, (j+1)/nv), f(i/nu, (j+1)/nv)];
      const c = typeof col === 'function' ? col((i + .5)/nu, (j + .5)/nv) : col;
      for (const k of [0,1,2,0,2,3]) vert(q[k][0], q[k][1], c);
    }
  }
  function ell(c, r, col, o = {}) {
    const R = typeof r === 'number' ? [r, r, r] : r, a = o.rot || [0,0,0];
    const big = Math.max(...R) > .4;                  // large round bodies must read as true spheres
    grid(big ? Math.max(o.nu || 0, 40) : o.nu || 18, big ? Math.max(o.nv || 0, 28) : o.nv || 12, (u, v) => { const t = u*Math.PI*2, f = (v - .5)*Math.PI, d = [Math.cos(f)*Math.cos(t), Math.sin(f), Math.cos(f)*Math.sin(t)];
      const p = rot(d.map((x, i) => x*R[i]), a), n = norm(rot(d.map((x, i) => x/R[i]), a)); return [p.map((x, i) => x + c[i]), n]; }, col);
  }
  function torus(c, R, r, col, o = {}) {
    const a = o.rot || [0,0,0], arc = o.arc || Math.PI*2, from = o.from || 0;
    grid(o.nu || 24, o.nv || 8, (u, v) => { const t = from + u*arc, f = v*Math.PI*2, n = [Math.cos(f)*Math.cos(t), Math.cos(f)*Math.sin(t), Math.sin(f)];
      const p = [(R + r*Math.cos(f))*Math.cos(t), (R + r*Math.cos(f))*Math.sin(t), r*Math.sin(f)];
      return [rot(p, a).map((x, i) => x + c[i]), rot(n, a)]; }, col);
  }
  // rounded rod from a to b
  function rod(a, b, r, col, r2 = r) {
    const y = norm(sub(b, a)), x = norm(cross(y, Math.abs(y[1]) > .9 ? [1,0,0] : [0,1,0])), z = cross(x, y);
    grid(10, 1, (u, v) => { const t = u*Math.PI*2, n = [0,1,2].map(i => x[i]*Math.cos(t) + z[i]*Math.sin(t)), rr = v ? r2 : r, p = v ? b : a;
      return [[0,1,2].map(i => p[i] + n[i]*rr), n]; }, col);
    ell(a, r, col, { nu: 10, nv: 6 }); ell(b, r2, col, { nu: 10, nv: 6 });
  }
  // surface of revolution; profile is [radius, y] from bottom to top
  function lathe(c, prof, col, seg = 32) {
    const nrm = i => { const a = prof[Math.max(0, i-1)], b = prof[Math.min(prof.length-1, i+1)], dr = b[0]-a[0], dy = b[1]-a[1], l = Math.hypot(dr, dy) || 1; return [dy/l, -dr/l]; };
    for (let i = 0; i < prof.length - 1; i++) grid(seg, 1, (u, v) => { const k = i + v, t = u*Math.PI*2, [r, h] = prof[k], [nr, ny] = nrm(k);
      return [[c[0] + Math.cos(t)*r, c[1] + h, c[2] + Math.sin(t)*r], [Math.cos(t)*nr, ny, Math.sin(t)*nr]]; }, typeof col === 'function' ? () => col(i) : col);
  }
  // soft box
  function box(c, s, col, o = {}) {
    const k = o.round || 8, a = o.rot || [0,0,0];
    for (let axis = 0; axis < 3; axis++) for (const side of [-1, 1]) grid(8, 8, (u, v) => {
      const q = [0,0,0]; q[axis] = side; q[(axis+1)%3] = u*2 - 1; q[(axis+2)%3] = v*2 - 1;
      const m = 1 / Math.pow(q.reduce((t, x) => t + Math.abs(x)**k, 0), 1/k), p = q.map(x => x*m);
      const n = norm(p.map((x, i) => Math.sign(x) * Math.abs(x)**(k-1) / s[i]));
      return [rot(p.map((x, i) => x*s[i]/2), a).map((x, i) => x + c[i]), rot(n, a)]; }, col);
  }
  // a cushion inflated from a flat outline of [x,y] points
  function puff(c, pts, depth, col, o = {}) {
    const m = pts.length, a = o.rot || [0,0,0], mid = pts.reduce((s, p) => [s[0] + p[0]/m, s[1] + p[1]/m], [0,0]);
    for (const side of [-1, 1]) {
      const at = (i, j) => { const t = Math.sin(j/6*Math.PI/2), p = pts[((i % m) + m) % m]; return [mid[0] + (p[0]-mid[0])*t, mid[1] + (p[1]-mid[1])*t, side*depth*Math.pow(Math.max(0, 1 - t*t), .4)]; };
      const nrm = (i, j) => { if (!j) return [0,0,side]; const u = sub(at(i+1, j), at(i-1, j)), w = sub(at(i, Math.min(6, j+1)), at(i, j-1)); let n = norm(cross(u, w));
        if (j === 6) { const p = pts[((i % m) + m) % m]; return norm([p[0]-mid[0], p[1]-mid[1], 0]); } return n[2]*side < 0 ? n.map(v => -v) : n; };
      for (let i = 0; i < m; i++) for (let j = 0; j < 6; j++) for (const [x, y] of [[i,j],[i,j+1],[i+1,j+1],[i,j],[i+1,j+1],[i+1,j]])
        vert(rot(at(x, y), a).map((v, k) => v + c[k]), rot(nrm(x, y), a), col);
    }
  }
  const starPts = (R, r) => Array.from({ length: 40 }, (_, i) => { const k = Math.floor(i/4), t = (i % 4)/4, v = n => { const a = Math.PI/2 + n*Math.PI/5, d = n % 2 ? r : R; return [Math.cos(a)*d, Math.sin(a)*d]; };
    const a = v(k), b = v(k+1); return [a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t]; });
  const heartPts = s => Array.from({ length: 40 }, (_, i) => { const a = i/40*Math.PI*2; return [Math.sin(a)**3*s, ((13*Math.cos(a) - 5*Math.cos(2*a) - 2*Math.cos(3*a) - Math.cos(4*a))/15 + .12)*s]; });

  const GOLD = '#e7b64a', WHITE = '#f7f3ea', RED = '#c0182c', GREEN = '#1f7a45', DARK = '#2b1710', GINGER = '#b8712f', PINK = '#f2a9b4', BROWN = '#8a5226';
  // the two-leaf ribbon every hanging ornament wears; its knot sits at height y
  // no ribbon bows (owner's wish): just the little metal ring the twine goes through
  function bow(y, col = GOLD) { torus([0, y - .06, 0], .085, .026, GOLD, { nu: 16, nv: 8 }); }
  const cap = y => { lathe([0, y, 0], [[.17, 0], [.17, .13], [.1, .15], [.001, .15]], GOLD, 16); };
  const bauble = deco => { ell([0, -.12, 0], .68, TINT, { nu: 24, nv: 16 }); deco?.(); cap(.52); bow(.74); };
  const eyes = (x, y, z, r = .05) => { for (const s of [-1, 1]) ell([s*x, y, z], r, DARK, { nu: 8, nv: 6 }); };

  const build = {
    // ---- ornaments ----
    ball: () => bauble(),
    star: () => { puff([0, -.12, 0], starPts(.82, .4), .17, TINT); bow(.74, RED); },
    heart: () => { puff([0, -.08, 0], heartPts(.68), .3, TINT); bow(.66); },
    bell: () => { lathe([0, -.12, 0], [[.001,-.42],[.66,-.46],[.74,-.36],[.6,-.24],[.48,.04],[.44,.34],[.3,.54],[.001,.6]], TINT); torus([0,-.5,0], .66, .06, GOLD, { rot: [Math.PI/2,0,0] }); ell([0,-.66,0], .13, GOLD); bow(.58, RED); },
    box: () => { box([0,-.14,0], [1.04,1.04,1.04], TINT); box([0,-.14,0], [1.08,1.07,.2], GOLD); box([0,-.14,0], [.2,1.07,1.08], GOLD); bow(.48); },
    stripe: () => { ell([0, -.12, 0], .68, TINT, { nu: 24, nv: 16 }); for (const [y, r] of [[-.38,.633],[-.12,.682],[.14,.633]]) torus([0,y,0], r, .035, WHITE, { rot: [Math.PI/2,0,0], nu: 36 }); cap(.52); bow(.74); },
    dots: () => bauble(() => { for (let i = 0; i < 34; i++) { const y = 1 - 2*(i+.5)/34, r = Math.sqrt(1 - y*y), a = i*2.39996; ell([Math.cos(a)*r*.67, -.12 + y*.67, Math.sin(a)*r*.67], .07, WHITE, { nu: 8, nv: 6 }); } }),
    globe: () => { ell([0,-.04,0], .62, '#27407e', { nu: 24, nv: 16 }); for (let i = 0; i < 26; i++) { const a = i*2.39996, y = .5 - i/36; ell([Math.cos(a)*.56*Math.cos(y), -.04 + Math.sin(y)*.56, Math.abs(Math.sin(a))*.56*Math.cos(y)+.03], .022, WHITE, { nu: 6, nv: 4 }); }
      lathe([0,-.46,.12], [[.001,0],[.11,.0],[.001,.3]], GREEN, 10); lathe([0,-.3,.5], [[.001,0],[.17,0],[.001,.24]], GREEN, 10); lathe([0,-.14,.55], [[.001,0],[.12,0],[.001,.22]], GREEN, 10);
      ell([0,-.44,.2], [.5,.13,.45], WHITE); lathe([0,-.86,0], [[.001,0],[.6,0],[.6,.1],[.48,.34],[.001,.34]], TINT); torus([0,-.52,0], .49, .04, GOLD, { rot: [Math.PI/2,0,0] }); bow(.66, RED); },
    medal: () => { lathe([0,0,0], [[.001,0],[.001,0]], GOLD); puff([0,-.12,0], Array.from({length:36},(_, i)=>[Math.cos(i/36*Math.PI*2)*.68, Math.sin(i/36*Math.PI*2)*.68]), .16, TINT);
      torus([0,-.12,0], .69, .06, GOLD, { nu: 40 }); for (const z of [-.16, .16]) { torus([0,-.12,z], .5, .018, GOLD, { nu: 40 }); puff([0,-.12,z], starPts(.28, .13), .05, GOLD); } bow(.62, WHITE); },
    ginger: () => { ell([0,.3,0], [.34,.32,.17], GINGER); ell([0,-.2,0], [.3,.38,.17], GINGER);
      for (const s of [-1,1]) { rod([s*.18,-.04,0], [s*.6,.02,0], .15, GINGER); rod([s*.14,-.42,0], [s*.34,-.82,0], .17, GINGER); torus([s*.55,.015,0], .15, .025, WHITE, { rot: [0,Math.PI/2,0] }); torus([s*.31,-.74,0], .17, .025, WHITE, { rot: [Math.PI/2,0,s*.45] }); }
      eyes(.12, .37, .16, .045); torus([0,.27,.165], .13, .025, WHITE, { from: Math.PI*1.15, arc: Math.PI*.7 }); for (const y of [-.08,-.3]) ell([0,y,.18], .065, RED); bow(.68, RED); },
    cane: () => { const path = [[.22,-.88,0],[.22,.2,0]]; for (let i = 1; i <= 8; i++) { const a = i/8*Math.PI; path.push([-.08 + Math.cos(a)*.3, .2 + Math.sin(a)*.3, 0]); } path.push([-.38,.02,0]);
      let k = 0; for (let i = 0; i < path.length - 1; i++) { const a = path[i], b = path[i+1], n = Math.max(1, Math.round(Math.hypot(...sub(b, a))/.14));
        for (let j = 0; j < n; j++) { const at = t => a.map((v, x) => v + (b[x]-v)*t); rod(at(j/n), at((j+1)/n), .14, k++ % 2 ? WHITE : TINT); } } bow(.64, GREEN); },
    tree: () => { for (const [y, r, h] of [[-.62,.64,.62],[-.26,.52,.56],[.08,.38,.52]]) lathe([0,y,0], [[.001,0],[r,0],[r*.92,.08],[.001,h]], TINT);
      rod([0,-.8,0], [0,-.64,0], .12, BROWN); for (let i = 0; i < 12; i++) { const a = i*2.39996, y = -.52 + i*.08, r = .55 - i*.037; ell([Math.cos(a)*r, y, Math.sin(a)*r], .06, [GOLD, RED, WHITE][i % 3], { nu: 8, nv: 6 }); }
      puff([0,.66,0], starPts(.17, .08), .06, GOLD); bow(.82, RED); },
    flake: () => { for (let i = 0; i < 6; i++) { const a = i/6*Math.PI*2 + Math.PI/2, P = (d, off = 0) => [Math.cos(a+off)*d, -.12 + Math.sin(a+off)*d, 0]; rod(P(0), P(.74), .075, TINT); ell(P(.76), .11, TINT);
        for (const s of [-1,1]) rod(P(.43), [P(.43)[0] + Math.cos(a + s*.9)*.23, P(.43)[1] + Math.sin(a + s*.9)*.23, 0], .05, TINT); } ell([0,-.12,0], .17, GOLD); bow(.7); },
    icicle: () => { lathe([0,0,0], [[.001,-.95],[.12,-.55],[.34,-.05],[.42,.18],[.3,.42],[.001,.52]], TINT, 10); torus([0,.17,0], .43, .04, GOLD, { rot: [Math.PI/2,0,0] }); cap(.46); bow(.68, WHITE); },
    sock: () => { rod([-.1,.34,0], [-.1,-.34,0], .28, TINT); rod([-.1,-.36,0], [.34,-.52,0], .3, TINT, .25); ell([.38,-.53,0], [.24,.23,.26], WHITE); ell([-.24,-.48,0], .2, WHITE);
      lathe([-.1,.32,0], [[.001,0],[.34,0],[.36,.15],[.34,.3],[.001,.3]], WHITE); puff([-.1,-.06,.28], starPts(.15,.07), .05, GOLD); bow(.72, GREEN); },
    mitten: () => { ell([0,-.04,0], [.46,.54,.24], TINT); rod([.3,-.24,0], [.6,.1,0], .17, TINT); lathe([0,-.76,0], [[.001,0],[.38,0],[.42,.14],[.38,.28],[.001,.28]], WHITE);
      for (let i = 0; i < 6; i++) { const a = i/6*Math.PI*2; rod([0,-.04,.24], [Math.cos(a)*.22, -.04 + Math.sin(a)*.22, .22], .028, WHITE); } bow(.6, GOLD); },
    snowman: () => { ell([0,-.42,0], .46, WHITE); ell([0,.16,0], .34, WHITE); eyes(.12,.25,.3,.045); rod([0,.16,.32], [0,.13,.58], .06, '#ee8a2a', .008);
      torus([0,-.1,0], .28, .09, TINT, { rot: [Math.PI/2,0,0] }); rod([.18,-.14,.27], [.24,-.46,.4], .085, TINT); for (const y of [-.34,-.56]) ell([0,y,.45], .05, DARK);
      lathe([0,.42,0], [[.001,0],[.34,0],[.34,.05],[.2,.07],[.19,.34],[.001,.34]], DARK); torus([0,.52,0], .2, .035, RED, { rot: [Math.PI/2,0,0] }); bow(.84, RED); },
    // ---- presents ----
    giftbox: () => { box([0,-.18,0], [1.2,.95,1.1], TINT); box([0,.38,0], [1.32,.28,1.22], TINT); box([0,-.18,0], [.22,.98,1.13], GOLD); box([0,.39,0], [.23,.31,1.25], GOLD);
      for (const s of [-1,1]) ell([s*.24,.66,0], [.28,.13,.15], GOLD, { rot: [0,0,s*.4] }); ell([0,.58,0], .13, GOLD); },
    bear: () => { ell([0,-.38,0], [.46,.44,.36], BROWN); ell([0,.28,0], .44, BROWN); for (const s of [-1,1]) { ell([s*.34,.64,0], .17, BROWN); ell([s*.34,.64,.1], .09, '#e9b98a'); rod([s*.34,-.22,.04], [s*.62,-.46,.14], .15, BROWN); ell([s*.32,-.74,.22], [.2,.18,.26], BROWN); ell([s*.32,-.74,.46], .09, '#e9b98a'); }
      ell([0,.15,.36], [.22,.17,.15], '#f1d3ab'); ell([0,.21,.52], [.08,.055,.04], DARK); eyes(.17,.38,.39,.055); for (const s of [-1,1]) ell([s*.13,-.08,.34], [.15,.09,.07], TINT, { rot: [0,0,s*.35] }); ell([0,-.08,.37], .07, TINT); },
    mug: () => { lathe([0,0,0], [[.001,-.55],[.46,-.55],[.54,-.42],[.55,.42],[.5,.46],[.46,.4],[.001,.38]], TINT); torus([.55,-.04,0], .28, .09, TINT, { from: -Math.PI/2, arc: Math.PI }); ell([0,.39,0], [.45,.05,.45], '#6b3a1f');
      for (const [x,z,r] of [[-.12,.05,.16],[.15,-.08,.14],[.08,.18,.11]]) ell([x,.48,z], r, WHITE); rod([-.3,.4,.1], [-.5,.92,.1], .07, RED); puff([0,-.06,.55], heartPts(.2), .06, WHITE); },
    book: () => { box([0,0,0], [1.05,1.4,.4], TINT, { round: 14 }); box([.05,0,0], [1.04,1.3,.31], WHITE, { round: 16 }); box([-.48,0,0], [.14,1.42,.43], TINT); box([.18,0,.2], [.14,1.42,.04], GOLD); puff([-.12,.2,.22], starPts(.24,.11), .05, GOLD); },
    cookie: () => { puff([0,0,0], Array.from({length:40},(_, i)=>{ const a=i/40*Math.PI*2, r=.78 + Math.sin(a*7)*.025; return [Math.cos(a)*r, Math.sin(a)*r]; }), .24, '#d59a50');
      for (const [x,y] of [[-.35,.28],[.22,.4],[.4,-.12],[-.1,-.04],[-.3,-.38],[.14,-.44]]) ell([x,y,.22], [.11,.1,.07], '#4a2413'); },
    scarf: () => { torus([0,.34,0], .44, .19, TINT, { rot: [1.25,0,0], nu: 36, nv: 12 }); for (const [x, z, t] of [[-.24,.46,-.12],[.18,.52,.1]]) { box([x,-.2,z], [.34,.9,.16], TINT, { rot: [0,0,t] }); for (const y of [-.4,-.5]) box([x + t*(y+.2)*-1,y,z], [.36,.06,.18], WHITE, { rot: [0,0,t] }); for (let i = -1; i <= 1; i++) rod([x + t*.5 + i*.1,-.66,z], [x + t*.55 + i*.11,-.82,z], .03, WHITE); } },
    headphones: () => { torus([0,-.02,0], .66, .085, TINT, { arc: Math.PI, nu: 30 }); for (const s of [-1,1]) { ell([s*.66,-.2,0], [.2,.34,.32], TINT); ell([s*.5,-.2,0], [.12,.29,.27], '#2d2d38'); torus([s*.82,-.2,0], .15, .03, GOLD, { rot: [0,Math.PI/2,0] }); } },
    plant: () => { lathe([0,0,0], [[.001,-.8],[.3,-.8],[.42,-.2],[.5,-.18],[.5,-.06],[.001,-.06]], TINT); for (let i = 0; i < 9; i++) { const a = i*2.39996, r = .1 + (i % 3)*.13, y = .28 + (i % 4)*.13; rod([0,-.1,0], [Math.cos(a)*r, y, Math.sin(a)*r], .03, GREEN); ell([Math.cos(a)*(r+.12), y + .05, Math.sin(a)*(r+.12)], [.22,.07,.13], i % 2 ? GREEN : '#3a9a57', { rot: [0,-a,.4] }); } },
    car: () => { box([0,-.18,0], [1.5,.46,.8], TINT, { round: 6 }); box([-.1,.2,0], [.8,.46,.72], TINT, { round: 5 }); for (const z of [-.37,.37]) box([-.1,.24,z], [.6,.24,.04], '#bfe6ff');
      for (const x of [-.46,.46]) for (const z of [-.4,.4]) { torus([x,-.42,z], .17, .1, '#23232b'); ell([x,-.42,z*1.1], [.09,.09,.06], WHITE); } for (const z of [-.24,.24]) ell([.74,-.14,z], .09, '#ffe58a'); },
    cupcake: () => { lathe([0,0,0], [[.001,-.72],[.4,-.72],[.58,-.14],[.001,-.14]], TINT, 28); for (const [y,r,t] of [[-.06,.46,.19],[.2,.32,.17],[.42,.17,.14]]) torus([0,y,0], r, t, PINK, { rot: [Math.PI/2,0,0] }); ell([0,.52,0], .16, PINK); ell([0,.72,0], .13, RED); rod([0,.8,0], [.1,.96,0], .02, GREEN); },
    camera: () => { box([0,-.1,0], [1.4,.9,.55], TINT); box([-.35,.4,0], [.36,.2,.4], '#d8d8de'); ell([.45,.38,0], [.12,.08,.12], RED); box([0,.14,.28], [1.42,.14,.04], '#d8d8de');
      torus([.05,-.14,.3], .3, .08, '#d8d8de'); ell([.05,-.14,.3], [.27,.27,.13], '#1c2d4f'); ell([-.04,-.05,.42], .06, WHITE); },
    duck: () => { ell([0,-.3,0], [.62,.46,.5], '#ffd23f'); ell([.22,.3,0], .36, '#ffd23f'); ell([.58,.22,0], [.2,.09,.17], '#f28a1d'); for (const s of [-1,1]) { ell([.44,.4,s*.24], .055, DARK); ell([-.08,-.25,s*.46], [.34,.2,.1], '#ffc41f', { rot: [0,0,.3] }); } rod([-.5,-.2,0], [-.74,.05,0], .13, '#ffd23f', .03); torus([.16,.02,0], .28, .06, TINT, { rot: [Math.PI/2,0,0] }); }
  };

  // one lighting model per surface, shared by the pictures and the tree
  const LOOK = `
  float h31(vec3 p){ p=fract(p*.3183099+vec3(.71,.113,.419)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float n31(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
    return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x), mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x), f.y),
               mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x), mix(h31(i+vec3(0,1,1)),h31(i+1.),f.x), f.y), f.z); }
  vec3 studio(vec3 r){ vec3 c=mix(vec3(.10,.06,.05), vec3(.30,.34,.46), smoothstep(-.6,.8,r.y));
    c+=vec3(1.,.95,.86)*smoothstep(.86,.97,dot(r,normalize(vec3(-.55,.5,.67))))*1.5;
    c+=vec3(1.,.66,.3)*pow(max(dot(r,normalize(vec3(.85,-.05,.5))),0.),10.)*.8;
    c+=vec3(.55,.7,1.)*smoothstep(.93,.99,dot(r,normalize(vec3(.55,.62,.55))))*.8; return c; }
  // the crisp room a polished bauble mirrors: dark floor, bright horizon, two windows and a soft lamp
  float shut=0.;                        // set by the tree: how far the curtains are drawn
  float envSpin=0.;                    // set by the tree: where the ornament is, so its reflections slide as the tree turns
  vec3 mirrorRoom(vec3 r){ float cs=cos(envSpin), sn=sin(envSpin); r=vec3(cs*r.x+sn*r.z, r.y, cs*r.z-sn*r.x); vec3 c=mix(vec3(.03,.015,.012), vec3(.34,.24,.2), smoothstep(-.75,-.05,r.y));
    c=mix(c, vec3(.78,.74,.72), smoothstep(-.02,.1,r.y)*(1.-smoothstep(.16,.55,r.y))*.55); c=mix(c, vec3(.62,.54,.5), smoothstep(.5,.95,r.y));
    vec2 w=vec2(r.x+.5, r.y-.42); float pane=smoothstep(.2,.16,abs(w.x))*smoothstep(.25,.21,abs(w.y))*step(0.,r.z);
    c+=vec3(1.5)*(1.-shut)*pane*smoothstep(.006,.025,abs(w.x))*smoothstep(.006,.025,abs(w.y));
    vec2 w2=vec2(r.x-.45, r.y-.3); c+=vec3(.55,.68,1.)*(1.-shut)*smoothstep(.16,.12,abs(w2.x))*smoothstep(.22,.18,abs(w2.y))*step(r.z,0.)*smoothstep(.006,.025,abs(w2.x));
    c=mix(c, vec3(.30,.025,.045)*(.55+.45*sin(r.x*34.)), shut*smoothstep(.05,.25,r.y)*(1.-smoothstep(.6,.85,r.y)));  // red velvet where the windows were
    c+=vec3(1.1)*smoothstep(.95,.985,dot(r,normalize(vec3(.62,.35,.7))));
    c+=vec3(1.,.66,.3)*pow(max(dot(r,normalize(vec3(.85,-.15,.5))),0.),18.)*.9; return c; }
  vec3 surfaceLight(vec3 base, float mat, vec3 n, vec3 v, vec3 key, vec3 p){
    int m=int(mat+.5); vec3 r=reflect(-v,n); float d=clamp((dot(n,key)+.35)/1.35,0.,1.), f=pow(1.-max(dot(n,v),0.),3.), s=max(dot(r,key),0.);
    if(m==1){ vec3 q=floor(p*48.); float g=h31(q);                                    // fine, even glitter on a smooth ball
      float tw=pow(max(dot(normalize(n+(vec3(h31(q+1.),h31(q+2.),h31(q+3.))-.5)*.9),normalize(key+v)),0.),24.);
      return base*(.34+.72*d)*(.82+.36*g) + mix(base,vec3(1.),.7)*(tw*.8+step(.955,g)*.3)*clamp(.2+1.8*max(base.r,base.g),0.,1.) + base*f*.3 + vec3(1.)*pow(s,24.)*.22; }
    if(m==2){ float g=n31(p*40.); return base*(.27+.8*d)*(.95+.1*g) + vec3(1.,.84,.66)*(pow(s,8.)*.07+f*.2); }
    if(m==3){ return base*(.12+.22*d) + base*mirrorRoom(r)*1.35 + vec3(1.,.95,.82)*pow(s,80.)*.9 + mix(base,vec3(1.),.5)*f*.25; }
    if(m==4){ float rib=.5+.5*sin(p.y*58.+sin(atan(p.z,p.x)*26.)*1.6), g=n31(p*34.);
      return base*(.28+.74*d)*(.88+.08*rib+.08*g) + mix(base,vec3(1.),.45)*pow(1.-max(dot(n,v),0.),1.8)*.34; }
    if(m==5){ return base*(.14+.35*d) + mirrorRoom(r)*(.22+f*.8) + base*mirrorRoom(r)*.5 + base*pow(max(dot(n,v),0.),2.)*.24 + vec3(1.)*pow(s,120.)*1.2; }
    // polished metallic lacquer, like a real shop bauble
    return base*(.24+.42*d) + base*mirrorRoom(r)*1.05 + mirrorRoom(r)*mix(base,vec3(1.),.35+.65*f)*(.07+.45*f) + vec3(1.)*pow(s,110.)*1.1; }
  `;
  const cache = {};
  function mesh(name, q = 1) {
    const key = name + q;
    if (!cache[key]) { M = cache[key] = { P: [], N: [], T: [] }; Q = q; NAME = name; (build[name] || build.giftbox)(); Q = 1; }
    return cache[key];
  }

  // ---- pictures ----
  const DEFAULT = { ball: RED, star: GOLD, heart: '#d92b4b', bell: GOLD, box: RED, stripe: GREEN, dots: RED, globe: GREEN, medal: '#1f3c7a', ginger: GINGER, cane: RED, tree: GREEN, flake: '#dcecff', icicle: '#a9d4f5', sock: RED, mitten: RED, snowman: RED,
    giftbox: RED, bear: RED, mug: RED, book: '#2f6fb5', cookie: RED, scarf: GREEN, headphones: '#7a62c9', plant: '#d9603b', car: RED, cupcake: '#e7b64a', camera: '#3f6f8f', duck: RED };
  const SIZE = 192, urls = new Map(); let G, prog, loc, bufs;
  function setup() {
    const cv = document.createElement('canvas'); cv.width = cv.height = SIZE * 2;
    const gl = cv.getContext('webgl2', { antialias: true, preserveDrawingBuffer: true }); if (!gl) return null;
    prog = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, `layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aT; uniform vec3 uC; uniform float uTurn, uTilt, uK; uniform vec2 uO; out vec3 vN, vC, vP; out float vMt;
      vec3 r(vec3 p){ float c=cos(uTurn), s=sin(uTurn); p=vec3(c*p.x+s*p.z, p.y, -s*p.x+c*p.z); c=cos(uTilt); s=sin(uTilt); return vec3(p.x, c*p.y-s*p.z, s*p.y+c*p.z); }
      void main(){ vec3 p=r(aP); vN=r(aN); vC=mix(aT.rgb,uC,mod(aT.a,2.)); vP=aP; vMt=floor(aT.a*.5+.01); gl_Position=vec4((p.xy-uO)*uK, -p.z*.3, 1.); }`],
      [gl.FRAGMENT_SHADER, `in vec3 vN, vC, vP; in float vMt; out vec4 o;` + LOOK + `
      void main(){ vec3 n=normalize(vN);
        vec3 c=surfaceLight(vC, vMt, n, vec3(0.,0.,1.), normalize(vec3(-.5,.65,.55)), vP);
        c+=vC*max(-n.y,0.)*.14;
        o=vec4(min(c,vec3(1.)),1.); }`]]) { const o = gl.createShader(t); gl.shaderSource(o, '#version 300 es\nprecision highp float;\n' + s); gl.compileShader(o); gl.attachShader(prog, o); }
    gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog); gl.enable(gl.DEPTH_TEST);
    loc = Object.fromEntries(['uC','uTurn','uTilt','uK','uO'].map(n => [n, gl.getUniformLocation(prog, n)]));
    bufs = [3,3,4].map((n, i) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 0, 0); return b; });
    const out = document.createElement('canvas'); out.width = out.height = SIZE;
    return { gl, cv, out };
  }
  function picture(name, tint = DEFAULT[name]) {
    const key = name + tint; if (urls.has(key)) return urls.get(key);
    if (G === undefined) G = setup(); if (!G || !build[name]) return '';
    const { gl, cv, out } = G, m = mesh(name), turn = -.38, tilt = .2;
    [m.P, m.N, m.T].forEach((d, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, bufs[i]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STREAM_DRAW); });
    // frame the model as it will be seen
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    for (let i = 0; i < m.P.length; i += 3) { const [x, y, z] = m.P.slice(i, i+3), X = Math.cos(turn)*x + Math.sin(turn)*z, Z = -Math.sin(turn)*x + Math.cos(turn)*z, Y = Math.cos(tilt)*y - Math.sin(tilt)*Z;
      x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
    gl.uniform3fv(loc.uC, rgb(tint)); gl.uniform1f(loc.uTurn, turn); gl.uniform1f(loc.uTilt, tilt); gl.uniform1f(loc.uK, 1.86 / Math.max(x1-x0, y1-y0)); gl.uniform2f(loc.uO, (x0+x1)/2, (y0+y1)/2);
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, m.P.length/3);
    const c = out.getContext('2d'); c.clearRect(0,0,SIZE,SIZE); c.drawImage(cv, 0, 0, SIZE, SIZE);
    const url = out.toDataURL('image/webp', .92); urls.set(key, url); return url;
  }
  // drawing a button picture takes tens of milliseconds each, so the page is shown first and
  // the pictures are filled in one at a time while the browser is idle (and kept for next visit)
  const waiting = new Map();
  let busy = false;
  const store = k => 'xmas-ic1:' + k;
  const kept = k => { try { return localStorage.getItem(store(k)) || ''; } catch { return ''; } };
  const later = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 400 }) : setTimeout(f, 40);
  function pump() {
    const next = waiting.entries().next().value; if (!next) { busy = false; return; }
    const [key, job] = next; waiting.delete(key);
    try {
      const url = picture(job.name, job.tint);
      if (url) {
        try { localStorage.setItem(store(key), url); } catch {}
        for (const i of new Set([...job.imgs, ...document.querySelectorAll('img[data-three="' + key + '"]')])) { i.src = url; i.style.visibility = ''; }
      }
    } catch {}
    later(pump);
  }
  function icon(name, tint = DEFAULT[name]) {
    if (G === undefined) G = setup(); if (!G || !build[name]) return null;
    const key = name + tint, url = urls.get(key) || kept(key);
    const e = document.createElement('span'), i = new Image(); e.className = 'ic three'; i.alt = ''; i.draggable = false; i.dataset.three = key;
    i.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none'; e.append(i);
    if (url) { i.src = url; return e; }
    i.style.visibility = 'hidden';
    if (!waiting.has(key)) waiting.set(key, { name, tint, imgs: [] });
    waiting.get(key).imgs.push(i);
    if (!busy) { busy = true; addEventListener('DOMContentLoaded', () => setTimeout(() => later(pump), 120), { once: true }); if (document.readyState !== 'loading') later(pump); }
    return e;
  }
  return { mesh, picture, icon, LOOK, DEFAULT, has: n => !!build[n] };
})();
