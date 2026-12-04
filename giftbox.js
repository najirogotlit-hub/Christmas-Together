// the gift-exchange box, ray traced: soft shadows, contact shading, satin ribbon, warm light from inside
(() => {
  const box = document.getElementById('box'), stage = box?.parentElement; if (!box) return;
  const cv = Object.assign(document.createElement('canvas'), { id: 'realBox', width: 440, height: 460 });
  const gl = cv.getContext('webgl2', { antialias: false, premultipliedAlpha: true }); if (!gl) return;
  const FS = `#version 300 es
precision highp float; uniform vec3 uB; uniform float uO; uniform vec2 uR; out vec4 o;
float rb(vec3 p, vec3 b, float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
mat2 R(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
vec3 lidSpace(vec3 p){ p-=vec3(-.34*uO, .62+.62*uO, -.1*uO); p.xy=R(-.36*uO)*p.xy; return p; }
vec2 U(vec2 a, vec2 b){ return a.x<b.x?a:b; }
vec2 map(vec3 p){
  // body, hollow
  float shell=max(rb(p,vec3(.7,.6,.7),.045), -rb(p-vec3(0,.12,0),vec3(.63,.64,.63),.02));
  float rib=min(abs(p.x),abs(p.z))-.13;
  vec2 h=vec2(shell, rib<0.&&max(abs(p.x),abs(p.z))>.665 ? 2. : 1.);
  if(rib<0.) h.x-=.006;
  // lid with its lip and bow
  vec3 q=lidSpace(p);
  float lid=max(rb(q-vec3(0,.04,0),vec3(.765,.16,.765),.045), -rb(q-vec3(0,-.07,0),vec3(.715,.17,.715),.02));
  float lr=min(abs(q.x),abs(q.z))-.13; if(lr<0.) lid-=.007;
  h=U(h, vec2(lid, lr<0.?2.:1.));
  vec3 b=q-vec3(0,.21,0); float bow=1e3;
  for(float s=-1.;s<2.;s+=2.){
    vec3 l=b-vec3(s*.24,.14,0); l.xy=R(-s*.42)*l.xy;
    vec2 e=vec2(length(l.xy/vec2(1.5,.82))-.16, l.z);
    bow=min(bow, (length(vec2(e.x, max(abs(e.y)-.085,0.)))-.028)*.8);
    vec3 t=b-vec3(s*.26,.012,.17); t.xz=R(s*.6)*t.xz; bow=min(bow, rb(t,vec3(.25,.016,.075),.012)); }
  bow=min(bow, (length((b-vec3(0,.07,0))/vec3(1.15,.85,1.))-.1)*.85);
  h=U(h, vec2(bow,2.));
  return U(h, vec2(p.y+.6, 3.));
}
vec3 nrm(vec3 p){ vec2 e=vec2(.0015,-.0015); return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x); }
float shadow(vec3 p, vec3 l){ float r=1., t=.03; for(int i=0;i<40;i++){ float d=map(p+l*t).x; r=min(r, 9.*d/t); t+=clamp(d,.025,.2); if(r<.002||t>3.5) break; } return clamp(r,0.,1.); }
float ao(vec3 p, vec3 n){ float a=0., w=1.; for(int i=1;i<=5;i++){ float h=.045*float(i); a+=w*(h-map(p+n*h).x); w*=.7; } return clamp(1.-2.4*a,0.,1.); }
vec4 shade(vec2 f){
  vec2 uv=(f-.5*uR)/uR.y;
  vec3 ro=vec3(2.55,2.35,3.55), ta=vec3(-.08,.47,0), w=normalize(ta-ro), u=normalize(cross(w,vec3(0,1,0))), v=cross(u,w);
  vec3 rd=normalize(w*1.38+u*uv.x+v*uv.y);
  float t=2.; vec2 h=vec2(0);
  for(int i=0;i<150;i++){ h=map(ro+rd*t); if(h.x<.0008||t>10.) break; t+=h.x*.85; }
  if(t>10.) return vec4(0);
  vec3 p=ro+rd*t, n=nrm(p), key=normalize(vec3(-.55,.9,.5));
  float sh=shadow(p+n*.004,key), oc=ao(p,n);
  if(h.y>2.5){ // only the shadow falls on the card behind
    float a=((1.-sh)*.38+(1.-oc)*.5)*smoothstep(1.55,.75,length(p.xz));
    vec2 edge=f/uR; a*=smoothstep(0.,.16,edge.x)*smoothstep(1.,.84,edge.x)*smoothstep(0.,.16,edge.y)*smoothstep(1.,.84,edge.y); return vec4(vec3(.12,.05,.04)*a, a); }
  vec3 base=h.y>1.5?vec3(.93,.67,.24):uB;
  float d=max(dot(n,key),0.)*sh, fill=max(dot(n,normalize(vec3(.8,.2,.35))),0.), fr=pow(1.-max(dot(n,-rd),0.),4.);
  vec3 r=reflect(rd,n); float spec=pow(max(dot(r,key),0.),h.y>1.5?24.:48.)*sh;
  float grain=fract(sin(dot(floor(p*90.),vec3(12.9,78.2,37.7)))*43758.5);
  vec3 c=base*(.2*oc+.82*d+.22*fill*oc+.09*(n.y+1.)*oc)*(.97+.06*grain);
  c+=(h.y>1.5?base*1.3:vec3(1))*spec*(h.y>1.5?.75:.42) + mix(base,vec3(1),.5)*fr*.3*oc;
  c+=vec3(1.,.95,.85)*smoothstep(.9,.99,dot(r,normalize(vec3(-.2,.75,.62))))*.22;
  float inside=step(abs(p.x),.64)*step(abs(p.z),.64)*step(p.y,.55);
  c=mix(c, base*.14*oc + vec3(1.,.66,.22)*smoothstep(.55,-.5,p.y)*.85, inside*uO);
  c+=vec3(1.,.7,.3)*uO*.35*exp(-3.*length(p-vec3(0,.6,0)))*max(-n.y,.15);
  return vec4(pow(c/(1.+c*.12)*1.08, vec3(.95)),1.);
}
void main(){ o=.25*(shade(gl_FragCoord.xy+vec2(-.25,-.25))+shade(gl_FragCoord.xy+vec2(.25,-.25))+shade(gl_FragCoord.xy+vec2(-.25,.25))+shade(gl_FragCoord.xy+vec2(.25,.25))); }`;
  const VS = `#version 300 es
void main(){ gl_Position=vec4(vec2(gl_VertexID==1?3:-1, gl_VertexID==2?3:-1),0,1); }`;
  let U = null, open = 0, from = 0, goal = 0, t0 = 0, raf = 0;
  function build() {
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s); }
    gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog); U = Object.fromEntries(['uB', 'uO', 'uR'].map(n => [n, gl.getUniformLocation(prog, n)])); return true;
  }
  function frame(now) {
    raf = 0; if (!U) return;
    const k = Math.min(1, (now - t0) / 800), e = 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2;
    open = from + (goal - from) * e;
    const hex = (box.style.getPropertyValue('--b') || '#b8283a').trim(), n = parseInt(hex.slice(1), 16);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.uR, cv.width, cv.height); gl.uniform1f(U.uO, open);
    gl.uniform3f(U.uB, (n >> 16 & 255) / 255 * .92, (n >> 8 & 255) / 255 * .92, (n & 255) / 255 * .92);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (k < 1) kick();
  }
  const kick = () => { raf ||= requestAnimationFrame(frame); };
  let seen = '';
  function sync() {
    const want = box.classList.contains('open') ? 1 : 0, key = want + box.style.getPropertyValue('--b');
    if (key === seen || !stage.offsetParent) return; seen = key;
    if (!U && !build()) return;
    from = open; goal = want; t0 = performance.now() - (matchMedia('(prefers-reduced-motion: reduce)').matches || from === goal ? 800 : 0);
    if (!cv.isConnected) { stage.append(cv); box.style.display = 'none'; }
    kick();
  }
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); U = null; box.style.display = ''; cv.remove(); });
  cv.addEventListener('webglcontextrestored', () => { seen = ''; sync(); });
  new MutationObserver(sync).observe(box, { attributes: true, attributeFilter: ['class', 'style'] });
  new IntersectionObserver(sync).observe(stage);
  addEventListener('hashchange', () => setTimeout(sync, 60));
})();
