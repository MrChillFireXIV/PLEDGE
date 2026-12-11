// ================================================================ V559 FIGHT FEEL
// Everything that makes a hit land, layered on top of the existing fight code (punch / hitNPC / hitPlayer / blkHit):
//  · hit-stop: the whole game freezes for a few frames on impact (longer for heavy hits and knockouts), then a short slow-motion on a knockout
//  · camera shake (trauma model: shake = trauma², decays every frame) and a field-of-view punch on heavy hits
//  · impact sparks (a bright star + a dust ring at the fist), a red hurt vignette when Danny gets hit, a white flash on a finisher
//  · layered impact sounds (a low thump under the crack, heavier for kicks, combos and knockouts)
//  · soft lock-on: the nearest enemy who is after Danny gets a ring under his feet; an attack that would whiff lunges a short step to him
//  · telegraphs: an enemy winding up a swing at Danny flashes a glint above his head, so a block or a dodge roll can be timed
//  · a perfect dodge (rolling through a swing) slows time for a moment
//  · controller rumble goes through padRumble() if the controller build defines it (console branch only)
// Settings → Fight effects: Full / Reduced (no shake or flashes, short hit-stop) / Off. Stored in pledge.feel.
const FEEL = {
    hs: 0,
    slow: 0,
    slowK: 1,
    tr: 0,
    fov: 0,
    fovT: 0,
    hurt: 0,
    flash: 0,
    sp: [],
    ring: null,
    lock: null,
    mode: 'full',
    saved: null,
    el: null,
    t: 0
};
try
{
    FEEL.mode = localStorage.getItem('pledge.feel') || 'full'
}
catch (e)
{}
/* kind → hit-stop seconds, trauma, fov kick, spark size, spark colour, rumble [strong, weak, ms] */
const FEELK = {
    light:
    {
        hs: .045,
        tr: .22,
        fov: 0,
        sz: .55,
        col: '#fff6d8',
        rb: [.25, .45, 70]
    },
    heavy:
    {
        hs: .085,
        tr: .38,
        fov: 1.6,
        sz: .85,
        col: '#ffd27a',
        rb: [.55, .6, 120]
    },
    combo:
    {
        hs: .12,
        tr: .55,
        fov: 3,
        sz: 1.1,
        col: '#ffb14a',
        rb: [.8, .7, 160]
    },
    ko:
    {
        hs: .14,
        tr: .62,
        fov: 4,
        sz: 1.25,
        col: '#ffffff',
        rb: [1, .8, 260]
    },
    hurt:
    {
        hs: .06,
        tr: .48,
        fov: 0,
        sz: .6,
        col: '#ff6a5a',
        rb: [.7, .9, 180]
    },
    block:
    {
        hs: .05,
        tr: .18,
        fov: 0,
        sz: .7,
        col: '#7fd8ff',
        rb: [.3, .5, 80]
    },
    dodge:
    {
        hs: 0,
        tr: 0,
        fov: 0,
        sz: 0,
        col: '',
        rb: [0, .25, 60]
    },
    down:
    {
        hs: .25,
        tr: .9,
        fov: 5,
        sz: 0,
        col: '',
        rb: [1, 1, 500]
    }
};

function feelOn()
{
    return FEEL.mode !== 'off' && mode === 'play'
}
/* the game's clock goes through here (tick in 24): freezes for the hit-stop, slows for the slow-motion; effects run on real time */
function feelDt(dt)
{
    try
    {
        feelTick(dt)
    }
    catch (e)
    {}
    if (mode !== 'play')
    {
        FEEL.hs = 0;
        FEEL.slow = 0;
        return dt
    }
    if (FEEL.hs > 0)
    {
        FEEL.hs -= dt;
        return dt * .03
    }
    if (FEEL.slow > 0)
    {
        FEEL.slow -= dt;
        const k = FEEL.slowK + (1 - FEEL.slowK) * Math.max(0, 1 - FEEL.slow / .12) * (FEEL.slow < .12 ? 1 : 0);
        return dt * k
    }
    return dt
}

function feelTex()
{
    if (FEEL.tx) return FEEL.tx;
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const q = c.getContext('2d');
    /* a white star burst with a soft core */
    const g = q.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(.18, 'rgba(255,255,255,.9)');
    g.addColorStop(.45, 'rgba(255,255,255,.18)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    q.fillStyle = g;
    q.fillRect(0, 0, 128, 128);
    q.translate(64, 64);
    q.fillStyle = 'rgba(255,255,255,.95)';
    for (let i = 0; i < 8; i++)
    {
        q.rotate(Math.PI / 4);
        q.beginPath();
        q.moveTo(-4, 0);
        q.lineTo(0, i % 2 ? -46 : -62);
        q.lineTo(4, 0);
        q.closePath();
        q.fill()
    }
    FEEL.tx = new THREE.CanvasTexture(c);
    const d = document.createElement('canvas');
    d.width = d.height = 128;
    const r = d.getContext('2d');
    r.strokeStyle = 'rgba(255,255,255,.85)';
    r.lineWidth = 7;
    r.beginPath();
    r.arc(64, 64, 52, 0, Math.PI * 2);
    r.stroke();
    r.lineWidth = 3;
    r.strokeStyle = 'rgba(255,255,255,.4)';
    r.beginPath();
    r.arc(64, 64, 40, 0, Math.PI * 2);
    r.stroke();
    FEEL.rx = new THREE.CanvasTexture(d);
    return FEEL.tx
}

function feelSpark(x, y, z, sz, col)
{
    if (!sz) return;
    feelTex();
    for (const k of [0, 1])
    {
        let s = FEEL.sp.find(o => o.t >= o.d);
        if (!s)
        {
            if (FEEL.sp.length > 14) return;
            const m = new THREE.SpriteMaterial(
            {
                map: k ? FEEL.rx : FEEL.tx,
                transparent: true,
                depthWrite: false,
                depthTest: false,
                blending: THREE.AdditiveBlending
            });
            s = {
                o: new THREE.Sprite(m),
                t: 1,
                d: 1
            };
            s.o.renderOrder = 6;
            sc.add(s.o);
            FEEL.sp.push(s)
        }
        s.o.material.map = k ? FEEL.rx : FEEL.tx;
        s.o.material.color.set(col);
        s.ring = k;
        s.t = 0;
        s.d = k ? .22 : .13;
        s.sz = sz * (k ? 1.1 : 1);
        s.o.material.rotation = rnd() * 6.28;
        s.o.position.set(x, y, z);
        s.o.visible = true
    }
}

function feelLockRing()
{
    if (FEEL.ring) return FEEL.ring;
    const m = new THREE.Mesh(new THREE.RingGeometry(.42, .52, 32), new THREE.MeshBasicMaterial(
    {
        color: 0xff4a3a,
        transparent: true,
        opacity: .75,
        depthWrite: false,
        side: THREE.DoubleSide
    }));
    m.rotation.x = -Math.PI / 2;
    m.renderOrder = 4;
    m.visible = false;
    m.userData.noMerge = 1;
    sc.add(m);
    FEEL.ring = m;
    return m
}

function feelOverlay()
{
    if (FEEL.el) return FEEL.el;
    const e = document.createElement('div');
    e.id = 'feelfx';
    e.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:5;opacity:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(190,20,10,.55) 100%)';
    document.body.appendChild(e);
    const f = document.createElement('div');
    f.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:5;opacity:0;background:#fff';
    document.body.appendChild(f);
    FEEL.el = e;
    FEEL.fl = f;
    return e
}
/* one impact. kind from FEELK; x,y,z = where it landed (y absolute) */
function feelHit(kind, x, y, z)
{
    const K = FEELK[kind];
    if (!K || FEEL.mode === 'off') return;
    const red = FEEL.mode === 'reduced';
    FEEL.hs = Math.max(FEEL.hs, red ? Math.min(K.hs, .04) : K.hs);
    if (!red)
    {
        FEEL.tr = Math.min(1, FEEL.tr + K.tr);
        if (K.fov) FEEL.fovT = Math.max(FEEL.fovT, K.fov)
    }
    if (x != null) feelSpark(x, y, z, K.sz, K.col);
    /* layered impact: a low thump under the game's own hit crack */
    try
    {
        if (kind === 'heavy')
        {
            tone(78, .16, 'sine', .2);
            noise(.05, .12, 1400)
        }
        else if (kind === 'combo')
        {
            tone(70, .22, 'sine', .26);
            tone(140, .08, 'triangle', .08);
            noise(.08, .18, 1100)
        }
        else if (kind === 'ko')
        {
            tone(52, .42, 'sine', .3);
            tone(104, .14, 'triangle', .1);
            noise(.14, .2, 600)
        }
        else if (kind === 'hurt')
        {
            tone(62, .2, 'sine', .22);
            noise(.06, .14, 500)
        }
        else if (kind === 'block')
        {
            tone(1250, .05, 'square', .05);
            tone(620, .09, 'triangle', .08);
            noise(.04, .1, 3200)
        }
        else if (kind === 'light')
        {
            tone(110, .07, 'sine', .1)
        }
    }
    catch (e)
    {}
    if (kind === 'hurt' && !red) FEEL.hurt = 1;
    if (kind === 'ko')
    {
        FEEL.slow = red ? 0 : .42;
        FEEL.slowK = .28;
        if (!red) FEEL.flash = .35
    }
    if (kind === 'dodge')
    {
        FEEL.slow = red ? 0 : .38;
        FEEL.slowK = .4
    }
    if (kind === 'down')
    {
        FEEL.slow = red ? 0 : .9;
        FEEL.slowK = .25;
        if (!red) FEEL.flash = .6
    }
    try
    {
        if (typeof padRumble === 'function') padRumble(K.rb[0], K.rb[1], K.rb[2])
    }
    catch (e)
    {}
}
/* the last knockout of a fight gets a longer slow-motion */
function feelKO(t)
{
    const left = NP.some(n => n !== t && !n.down && n.aggro && n.tgt === 'P' && n.dp < 16);
    feelHit('ko', t.x, (t.g ? t.g.position.y : P.y) + 1.35, t.z);
    if (!left && FEEL.mode === 'full')
    {
        FEEL.slow = .85;
        FEEL.slowK = .22;
        FEEL.flash = .45
    }
}
/* soft lock-on: an attack that would whiff steps in to the locked enemy (up to 1 m), so fights stop being about exact facing */
function feelMagnet(best, A)
{
    if (FEEL.mode === 'off') return best;
    const t = best || FEEL.lock;
    if (!t || t.down || !NP.includes(t)) return best;
    const dx = t.x - P.x,
        dz = t.z - P.z,
        d = Math.hypot(dx, dz);
    if (d <= A.r) return best;
    if (d > A.r + 1.05 || d < .2) return best;
    const st = Math.max(0, d - A.r + .15),
        nx = P.x + dx / d * st,
        nz = P.z + dz / d * st;
    if (st > 0 && freeAt(nx, nz, .3))
    {
        P.x = nx;
        P.z = nz
    }
    else if (st > 0) return best;
    return t
}

function feelTick(dt)
{
    FEEL.t += dt;
    /* sparks */
    for (const s of FEEL.sp)
    {
        if (s.t >= s.d)
        {
            if (s.o.visible) s.o.visible = false;
            continue
        }
        s.t += dt;
        const k = Math.min(1, s.t / s.d),
            z = s.ring ? s.sz * (.35 + k * .9) : s.sz * (1.25 - k * .55);
        s.o.scale.set(z, z, 1);
        s.o.material.opacity = s.ring ? (1 - k) * .8 : (1 - k * k)
    }
    /* trauma decays; fov punch eases back */
    FEEL.tr = Math.max(0, FEEL.tr - dt * 1.6);
    FEEL.fov += (FEEL.fovT - FEEL.fov) * Math.min(1, dt * 30);
    FEEL.fovT = Math.max(0, FEEL.fovT - dt * 14);
    /* overlay: hurt vignette and finisher flash */
    if (FEEL.hurt > 0 || FEEL.flash > 0 || (FEEL.el && FEEL.el.style.opacity !== '0'))
    {
        feelOverlay();
        FEEL.hurt = Math.max(0, FEEL.hurt - dt * 2.2);
        FEEL.flash = Math.max(0, FEEL.flash - dt * 2.4);
        FEEL.el.style.opacity = FEEL.hurt.toFixed(3);
        FEEL.fl.style.opacity = (FEEL.flash * FEEL.flash * .5).toFixed(3)
    }
    /* hurt pulse at low health */
    if (mode === 'play' && S && S.mhp && S.hp > 0 && S.hp < S.mhp * .25 && FEEL.mode === 'full')
    {
        feelOverlay();
        const p = .18 + .1 * Math.sin(FEEL.t * 5);
        if (FEEL.hurt < p) FEEL.el.style.opacity = p.toFixed(3)
    }
    if (mode !== 'play' || FEEL.mode === 'off' || !P || !NP)
    {
        if (FEEL.ring) FEEL.ring.visible = false;
        FEEL.lock = null;
        return
    }
    /* lock-on target and telegraphs */
    let b = null,
        bd = 8.5;
    for (const n of NP)
    {
        if (n.down || n.dp > 12 || !n.g || !n.g.visible || (n.int || null) !== (P.inside || null)) continue;
        const hot = (n.aggro && n.tgt === 'P') || n.foe;
        if (!hot)
        {
            n._fw = 0;
            continue
        }
        if (n.wind > 0 && n.tgt === 'P')
        {
            if (!n._fw)
            {
                n._fw = 1;
                const y = (n.g.position.y || 0) + 2.15;
                feelSpark(n.x, y, n.z, .55, '#ffe25a');
                try
                {
                    tone(1650, .05, 'sine', .05)
                }
                catch (e)
                {}
            }
        }
        else n._fw = 0;
        const d = Math.hypot(n.x - P.x, n.z - P.z);
        if (d < bd)
        {
            bd = d;
            b = n
        }
    }
    FEEL.lock = b;
    const r = feelLockRing();
    if (b)
    {
        r.visible = true;
        r.position.set(b.x, (b.g.position.y || 0) + .04, b.z);
        const s = 1 + .08 * Math.sin(FEEL.t * 8);
        r.scale.set(s, s, s);
        r.material.opacity = b.wind > 0 ? .95 : .6;
        r.material.color.setHex(b.wind > 0 ? 0xffd23a : 0xff4a3a)
    }
    else r.visible = false
}
/* camera: shake and fov punch, applied only for the draw (renderFrame) and undone right after, so no game code ever sees the offset */
function feelCamOn()
{
    if (FEEL.mode !== 'full' || (FEEL.tr <= .001 && FEEL.fov < .05)) return;
    const t = FEEL.t,
        s = FEEL.tr * FEEL.tr;
    FEEL.saved = [cam.position.x, cam.position.y, cam.position.z, cam.rotation.z, cam.fov];
    const n = (a, b) => Math.sin(t * a) * .6 + Math.sin(t * b + 1.7) * .4;
    cam.position.x += n(53, 71) * .16 * s;
    cam.position.y += n(61, 83) * .12 * s;
    cam.position.z += n(47, 67) * .16 * s;
    cam.rotation.z += n(37, 59) * .035 * s;
    if (FEEL.fov > .05)
    {
        cam.fov -= FEEL.fov;
        cam.updateProjectionMatrix()
    }
    cam.updateMatrixWorld()
}

function feelCamOff()
{
    const v = FEEL.saved;
    if (!v) return;
    FEEL.saved = null;
    cam.position.set(v[0], v[1], v[2]);
    cam.rotation.z = v[3];
    if (cam.fov !== v[4])
    {
        cam.fov = v[4];
        cam.updateProjectionMatrix()
    }
    cam.updateMatrixWorld()
}
