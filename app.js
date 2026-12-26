{
const $ = i => document.getElementById(i), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const FLOW = { power: ['Power', 0xff2e7e, '#ff2e7e'], cold: ['Cool water', 0x1f8fe0, '#1f8fe0'], hot: ['Warm water', 0xf0642f, '#f0642f'], data: ['Data', 0x12b886, '#12b886'] };
const canvas = $('c'), ren = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
ren.outputEncoding = THREE.sRGBEncoding; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.setClearColor(0, 0);
const small = matchMedia('(max-width:860px)').matches || matchMedia('(pointer:coarse)').matches, SAMPLES = small ? 40 : 96;
const scene = new THREE.Scene(), fx = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 1, 200), ctl = new THREE.OrbitControls(cam, canvas);
ctl.enableDamping = true; ctl.enablePan = false; ctl.maxPolarAngle = Math.PI * .5;
{ const d = new THREE.RGBELoader().parse(Uint8Array.from(LIGHT, c => c.charCodeAt(0)).buffer), t = new THREE.DataTexture(d.data, d.width, d.height, THREE.RGBAFormat, d.type), p = new THREE.PMREMGenerator(ren);
  t.minFilter = t.magFilter = THREE.LinearFilter; t.flipY = true; t.mapping = THREE.EquirectangularReflectionMapping; t.needsUpdate = true; scene.environment = p.fromEquirectangular(t).texture; t.dispose(); delete self.LIGHT }
// Two shadow lights: a lamp and the sky. While the view is still, both are moved between frames and the frames are averaged,
// which gives soft shadows and darkened corners like a photograph.
const lamp = new THREE.DirectionalLight(0xfff4e6, 2), sky = new THREE.DirectionalLight(0xe6f0ff, 1.5), KEY = V(11, 19, 10), UP = V(-7, 20, 4);
[lamp, sky].forEach(l => { l.castShadow = true; l.shadow.mapSize.setScalar(small ? 1024 : 2048); Object.assign(l.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 70 }); l.shadow.normalBias = .025; l.shadow.bias = -.0004; scene.add(l) });
const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: .5 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false;
const vs = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mix = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false, uniforms: { a: { value: null }, b: { value: null }, k: { value: 1 } }, vertexShader: vs, fragmentShader: 'uniform sampler2D a,b;uniform float k;varying vec2 u;void main(){vec4 n=min(texture2D(b,u),vec4(24.));gl_FragColor=k>=1.?n:mix(texture2D(a,u),n,k);}' });
const out = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: { a: { value: null } }, vertexShader: vs, fragmentShader: 'uniform sampler2D a;varying vec2 u;void main(){vec4 c=texture2D(a,u);gl_FragColor=vec4(c.rgb/max(c.a,1e-4),1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\ngl_FragColor=vec4(gl_FragColor.rgb*c.a,c.a);}' });
let rt, A, B, still_n = 0; const lastCam = new THREE.Matrix4(); self.redraw = () => { still_n = 0 };
const halton = (i, b) => { let f = 1, r = 0; while (i) { f /= b; r += f * (i % b); i = Math.floor(i / b) } return r };
function shoot(target, m) { quad.material = m; ren.setRenderTarget(target); ren.render(quad, quadCam) }
function beauty() {
  if (!cam.matrixWorld.equals(lastCam)) { lastCam.copy(cam.matrixWorld); still_n = 0 }
  if (still_n < SAMPLES) { const n = still_n++, w = rt.width, h = rt.height, o = view;
    if (n) { const p = halton(n, 2), q = halton(n, 3), a = q * 6.283, r = Math.sqrt(p); lamp.position.copy(KEY).add(V((halton(n, 5) - .5) * 7, (halton(n, 7) - .5) * 5, (halton(n, 11) - .5) * 7)); sky.position.set(Math.cos(a) * r, Math.sqrt(Math.max(.1, 1 - p)), Math.sin(a) * r).multiplyScalar(26); cam.setViewOffset(o.w, o.h, (halton(n, 2) - .5) / ren.getPixelRatio(), o.y + (halton(n, 3) - .5) / ren.getPixelRatio(), o.w, o.h) } else { lamp.position.copy(KEY); sky.position.copy(UP) }
    ren.setRenderTarget(rt); ren.clear(); ren.render(scene, cam); cam.setViewOffset(o.w, o.h, 0, o.y, o.w, o.h);
    mix.uniforms.a.value = A.texture; mix.uniforms.b.value = rt.texture; mix.uniforms.k.value = 1 / (n + 1); shoot(B, mix); [A, B] = [B, A] }
  out.uniforms.a.value = A.texture; shoot(null, out); if (cur.flows.some(f => f.m.visible)) { ren.autoClear = false; ren.render(fx, cam); ren.autoClear = true }
}
let view = { w: 1, h: 1, y: 0 };

const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, clamp = k => Math.max(0, Math.min(1, k));
function bounds(o) { const b = new THREE.Box3(), u = new THREE.Box3(), m = new THREE.Matrix4(); o.updateMatrixWorld(true); o.traverse(n => { if (!n.isMesh) return; n.geometry.boundingBox || n.geometry.computeBoundingBox(); if (n.isInstancedMesh) for (let i = 0; i < n.count; i++) { n.getMatrixAt(i, m); b.union(u.copy(n.geometry.boundingBox).applyMatrix4(m.premultiply(n.matrixWorld))) } else b.union(u.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld)) }); return b }
function make(d) { // build a stage once, scaled so every stage fills a similar space
  const s = { d, root: new THREE.Group(), fx: new THREE.Group(), parts: [], flows: [] };
  s.part = (name, off, fill, o = {}) => { const [step, text] = d.parts[name], g = new THREE.Group(); fill(g); s.root.add(g); const p = { name, step, text, off: off && V(...off), g, at: V(...o.at), until: o.until }; g.userData.p = p; s.parts.push(p); return g };
  s.flow = (kind, pts, n = 9) => { n *= 2; const m = new THREE.InstancedMesh(ball, new THREE.MeshBasicMaterial({ color: FLOW[kind][1], toneMapped: false }), n); m.frustumCulled = false; s.fx.add(m); s.flows.push({ kind, m, n, c: path(pts) }) };
  BUILD[d.id](s);
  if (s.tick) s.tick(1);
  const b = new THREE.Box3(); s.parts.forEach(p => { const q = bounds(p.g); p.low = q.min.y; if (!p.until && p.name !== 'Mask and light') b.union(q) }); const c = b.getCenter(V(0, 0, 0)), r = b.getSize(V(0, 0, 0)).length() / 2;
  s.k = 10 / r; s.root.scale.setScalar(s.k); s.root.position.copy(c).multiplyScalar(-s.k); s.fx.scale.copy(s.root.scale); s.fx.position.copy(s.root.position); return s
}
const FLOWS_SHOWN = d => d.flows, cache = {}, on = { power: true, cold: true, hot: true, data: true };
let cur, idx = -1, t = 0, anim = null, sel = null, tour = false, wait = 0, move = null, tags = [];
const dist = d => 10 / Math.sin(cam.fov * Math.PI / 360) * d.zoom / Math.min(($('view').clientHeight - $('bar').offsetHeight - 30) / $('view').clientHeight, cam.aspect * 1.02);

function pick(p, scroll) { // highlight a part and open its explanation
  if (sel) sel.g.traverse(n => { if (n.userData.m) { n.material = n.userData.m; n.userData.m = null } });
  sel = p === sel ? null : p;
  if (sel) { sel.g.traverse(n => { if (n.isMesh) { n.userData.m = n.material; const hot = m => { m = m.clone(); if (m.emissive) { m.emissive.set(0xff2e7e); m.emissiveIntensity = .4; m.emissiveMap = null } return m }; n.material = Array.isArray(n.material) ? n.material.map(hot) : hot(n.material) } });
    const i = cur.parts.indexOf(sel), n = cur.parts.length; anim = null;
    if (cur.d.id === 'wafer') go([.68, .5, .68, .3][i]); else if (sel.until) go(.8); else if (sel.off && t > .5 && !cur.d.still && !cur.d.site) go(.12); else if (cur.d.site && !cur.d.still) go(1) }
  cur.parts.forEach((q, i) => { const a = q === sel, li = $('parts').children[i]; li.firstChild.setAttribute('aria-expanded', a); li.lastChild.hidden = !a; tags[i].setAttribute('aria-pressed', a); if (a && scroll) li.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }) })
}
function go(to, ms = 900) { if (still) { t = to; anim = null } else anim = { a: t, b: to, s: performance.now(), ms, soft: true } }
function replay() { if (sel) pick(sel); if (still) { t = 1; return } t = 0; anim = { a: 0, b: 1, s: performance.now() + 700, ms: cur.d.site ? 17000 : cur.tick ? 8500 : 10000 } }
function frameCam(jump) { const d = cur.d, dir = V(...d.dir).normalize(), to = dir.multiplyScalar(dist(d)); ctl.minDistance = 4; ctl.maxDistance = to.length() * 1.8; if (jump || still) { cam.position.copy(to); move = null } else { cam.position.copy(to).multiplyScalar(.42); move = { a: cam.position.clone(), b: to, s: performance.now(), ms: 1700 } } ctl.target.set(0, 0, 0) }
function show(i) {
  if (i === idx) return; if (sel) pick(sel); if (cur) { scene.remove(cur.root); fx.remove(cur.fx) }
  idx = i; const d = STAGES[i]; cur = cache[d.id] ||= make(d); scene.add(cur.root); fx.add(cur.fx); redraw();
  $('ti').textContent = d.title; $('tx').textContent = d.text; $('nt').textContent = d.note; $('side').scrollTop = 0;
  $('fx').innerHTML = d.facts.map(f => `<div><dt>${f[1]}</dt><dd>${f[0]}</dd></div>`).join('');
  $('parts').innerHTML = cur.parts.map(p => `<li><button aria-expanded="false">${p.name}</button><p hidden>${p.text}</p></li>`).join('');
  $('tags').innerHTML = cur.parts.map(p => `<button tabindex="-1" aria-pressed="false">${p.name}</button>`).join(''); tags = [...$('tags').children]; tags.forEach(b => b.w = b.offsetWidth);
  $('flows').hidden = !d.flows; $('flows').innerHTML = Object.keys(FLOW).map(k => `<button class="b" data-k="${k}" aria-pressed="${on[k]}"><i style="background:${FLOW[k][2]}"></i>${FLOW[k][0]}</button>`).join('');
  $('t').hidden = $('play').hidden = !!d.still; $('t').setAttribute('aria-label', d.ends || 'Progress'); $('prev').disabled = !i; $('next').disabled = i === STAGES.length - 1; $('next').textContent = i < STAGES.length - 1 ? 'Next: ' + STAGES[i + 1].nav.toLowerCase().replace('gpu', 'GPU') : 'Last stage';
  [...$('nav').children].forEach((a, j) => j === i ? (a.setAttribute('aria-current', 'step'), $('nav').scrollTo({ left: a.offsetLeft - 80, behavior: still ? 'auto' : 'smooth' })) : a.removeAttribute('aria-current'));
  frameCam(); wait = 0; if (d.still) { t = 1; anim = null } else replay()
}
let lastT = -1, lastSel = null;
function pose() {
  if (t !== lastT || sel !== lastSel) { lastT = t; lastSel = sel; redraw() }
  const P = cur.parts, n = P.length, span = 1 / (n * .75 + .25), now = [];
  if (cur.tick) cur.tick(t);
  else P.forEach((p, i) => { const k = clamp((t - i * .75 * span) / span); if (p.off) p.g.position.copy(p.off).multiplyScalar(1 - ease(k)); p.g.visible = !cur.d.site || k > .001; if (p.until) p.g.visible = !cur.d.still && k > .001 && t < p.until; if (k > .001) now.push(p) });
  floor.position.y = Math.min(...P.filter(p => p.g.visible).map(p => p.low + p.g.position.y)) * cur.k + cur.root.position.y - .01;
  const cap = cur.d.still ? 'Running: follow the moving dots' : cur.cap ? cur.cap(t) : t >= .999 ? 'Complete' : (now.at(-1) || P[0]).step;
  if ($('cap').textContent !== cap) $('cap').textContent = cap
}
const o3 = new THREE.Object3D(), v = V(0, 0, 0), q3 = V(0, 0, 0);
function dots(ms) { const live = t > .985; cur.flows.forEach(f => { f.m.visible = live && (!FLOWS_SHOWN(cur.d) || on[f.kind]); if (!f.m.visible) return; for (let i = 0; i < f.n; i++) { f.c.getPointAt(((i / f.n) + (still ? 0 : ms * .00007)) % 1, v); o3.position.copy(v); o3.scale.setScalar(.066 / cur.k); o3.updateMatrix(); f.m.setMatrixAt(i, o3.matrix) } f.m.instanceMatrix.needsUpdate = true }) }
function label() { // tags sit above their part; any that would overlap an earlier one hides
  const W = canvas.clientWidth, H = canvas.clientHeight, floor = H - $('bar').offsetHeight - 20, used = [], order = cur.parts.map((p, i) => i).sort((a, b) => (cur.parts[b] === sel) - (cur.parts[a] === sel));
  order.forEach(i => { const p = cur.parts[i], b = tags[i]; let ok = p.g.visible; if (ok) { v.copy(p.at).add(p.g.position); cur.root.localToWorld(v); v.project(cam); const w = b.w, x = Math.max(8, Math.min(W - w - 8, (v.x + 1) / 2 * W - w / 2)), y = (1 - v.y) / 2 * H - 44; ok = y > 40 && y < floor - 30 && v.x > -1 && v.x < 1 && !used.some(u => x < u[0] + u[2] + 6 && x + w + 6 > u[0] && Math.abs(y - u[1]) < 38); if (ok) { used.push([x, y, w]); b.style.transform = `translate(${x}px,${y}px)` } } b.style.visibility = ok ? 'visible' : 'hidden' })
}
function size() { const w = $('view').clientWidth, h = $('view').clientHeight; if (!w || !h) return; ren.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 2)); ren.setSize(w, h, false); cam.aspect = w / h; view = { w, h, y: $('bar').offsetHeight * .42 }; cam.setViewOffset(w, h, 0, view.y, w, h); { const q = ren.getDrawingBufferSize(new THREE.Vector2()), o = { type: THREE.HalfFloatType, depthBuffer: false }; [rt, A, B].forEach(x => x?.dispose()); rt = new THREE.WebGLRenderTarget(q.x, q.y, { type: THREE.HalfFloatType, samples: 4 }); A = new THREE.WebGLRenderTarget(q.x, q.y, o); B = new THREE.WebGLRenderTarget(q.x, q.y, o); redraw() } cam.updateProjectionMatrix(); if (cur) frameCam(true) }
function loop(ms) {
  requestAnimationFrame(loop);
  if (anim) { const k = clamp((ms - anim.s) / anim.ms); t = anim.a + (anim.b - anim.a) * (anim.soft ? ease(k) : k); if (k >= 1) anim = null }
  if (tour && !anim) { wait ||= ms; if (ms - wait > (cur.d.still ? 9000 : 3500)) { wait = 0; if (idx < STAGES.length - 1) location.hash = STAGES[idx + 1].id; else setTour(false) } }
  if (move) { const k = clamp((ms - move.s) / move.ms); cam.position.lerpVectors(move.a, move.b, 1 - Math.pow(1 - k, 3)); if (move.arc) cam.position.setLength(move.arc); if (k >= 1) move = null }
  if (document.activeElement !== $('t') || anim) $('t').value = t * 1000;
  pose(); dots(ms); ctl.update(); cam.updateMatrixWorld(); beauty(); label()
}
function setTour(x) { tour = x; wait = 0; $('tour').setAttribute('aria-pressed', x); $('tour').textContent = x ? 'Stop tour' : 'Tour'; $('tour').classList.toggle('p', x) }
const route = () => show(Math.max(0, STAGES.findIndex(d => d.id === location.hash.slice(1))));
$('nav').innerHTML = STAGES.map(d => `<a href="#${d.id}">${d.nav}</a>`).join('');
$('t').oninput = e => { anim = null; setTour(false); t = e.target.value / 1000 };
$('play').onclick = replay; $('tour').onclick = () => { setTour(!tour); if (tour && idx === STAGES.length - 1) location.hash = STAGES[0].id };
$('turn').onclick = () => { const a = cam.position.clone(), r = a.length(), m = V(a.z, a.y, -a.x), b = V(-a.x, a.y, -a.z); if (still) cam.position.copy(b); else { move = { a, b: m, s: performance.now(), ms: 650, arc: r }; setTimeout(() => move = { a: cam.position.clone(), b, s: performance.now(), ms: 800, arc: r }, 660) } };
$('prev').onclick = () => location.hash = STAGES[idx - 1].id; $('next').onclick = () => location.hash = STAGES[idx + 1].id;
$('parts').onclick = e => { const b = e.target.closest('button'); if (b) { setTour(false); pick(cur.parts[[...$('parts').children].indexOf(b.parentNode)]) } };
$('tags').onclick = e => { const i = tags.indexOf(e.target); if (i >= 0) { setTour(false); pick(cur.parts[i], true) } };
$('flows').onclick = e => { const b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', on[b.dataset.k] = !on[b.dataset.k]) };
let dn; canvas.addEventListener('pointerdown', e => { dn = [e.clientX, e.clientY]; move = null });
canvas.addEventListener('pointerup', e => { if (!dn || Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 6) return; const r = canvas.getBoundingClientRect(), ray = new THREE.Raycaster(); ray.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, cam);
  for (const h of ray.intersectObjects(cur.parts.filter(p => p.g.visible).map(p => p.g), true)) { let o = h.object; if (o.material === mat.glass && !o.userData.m) continue; while (o && !o.userData.p) o = o.parent; if (o) { setTour(false); pick(o.userData.p, true); return } } if (sel) pick(sel) });
addEventListener('hashchange', route); const ro = new ResizeObserver(size); ro.observe($('view'));
size(); route(); $('msg').remove(); requestAnimationFrame(loop);
}
