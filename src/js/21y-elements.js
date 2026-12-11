// ================================================================ V486 SIDE STORY: THE OPEN HAND, PART 2 (the four elements)
// Opens after chapter 7 (c7vincent) once The Open Hand is done. Sensei Pong is back on the plaza by the trail sign: Ren, his top student, has
// killed his way through the dojo and is coming for Danny next. Up the mountain, one element at a time: the sensei shows it, Danny gets it
// (keys 1 fire, 2 water, 3 air, 4 earth, or the element buttons), and breaks three targets with it. Then Ren arrives, challenges Danny, and turns into
// a giant centaur. Fists do nothing to him; only the elements hurt him. When he falls, Danny and the sensei fuse all four elements into one beam,
// tear open a portal behind him and send him to purgatory. Afterwards Danny keeps the elements in every fight (S.elemAll).
// The effects reuse the boss-fight effect kit from 21x-dojo.js (dbFlame, dbPart, dbGustLine, dbRock, dbRubble, dbBall…), ticked by dojoBossTick.

const ELK = ['fire', 'water', 'air', 'earth'],
    ELN = {
        fire: 'FIRE',
        water: 'WATER',
        air: 'AIR',
        earth: 'EARTH'
    },
    ELCOL = {
        fire: '#ff7a2a',
        water: '#4fb3ff',
        air: '#e4eef6',
        earth: '#b8925f'
    },
    ELCD = {
        fire: .9,
        water: 1.3,
        air: 1.5,
        earth: 2.1
    };
const EL = {
    cd:
    {
        fire: 0,
        water: 0,
        air: 0,
        earth: 0
    },
    tg: [],
    lesson: null,
    cen: null
};

function elHas(k)
{
    return !!(S && (S.elemAll || (S.elem && S.elem[k])))
}

function elAny()
{
    return ELK.some(elHas)
}
/* when the element buttons are on screen: in the quest once one is learned, and afterwards in any fight */
function elShow()
{
    if (mode !== 'play' || !elAny() || P.inside || P.bike) return false;
    if (AM && AM.m.id === 'dojo2') return true;
    if (!S.elemAll) return false;
    if (mtnNear()) return true;
    return NP.some(n => (n.aggro || n.foe) && !n.down && !n.hidden && n.dp < 25)
}

function elHud()
{
    let e = $('elhud');
    const on = elShow();
    if (!on)
    {
        if (e) e.hidden = true;
        return
    }
    if (!e)
    {
        e = document.createElement('div');
        e.id = 'elhud';
        e.style.cssText = 'position:fixed;left:12px;bottom:36%;z-index:33;display:grid;grid-template-columns:repeat(2,auto);gap:6px;pointer-events:auto' /* left, between the quest box and the cash panel: the right side has the map, the pouch and the hotbar */ ;
        document.body.appendChild(e);
        ELK.forEach((k, i) =>
        {
            const b = document.createElement('button');
            b.type = 'button';
            b.id = 'elb_' + k;
            b.style.cssText = `position:relative;overflow:hidden;width:74px;padding:7px 0;border-radius:10px;border:2px solid ${ELCOL[k]};background:rgba(14,16,24,.85);color:#f6efe0;font:800 12px Archivo,Arial,sans-serif;letter-spacing:.06em;touch-action:manipulation;cursor:pointer`;
            b.innerHTML = `<span style="position:relative;z-index:1">${i+1} ${ELN[k]}</span><i style="position:absolute;left:0;bottom:0;height:100%;width:0;background:${ELCOL[k]}55"></i>`;
            b.onpointerdown = ev =>
            {
                ev.preventDefault();
                ev.stopPropagation();
                elCast(k)
            };
            e.appendChild(b)
        })
    }
    e.hidden = false;
    for (const k of ELK)
    {
        const b = $('elb_' + k);
        if (!b) continue;
        b.style.display = elHas(k) ? '' : 'none';
        const f = b.querySelector('i');
        if (f) f.style.width = Math.round(100 * Math.max(0, EL.cd[k]) / ELCD[k]) + '%'
    }
}
/* V508 ELEMENTAL MODE (user): F toggles it once Danny has an element (before that F still punches). In it: a crosshair in the middle of the screen,
   Danny squares up facing where the camera aims, fire curling from his left hand and water swirling round his right; left click = fire, right click
   = water, mouse button 4 = air, mouse button 5 = earth (the browser's back/forward are blocked meanwhile), and 1-4 still cast (only in this mode,
   so they no longer clash with the item slots). Touch players keep the element buttons. */
function elModeOn()
{
    return !!(EL.mode && mode === 'play' && elAny() && !P.bike && !P.inside)
}

function elToggle(on)
{
    EL.mode = on == null ? !EL.mode : !!on;
    if (EL.mode)
    {
        EL.mode = elAny() ? 1 : 0
    }
    try
    {
        toast(EL.mode ? 'Elemental mode · left click FIRE · right click WATER · mouse 4 AIR · mouse 5 EARTH · F to leave' : 'Elemental mode off', EL.mode ? 3600 : 1400)
    }
    catch (e)
    {}
    sfx('ui')
}
addEventListener('keydown', e =>
{
    if (mode !== 'play' || e.repeat) return;
    if (e.code === 'KeyF' && elAny() && !P.bike)
    {
        e.preventDefault();
        e.stopImmediatePropagation();
        elToggle();
        return
    }
    const i = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(e.code);
    if (i < 0 || !elModeOn() || !elHas(ELK[i])) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    elCast(ELK[i])
}, true);
addEventListener('pointerdown', e =>
{
    if (!elModeOn() || e.pointerType !== 'mouse' || !e.target || e.target.tagName !== 'CANVAS') return;
    const k = (
    {
        0: 'fire',
        2: 'water',
        3: 'air',
        4: 'earth'
    })[e.button];
    if (!k) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    try
    {
        if (document.pointerLockElement !== R.domElement) lockMouse()
    }
    catch (x)
    {}
    if (elHas(k)) elCast(k);
    else try
    {
        toast(ELN[k] + ' is not learned yet', 1400)
    }
    catch (x)
    {}
}, true);
for (const ev of ['mouseup', 'auxclick', 'pointerup']) addEventListener(ev, e =>
{
    if (EL.mode && (e.button === 3 || e.button === 4))
    {
        e.preventDefault();
        e.stopImmediatePropagation()
    }
}, true);
/* the crosshair, and the hint under it */
function elCross()
{
    let e = $('elcross');
    const on = elModeOn();
    if (!on)
    {
        if (e) e.hidden = true;
        return
    }
    if (!e)
    {
        e = document.createElement('div');
        e.id = 'elcross';
        e.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-23px);z-index:6;pointer-events:none;text-align:center'; /* V512 the circle's centre is the exact screen centre (where the camera ray goes) */
        e.innerHTML = '<svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="13" fill="none" stroke="rgba(255,244,224,.75)" stroke-width="1.5"/><circle cx="23" cy="23" r="2" fill="#fff4e0"/><path d="M23 4v7M23 35v7M4 23h7M35 23h7" stroke="#fff4e0" stroke-width="2"/><path d="M14 14l3 3" stroke="#ff7a2a" stroke-width="2.5"/><path d="M32 14l-3 3" stroke="#4fb3ff" stroke-width="2.5"/><path d="M14 32l3-3" stroke="#e4eef6" stroke-width="2.5"/><path d="M32 32l-3-3" stroke="#b8925f" stroke-width="2.5"/></svg><div style="margin-top:4px;font:700 11px Archivo,Arial;letter-spacing:.12em;color:#fff4e0;text-shadow:0 1px 3px #000">ELEMENTAL · F to leave</div>';
        document.body.appendChild(e)
    }
    e.hidden = false
}
/* his stance in the mode: squared up to the aim, both forearms raised, palms open and turned up; fire in the left hand, water round the right */
function elPose()
{
    if (!elModeOn() || !PM || !PM.P) return;
    const a = yaw + PI;
    P.face = a;
    PM.rotation.y = a;
    if (P.atk) return;
    const q = PM.P;
    if (q.aL)
    {
        q.aL.rotation.set(-.95, 0, -.32);
        q.aR.rotation.set(-.95, 0, .32);
        q.eL.rotation.set(-1.25, 0, 0);
        q.eR.rotation.set(-1.25, 0, 0)
    }
    if (q.hL) q.hL.rotation.set(0, 0, 0);
    if (q.hR) q.hR.rotation.set(0, 0, 0)
}

function elIdleFx()
{
    if (!elModeOn() || !PM || !PM.P || P.atk) return;
    const L = new THREE.Vector3(),
        Rr = new THREE.Vector3();
    try
    {
        PM.updateMatrixWorld(true); /* V510 the rig's hR is his left hand as the player sees it (fire was showing in his right) */
        (PM.P.hR || PM.P.eR).getWorldPosition(L);
        (PM.P.hL || PM.P.eL).getWorldPosition(Rr)
    }
    catch (e)
    {
        return
    }
    if (elHas('fire') && rnd() < .8) dbFlame(L.x, L.y + .08, L.z, .32, [0, .2, 0]);
    if (elHas('water'))
    {
        const t = TT * 7;
        for (let j = 0; j < 2; j++)
        {
            const an = t + j * PI;
            dbPart(Rr.x + Math.cos(an) * .12, Rr.y + .1 + Math.sin(t * 1.3 + j) * .04, Rr.z + Math.sin(an) * .12,
            {
                col: j ? 0x8ad4ff : 0x2f8ee0,
                norm: 1,
                op: .85,
                s: .07,
                life: .35,
                v: [-Math.sin(an) * .6, .15, Math.cos(an) * .6]
            })
        }
    }
}

/* what an element can hit near (x,z): lesson targets, the centaur, and anyone fighting Danny */
function elHit(x, z, r, dmg, k, seen, push)
{
    let hit = 0;
    for (const t of EL.tg.slice())
    {
        if (seen && seen.has(t)) continue;
        if (Math.hypot(t.x - x, t.z - z) < r + t.r)
        {
            if (seen) seen.add(t);
            hit++;
            elTgHit(t, k)
        }
    }
    const c = EL.cen;
    if (c && c.hp > 0 && !(seen && seen.has(c)) && Math.hypot(c.x - x, c.z - z) < r + c.R)
    {
        if (seen) seen.add(c);
        hit++;
        cenHurt(dmg, k, x, z)
    }
    for (const n of NP)
    {
        if (!(n.aggro || n.foe) || n.down > 0 || n.hidden || n.mute || n.dummy || (n.int || null) !== (P.inside || null) || (seen && seen.has(n))) continue;
        if (Math.hypot(n.x - x, n.z - z) < r + .45)
        {
            if (seen) seen.add(n);
            hit++;
            try
            {
                hitNPC(n, dmg * (n.boss ? .6 : 1), P)
            }
            catch (e)
            {}
            n.stun = Math.max(n.stun || 0, k === 'air' ? 1.4 : k === 'earth' ? 1 : .4);
            n.aggro = 1;
            if (push)
            {
                const dx = n.x - P.x,
                    dz = n.z - P.z,
                    d = Math.hypot(dx, dz) || 1,
                    nx = n.x + dx / d * push,
                    nz = n.z + dz / d * push;
                if (freeAt(nx, nz, .3))
                {
                    n.x = nx;
                    n.z = nz
                }
            }
        }
    }
    return hit
}
/* aim: the nearest thing worth hitting in front of Danny (the centaur first), else straight ahead */
function elAim()
{
    let best = null,
        bs = 1e9;
    const f = P.face;
    const cand = [];
    if (EL.cen && EL.cen.hp > 0) cand.push(EL.cen);
    for (const t of EL.tg) cand.push(t);
    for (const n of NP)
        if ((n.aggro || n.foe) && !n.down && !n.hidden && !n.mute && (n.int || null) === (P.inside || null)) cand.push(n);
    for (const c of cand)
    {
        const dx = c.x - P.x,
            dz = c.z - P.z,
            d = Math.hypot(dx, dz);
        if (d > 22 || d < .3) continue;
        let da = Math.abs(Math.atan2(dx, dz) - f);
        if (da > PI) da = TAU - da;
        const s = d + da * 6 - (c === EL.cen ? 4 : 0);
        if (da < 1.3 && s < bs)
        {
            bs = s;
            best = c
        }
    }
    return best ? Math.atan2(best.x - P.x, best.z - P.z) : f
}
/* V512 where the crosshair really points: a ray from the camera through the screen centre; the first lesson target, Ren or enemy it passes,
   else where it comes down to chest height, else 25 m out. Danny casts from his own spot toward that point, so it lands under the crosshair */
function elAimRay()
{
    const o = cam.position.clone(),
        d = new THREE.Vector3();
    cam.getWorldDirection(d);
    const cy = (P.y || 0) + terrH(P.x, P.z) + 1.25;
    let best = null,
        bt = 40;
    const test = (x, z, y, r) =>
    {
        const c = new THREE.Vector3(x, y, z),
            t = c.clone().sub(o).dot(d);
        if (t < 1 || t > bt) return;
        const q = o.clone().addScaledVector(d, t);
        if (q.distanceTo(c) < r)
        {
            bt = t;
            best = c
        }
    };
    for (const t of EL.tg) test(t.x, t.z, terrH(t.x, t.z) + 1.2, t.r + .35);
    if (EL.cen && EL.cen.hp > 0) test(EL.cen.x, EL.cen.z, terrH(EL.cen.x, EL.cen.z) + 2.5, EL.cen.R + .6);
    for (const n of NP)
        if ((n.aggro || n.foe) && !n.down && !n.hidden && !n.mute && (n.int || null) === (P.inside || null)) test(n.x, n.z, terrH(n.x, n.z) + 1.1, .7);
    let pt = best;
    if (!pt)
    {
        if (d.y < -.02)
        {
            const t = (cy - o.y) / d.y;
            pt = o.clone().addScaledVector(d, Math.min(Math.max(t, 2), 25))
        }
        else pt = o.clone().addScaledVector(d, 25)
    }
    if (Math.hypot(pt.x - P.x, pt.z - P.z) < .6) return yaw + PI;
    return Math.atan2(pt.x - P.x, pt.z - P.z)
}
/* aim at the crosshair, nudged onto a target within about 7 degrees of it */
function elAimAt(a)
{
    let best = a,
        bd = .12;
    const cand = [];
    if (EL.cen && EL.cen.hp > 0) cand.push(EL.cen);
    for (const t of EL.tg) cand.push(t);
    for (const n of NP)
        if ((n.aggro || n.foe) && !n.down && !n.hidden && !n.mute) cand.push(n);
    for (const c of cand)
    {
        const d = Math.hypot(c.x - P.x, c.z - P.z);
        if (d > 24 || d < .3) continue;
        let da = Math.atan2(c.x - P.x, c.z - P.z) - a;
        while (da > PI) da -= TAU;
        while (da < -PI) da += TAU;
        if (Math.abs(da) < bd)
        {
            bd = Math.abs(da);
            best = a + da
        }
    }
    return best
}

function elCast(k)
{
    if (!elHas(k) || mode !== 'play' || EL.cd[k] > 0 || P.bike) return;
    EL.cd[k] = ELCD[k];
    const a = EL.mode ? elAimRay() : elAim();
    P.face = a;
    P.atk = {
        ty: 'palmD',
        t: 0,
        d: .44
    };
    const y = (P.y || 0) + terrH(P.x, P.z);
    (
    {
        fire: elFire,
        water: elWater,
        air: elAir,
        earth: elEarth
    })[k](
    {
        x: P.x,
        z: P.z,
        y,
        a
    }, 1)
}

function elTick(dt)
{
    for (const k of ELK) EL.cd[k] = Math.max(0, EL.cd[k] - dt);
    try
    {
        elHud()
    }
    catch (e)
    {}
    try
    {
        elCross();
        elIdleFx()
    }
    catch (e)
    {}
    try
    {
        cenTick(dt)
    }
    catch (e)
    {
        console.warn('cenTick', e)
    }
    for (const t of EL.tg)
        if (t.tick) try
        {
            t.tick(dt)
        }
    catch (e)
    {}
    try
    {
        cenBar()
    }
    catch (e)
    {}
}

/* --- the four casts (o = {x,z,y,a}: where from and which way; pl = Danny is casting, so it hits things) --- */
function elFire(o, pl)
{
    const sx = Math.sin(o.a),
        cz = Math.cos(o.a),
        b = dbBall(.24, 0xff7a1a);
    let x = o.x + sx * .8,
        z = o.z + cz * .8,
        y = o.y + 1.25;
    b.position.set(x, y, z);
    sfx('whiff');
    dbFx(b, (f, dt) =>
    {
        x += sx * 19 * dt;
        z += cz * 19 * dt;
        b.position.set(x, y, z);
        b.scale.setScalar(.85 + rnd() * .3);
        for (let j = 0; j < 3; j++) dbFlame(x, y, z, 1, [sx * 8, -.6, cz * 8]);
        if (rnd() < .35) dbEmber(x, y, z);
        const boom = () =>
        {
            sfx('bust');
            for (let j = 0; j < 22; j++) dbFlame(x, y, z, 1.6, [(rnd() - .5) * 7, rnd() * 3, (rnd() - .5) * 7]);
            for (let j = 0; j < 8; j++) dbEmber(x, y, z);
            if (pl) elHit(x, z, 1.7, 45, 'fire', null, 0);
            return 1
        };
        if (pl && (EL.tg.some(t => Math.hypot(t.x - x, t.z - z) < t.r + .5) || (EL.cen && EL.cen.hp > 0 && Math.hypot(EL.cen.x - x, EL.cen.z - z) < EL.cen.R) || NP.some(n => (n.aggro || n.foe) && !n.down && !n.hidden && !n.mute && Math.hypot(n.x - x, n.z - z) < .8))) return boom();
        if (!pl && o.tx != null && Math.hypot(o.tx - x, o.tz - z) < .8) return boom();
        return f.t > 1.1 ? boom() : 0
    })
}

function elWater(o, pl)
{
    const sx = Math.sin(o.a),
        cz = Math.cos(o.a),
        g = new THREE.Group(),
        N = 13,
        seen = new Set();
    sfx('whiff');
    for (let i = 0; i < N; i++)
    {
        const u = i / (N - 1) - .5,
            m = new THREE.Mesh(new THREE.SphereGeometry(.3 + rnd() * .12, 8, 6), new THREE.MeshStandardMaterial(
            {
                color: i % 3 ? 0x2f8ee0 : 0xc4ebff,
                transparent: true,
                opacity: .82,
                roughness: .05,
                metalness: .2,
                depthWrite: false
            }));
        m.userData.u = u;
        m.userData.w = rnd() * 6;
        g.add(m)
    }
    let d = .9;
    dbAdd(g);
    dbFx(g, (f, dt) =>
    {
        d += 11 * dt;
        const W = 1 + d * .35,
            cx = o.x + sx * d,
            czz = o.z + cz * d;
        g.children.forEach(m =>
        {
            const u = m.userData.u;
            m.position.set(cx + cz * u * W, o.y + .35 + Math.sin(f.t * 9 + m.userData.w) * .12 + Math.cos(u * PI) * .55, czz - sx * u * W)
        });
        if (rnd() < .8) dbPart(cx + cz * (rnd() - .5) * W, o.y + .9, czz - sx * (rnd() - .5) * W,
        {
            col: 0xd8f1ff,
            norm: 1,
            op: .7,
            s: .25,
            life: .5,
            v: [sx * 4, 2.5, cz * 4],
            rise: -8
        });
        if (pl)
            for (let u = -.5; u <= .5; u += .25) elHit(cx + cz * u * W, czz - sx * u * W, .8, 28, 'water', seen, 2.2);
        if (f.t > .75) g.children.forEach(m => m.material.opacity *= 1 - Math.min(1, dt * 5));
        return f.t > .95
    })
}

function elAir(o, pl)
{
    const sx = Math.sin(o.a),
        cz = Math.cos(o.a),
        g = new THREE.Group(),
        seen = new Set();
    sfx('whiff');
    for (let i = 0; i < 7; i++)
    {
        const c = dbStreak(.3 + rnd() * .35, PI * (1 + rnd() * .6), .6);
        c.rotation.y = PI / 2;
        c.position.set((rnd() - .5) * 2.2, .5 + rnd() * 1.5, (rnd() - .5) * .6);
        c.userData.s = 5 + rnd() * 5;
        g.add(c)
    }
    let x = o.x + sx * .8,
        z = o.z + cz * .8;
    g.position.set(x, o.y, z);
    g.rotation.y = o.a;
    dbAdd(g);
    dbFx(g, (f, dt) =>
    {
        x += sx * 13 * dt;
        z += cz * 13 * dt;
        g.position.set(x, terrH(x, z), z);
        g.children.forEach(c =>
        {
            c.rotation.x += c.userData.s * dt
        });
        g.scale.set(1 + f.t * .8, 1, 1);
        for (let j = 0; j < 3; j++)
        {
            const s = (rnd() - .5) * (2.2 + f.t * 2);
            dbGustLine(x + cz * s, g.position.y + .3 + rnd() * 1.8, z - sx * s, sx * 16, cz * 16)
        }
        if (pl) elHit(x, z, 1.3 + f.t, 16, 'air', seen, 3);
        if (f.t > .55) g.children.forEach(c => c.material.opacity *= 1 - Math.min(1, dt * 4));
        return f.t > .8
    })
}

function elEarth(o, pl)
{
    const sx = Math.sin(o.a),
        cz = Math.cos(o.a),
        g = new THREE.Group(),
        seen = new Set();
    dbAdd(g);
    sfx('bust');
    try
    {
        shake(.2)
    }
    catch (e)
    {}
    for (let i = 0; i < 9; i++)
    {
        const d = 1.3 + i * .95,
            px = o.x + sx * d + (rnd() - .5) * .4,
            pz = o.z + cz * d + (rnd() - .5) * .4,
            h = 1.1 + rnd() * .8,
            c = dbRock(1, 0, .35, new THREE.ConeGeometry(.5, 1, 6, 3));
        c.scale.set(.75 + rnd() * .3, h, .75 + rnd() * .3);
        c.rotation.set((rnd() - .5) * .35, rnd() * 3, (rnd() - .5) * .35);
        c.userData = {
            t0: i * .06,
            h,
            y0: terrH(px, pz),
            x: px,
            z: pz
        };
        c.position.set(px, c.userData.y0 - h, pz);
        g.add(c)
    }
    dbFx(g, (f, dt) =>
    {
        for (const c of g.children)
        {
            const u = c.userData,
                k = Math.max(0, Math.min(1, (f.t - u.t0) / .1)),
                dn = f.t > 1.5 ? Math.min(1, (f.t - 1.5) * 2.5) : 0;
            if (k > 0 && !u.up)
            {
                u.up = 1;
                dbRubble(new THREE.Vector3(u.x, u.y0 + .1, u.z), .45);
                if (pl) elHit(u.x, u.z, .9, 40, 'earth', seen, 0)
            }
            c.position.y = u.y0 - u.h / 2 + u.h * (k * (1 - dn)) - .1
        }
        return f.t > 2
    })
}

/* --- lesson targets: straw bales for fire, lit braziers for water, paper lanterns for air, stone blocks for earth --- */
function elTargets(k)
{
    elTgClear();
    const [x, z] = dojoAt();
    EL.lesson = k;
    const spots = [
        [x - 2.6, z - 2.3],
        [x, z - 2.6],
        [x + 2.6, z - 2.3]
    ] /* V498 every lesson's targets stand on the deck */ ;
    for (const [a, b] of spots)
    {
        const y = terrH(a, b),
            g = new THREE.Group();
        g.position.set(a, y + (k === 'fire' ? 0 : .14), b);
        let r = .6,
            tick = null; /* on the deck boards */
        if (k === 'fire')
        {
            /* V498 a training dummy: wooden post on a cross base, a straw-padded body wrapped with rope, a head, two arm pegs and a leg peg */
            const W = mt(0x6a4a2c, .8),
                St = mt(0xcfae62, .95),
                Rp = mt(0x8a6a3a, .9);
            g.position.y += .14;
            const ad = (geo, m, x, y, z) =>
            {
                const o = new THREE.Mesh(geo, m);
                o.position.set(x, y, z);
                g.add(o);
                return o
            };
            ad(new THREE.BoxGeometry(.7, .08, .12), W, 0, .04, 0);
            ad(new THREE.BoxGeometry(.12, .08, .7), W, 0, .04, 0);
            ad(new THREE.CylinderGeometry(.07, .08, 1.1, 8), W, 0, .6, 0);
            ad(new THREE.CylinderGeometry(.27, .3, .8, 14), St, 0, 1.35, 0);
            for (const y of [1.12, 1.35, 1.58]) ad(new THREE.TorusGeometry(.29, .02, 5, 18), Rp, 0, y, 0).rotation.x = PI / 2;
            ad(new THREE.SphereGeometry(.2, 14, 10), St, 0, 1.95, 0);
            for (const s of [-1, 1])
            {
                const a = ad(new THREE.CylinderGeometry(.045, .045, .45, 8), W, s * .17, 1.5, .3);
                a.rotation.x = PI / 2 - .2;
                a.rotation.z = s * .3
            }
            const l = ad(new THREE.CylinderGeometry(.05, .05, .5, 8), W, 0, .85, .28);
            l.rotation.x = PI / 2 + .6;
            r = .45
        }
        else if (k === 'water')
        {
            const p = new THREE.Mesh(new THREE.CylinderGeometry(.12, .16, .9, 8), mt(0x2a2420, .6));
            p.position.y = .45;
            g.add(p);
            const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.5, .3, .3, 12), mt(0x3a2a20, .5));
            bowl.position.y = 1;
            g.add(bowl);
            const T = {
                g
            };
            tick = dt =>
            {
                if (!T.out)
                    for (let j = 0; j < 2; j++) dbFlame(a + (rnd() - .5) * .5, y + 1.15, b + (rnd() - .5) * .5, .8)
            };
        }
        else if (k === 'air')
        {
            const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.9, 6), mt(0x5a3a24, .8));
            p.position.y = .95;
            g.add(p);
            const l = new THREE.Mesh(new THREE.SphereGeometry(.34, 12, 10), new THREE.MeshStandardMaterial(
            {
                color: 0xd8402a,
                emissive: 0x6a1206,
                roughness: .7
            }));
            l.scale.y = 1.25;
            l.position.y = 2.2;
            l.userData.lan = 1;
            g.add(l)
        }
        else
        {
            const m = dbRock(.75, 1, .3);
            m.scale.set(1, 1.5, 1);
            m.position.y = .95;
            g.add(m);
            r = .75
        }
        g.traverse(c =>
        {
            if (c.isMesh)
            {
                c.castShadow = true;
                c.userData.noMerge = 1
            }
        });
        sc.add(g);
        const t = {
            x: a,
            z: b,
            r,
            k,
            g,
            tick
        };
        EL.tg.push(t)
    }
}

function elTgHit(t, k)
{
    if (t.k !== k)
    {
        try
        {
            dmgNum(t.x, 2, t.z, 'needs ' + ELN[t.k], '#e2b64c')
        }
        catch (e)
        {}
        return
    }
    EL.tg = EL.tg.filter(q => q !== t);
    const g = t.g,
        y = terrH(t.x, t.z);
    sfx('hit');
    if (k === 'fire')
    {
        for (let j = 0; j < 26; j++) dbFlame(t.x + (rnd() - .5), y + .4 + rnd() * 1.6, t.z + (rnd() - .5), 1.3);
        g.parent && g.parent.remove(g)
    }
    else if (k === 'water')
    {
        t.out = 1;
        t.tick = null;
        for (let j = 0; j < 10; j++) dbPart(t.x, y + 1.2, t.z,
        {
            col: 0xe8e8e8,
            norm: 1,
            op: .6,
            s: .5,
            life: 1.2,
            v: [(rnd() - .5) * 1.5, 1.5 + rnd(), (rnd() - .5) * 1.5],
            grow: 2
        });
        setTimeout(() =>
        {
            g.parent && g.parent.remove(g)
        }, 900)
    }
    else if (k === 'air')
    {
        const l = g.children.find(c => c.userData.lan);
        if (l)
        {
            g.remove(l);
            l.position.set(t.x, y + 2.2, t.z);
            dbAdd(l);
            const v = [(rnd() - .5) * 3, 5, (rnd() - .5) * 3];
            dbFx(l, (f, dt) =>
            {
                l.position.x += v[0] * dt;
                l.position.y += v[1] * dt;
                l.position.z += v[2] * dt;
                l.rotation.z += dt * 6;
                return f.t > 2.2
            })
        }
    }
    else
    {
        dbRubble(new THREE.Vector3(t.x, y + .6, t.z), 1.4);
        g.parent && g.parent.remove(g)
    }
    if (!EL.tg.some(q => q.k === k)) try
    {
        dmgNum(t.x, 2.4, t.z, 'ALL DOWN', '#ffe9a8')
    }
    catch (e)
    {}
}
/* V511 the controls for an element, on screen from the moment it is learned until its three targets are down */
function el2Controls(k)
{
    let e = $('elctl');
    if (!k)
    {
        if (e) e.remove();
        return
    }
    if (!e)
    {
        e = document.createElement('div');
        e.id = 'elctl';
        e.style.cssText = 'position:fixed;left:50%;bottom:2.5%;transform:translateX(-50%);z-index:6;pointer-events:none;max-width:min(760px,94vw);box-sizing:border-box;padding:8px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 16px;background:linear-gradient(#21140cee,#0b0705ee);border:1px solid #c9a24a;box-shadow:0 0 18px rgba(176,32,42,.4),0 6px 18px #000;color:#fff4e0;font:600 14px Archivo,Arial,sans-serif';
        document.body.appendChild(e)
    }
    const i = ELK.indexOf(k),
        kb = t => `<span style="display:inline-block;min-width:22px;padding:2px 7px;margin-right:8px;border:1px solid #e2b64c;border-radius:4px;background:#1a0f08;color:#ffe9a8;font:800 12px Archivo,Arial;text-align:center">${t}</span>`,
        row = (a, b) => `<div style="display:flex;align-items:center;white-space:nowrap">${a}<span>${b}</span></div>`;
    e.innerHTML = `<div style="font-family:var(--fd,Georgia,serif);font-size:20px;letter-spacing:.1em;color:${ELCOL[k]};text-shadow:0 2px 6px #000">${ELN[k]}</div>` +
        row(kb('F'), 'elemental mode') + row(kb(['LEFT CLICK', 'RIGHT CLICK', 'MOUSE 4', 'MOUSE 5'][i]), 'cast ' + ELN[k].toLowerCase()) + row(kb(i + 1), 'also casts it') + row(kb('TAP'), ELN[k] + ' button') + `<div style="font:500 12px Archivo,Arial;color:#d9c7a8">aim with the crosshair</div>`;
    e.fitT = 0;
    try
    {
        dojoBarFit(e)
    }
    catch (x)
    {}
    e.style.bottom = '2.5%'
}

function elTgClear()
{
    for (const t of EL.tg) t.g.parent && t.g.parent.remove(t.g);
    EL.tg = [];
    EL.lesson = null
}

function elLab(k)
{
    const i = ELK.indexOf(k);
    return `${ELN[k]}: F for elemental mode, then ${['left click','right click','mouse button 4','mouse button 5'][i]} (or tap ${ELN[k]}) · break the three ${({fire:'training dummies (burn them)',water:'braziers (put them out)',air:'paper lanterns (blow them away)',earth:'stone blocks'})[k]}`
}

// ---------------------------------------------------------------- REN, THE CENTAUR
// A giant: the hips of a black horse, the chest, arms and horned, masked head of Ren on top, eyes burning. Built from simple parts with pivots so it
// can gallop, rear up and swing. Not an NPC: punches pass through it; only elHit (the elements) damages it.
/* V487 a detailed centaur (user: "looks very blocky; detailed like a painted centaur, scaly skin"). Smooth lofted shapes instead of spheres and
   cylinders, and painted textures with relief (bump maps): a V-shaped human torso with pecs and a six-pack in brown skin, slate scales over the
   shoulders, arms and back, a dark horse body with pale streaks and fine scales, real horse legs (forearm, knee, cannon, fetlock, pastern, flared
   hoof, a tuft at the fetlock), heavy fists with knuckles, a bearded, masked head with swept-back horns and long braids with bone beads, a red sash,
   and a long flowing tail. The rig (rear / legs up+kn / arms sh+el / T / head / tail) is unchanged, so every move still animates. */
/* a loft of super-elliptic rings. axis 'y' rings {y,x,z,w,f,b} (half-width, front +z, back -z); axis 'z' rings {z,x,y,w,u,d} (half-width, up, down). u runs round, v along */
/* V491 two extras: n resamples the rings smoothly (Catmull-Rom) so bulges have enough rows; disp(a,h) pushes the surface out (+) or in (-) at angle a
   round the ring (a=PI/2 is the front +z for 'y', the top +y for 'z') and height/length h: that is where the muscle mass comes from */
function cenRings(R, n)
{
    if (!n || n <= R.length) return R;
    const out = [],
        K = Object.keys(R[0]);
    for (let j = 0; j < n; j++)
    {
        const f = j / (n - 1) * (R.length - 1),
            i = Math.min(R.length - 2, Math.floor(f)),
            t = f - i,
            r0 = R[Math.max(0, i - 1)],
            r1 = R[i],
            r2 = R[i + 1],
            r3 = R[Math.min(R.length - 1, i + 2)],
            o = {};
        for (const k of K)
        {
            const p0 = r0[k] || 0,
                p1 = r1[k] || 0,
                p2 = r2[k] || 0,
                p3 = r3[k] || 0;
            o[k] = .5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t)
        }
        out.push(o)
    }
    return out
}
/* muscle maps: gaussian bulges by angle round the body and height along it */
const cenG = (a, h, ca, ch, sa, sh) =>
{
    let da = a - ca;
    while (da > PI) da -= TAU;
    while (da < -PI) da += TAU;
    return Math.exp(-(da * da / (sa * sa) + (h - ch) * (h - ch) / (sh * sh)))
};
const CENMUS = {
    torso: (a, h) =>
    {
        /* V492 anatomical: fan-shaped pecs with a crisp lower edge rising to the armpit, rectus segments (three uneven rows and a long lower one) split by
           grooves and the centre line, obliques, serratus fingers, the lower V lines; lats, shoulder blades, spine and traps behind */
        const F = PI / 2,
            B = -PI / 2,
            sm = (e0, e1, x) =>
            {
                const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
                return t * t * (3 - 2 * t)
            };
        let x = a - F;
        while (x > PI) x -= TAU;
        while (x < -PI) x += TAU;
        const ax = Math.abs(x),
            sd = x < 0 ? -1 : 1;
        let d = 0;
        {
            const lo = .63 + .27 * Math.pow(ax, 1.6),
                hi = 1.0 - .06 * ax;
            if (ax < 1.1 && h > lo - .05 && h < hi + .05)
            {
                const t = (h - lo) / (hi - lo),
                    reg = sm(lo - .005, lo + .045, h) * (1 - sm(hi - .14, hi + .02, h)) * sm(.02, .08, ax) * (1 - sm(.82, 1.08, ax));
                d += .078 * reg * (1 - .5 * Math.max(0, Math.min(1, t)))
            }
        }
        {
            const W = .215,
                bs = [.6, .455, .31 + sd * .012, .165 - sd * .01, -.08];
            if (ax < W + .03 && h > -.12 && h < .62)
            {
                for (let k = 0; k < 4; k++)
                {
                    const hi = bs[k],
                        lo = bs[k + 1];
                    if (h <= hi && h >= lo)
                    {
                        const v = (h - lo) / (hi - lo),
                            u = (ax - .02) / (W - .02);
                        if (u > 0 && u < 1) d += (k === 3 ? .032 : .044) * Math.pow(Math.sin(v * PI), .4) * Math.pow(Math.sin(u * PI), .5) * (k === 0 ? .85 : 1)
                    }
                }
            }
        }
        d += .03 * sm(.26, .36, ax) * (1 - sm(.85, 1.05, ax)) * sm(-.12, .0, h) * (1 - sm(.36, .5, h)); /* obliques */
        for (let k = 0; k < 3; k++)
        {
            const ca = .6 + k * .07,
                ch = .5 + k * .07;
            d += .013 * Math.exp(-((ax - ca) * (ax - ca) / .0016 + (h - ch + (ax - ca) * .5) * (h - ch + (ax - ca) * .5) / .0011))
        } /* serratus */
        {
            const px = .33,
                py = .12,
                qx = .09,
                qy = -.26,
                vx = qx - px,
                vy = qy - py,
                t = Math.max(0, Math.min(1, ((ax - px) * vx + (h - py) * vy) / (vx * vx + vy * vy))),
                dx = ax - (px + vx * t),
                dy = h - (py + vy * t);
            d -= .014 * Math.exp(-(dx * dx + dy * dy) / .0006)
        } /* the V lines */
        for (const s of [-1, 1])
        {
            d += .065 * cenG(a, h, F + s * 1.45, .66, .36, .26);
            d += .04 * cenG(a, h, B + s * .5, .86, .3, .16);
            d += .032 * cenG(a, h, B + s * .17, .32, .11, .3);
            d += .05 * cenG(a, h, B + s * .75, 1.14, .55, .1)
        }
        d -= .02 * cenG(a, h, B, .5, .06, .6);
        d += .03 * cenG(a, h, B, 1.15, .5, .09);
        return d
    },
    upper: (a, h) => .05 * cenG(a, h, PI / 2, -.36, .55, .15) + .04 * cenG(a, h, -PI / 2, -.3, .6, .18) + .015 * cenG(a, h, 0, -.2, .4, .2),
    fore: (a, h) => .035 * cenG(a, h, PI / 2 + .5, -.16, .6, .12) + .02 * cenG(a, h, -PI / 2, -.2, .6, .15),
    horse: (a, z) =>
    {
        let d = 0;
        const K = 1.7;
        const U = PI / 2,
            D = -PI / 2;
        for (const s of [0, PI])
        {
            d += .09 * cenG(a, z, s + (s ? -.35 : .35), .42, .5, .28); /* shoulders */
            d += .11 * cenG(a, z, s + (s ? -.5 : .5), -1.35, .55, .3); /* haunches */
            d += .05 * cenG(a, z, s + (s ? .3 : -.3), -1.55, .5, .18); /* the back of the thigh */
            for (let r = 0; r < 5; r++) d += .012 * cenG(a, z, s + (s ? .4 : -.4), -.75 + r * .17, .4, .05); /* ribs */
        }
        d += .06 * cenG(a, z, D + .45, .82, .35, .15) + .06 * cenG(a, z, D - .45, .82, .35, .15); /* the chest */
        d -= .025 * cenG(a, z, U, -.4, .12, 1.2); /* the spine */
        d -= .03 * cenG(a, z, U, -1.5, .1, .25); /* the crease between the haunches */
        return d * K
    },
    legF: (a, h) => .045 * cenG(a, h, PI / 2, -.2, .7, .22) + .025 * cenG(a, h, PI / 2 + 1.6, -.25, .5, .2),
    legB: (a, h) => .06 * cenG(a, h, -PI / 2, -.05, .8, .25) + .04 * cenG(a, h, PI / 2, .0, .6, .2)
};

function cenLoft(R, seg, axis, e, disp, n)
{
    e = e || 2.4;
    R = cenRings(R, n);
    const pos = [],
        uv = [],
        ix = [],
        N = R.length;
    for (let i = 0; i < N; i++)
    {
        const r = R[i];
        for (let k = 0; k <= seg; k++)
        {
            const a = k / seg * TAU,
                c = Math.cos(a),
                s = Math.sin(a),
                sx = Math.sign(c) * Math.pow(Math.abs(c), 2 / e),
                sy = Math.sign(s) * Math.pow(Math.abs(s), 2 / e),
                d = disp ? disp(a, axis === 'z' ? r.z : r.y) : 0;
            if (axis === 'z') pos.push((r.x || 0) + sx * r.w + c * d, r.y + sy * (s > 0 ? r.u : r.d) + s * d, r.z);
            else pos.push((r.x || 0) + sx * r.w + c * d, r.y, (r.z || 0) + sy * (s > 0 ? r.f : r.b) + s * d);
            uv.push(k / seg, i / (N - 1))
        }
    }
    for (let i = 0; i < N - 1; i++)
        for (let k = 0; k < seg; k++)
        {
            const a = i * (seg + 1) + k,
                b = a + seg + 1;
            if (axis === 'z') ix.push(a, a + 1, b, b, a + 1, b + 1);
            else ix.push(a, b, a + 1, b, b + 1, a + 1)
        }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(ix);
    g.computeVertexNormals();
    return g
}
/* painted skins, made once: each is a colour map plus a matching relief map */
let CENTX = null;

function cenScales(q, x0, y0, x1, y1, s, fill, rim, edge)
{
    for (let row = 0, y = y0; y < y1 + s; y += s * .62, row++)
        for (let x = x0 + (row % 2 ? s / 2 : 0) - s; x < x1 + s; x += s)
        {
            q.beginPath();
            q.moveTo(x - s / 2, y);
            q.quadraticCurveTo(x - s / 2, y + s * .85, x, y + s * .9);
            q.quadraticCurveTo(x + s / 2, y + s * .85, x + s / 2, y);
            q.closePath();
            const g = q.createRadialGradient(x, y + s * .3, 1, x, y + s * .4, s * .7);
            g.addColorStop(0, rim);
            g.addColorStop(1, fill);
            q.fillStyle = g;
            q.fill();
            q.strokeStyle = edge;
            q.lineWidth = Math.max(1, s * .08);
            q.stroke()
        }
}
/* V493 realistic scales: a tiling cell pattern (jittered hex grid, Worley distances) instead of brick rows. Each scale is its own cell: dark crevices
   at the borders, raised toward its lower free edge (it overlaps the one below and shades the top of the next), a faint keel down the middle, a
   lighter rim where the light catches the edge, and its own shade. sample(x,y) gives the colour factor and the height for one pixel. */
function cenScaleField(N, nx, ny)
{
    const cx = N / nx,
        cy = N / ny,
        pts = [];
    for (let j = 0; j < ny; j++)
        for (let i = 0; i < nx; i++)
        {
            pts.push(
            {
                x: (i + .5 + (j % 2) * .5 + (rnd() - .5) * .55) * cx,
                y: (j + .5 + (rnd() - .5) * .45) * cy,
                b: .82 + rnd() * .32,
                t: rnd()
            })
        }
    const sm = (a, b, x) =>
    {
        const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
        return t * t * (3 - 2 * t)
    };
    return {
        cx,
        cy,
        pts,
        sample(x, y)
        {
            const i0 = Math.floor(x / cx),
                j0 = Math.floor(y / cy);
            let f1 = 9,
                f2 = 9,
                best = null,
                bdx = 0,
                bdy = 0;
            for (let j = j0 - 1; j <= j0 + 1; j++)
                for (let i = i0 - 2; i <= i0 + 2; i++)
                {
                    const jj = ((j % ny) + ny) % ny,
                        ii = ((i % nx) + nx) % nx,
                        p = pts[jj * nx + ii];
                    let dx = (x - p.x) / cx,
                        dy = (y - p.y) / cy;
                    dx -= Math.round(dx * cx / N) * N / cx;
                    dy -= Math.round(dy * cy / N) * N / cy;
                    const d = Math.hypot(dx, dy);
                    if (d < f1)
                    {
                        f2 = f1;
                        f1 = d;
                        best = p;
                        bdx = dx;
                        bdy = dy
                    }
                    else if (d < f2) f2 = d
                }
            const e = f2 - f1,
                inner = sm(0, .22, e),
                h = inner * (.3 + .7 * sm(-.7, .42, bdy)) + .12 * inner * Math.exp(-bdx * bdx / .012),
                shade = (.42 + .58 * sm(-.62, -.08, bdy)) * (.12 + .88 * sm(.01, .1, e)),
                rim = .38 * sm(.2, .44, bdy) * sm(.04, .12, e);
            return {
                p: best,
                h,
                shade,
                rim,
                e
            }
        }
    }
}
/* one scale pixel: slate violet-grey, darker in the crevices, lighter on the rim; per-scale variation */
function cenScalePx(r)
{
    const b = r.p.b,
        k = r.shade * b,
        g = r.p.t;
    return [(30 + 40 * r.h + 62 * r.rim + 8 * g) * k, (27 + 36 * r.h + 56 * r.rim + 4 * g) * k, (35 + 44 * r.h + 64 * r.rim) * k, 25 + 215 * r.h]
}

function cenTexMake(draw, rep)
{
    const mk = bump =>
    {
        const c = document.createElement('canvas');
        c.width = c.height = 512;
        const q = c.getContext('2d');
        draw(q, bump);
        const t = new THREE.CanvasTexture(c);
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        if (rep) t.repeat.set(rep[0], rep[1]);
        return t
    };
    return {
        map: mk(0),
        bump: mk(1)
    }
}

function cenTex()
{
    if (CENTX) return CENTX;
    /* V492 the torso skin is computed from the muscle map itself, so light and shadow sit exactly on the sculpted muscles: raised muscle lighter, grooves
       darker, fine pores and pec fibres in the relief, nipples on the pecs, and scales over the sides and back (symmetric) and the tops of the shoulders */
    const torso = (() =>
    {
        const RY = [-.45, -.15, .1, .35, .6, .84, 1.02, 1.14, 1.24, 1.38, 1.46],
            HV = v =>
            {
                const f = v * (RY.length - 1),
                    i = Math.min(RY.length - 2, Math.floor(f));
                return RY[i] + (RY[i + 1] - RY[i]) * (f - i)
            },
            N = 512;
        const cm = document.createElement('canvas'),
            cb = document.createElement('canvas');
        cm.width = cm.height = cb.width = cb.height = N;
        const qm = cm.getContext('2d'),
            qb = cb.getContext('2d'),
            im = qm.createImageData(N, N),
            ib = qb.createImageData(N, N);
        const SF = cenScaleField(N, 36, 20);
        for (const pt of SF.pts)
        {
            const pa = pt.x / N * TAU,
                ph = HV(1 - pt.y / (N - 1));
            let dx = pa - PI / 2;
            while (dx > PI) dx -= TAU;
            while (dx < -PI) dx += TAU;
            pt.on = Math.abs(dx) > 1.22 + (pt.t - .5) * .3 || ph > 1.04 + (pt.t - .5) * .08
        }
        for (let y = 0; y < N; y++)
        {
            const h = HV(1 - y / (N - 1));
            for (let x = 0; x < N; x++)
            {
                const sr = SF.sample(x, y);
                if (sr.p.on)
                {
                    const [R, G, B, H] = cenScalePx(sr), o = (y * N + x) * 4;
                    im.data[o] = R;
                    im.data[o + 1] = G;
                    im.data[o + 2] = B;
                    im.data[o + 3] = 255;
                    ib.data[o] = ib.data[o + 1] = ib.data[o + 2] = H;
                    ib.data[o + 3] = 255;
                    continue
                }
                const a = x / N * TAU,
                    d = CENMUS.torso(a, h),
                    o = (y * N + x) * 4,
                    n = (rnd() - .5) * .05,
                    l = Math.max(.5, Math.min(1.5, .74 + d * 7 + n));
                im.data[o] = 90 * l;
                im.data[o + 1] = 51 * l;
                im.data[o + 2] = 34 * l;
                im.data[o + 3] = 255;
                const bv = Math.max(0, Math.min(255, 128 + d * 1100 + (rnd() - .5) * 14));
                ib.data[o] = ib.data[o + 1] = ib.data[o + 2] = bv;
                ib.data[o + 3] = 255
            }
        }
        qm.putImageData(im, 0, 0);
        qb.putImageData(ib, 0, 0);
        const vOf = h =>
        {
            for (let i = 0; i < RY.length - 1; i++)
                if (h >= RY[i] && h <= RY[i + 1]) return (i + (h - RY[i]) / (RY[i + 1] - RY[i])) / (RY.length - 1);
            return .5
        };
        for (const sd of [-1, 1])
        {
            const px = (PI / 2 + sd * .5) / TAU * N,
                py = (1 - vOf(.74)) * N;
            qm.fillStyle = 'rgba(48,24,16,.9)';
            qm.beginPath();
            qm.ellipse(px, py, 5, 8, 0, 0, TAU);
            qm.fill();
            qm.fillStyle = 'rgba(30,14,9,1)';
            qm.beginPath();
            qm.ellipse(px, py, 2, 3.5, 0, 0, TAU);
            qm.fill()
        }

        const mk = (c, b) =>
        {
            const t = new THREE.CanvasTexture(c);
            t.wrapS = t.wrapT = THREE.RepeatWrapping;
            return t
        };
        return {
            map: mk(cm),
            bump: mk(cb)
        }
    })();
    const scale = (() =>
    {
        const N = 512,
            F = cenScaleField(N, 14, 14),
            cm = document.createElement('canvas'),
            cb = document.createElement('canvas');
        cm.width = cm.height = cb.width = cb.height = N;
        const qm = cm.getContext('2d'),
            qb = cb.getContext('2d'),
            im = qm.createImageData(N, N),
            ib = qb.createImageData(N, N);
        for (let y = 0; y < N; y++)
            for (let x = 0; x < N; x++)
            {
                const r = F.sample(x, y),
                    [R, G, B, H] = cenScalePx(r),
                    o = (y * N + x) * 4;
                im.data[o] = R;
                im.data[o + 1] = G;
                im.data[o + 2] = B;
                im.data[o + 3] = 255;
                ib.data[o] = ib.data[o + 1] = ib.data[o + 2] = H;
                ib.data[o + 3] = 255
            }
        qm.putImageData(im, 0, 0);
        qb.putImageData(ib, 0, 0);
        const mk = c =>
        {
            const t = new THREE.CanvasTexture(c);
            t.wrapS = t.wrapT = THREE.RepeatWrapping;
            t.repeat.set(2, 1.4);
            return t
        };
        return {
            map: mk(cm),
            bump: mk(cb)
        }
    })();
    const horse = cenTexMake((q, B) =>
    {
        q.fillStyle = B ? '#606060' : '#1c1310';
        q.fillRect(0, 0, 512, 512); /* V491 hide: soft mottling in colour; the scales only as faint relief */
        if (B) cenScales(q, 0, 0, 512, 512, 26, '#5c5c5c', '#7a7a7a', '#4e4e4e');
        else
            for (let i = 0; i < 260; i++)
            {
                q.fillStyle = `rgba(${rnd()<.5?'60,42,34':'8,5,4'},${.06+rnd()*.08})`;
                q.beginPath();
                q.ellipse(rnd() * 512, rnd() * 512, 10 + rnd() * 40, 6 + rnd() * 22, rnd() * 3, 0, TAU);
                q.fill()
            }
        /* pale streaks */
        q.strokeStyle = B ? '#9a9a9a' : 'rgba(150,128,104,.5)';
        q.lineCap = 'round';
        for (let i = 0; i < 14; i++)
        {
            const x = rnd() * 512,
                y = rnd() * 512;
            q.lineWidth = 5 + rnd() * 7;
            q.beginPath();
            q.moveTo(x, y);
            q.quadraticCurveTo(x + 40, y + 15 + rnd() * 20, x + 90 + rnd() * 60, y + 8);
            q.stroke()
        }
    }, [1, 1]);
    const leg = cenTexMake((q, B) =>
    {
        q.fillStyle = B ? '#606060' : '#1c1310';
        q.fillRect(0, 0, 512, 512);
        if (B) cenScales(q, 0, 0, 512, 512, 20, '#5c5c5c', '#7a7a7a', '#4e4e4e');
        else
            for (let i = 0; i < 200; i++)
            {
                q.fillStyle = `rgba(${rnd()<.5?'60,42,34':'8,5,4'},${.06+rnd()*.08})`;
                q.beginPath();
                q.ellipse(rnd() * 512, rnd() * 512, 8 + rnd() * 30, 5 + rnd() * 16, rnd() * 3, 0, TAU);
                q.fill()
            }
        q.fillStyle = B ? '#8a8a8a' : 'rgba(150,128,104,.5)';
        for (const y of [150, 330]) q.fillRect(0, y, 512, 14)
    }, [2, 1]);
    const M = (t, o) => new THREE.MeshStandardMaterial(Object.assign(
    {
        map: t.map,
        bumpMap: t.bump,
        bumpScale: .035,
        roughness: .72,
        metalness: .04
    }, o ||
    {}));
    return CENTX = {
        torso: M(torso,
        {
            bumpScale: .05
        }),
        scale: M(scale,
        {
            bumpScale: .045,
            roughness: .42,
            metalness: .12
        }),
        horse: M(horse,
        {
            roughness: .55,
            bumpScale: .025
        }),
        leg: M(leg,
        {
            roughness: .55,
            bumpScale: .025
        }),
        skin: new THREE.MeshStandardMaterial(
        {
            color: 0x5a3221,
            roughness: .65
        }),
        hoof: new THREE.MeshStandardMaterial(
        {
            color: 0x14100e,
            roughness: .35,
            metalness: .15
        }),
        hair: new THREE.MeshStandardMaterial(
        {
            color: 0x0d0b0b,
            roughness: .55
        }),
        cloth: new THREE.MeshStandardMaterial(
        {
            color: 0x0e0e11,
            roughness: .95
        }),
        sash: new THREE.MeshStandardMaterial(
        {
            color: 0x8a1018,
            roughness: .8
        }),
        bone: new THREE.MeshStandardMaterial(
        {
            color: 0xd8ccb0,
            roughness: .5
        }),
        horn: new THREE.MeshStandardMaterial(
        {
            color: 0xc9b48e,
            roughness: .45
        }),
        eye: new THREE.MeshBasicMaterial(
        {
            color: 0xff3a1a
        })
    }
}
/* V488 the centaur's face: a sphere shaped point by point. off pushes the surface out (hair, beard); the theta/phi range picks a patch (the scalp,
   the beard); tilt moves the hairline back; beard=1 lets it hang below the chin */
function cenHeadGeo(off, t0, tl, p0, pl, tilt, beard)
{
    const g = new THREE.SphereGeometry(1, 56, 42, p0 == null ? 0 : p0, pl == null ? TAU : pl, t0 || 0, tl == null ? PI : tl),
        P = g.attributes.position,
        G = (x, y, cx, cy, sx, sy) => Math.exp(-((x - cx) * (x - cx) / (sx * sx) + (y - cy) * (y - cy) / (sy * sy))),
        cl = v => Math.max(0, Math.min(1, v));
    for (let i = 0; i < P.count; i++)
    {
        let nx = P.getX(i),
            ny = P.getY(i),
            nz = P.getZ(i);
        if (tilt)
        {
            const c = Math.cos(tilt),
                s = Math.sin(tilt),
                y2 = ny * c - nz * s,
                z2 = ny * s + nz * c;
            ny = y2;
            nz = z2
        }
        let x = nx * .2,
            y = ny * .26,
            z = nz * .23;
        /* jaw: wide at the hinge, narrowing to a square chin */
        x *= 1 + .14 * G(0, y, 0, -.12, 1, .07);
        if (y < -.15) x *= 1 - .3 * cl((-.15 - y) / .11);
        const f = cl(nz / .35);
        let d = 0;
        d += .034 * G(x, y, 0, .066, .15, .024); /* brow ridge */
        d -= .032 * G(Math.abs(x), y, .075, .024, .042, .03); /* eye sockets */
        d += .03 * G(x, y, 0, .005, .02, .055) + .062 * G(x, y, 0, -.048, .028, .03) + .026 * G(Math.abs(x), y, .03, -.064, .018, .014); /* nose: bridge, tip, nostril wings */
        d += .026 * G(Math.abs(x), y, .105, -.02, .04, .03); /* cheekbones */
        d -= .012 * G(Math.abs(x), y, .06, -.075, .03, .035); /* under the cheekbones */
        d += .016 * G(x, y, 0, -.103, .048, .012) + .019 * G(x, y, 0, -.13, .044, .013) - .01 * G(x, y, 0, -.116, .05, .005); /* lips and the line between */
        d += .042 * G(x, y, 0, -.205, .075, .05); /* chin */
        z += f * d;
        if (off)
        {
            const L = Math.hypot(x, y, z) || 1;
            x += x / L * off;
            y += y / L * off;
            z += z / L * off
        }
        if (beard && y < -.14)
        {
            y -= .09 * cl((-.14 - y) / .1) * G(x, 0, 0, 0, .12, 1);
            z += .02
        }
        P.setXYZ(i, x, y, z)
    }
    g.computeVertexNormals();
    return g
}
/* V489 detailed eyes for the centaur (user: "make his eyes better and more detailed"): a bloodshot eyeball, a painted iris (gold at the pupil burning
   out to red, fibres, a dark rim) with a vertical slit pupil and a glow behind it, a clear glossy cornea with a catch-light, shaped upper and lower
   lids, a lash line, the pink inner corner and a crease under the eye */
let CENEYE = null;

function cenEyeTex()
{
    if (CENEYE) return CENEYE;
    const C = (w, h, f) =>
    {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        f(c.getContext('2d'), w, h);
        return new THREE.CanvasTexture(c)
    };
    const iris = C(256, 256, (q) =>
    {
        const g = q.createRadialGradient(128, 128, 8, 128, 128, 128);
        g.addColorStop(0, '#ffcf3a');
        g.addColorStop(.3, '#ff9a14');
        g.addColorStop(.6, '#e8420c');
        g.addColorStop(.86, '#8a0c06');
        g.addColorStop(1, '#1a0202');
        q.fillStyle = g;
        q.beginPath();
        q.arc(128, 128, 128, 0, TAU);
        q.fill();
        for (let i = 0; i < 140; i++)
        {
            const a = rnd() * TAU,
                r0 = 26 + rnd() * 20,
                r1 = 70 + rnd() * 50;
            q.strokeStyle = rnd() < .5 ? 'rgba(255,230,120,.45)' : 'rgba(120,10,0,.45)';
            q.lineWidth = 1 + rnd() * 2;
            q.beginPath();
            q.moveTo(128 + Math.cos(a) * r0, 128 + Math.sin(a) * r0);
            q.lineTo(128 + Math.cos(a + (rnd() - .5) * .2) * r1, 128 + Math.sin(a + (rnd() - .5) * .2) * r1);
            q.stroke()
        }
        q.strokeStyle = 'rgba(20,0,0,.9)';
        q.lineWidth = 10;
        q.beginPath();
        q.arc(128, 128, 122, 0, TAU);
        q.stroke();
        q.fillStyle = '#050000';
        q.beginPath();
        q.ellipse(128, 128, 22, 74, 0, 0, TAU);
        q.fill();
        q.fillStyle = 'rgba(255,160,40,.5)';
        q.beginPath();
        q.ellipse(128, 128, 32, 84, 0, 0, TAU);
        q.globalCompositeOperation = 'destination-over';
        q.fill()
    });
    const sclera = C(256, 128, (q, w, h) =>
    {
        q.fillStyle = '#e9dccb';
        q.fillRect(0, 0, w, h);
        for (let i = 0; i < 40; i++)
        {
            let x = rnd() * w,
                y = rnd() < .5 ? rnd() * 30 : h - rnd() * 30;
            q.strokeStyle = `rgba(170,${20+rnd()*30|0},20,${.35+rnd()*.4})`;
            q.lineWidth = .6 + rnd();
            q.beginPath();
            q.moveTo(x, y);
            for (let k = 0; k < 5; k++)
            {
                x += (rnd() - .5) * 18;
                y += (y < h / 2 ? 1 : -1) * (4 + rnd() * 8);
                q.lineTo(x, y)
            }
            q.stroke()
        }
        const g = q.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, 'rgba(150,40,30,.35)');
        g.addColorStop(.3, 'rgba(0,0,0,0)');
        g.addColorStop(.7, 'rgba(0,0,0,0)');
        g.addColorStop(1, 'rgba(150,40,30,.35)');
        q.fillStyle = g;
        q.fillRect(0, 0, w, h)
    });
    return CENEYE = {
        iris: new THREE.MeshBasicMaterial(
        {
            map: iris,
            transparent: true
        }),
        sclera: new THREE.MeshStandardMaterial(
        {
            map: sclera,
            roughness: .35
        }),
        cornea: new THREE.MeshStandardMaterial(
        {
            color: 0xffffff,
            transparent: true,
            opacity: .18,
            roughness: .02,
            metalness: .1,
            depthWrite: false
        }),
        lash: new THREE.MeshStandardMaterial(
        {
            color: 0x080606,
            roughness: .8
        }),
        pink: new THREE.MeshStandardMaterial(
        {
            color: 0xb4605a,
            roughness: .5
        }),
        shine: new THREE.MeshBasicMaterial(
        {
            color: 0xffffff
        }),
        glow: new THREE.SpriteMaterial(
        {
            map: dbTex(),
            color: 0xff5a10,
            transparent: true,
            opacity: .55,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        })
    }
}

function cenEye(head, s, X)
{
    const E = cenEyeTex(),
        g = new THREE.Group(),
        R = .028;
    g.position.set(s * .074, .026, .17);
    g.rotation.y = s * .12;
    head.add(g);
    const add = (geo, mat, x, y, z) =>
    {
        const o = new THREE.Mesh(geo, mat);
        o.position.set(x || 0, y || 0, z || 0);
        g.add(o);
        return o
    };
    add(new THREE.SphereGeometry(R, 24, 18), E.sclera).rotation.y = PI / 2; /* the eyeball (texture's pole-to-pole veins run top and bottom) */
    /* the iris is a curved cap lying on the eyeball (a flat disc had the white bulging through the pupil), mapped flat from the front */
    {
        const ka = Math.asin(.62),
            cg = new THREE.SphereGeometry(R * 1.004, 28, 10, 0, TAU, 0, ka),
            P = cg.attributes.position,
            U = cg.attributes.uv;
        for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / (R * .62) * .5 + .5, -P.getZ(i) / (R * .62) * .5 + .5);
        const ir = add(cg, E.iris);
        ir.rotation.x = PI / 2
    }
    add(new THREE.SphereGeometry(R * 1.04, 24, 14, 0, TAU, 0, PI * .32), E.cornea).rotation.x = PI / 2;
    add(new THREE.SphereGeometry(R * .09, 8, 6), E.shine, R * .22, R * .25, R * 1.03);
    /* lids: the upper one comes down over the top of the iris and slants down toward the nose (a glare), with the lash line on its edge; the lower one sits just under the iris */
    const ul = new THREE.Group();
    ul.rotation.set(-.04, 0, s * .26);
    g.add(ul);
    const a0 = PI * .42,
        Ru = R * 1.09;
    {
        const o = new THREE.Mesh(new THREE.SphereGeometry(Ru, 24, 10, 0, TAU, 0, a0), X.skin);
        ul.add(o);
        const la = new THREE.Mesh(new THREE.TorusGeometry(Ru * Math.sin(a0), R * .075, 5, 24, PI), E.lash);
        la.rotation.x = PI / 2;
        la.position.y = Ru * Math.cos(a0);
        ul.add(la)
    }
    const ll = new THREE.Group();
    ll.rotation.set(-.12, 0, 0);
    g.add(ll);
    {
        const b0 = PI * .7,
            o = new THREE.Mesh(new THREE.SphereGeometry(R * 1.07, 24, 8, 0, TAU, b0, PI - b0), X.skin);
        ll.add(o);
        const la = new THREE.Mesh(new THREE.TorusGeometry(R * 1.07 * Math.sin(b0), R * .04, 4, 24, PI), E.lash);
        la.rotation.x = PI / 2;
        la.position.y = R * 1.07 * Math.cos(b0);
        ll.add(la)
    }
    add(new THREE.SphereGeometry(R * .22, 8, 6), E.pink, -s * R * .98, -R * .12, R * .35);
    const cr = new THREE.Mesh(new THREE.TorusGeometry(R * 1.35, R * .06, 4, 18, PI * .7), E.lash);
    cr.position.set(0, -R * .3, R * .1);
    cr.rotation.set(-1.25, 0, PI + PI * .15);
    cr.material = new THREE.MeshStandardMaterial(
    {
        color: 0x2a160e,
        roughness: .9
    });
    g.add(cr);
    g.traverse(o =>
    {
        o.userData.noMerge = 1
    });
    return g
}

function cenBuild()
{
    const X = cenTex(),
        root = new THREE.Group(),
        rear = new THREE.Group(),
        m = new THREE.Group();
    root.add(rear);
    rear.position.z = -1.25;
    m.position.z = 1.25;
    rear.add(m);
    const add = (p, geo, mat, x, y, z) =>
    {
        const o = new THREE.Mesh(geo, mat);
        o.position.set(x || 0, y || 0, z || 0);
        o.castShadow = true;
        p.add(o);
        return o
    };
    /* the horse: rump, flank, belly, deep chest */
    add(m, cenLoft([
    {
        z: -1.8,
        y: 1.66,
        w: 0.049,
        u: 0.046,
        d: 0.046
    },
    {
        z: -1.74,
        y: 1.66,
        w: 0.366,
        u: 0.322,
        d: 0.345
    },
    {
        z: -1.6,
        y: 1.68,
        w: 0.610,
        u: 0.506,
        d: 0.529
    },
    {
        z: -1.35,
        y: 1.68,
        w: 0.732,
        u: 0.575,
        d: 0.598
    },
    {
        z: -1.05,
        y: 1.65,
        w: 0.708,
        u: 0.529,
        d: 0.644
    },
    {
        z: -.65,
        y: 1.6,
        w: 0.671,
        u: 0.483,
        d: 0.690
    },
    {
        z: -.2,
        y: 1.58,
        w: 0.683,
        u: 0.483,
        d: 0.713
    },
    {
        z: .2,
        y: 1.6,
        w: 0.708,
        u: 0.517,
        d: 0.713
    },
    {
        z: .5,
        y: 1.66,
        w: 0.695,
        u: 0.598,
        d: 0.690
    },
    {
        z: .75,
        y: 1.74,
        w: 0.610,
        u: 0.575,
        d: 0.598
    },
    {
        z: .9,
        y: 1.82,
        w: 0.366,
        u: 0.345,
        d: 0.368
    },
    {
        z: .95,
        y: 1.84,
        w: 0.049,
        u: 0.046,
        d: 0.046
    }], 56, 'z', 2.4, CENMUS.horse, 40), X.horse);
    /* legs: front = forearm then knee, cannon, fetlock, pastern, hoof; back = gaskin then hock */
    const legs = [];
    for (const [x, z, fr] of [
            [-.4, .52, 1],
            [.4, .52, 1],
            [-.44, -1.3, 0],
            [.44, -1.3, 0]
        ])
    {
        const up = new THREE.Group();
        up.position.set(x, 1.5, z);
        m.add(up);
        add(up, cenLoft(fr ? [
        {
            y: -.8,
            w: 0.111,
            f: 0.117,
            b: 0.117
        },
        {
            y: -.62,
            w: 0.130,
            f: 0.143,
            b: 0.130
        },
        {
            y: -.38,
            w: 0.182,
            f: 0.221,
            b: 0.182
        },
        {
            y: -.12,
            w: 0.247,
            f: 0.286,
            b: 0.260
        },
        {
            y: .12,
            w: 0.299,
            f: 0.325,
            b: 0.312
        },
        {
            y: .25,
            w: 0.234,
            f: 0.260,
            b: 0.260
        }] : [
        {
            y: -.8,
            w: 0.117,
            f: 0.104,
            b: 0.169
        },
        {
            y: -.62,
            w: 0.143,
            f: 0.130,
            b: 0.195
        },
        {
            y: -.4,
            w: 0.195,
            f: 0.195,
            b: 0.260
        },
        {
            y: -.12,
            w: 0.299,
            f: 0.312,
            b: 0.377
        },
        {
            y: .12,
            w: 0.351,
            f: 0.390,
            b: 0.429
        },
        {
            y: .25,
            w: 0.260,
            f: 0.312,
            b: 0.338
        }], 24, 'y', 2.4, fr ? CENMUS.legF : CENMUS.legB, 16), X.leg);
        const kn = new THREE.Group();
        kn.position.y = -.78;
        up.add(kn);
        add(kn, new THREE.SphereGeometry(.1, 10, 8), X.leg, 0, 0, 0).scale.set(1, 1.1, 1.05);
        add(kn, cenLoft([
        {
            y: -.6,
            w: 0.098,
            f: 0.104,
            b: 0.098
        },
        {
            y: -.52,
            w: 0.111,
            f: 0.111,
            b: 0.130
        },
        {
            y: -.44,
            w: 0.098,
            f: 0.091,
            b: 0.111
        },
        {
            y: -.25,
            w: 0.085,
            f: 0.085,
            b: 0.091
        },
        {
            y: -.05,
            w: 0.098,
            f: 0.098,
            b: 0.104
        },
        {
            y: .02,
            w: 0.104,
            f: 0.104,
            b: 0.104
        }], 14, 'y'), X.leg);
        const pas = add(kn, cenLoft([
        {
            y: -.72,
            w: .15,
            f: .17,
            b: .12
        },
        {
            y: -.66,
            w: .14,
            f: .155,
            b: .11
        },
        {
            y: -.6,
            w: .11,
            f: .12,
            b: .09
        },
        {
            y: -.59,
            w: .08,
            f: .085,
            b: .075
        }], 14, 'y'), X.hoof);
        pas.position.z = .03;
        for (let i = 0; i < 6; i++)
        {
            const t = add(kn, new THREE.ConeGeometry(.05, .22, 5), X.hair, (rnd() - .5) * .12, -.6, -.07 + (rnd() - .5) * .06);
            t.rotation.x = PI - .5 + (rnd() - .5) * .4
        }
        legs.push(
        {
            up,
            kn,
            fr
        })
    }
    /* tail: a thick dock and long flowing strands */
    const tail = new THREE.Group();
    tail.position.set(0, 1.98, -1.72);
    m.add(tail);
    add(tail, cenLoft([
    {
        y: -.3,
        w: .07,
        f: .07,
        b: .07
    },
    {
        y: 0,
        w: .1,
        f: .1,
        b: .1
    }], 10, 'y'), X.hair).rotation.x = .9;
    for (let i = 0; i < 14; i++)
    {
        const a = (rnd() - .5) * .5,
            pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(a * .4, -.2, -.35), new THREE.Vector3(a * .7, -.7, -.55 - rnd() * .15), new THREE.Vector3(a, -1.3 - rnd() * .3, -.45 - rnd() * .3)];
        add(tail, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, .035 + rnd() * .02, 5, false), X.hair)
    }
    /* the man on top: a V-shaped torso rising out of the horse's chest */
    const T = new THREE.Group();
    T.position.set(0, 2.08, .72);
    T.scale.setScalar(.84);
    m.add(T);
    add(T, cenLoft([
    {
        y: -.45,
        w: .5,
        f: .42,
        b: .42
    },
    {
        y: -.15,
        w: .5,
        f: .37,
        b: .37
    },
    {
        y: .1,
        w: .52,
        f: .36,
        b: .35
    },
    {
        y: .35,
        w: .58,
        f: .39,
        b: .36
    },
    {
        y: .6,
        w: .7,
        f: .45,
        b: .41
    },
    {
        y: .84,
        w: .78,
        f: .49,
        b: .43
    },
    {
        y: 1.02,
        w: .8,
        f: .42,
        b: .43
    },
    {
        y: 1.14,
        w: .6,
        f: .32,
        b: .38
    },
    {
        y: 1.24,
        w: .3,
        f: .22,
        b: .25
    },
    {
        y: 1.38,
        w: .21,
        f: .2,
        b: .2
    },
    {
        y: 1.46,
        w: .2,
        f: .19,
        b: .19
    }], 72, 'y', 2.4, CENMUS.torso, 48), X.torso);
    const sash = add(T, new THREE.TorusGeometry(.53, .07, 8, 28), X.sash, 0, -.08, 0);
    sash.rotation.x = PI / 2;
    sash.scale.set(1, .76, 1);
    for (const [x, l] of [
            [.18, .5],
            [.28, .42]
        ])
    {
        const s = add(T, new THREE.BoxGeometry(.11, l, .02), X.sash, x, -.1 - l / 2, .42);
        s.rotation.x = -.12
    }
    for (const s of [-1, 1]) add(T, new THREE.SphereGeometry(.3, 16, 12), X.scale, s * .72, 1.02, 0).scale.set(.95, 1, 1.05);
    /* V488 the head, sculpted (user: "a better face, it still looks blocky"): one surface pushed and pulled into a face (jaw and chin, cheekbones, brow
       ridge, eye sockets, a broad nose with nostrils, lips), eyes sunk in the sockets under heavy lids and angry brows, ears, a mustache and a full beard,
       the black cloth pulled down round his neck, swept-back horns and long braids with bone beads */
    const head = new THREE.Group();
    head.position.set(0, 1.64, .02);
    head.scale.setScalar(1.12);
    T.add(head);
    add(head, cenHeadGeo(0), X.skin);
    add(head, cenHeadGeo(.014, 0, PI * .5, 0, TAU, -.55), X.hair); /* tilted: the hairline stays high at the front and the hair comes low at the back */
    const bd = add(head, cenHeadGeo(.02, PI * .665, PI * .335, .2, PI - .4, 0, 1), X.hair); /* starts under the lower lip */
    for (const s of [-1, 1])
    {
        /* eyes (V489: cenEye) */
        cenEye(head, s, X);

        const bc = new THREE.CatmullRomCurve3([new THREE.Vector3(s * .025, .056, .215), new THREE.Vector3(s * .07, .072, .212), new THREE.Vector3(s * .125, .088, .18)]);
        add(head, new THREE.TubeGeometry(bc, 8, .013, 6, false), X.hair);
        const mc = new THREE.CatmullRomCurve3([new THREE.Vector3(s * .006, -.083, .245), new THREE.Vector3(s * .045, -.095, .232), new THREE.Vector3(s * .072, -.135, .205)]);
        add(head, new THREE.TubeGeometry(mc, 8, .012, 6, false), X.hair);
        const ear = add(head, new THREE.SphereGeometry(.045, 10, 8), X.skin, s * .198, -.005, -.01);
        ear.scale.set(.35, 1, .7);
        ear.rotation.y = s * .3;
        let p = new THREE.Vector3(s * .15, .19, -.04),
            dir = new THREE.Vector3(s * .5, .55, -.65).normalize();
        for (let i = 0; i < 7; i++)
        {
            const r = .06 * (1 - i / 7) + .008,
                L = .075,
                c = add(head, new THREE.CylinderGeometry(r * .85, r, L, 8), X.horn);
            c.position.copy(p).addScaledVector(dir, L / 2);
            c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
            p.addScaledVector(dir, L);
            dir.add(new THREE.Vector3(0, -.12, -.08)).normalize()
        }
    }
    const tip = add(head, new THREE.ConeGeometry(.05, .14, 8), X.hair, 0, -.33, .13);
    tip.rotation.x = PI + .35;
    const scarf = add(head, new THREE.TorusGeometry(.17, .045, 8, 22), X.cloth, 0, -.33, -.01);
    scarf.rotation.x = PI / 2 - .15;
    scarf.scale.set(1.05, 1, .9);
    for (let i = 0; i < 9; i++)
    {
        const a = -PI * .85 + i / 8 * PI * .7,
            x0 = Math.sin(a) * .19,
            z0 = Math.cos(a) * .19 - .03,
            u = (i - 4) / 4,
            pts = [new THREE.Vector3(u * .12, .2, .125), new THREE.Vector3(u * .15, .262, 0), new THREE.Vector3(u * .17, .2, -.17), new THREE.Vector3(x0, .05, z0 - .02), new THREE.Vector3(x0 * 1.25, -.1, z0 - .08), new THREE.Vector3(x0 * 1.4 + (rnd() - .5) * .05, -.55, z0 - .18), new THREE.Vector3(x0 * 1.3 + (rnd() - .5) * .1, -1.05 - rnd() * .25, z0 - .22)];
        const cv = new THREE.CatmullRomCurve3(pts);
        add(head, new THREE.TubeGeometry(cv, 30, .028, 6, false), X.hair);
        const e = cv.getPoint(.93);
        add(head, new THREE.CylinderGeometry(.038, .038, .05, 8), X.bone, e.x, e.y, e.z)
    }
    /* arms: a big deltoid, biceps, forearms, heavy fists with knuckles; scaled like the shoulders */
    const arms = [];
    for (const s of [-1, 1])
    {
        const sh = new THREE.Group();
        sh.position.set(s * .76, 1.0, 0);
        T.add(sh);
        add(sh, cenLoft([
        {
            y: -.74,
            w: .12,
            f: .12,
            b: .12
        },
        {
            y: -.55,
            w: .15,
            f: .18,
            b: .15
        },
        {
            y: -.34,
            w: .16,
            f: .21,
            b: .16
        },
        {
            y: -.12,
            w: .17,
            f: .17,
            b: .17
        },
        {
            y: .06,
            w: .15,
            f: .15,
            b: .15
        }], 32, 'y', 2.4, CENMUS.upper, 18), X.scale);
        const el = new THREE.Group();
        el.position.y = -.72;
        sh.add(el);
        add(el, new THREE.SphereGeometry(.12, 10, 8), X.scale);
        add(el, cenLoft([
        {
            y: -.62,
            w: .09,
            f: .08,
            b: .08
        },
        {
            y: -.48,
            w: .11,
            f: .1,
            b: .1
        },
        {
            y: -.24,
            w: .15,
            f: .15,
            b: .13
        },
        {
            y: -.04,
            w: .13,
            f: .13,
            b: .12
        },
        {
            y: .04,
            w: .11,
            f: .11,
            b: .11
        }], 32, 'y', 2.4, CENMUS.fore, 16), X.scale);
        const fist = add(el, new THREE.SphereGeometry(.15, 14, 10), X.skin, 0, -.72, .01);
        fist.scale.set(.95, 1.1, .85);
        for (let k = 0; k < 4; k++) add(el, new THREE.SphereGeometry(.04, 8, 6), X.skin, (k - 1.5) * .055, -.8, .11);
        sh.rotation.z = s * .22;
        arms.push(
        {
            sh,
            el,
            s
        })
    }
    root.traverse(o =>
    {
        o.userData.noMerge = 1
    });
    root.scale.setScalar(1.5);
    return {
        root,
        rear,
        legs,
        tail,
        T,
        head,
        arms
    }
}

/* V490 THE AXE AND A SOULS-LIKE FIGHT (user: "a giant battle axe he swings around; time your roll; the boss winds back so you know when it's coming").
   The axe is held in both hands from a pivot at his chest: its direction (c.ax = yaw p, pitch t, eased toward c.axT) drives everything; each arm is
   aimed so its fist lands on the haft (solved every frame), and the blade turns its edge into the swing. Every attack has three phases: a long,
   readable wind-up (he tracks Danny while winding; some wind-ups hold a beat longer to bait an early roll), a red glint on the blade a moment before
   it lands, a short fast active window (the only time it hurts; a roll or a high jump goes clean through), then a recovery window to punish him.
   Elements chip his poise; when it breaks he buckles to his knees for a couple of seconds. */
function cenAxe()
{
    const X = cenTex(),
        g = new THREE.Group(),
        wood = new THREE.MeshStandardMaterial(
        {
            color: 0x3a2416,
            roughness: .85
        }),
        wrap = new THREE.MeshStandardMaterial(
        {
            color: 0x1a0e0a,
            roughness: .95
        }),
        iron = new THREE.MeshStandardMaterial(
        {
            color: 0x3c3f46,
            roughness: .38,
            metalness: .85
        }),
        edge = new THREE.MeshStandardMaterial(
        {
            color: 0xb8bcc4,
            roughness: .2,
            metalness: .9,
            emissive: 0x5a0804,
            emissiveIntensity: .6
        });
    const add = (geo, mat, x, y, z) =>
    {
        const o = new THREE.Mesh(geo, mat);
        o.position.set(x || 0, y || 0, z || 0);
        o.castShadow = true;
        g.add(o);
        return o
    };
    add(new THREE.CylinderGeometry(.06, .07, 3.9, 10), wood, 0, 2.35, 0);
    for (const y of [1.05, 1.3, 1.55, 1.8]) add(new THREE.CylinderGeometry(.078, .078, .12, 10), wrap, 0, y, 0);
    add(new THREE.ConeGeometry(.09, .32, 8), iron, 0, .25, 0).rotation.x = PI;
    add(new THREE.SphereGeometry(.1, 10, 8), iron, 0, .42, 0);
    add(new THREE.CylinderGeometry(.11, .11, .5, 8), iron, 0, 3.75, 0);
    /* the head: one huge crescent with a bright, red-hot edge, a back spike and a top spike */
    const sh = new THREE.Shape();
    sh.moveTo(0, .32);
    sh.quadraticCurveTo(.5, .42, 1.0, .98);
    sh.quadraticCurveTo(1.5, 0, 1.0, -.98);
    sh.quadraticCurveTo(.5, -.42, 0, -.32);
    sh.lineTo(0, .32);
    const bl = add(new THREE.ExtrudeGeometry(sh,
    {
        depth: .07,
        bevelEnabled: true,
        bevelThickness: .03,
        bevelSize: .03,
        bevelSegments: 2,
        curveSegments: 16
    }), iron, .08, 3.7, -.035);
    const es = new THREE.Shape();
    es.moveTo(1.0, .98);
    es.quadraticCurveTo(1.5, 0, 1.0, -.98);
    es.quadraticCurveTo(1.38, 0, 1.0, .98);
    add(new THREE.ExtrudeGeometry(es,
    {
        depth: .1,
        bevelEnabled: false,
        curveSegments: 16
    }), edge, .08, 3.7, -.05);
    const bs = new THREE.Shape();
    bs.moveTo(0, .18);
    bs.lineTo(-.6, 0);
    bs.lineTo(0, -.18);
    bs.lineTo(0, .18);
    add(new THREE.ExtrudeGeometry(bs,
    {
        depth: .06,
        bevelEnabled: true,
        bevelThickness: .02,
        bevelSize: .02,
        bevelSegments: 1
    }), iron, -.07, 3.7, -.03);
    add(new THREE.ConeGeometry(.08, .45, 6), iron, 0, 4.2, 0);
    /* the glint that warns a swing is about to land */
    const gl = new THREE.Sprite(new THREE.SpriteMaterial(
    {
        map: dbTex(),
        color: 0xff3a1a,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    }));
    gl.position.set(1.15, 3.7, 0);
    gl.scale.setScalar(1.6);
    g.add(gl);
    g.userData.glint = gl;
    g.traverse(o =>
    {
        o.userData.noMerge = 1
    });
    return g
}
const CEN_O = new THREE.Vector3(0, 1.0, .35),
    CEN_AL = 1.44;
/* where the axe points (in the torso's space) */
function cenU(p, t)
{
    return new THREE.Vector3(Math.sin(p) * Math.cos(t), Math.sin(t), Math.cos(p) * Math.cos(t))
}

function cenMake(x, z)
{
    cenOff();
    const b = cenBuild(),
        c = {
            x,
            z,
            a: 0,
            hp: 640,
            mhp: 640,
            R: 2.1,
            b,
            ph: 0,
            gait: 0,
            mv: null,
            cd: 2,
            st: 0,
            burn: 0,
            poise: 100,
            ax:
            {
                p: .5,
                t: -.55
            },
            axT:
            {
                p: .5,
                t: -.55
            },
            axE: new THREE.Vector3(0, 0, 1),
            sub: 'The first student of the Open Hand'
        };
    b.axe = cenAxe();
    b.T.add(b.axe);
    b.root.position.set(x, terrH(x, z), z);
    sc.add(b.root);
    EL.cen = c;
    cenPose(c, 0);
    return c
}

function cenOff()
{
    const c = EL.cen;
    if (c && c.b.root.parent) c.b.root.parent.remove(c.b.root);
    EL.cen = null
}

function cenHurt(d, k, x, z)
{
    const c = EL.cen;
    if (!c || c.hp <= 0 || c.fight !== 1) return;
    c.hp = Math.max(0, c.hp - d);
    try
    {
        dmgNum(c.x, 5.4, c.z, '-' + d, ELCOL[k] || '#fff')
    }
    catch (e)
    {}
    sfx('hit');
    if (k === 'fire') c.burn = 2.5;
    if (c.st <= 0)
    {
        c.poise -= (
        {
            fire: 10,
            water: 30,
            air: 26,
            earth: 34
        })[k] || 10;
        if (c.poise <= 0)
        {
            c.poise = 100;
            c.mv = null;
            c.st = 2.4;
            c.stag = 1;
            sfx('bust');
            try
            {
                dmgNum(c.x, 6, c.z, 'STAGGERED', '#ffe9a8')
            }
            catch (e)
            {}
        }
    }
    const f = c.hp / c.mhp;
    for (const [q, t, l] of [
            [.66, 'b1', 'Is that all he taught you?'],
            [.33, 'b2', 'You are burning me, pledge. I will remember that in hell.'],
            [.1, 'b3', 'No... not like this...']
        ])
        if (f < q && !c[t])
        {
            c[t] = 1;
            c.sub = l
        }
}

function cenMove(c, dx, dz)
{
    const [mx, mz] = [MTN.x, MTN.z];
    let nx = c.x + dx,
        nz = c.z + dz;
    const d = Math.hypot(nx - mx, nz - mz),
        lim = MTN.R - 3;
    if (d > lim)
    {
        nx = mx + (nx - mx) / d * lim;
        nz = mz + (nz - mz) / d * lim
    }
    c.x = nx;
    c.z = nz
}
/* hands on the haft: aim each arm from its shoulder at the point on the haft one arm's length away */
function cenGrip(A, u)
{
    const S = A.sh.position,
        w = CEN_O.clone().sub(S),
        uw = u.dot(w),
        t = -uw + Math.sqrt(Math.max(0, uw * uw - w.lengthSq() + CEN_AL * CEN_AL)),
        gp = CEN_O.clone().addScaledVector(u, t),
        d = gp.sub(S).normalize();
    A.sh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d);
    A.el.rotation.set(0, 0, 0)
}

function cenPose(c, dt)
{
    const b = c.b,
        sp = c.gait;
    c.ph += dt * (3 + sp * 5);
    for (const L of b.legs)
    {
        const off = (L.fr ? 0 : PI) + (L.up.position.x < 0 ? 0 : PI * .5),
            s = Math.sin(c.ph + off);
        L.up.rotation.x = s * .55 * Math.min(1, sp);
        L.kn.rotation.x = Math.max(0, -s) * .9 * Math.min(1, sp)
    }
    b.tail.rotation.x = Math.sin(c.ph * .7) * .2;
    b.root.position.set(c.x, terrH(c.x, c.z) + Math.abs(Math.sin(c.ph)) * .12 * Math.min(1, sp), c.z);
    b.root.rotation.y = c.a;
    /* the axe eases toward its target (fast during an active swing) */
    const k = Math.min(1, dt * (c.fast ? 30 : 7));
    c.ax.p += (c.axT.p - c.ax.p) * k;
    c.ax.t += (c.axT.t - c.ax.t) * k;
    const u = cenU(c.ax.p, c.ax.t);
    if (c.uPrev)
    {
        const mv = u.clone().sub(c.uPrev);
        mv.addScaledVector(u, -mv.dot(u));
        if (mv.lengthSq() > 1e-6) c.axE.copy(mv.normalize())
    }
    c.uPrev = u.clone();
    let e = c.axE.clone().addScaledVector(u, -c.axE.dot(u));
    if (e.lengthSq() < 1e-6) e.set(1, 0, 0).addScaledVector(u, -u.x);
    e.normalize();
    const zz = new THREE.Vector3().crossVectors(e, u);
    const ax = b.axe;
    if (ax)
    {
        ax.matrix.makeBasis(e, u, zz);
        ax.quaternion.setFromRotationMatrix(ax.matrix);
        ax.position.copy(CEN_O).addScaledVector(u, -.6)
    }
    for (const A of b.arms) cenGrip(A, u);
    if (!c.mv && !(c.st > 0))
    {
        b.rear.rotation.x *= .9;
        b.T.rotation.x *= .9
    }
}
/* the blade's middle, in the world */
function cenBlade(c)
{
    c.b.root.updateMatrixWorld(true);
    const v = new THREE.Vector3(1, 3.7, 0);
    c.b.axe.localToWorld(v);
    return v
}

function cenDanger(c)
{
    /* the active swing: blade (and the end of the haft) against Danny's body */
    const p = cenBlade(c),
        q = new THREE.Vector3(.1, 1.9, 0);
    c.b.axe.localToWorld(q);
    const dy = terrH(P.x, P.z) + (P.jy || 0) + 1;
    const near = (a, b) =>
    {
        for (let i = 0; i <= 4; i++)
        {
            const x = a.x + (b.x - a.x) * i / 4,
                y = a.y + (b.y - a.y) * i / 4,
                z = a.z + (b.z - a.z) * i / 4;
            if (Math.hypot(P.x - x, dy - y, P.z - z) < 1.45) return 1
        }
        return 0
    };
    const hit = near(c.bPrev || p, p) || near(q, p);
    c.bPrev = p;
    return hit
}

function cenGlint(c, on)
{
    const g = c.b.axe && c.b.axe.userData.glint;
    if (g)
    {
        g.material.opacity = on;
        g.scale.setScalar(1.2 + on * 1.4)
    }
}

function cenFace(c, dt, r)
{
    const ta = Math.atan2(P.x - c.x, P.z - c.z);
    let da = ta - c.a;
    while (da > PI) da -= TAU;
    while (da < -PI) da += TAU;
    c.a += Math.sign(da) * Math.min(Math.abs(da), dt * r)
}
/* the attacks: w = wind-up (seconds, before random delay), a = active, r = recovery; pose(c,phase,k) sets the axe and body for each phase */
const CENMV = {
    slam:
    {
        w: 1.05,
        dl: .6,
        a: .22,
        r: 1.35,
        dmg: .22,
        pose: (c, ph, k) =>
        {
            const b = c.b;
            if (ph === 'w')
            {
                c.axT = {
                    p: .15,
                    t: -.55 + 2.85 * Math.min(1, k * 1.4)
                };
                b.rear.rotation.x = -.18 * Math.min(1, k * 1.4);
                b.T.rotation.x = -.25 * Math.min(1, k * 1.4)
            }
            else if (ph === 'a')
            {
                c.axT = {
                    p: .1,
                    t: -.95
                };
                b.rear.rotation.x = .06;
                b.T.rotation.x = .35
            }
            else
            {
                c.axT = {
                    p: .1,
                    t: -.95 + .4 * k
                };
                b.T.rotation.x = .35 * (1 - k)
            }
        },
        land: c =>
        {
            const p = cenBlade(c);
            cenRing(p.x, p.z);
            sfx('bust');
            try
            {
                shake(.5)
            }
            catch (e)
            {}
            if (Math.hypot(P.x - p.x, P.z - p.z) < 2.4 && !c.hit)
            {
                c.hit = 1;
                cenHit(c, .16)
            }
        }
    },
    sweep:
    {
        w: .85,
        dl: .35,
        a: .32,
        r: .95,
        dmg: .16,
        next: .4,
        pose: (c, ph, k) =>
        {
            const b = c.b;
            if (ph === 'w')
            {
                c.axT = {
                    p: .5 + 1.55 * Math.min(1, k * 1.3),
                    t: -.5
                };
                b.T.rotation.y = .5 * Math.min(1, k * 1.3)
            }
            else if (ph === 'a')
            {
                c.axT = {
                    p: 2.05 - 4.1 * k,
                    t: -.9
                };
                b.T.rotation.y = .5 - 1.1 * k;
                b.T.rotation.x = .22
            }
            else
            {
                c.axT = {
                    p: -2.05 + 2.55 * k,
                    t: -.6
                };
                b.T.rotation.y = -.6 * (1 - k)
            }
        }
    },
    back:
    {
        w: .5,
        dl: .3,
        a: .32,
        r: 1.3,
        dmg: .16,
        pose: (c, ph, k) =>
        {
            const b = c.b;
            if (ph === 'w')
            {
                c.axT = {
                    p: -2.05,
                    t: -.35
                };
                b.T.rotation.y = -.6
            }
            else if (ph === 'a')
            {
                c.axT = {
                    p: -2.05 + 4.1 * k,
                    t: -.9
                };
                b.T.rotation.y = -.6 + 1.1 * k;
                b.T.rotation.x = .22
            }
            else
            {
                c.axT = {
                    p: 2.05 - 1.55 * k,
                    t: -.55
                };
                b.T.rotation.y = .5 * (1 - k)
            }
        }
    },
    spin:
    {
        w: 1.1,
        dl: .3,
        a: 1.15,
        r: 1.7,
        dmg: .14,
        multi: 1,
        pose: (c, ph, k, dt) =>
        {
            const b = c.b;
            if (ph === 'w')
            {
                c.axT = {
                    p: 1.9,
                    t: -.5
                };
                b.T.rotation.y = .6 * k;
                c.gait = .15
            }
            else if (ph === 'a')
            {
                c.axT = {
                    p: 1.35,
                    t: -.85
                };
                b.T.rotation.x = .2;
                c.a += dt * TAU * 1.9;
                c.gait = 1
            }
            else
            {
                c.axT = {
                    p: .5,
                    t: -.55
                };
                b.T.rotation.y = .6 * (1 - k);
                c.gait *= .9
            }
        }
    },
    stomp:
    {
        w: .85,
        dl: .25,
        a: .12,
        r: 1.1,
        pose: (c, ph, k) =>
        {
            const b = c.b;
            if (ph === 'w')
            {
                b.rear.rotation.x = -.75 * Math.sin(Math.min(1, k) * PI / 2);
                c.axT = {
                    p: .3,
                    t: .4
                }
            }
            else if (ph === 'a')
            {
                b.rear.rotation.x = .05
            }
            else
            {
                b.rear.rotation.x *= .9;
                c.axT = {
                    p: .5,
                    t: -.55
                }
            }
        },
        land: c =>
        {
            const fx = c.x + Math.sin(c.a) * 2.6,
                fz = c.z + Math.cos(c.a) * 2.6;
            sfx('bust');
            try
            {
                shake(.5)
            }
            catch (e)
            {}
            cenRing(fx, fz);
            if (Math.hypot(P.x - fx, P.z - fz) < 4.6 && !c.hit)
            {
                c.hit = 1;
                cenHit(c, .14)
            }
        }
    },
    charge:
    {
        w: .9,
        dl: .2,
        a: 1.4,
        r: 1.2,
        dmg: .18,
        body: 1,
        pose: (c, ph, k, dt) =>
        {
            const b = c.b;
            if (ph === 'w')
            {
                c.gait = .2;
                b.rear.rotation.x = -.12 * Math.sin(k * 30);
                c.axT = {
                    p: 1,
                    t: -.25
                }
            }
            else if (ph === 'a')
            {
                b.rear.rotation.x = 0;
                c.gait = 2;
                const s = 17 * dt;
                cenMove(c, Math.sin(c.a) * s, Math.cos(c.a) * s);
                if (rnd() < .7) dbPart(c.x, terrH(c.x, c.z) + .3, c.z,
                {
                    col: 0x9a8a74,
                    norm: 1,
                    op: .5,
                    s: .8,
                    life: .9,
                    v: [(rnd() - .5) * 2, 1, (rnd() - .5) * 2],
                    grow: 1.5
                })
            }
            else c.gait *= .9
        }
    },
    leap:
    {
        w: .8,
        dl: .2,
        a: .85,
        r: 1.4,
        dmg: .2,
        pose: (c, ph, k, dt) =>
        {
            const b = c.b;
            if (ph === 'w')
            {
                b.rear.rotation.x = .15;
                c.axT = {
                    p: .1,
                    t: 1.2 + 1.1 * k
                };
                c.lx = P.x;
                c.lz = P.z;
                c.l0 = [c.x, c.z]
            }
            else if (ph === 'a')
            {
                const [x0, z0] = c.l0, tx = c.lx - Math.sin(c.a) * 3.2, tz = c.lz - Math.cos(c.a) * 3.2;
                c.x = x0 + (tx - x0) * k;
                c.z = z0 + (tz - z0) * k;
                b.root.position.y = terrH(c.x, c.z) + Math.sin(k * PI) * 4.5;
                c.axT = k < .75 ?
                {
                    p: .1,
                    t: 2.3
                } :
                {
                    p: .1,
                    t: -.95
                };
                c.fast = k >= .75;
                b.rear.rotation.x = -.3 * Math.sin(k * PI)
            }
            else
            {
                c.axT = {
                    p: .1,
                    t: -.95 + .4 * k
                };
                b.rear.rotation.x *= .9
            }
        },
        land: c =>
        {
            const p = cenBlade(c);
            cenRing(p.x, p.z);
            sfx('bust');
            try
            {
                shake(.6)
            }
            catch (e)
            {}
            if (Math.hypot(P.x - p.x, P.z - p.z) < 2.6 && !c.hit)
            {
                c.hit = 1;
                cenHit(c, .2)
            }
        }
    }
};

function cenHit(c, f)
{
    const r = dbHurt(f, [c.x, c.z]);
    if (r)
    {
        const dx = P.x - c.x,
            dz = P.z - c.z,
            d = Math.hypot(dx, dz) || 1;
        P.vx = (P.vx || 0) + dx / d * 10;
        P.vz = (P.vz || 0) + dz / d * 10;
        P.jv = Math.max(P.jv || 0, 4);
        try
        {
            shake(.35)
        }
        catch (e)
        {}
    }
    return r
}

function cenPick(c, d)
{
    const half = c.hp < c.mhp * .5,
        L = [];
    if (d > 9) L.push('leap', 'charge', 'leap');
    else if (d > 6) L.push('charge', 'leap', 'slam');
    else
    {
        L.push('slam', 'sweep', 'sweep');
        if (d < 4.2) L.push('stomp');
        if (half) L.push('spin', 'spin')
    }
    const k = pick(L.filter(k => k !== c.last) || L);
    return k || 'slam'
}

function cenTick(dt)
{
    const c = EL.cen;
    if (!c) return;
    if (c.fight !== 1 || mode !== 'play')
    {
        c.gait *= .9;
        cenGlint(c, 0);
        cenPose(c, dt);
        return
    }
    if (c.burn > 0)
    {
        c.burn -= dt;
        if (rnd() < .5) dbFlame(c.x + (rnd() - .5) * 1.5, terrH(c.x, c.z) + 2 + rnd() * 2.5, c.z + (rnd() - .5) * 1.5, 1.1);
        if ((c.bt = (c.bt || 0) - dt) <= 0)
        {
            c.bt = .5;
            c.hp = Math.max(0, c.hp - 4)
        }
    }
    const dx = P.x - c.x,
        dz = P.z - c.z,
        d = Math.hypot(dx, dz),
        b = c.b;
    c.fast = 0;
    if (c.st > 0)
    {
        /* staggered: down on his front knees, the axe dragging */
        c.st -= dt;
        cenGlint(c, 0);
        c.gait *= .85;
        b.rear.rotation.x += ((c.stag ? .32 : 0) - b.rear.rotation.x) * Math.min(1, dt * 6);
        b.T.rotation.x += ((c.stag ? .4 : 0) - b.T.rotation.x) * Math.min(1, dt * 6);
        c.axT = {
            p: .4,
            t: -1.05
        };
        if (c.st <= 0)
        {
            c.stag = 0;
            c.cd = .6
        }
        cenPose(c, dt);
        return
    }
    if (!c.mv)
    {
        cenFace(c, dt, 2.2);
        const w = d > 7 ? 3 : d < 3.2 ? -1.4 : .4;
        cenMove(c, Math.sin(c.a) * w * dt, Math.cos(c.a) * w * dt);
        c.gait = Math.abs(w) / 3;
        c.axT = {
            p: .5,
            t: -.55 + Math.sin(c.ph * .3) * .06
        };
        b.T.rotation.y *= .9;
        cenGlint(c, 0);
        if ((c.cd -= dt) <= 0)
        {
            const k = c.next || cenPick(c, d);
            c.next = null;
            const M = CENMV[k];
            c.mv = {
                k,
                t: 0,
                w: M.w + rnd() * M.dl,
                M
            };
            c.last = k;
            c.hit = 0;
            c.bPrev = null;
            c.landed = 0
        }
        cenPose(c, dt);
        return
    }
    const m = c.mv,
        M = m.M;
    m.t += dt;
    const W = m.w,
        A = W + M.a,
        Rr = A + M.r;
    let ph, k;
    if (m.t < W)
    {
        ph = 'w';
        k = m.t / W
    }
    else if (m.t < A)
    {
        ph = 'a';
        k = (m.t - W) / M.a
    }
    else
    {
        ph = 'r';
        k = (m.t - A) / M.r
    }
    if (ph === 'w' && m.k !== 'leap') cenFace(c, dt, m.t < W * .75 ? 2.4 : .6); /* tracks Danny while winding, then commits */
    cenGlint(c, ph === 'w' && m.t > W - .32 ? Math.min(1, (m.t - (W - .32)) / .12) : ph === 'a' ? .6 : 0);
    if (ph === 'w' && m.t > W - .32 && !m.gl)
    {
        m.gl = 1;
        sfx('ui')
    }
    c.fast = ph === 'a';
    M.pose(c, ph, k, dt);
    cenPose(c, dt);
    if (ph === 'a')
    {
        if (M.body)
        {
            if (!c.hit && d < 2.6)
            {
                c.hit = 1;
                cenHit(c, M.dmg)
            }
        }
        else if (M.dmg && !M.land && (M.multi || !c.hit) && cenDanger(c))
        {
            if (!c.hitT || c.hitT <= 0)
            {
                c.hit = 1;
                c.hitT = .35;
                cenHit(c, M.dmg)
            }
        }
    }
    if (c.hitT > 0) c.hitT -= dt;
    if (ph !== 'w' && M.land && !m.landed && (ph === 'r' || k > .92))
    {
        m.landed = 1;
        M.land(c)
    }
    if (m.t >= Rr)
    {
        c.mv = null;
        if (M.next && rnd() < M.next && d < 7) c.next = 'back';
        c.cd = c.next ? .05 : .35 + rnd() * .5
    }
}

function cenEnd(c, cd)
{
    c.mv = null;
    c.cd = cd || 1
}

function cenRing(x, z)
{
    const y = terrH(x, z),
        r = new THREE.Mesh(new THREE.TorusGeometry(1, .18, 6, 30), new THREE.MeshStandardMaterial(
        {
            color: 0x6a5a48,
            roughness: 1,
            flatShading: true
        }));
    r.rotation.x = PI / 2;
    r.position.set(x, y + .1, z);
    dbAdd(r);
    for (let i = 0; i < 10; i++)
    {
        const a = i / 10 * TAU;
        dbRubble(new THREE.Vector3(x + Math.cos(a) * 1.5, y, z + Math.sin(a) * 1.5), .35)
    }
    dbFx(r, (f, dt) =>
    {
        r.scale.setScalar(1 + f.t * 9);
        r.material.opacity = 1;
        return f.t > .5
    })
}
/* the boss bar: reuses the dojo one with Ren's name */
function cenBar()
{
    const c = EL.cen;
    if (!c || c.fight !== 1)
    {
        if ($('dojoboss') && AM && AM.m.id === 'dojo2') dojoBossBar(0);
        return
    }
    dojoBossBar(1, c.hp / c.mhp, c.sub, 'REN · THE BEAST OF THE OPEN HAND')
}
/* knocked out by the centaur: back up, full health, the fight starts over */
function el2KO()
{
    const c = EL.cen,
        [x, z] = dojoAt();
    mtnGroup(1);
    dojoYard(1);
    goOut(x - .6, z - 2);
    S.hp = S.mhp;
    if (c)
    {
        c.hp = c.mhp;
        c.mv = null;
        c.next = null;
        c.st = 0;
        c.stag = 0;
        c.poise = 100;
        c.cd = 2.5;
        c.b.rear.rotation.x = 0;
        c.b.T.rotation.set(0, 0, 0);
        c.x = x;
        c.z = z + 5;
        c.b1 = c.b2 = c.b3 = 0;
        c.sub = 'The first student of the Open Hand'
    }
    toast('Back on your feet. The fight starts over.', 2600)
}

// ---------------------------------------------------------------- the scenes
function el2Ren(x, z, a)
{
    const n = c4Pup('townies', x, z, a, Object.assign(
    {
        tag: 'ren',
        int: null,
        name: 'Ren',
        title: 'First Student · The Open Hand',
        lvl: 30
    }, NINJAO));
    if (n)
    {
        dojoNinja(n);
        try
        {
            const h = n.g.P && n.g.P.hips;
            if (h)
            {
                const b = dojoBeltMesh(0x9a1018);
                h.add(b)
            }
        }
        catch (e)
        {}
    }
    return n
}
/* the plaza: he is back, and he is scared for Danny */
async function el2Intro(done)
{
    const [cx, cz] = dojoCamp(), cy = terrH(cx, cz);
    await c6Cine(async () =>
    {
        const s = dojoPup(1);
        s.x = cx + .8;
        s.z = cz - .2;
        s.pup.tx = s.x;
        s.pup.tz = s.z;
        c4PupPlace(s, 0);
        c4DanAt(cx + 1.25, cz + .85, Math.atan2(s.x - (cx + 1.25), s.z - (cz + .85)));
        s.pup.look = [P.x, P.z];
        c4Shot([cx + 3.6, cy + 1.7, cz + 2.6], [cx + .9, cy + 1.3, cz + .3]);
        await c8Lines([
            [DANNY, 'Sensei? You came back. Did you stop Ren?'],
            [s, 'No. Ren found the dojo before I did. Nine of my students. Nine.'],
            [s, 'And he has found out about you. The pledge I gave the belt to.'],
            [DANNY, 'Me? What did I do to him?'],
            [s, 'You got the belt he wanted. He is coming for you, Daniel-san. Soon. To kill you.'],
            [s, 'Fists will not stop what Ren has become. You must learn the elements before he finds you.'],
            [DANNY, 'The fire thing? Now?'],
            [s, 'Now. Up the mountain.']
        ]);
        await c4Fade(async () =>
        {
            S.dojoUp = 1;
            mtnGroup(1);
            dojoYard(1);
            const [x, z] = dojoAt();
            goOut(x - .4, z + 1.2);
            c4DanAt(x - .4, z + 1.2, PI);
            s.x = x + .6;
            s.z = z - .8;
            s.pup.tx = s.x;
            s.pup.tz = s.z;
            c4PupPlace(s, 0);
            s.pup.look = [P.x, P.z];
            C4.dan.look = [s.x, s.z];
            c4Shot([x + 3.4, terrH(x, z) + 1.8, z + 3.2], [x, terrH(x, z) + 1.3, z])
        });
        big('THE FOUR ELEMENTS', 3200, 1);
        await c4Wt(1.2);
        await c8Lines([
            [s, 'Fire. Water. Air. Earth. You do not make them. You open your hand, and they come.'],
            [s, 'One at a time. Watch, then do.']
        ])
    }, done,
    {
        after: () =>
        {
            dojoPup(0)
        }
    })
}
/* one element: he shows it on a target, Danny feels it come */
const EL2SAY = {
    fire: [
        ['Fire is anger with somewhere to go. Push it out through the palm.'],
        ['It is warm. My hands are warm.']
    ],
    water: [
        ['Water does not fight. It goes around, then it goes through.'],
        ['I feel like I need to pee.']
    ],
    air: [
        ['Air is the breath you hold. Let it go all at once.'],
        ['That was a whole hurricane out of one breath.']
    ],
    earth: [
        ['Earth is patience. Stamp once, and mean it.'],
        ['The mountain moved. Because I asked it to.']
    ]
};
async function el2Demo(k, done)
{
    const [x, z] = dojoAt(), y = terrH(x, z);
    await c6Cine(async () =>
    {
        const s = dojoPup(1);
        s.x = x + 1.4;
        s.z = z - 1.6;
        s.pup.tx = s.x;
        s.pup.tz = s.z;
        c4PupPlace(s, 0);
        c4DanAt(x - 1, z - 1.2, PI);
        const tx = x + .4,
            tz = z - 7.4,
            a = Math.atan2(tx - s.x, tz - s.z);
        s.pup.face = a;
        s.pup.look = null;
        C4.dan.look = [s.x, s.z];
        c4Shot([x - 2.6, y + 2.2, z + 2.2], [x + .6, y + 1.2, z - 4.5]);
        await c8Lines([
            [s, EL2SAY[k][0][0]]
        ]);
        s.pup.post = g =>
        {
            const q = g.P;
            if (q && q.aR)
            {
                q.aR.rotation.set(-1.5, 0, -.1);
                q.aL.rotation.set(-1.5, 0, .1);
                q.eR.rotation.set(0, 0, 0);
                q.eL.rotation.set(0, 0, 0)
            }
        };
        (
        {
            fire: elFire,
            water: elWater,
            air: elAir,
            earth: elEarth
        })[k](
        {
            x: s.x,
            z: s.z,
            y,
            a,
            tx,
            tz
        }, 0);
        await c4Wt(1.4);
        s.pup.post = null;
        S.elem = S.elem ||
        {};
        S.elem[k] = 1;
        sfx('lvl');
        el2Controls(k);
        big(ELN[k] + ' LEARNED', 1800, 1);
        C4.dan.post = g =>
        {
            const q = g.P;
            if (q && q.aR)
            {
                q.aR.rotation.set(-1.4, 0, -.2);
                q.aL.rotation.set(-1.4, 0, .2)
            }
        };
        for (let i = 0; i < 14; i++)
        {
            const h = new THREE.Vector3();
            try
            {
                PM.P.hR.getWorldPosition(h)
            }
            catch (e)
            {
                h.set(P.x, y + 1.2, P.z)
            }
            if (k === 'fire') dbFlame(h.x, h.y, h.z, .5);
            else dbPart(h.x, h.y, h.z,
            {
                col: parseInt(ELCOL[k].slice(1), 16),
                norm: 1,
                op: .8,
                s: .18,
                life: .6,
                v: [(rnd() - .5), 1.2, (rnd() - .5)]
            });
            await c4Wt(.07)
        }
        C4.dan.post = null;
        await c8Lines([
            [DANNY, EL2SAY[k][1][0]],
            [s, 'Three targets. Go.']
        ])
    }, done,
    {
        after: () =>
        {
            dojoPup(0)
        }
    })
}
/* Ren comes, and becomes the beast */
/* V498 mirrored: Ren lands on the open stone in front of the deck, not behind the gate sign */
async function el2RenCine(done)
{
    const [x, z] = dojoAt(), y = terrH(x, z);
    let r = null;
    await c6Cine(async () =>
    {
        elTgClear();
        const s = dojoPup(1);
        s.x = x + 3.4;
        s.z = z - 1.2;
        s.pup.tx = s.x;
        s.pup.tz = s.z;
        c4PupPlace(s, 0);
        c4DanAt(x - .2, z - 1.6, 0);
        c4Shot([x + .2, y + 1.8, z - 5], [x, y + 1.6, z + 3]);
        await c4Wt(.6);
        c1Sub('', 'The wind stops. Every bird on the mountain goes quiet at once.');
        await c4Wt(2.4);
        c1Sub(null);
        r = el2Ren(x, z + 5.5, 0);
        if (r)
        {
            r.pup.y = y + 16;
            r.pup.look = [P.x, P.z];
            c4Shot([x - 2.6, y + 2.4, z - 3], [x, y + 3, z + 5]);
            let t = 0;
            while (t < .8)
            {
                const k = t / .8;
                r.pup.y = y + 16 * (1 - k * k);
                r.pup.post = g =>
                {
                    g.rotation.x = k * TAU * 2
                };
                await c4Wt(.033);
                t += .033
            }
            r.pup.y = null;
            sfx('bust');
            try
            {
                shake(.4)
            }
            catch (e)
            {}
            dbRubble(new THREE.Vector3(x, y, z + 5.5), 1.2);
            r.pup.post = g =>
            {
                g.position.y -= .35;
                const q = g.P;
                if (q && q.lL)
                {
                    q.lL.rotation.set(-1.1, 0, .15);
                    q.kL.rotation.set(1.9, 0, 0);
                    q.kR.rotation.set(1.3, 0, 0)
                }
            };
            await c4Wt(.7);
            r.pup.post = null
        }
        s.pup.look = [x, z + 5.5];
        C4.dan.look = [x, z + 5.5];
        c4Shot([x + 1.6, y + 1.6, z - 3.2], [x - .4, y + 1.4, z + 4]);
        await c8Lines([
            [r || s, 'Sensei. You found a replacement. In a propeller hat.'],
            [s, 'Ren. It is not too late to stop.'],
            [r || s, 'It was too late when you gave him my belt.'],
            [r || s, 'You. Pledge. You and me, here, now. Nobody helps you. Not even him.']
        ]);
        await c8Lines([
            [r || s, 'Fight me.'],
            [DANNY, 'Fine. Let\'s go.'],
            [r || s, 'Good. I want you to see what the open hand really is.']
        ]); /* V514: Danny's answer is the reply button, said once */
        /* he changes: smoke, fire, and something enormous where he stood */
        c4Shot([x + 4.5, y + 2.2, z - 4.5], [x, y + 3, z + 5.5], .5);
        c1Sub('', 'Ren opens both hands. Black smoke pours out of the mask.');
        for (let i = 0; i < 50; i++)
        {
            dbPart(x + (rnd() - .5) * 1.5, y + .5 + rnd() * 2.5, z + 5.5 + (rnd() - .5) * 1.5,
            {
                col: 0x1a1418,
                norm: 1,
                op: .7,
                s: .8 + rnd() * .6,
                life: 1.4,
                v: [(rnd() - .5) * 2, 1.5 + rnd() * 2, (rnd() - .5) * 2],
                grow: 2.5
            });
            if (i % 3 == 0) dbFlame(x + (rnd() - .5) * 1.2, y + .4, z + 5.5 + (rnd() - .5) * 1.2, 1.4);
            await c4Wt(.04)
        }
        c4Off('ren');
        r = null;
        const c = cenMake(x, z + 5.5);
        c.a = Math.atan2(P.x - c.x, P.z - c.z); /* V509 facing Danny (the mirrored scene left him facing away) */
        cenPose(c, 0);
        c.b.root.scale.setScalar(.2);
        sfx('bust');
        try
        {
            shake(.7)
        }
        catch (e)
        {}
        for (let t = 0; t < 1.4; t += .033)
        {
            c.b.root.scale.setScalar(.2 + 1.3 * Math.min(1, t / 1.2));
            for (let j = 0; j < 2; j++) dbPart(x + (rnd() - .5) * 3, y + rnd() * 4, z + 5.5 + (rnd() - .5) * 3,
            {
                col: 0x1a1418,
                norm: 1,
                op: .6,
                s: 1.2,
                life: 1.2,
                v: [(rnd() - .5) * 3, 1, (rnd() - .5) * 3],
                grow: 2
            });
            cenPose(c, .033);
            await c4Wt(.033)
        }
        c1Sub(null);
        c4Shot([x - .5, y + 2.4, z - 6], [x, y + 4, z + 5.5], .6); /* he rears and lifts the axe over his head */
        for (let t = 0; t < 1.2; t += .033)
        {
            const q = Math.sin(Math.min(1, t / 1.2) * PI);
            c.b.rear.rotation.x = -.7 * q;
            c.axT = {
                p: .1,
                t: -.55 + 2.6 * q
            };
            cenPose(c, .033);
            await c4Wt(.033)
        }
        c.b.rear.rotation.x = 0;
        try
        {
            shake(.5)
        }
        catch (e)
        {}
        bossCard(
        {
            kicker: 'FIRST STUDENT OF THE OPEN HAND',
            name: 'REN',
            epithet: 'THE BEAST OF THE OPEN HAND',
            line: 'FISTS PASS THROUGH HIM · ONLY THE ELEMENTS HURT'
        }); /* V511 the card comes up and the fight starts under it */
    }, done,
    {
        after: () =>
        {
            c4Off('ren');
            const s = dojoPup(0);
            if (s)
            {
                s.x = x + 7;
                s.z = z - 3;
                DOJO.hide = 0
            }
        }
    })
}

function el2Title(a, b)
{
    bossCard(
    {
        name: a,
        epithet: b,
        ms: 2800
    })
}
/* the fusion: all four elements from both of them, one beam, a portal behind him, and purgatory */
async function el2Fusion(done)
{
    const [x, z] = dojoAt(), y = terrH(x, z), c = EL.cen;
    await c6Cine(async () =>
    {
        dojoBossBar(0);
        if (c)
        {
            c.x = x;
            c.z = z + 6
        } /* V498 the beast kneels at the front of the deck */
        const cx = c ? c.x : x,
            czz = c ? c.z : z + 6;
        if (c)
        {
            c.fight = 2;
            c.mv = null;
            c.st = 0;
            c.b.rear.rotation.x = .3;
            c.b.T.rotation.set(.35, 0, 0);
            c.axT = {
                p: .4,
                t: -1.1
            };
            cenPose(c, .1);
            c.a = Math.atan2(x - cx, z - 2 - czz)
        }
        const s = dojoPup(1),
            dx = x - .9,
            dz = z - 2.4,
            sx2 = x + .9;
        c4DanAt(dx, dz, Math.atan2(cx - dx, czz - dz));
        s.x = sx2;
        s.z = dz;
        s.pup.tx = s.x;
        s.pup.tz = s.z;
        c4PupPlace(s, 0);
        s.pup.face = Math.atan2(cx - sx2, czz - dz);
        s.pup.look = [cx, czz];
        C4.dan.look = [cx, czz];
        c4Shot([x + 4, y + 2, z - 6], [cx, y + 2.5, czz]);
        await c8Lines([
            [null, 'The beast goes down on its front knees. It is still breathing.', 2.6],
            [s, 'Now, Daniel-san. Together. All four. Open the hand all the way.'],
            [DANNY, 'Together. Got it.']
        ]);
        const pose = g =>
        {
            const q = g.P;
            if (q && q.aR)
            {
                q.aR.rotation.set(-1.5, 0, -.08);
                q.aL.rotation.set(-1.5, 0, .08);
                q.eR.rotation.set(0, 0, 0);
                q.eL.rotation.set(0, 0, 0)
            }
        };
        C4.dan.post = pose;
        s.pup.post = pose;
        /* the portal opens behind him */
        const pz = czz - (Math.cos(c ? c.a : 0)) * 3.6,
            px = cx - Math.sin(c ? c.a : 0) * 3.6,
            py = y + 3.2,
            por = new THREE.Group();
        por.position.set(px, py, pz);
        por.rotation.y = Math.atan2(x - px, z - pz);
        dbAdd(por);
        const disc = new THREE.Mesh(new THREE.CircleGeometry(2.6, 40), dbMat(0x12020e, .92));
        por.add(disc);
        for (let i = 0; i < 7; i++)
        {
            const t = new THREE.Mesh(new THREE.TorusGeometry(1.1 + i * .25, .06 + i * .012, 6, 40, PI * (1.1 + rnd() * .7)), dbMat(i % 2 ? 0x8a1a9a : 0xc0202a, .85, 1));
            t.userData.s = (i % 2 ? 1 : -1) * (2 + i * .6);
            t.rotation.z = rnd() * TAU;
            por.add(t)
        }
        const rim = new THREE.Mesh(new THREE.TorusGeometry(2.65, .16, 8, 48), dbMat(0xff4a3a, .9, 1));
        por.add(rim);
        por.scale.setScalar(.01);
        let open = 0,
            shut = 0;
        dbFx(por, (f, dt) =>
        {
            const k = shut ? Math.max(0, 1 - (f.t - shut) / .5) : Math.min(1, open ? (f.t - open) / .9 : 0);
            por.scale.setScalar(Math.max(.01, k));
            por.children.forEach(t =>
            {
                if (t.userData.s) t.rotation.z += t.userData.s * dt
            });
            disc.rotation.z += dt;
            if (k > .3 && rnd() < .8)
            {
                const a = rnd() * TAU;
                dbPart(px + Math.cos(a) * 3, py + Math.sin(a) * 3, pz,
                {
                    col: 0x9a2aa8,
                    norm: 1,
                    op: .8,
                    s: .25,
                    life: .5,
                    v: [-Math.cos(a) * 5, -Math.sin(a) * 5, 0]
                })
            }
            return shut && f.t - shut > .55
        });
        c4Shot([x - 3.8, y + 2.4, z - 5], [px, py, pz], .6);
        await c4Wt(.4);
        open = 1e9;
        {
            const f0 = DBF.fx.find(f => f.o === por);
            if (f0) open = f0.t
        }
        sfx('bust');
        try
        {
            shake(.4)
        }
        catch (e)
        {}
        await c4Wt(1.2);
        await c8Lines([
            [DANNY, 'Is that a... door?'],
            [s, 'Purgatory, Daniel-san. Where he chose to go. Now!']
        ]);
        /* four streams from four hands, braided into one beam */
        c4Shot([x + .2, y + 1.6, z - 4.6], [cx, y + 2.5, czz], .5);
        sfx('lvl');
        const hands = () =>
        {
            const a = new THREE.Vector3(),
                b = new THREE.Vector3();
            try
            {
                PM.P.hR.getWorldPosition(a)
            }
            catch (e)
            {
                a.set(dx, y + 1.3, dz)
            }
            try
            {
                s.g.P.hR.getWorldPosition(b)
            }
            catch (e)
            {
                b.set(sx2, y + 1.3, dz)
            }
            return [a, b]
        };
        const tgt = new THREE.Vector3(cx, y + 3.4, czz),
            core = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, 1, 10, 1, true), dbMat(0xfff6d8, .95, 1));
        core.rotation.order = 'YXZ';
        dbAdd(core);
        const cols = [0xff7a1a, 0x3aa0ff, 0xe8f2fa, 0xa08050];
        for (let t = 0; t < 2.6; t += .033)
        {
            const [a, b] = hands(), mid = a.clone().add(b).multiplyScalar(.5).add(new THREE.Vector3(0, .4, 0)), d = tgt.clone().sub(mid), L = d.length();
            core.position.copy(mid).addScaledVector(d, .5);
            core.rotation.y = Math.atan2(d.x, d.z);
            core.rotation.x = PI / 2 - Math.asin(Math.max(-1, Math.min(1, d.y / L)));
            core.scale.set(1 + Math.sin(t * 40) * .15, L * Math.min(1, t * 2), 1 + Math.sin(t * 37) * .15);
            for (let j = 0; j < 4; j++)
            {
                const u = rnd(),
                    src = j < 2 ? a : b,
                    p = src.clone().lerp(mid, Math.min(1, u * 3)).lerp(tgt, Math.max(0, u * 1.2 - .2)),
                    ang = t * 12 + j * PI / 2,
                    o = new THREE.Vector3(Math.cos(ang) * .35, Math.sin(ang) * .35, 0);
                p.add(o);
                if (j === 0) dbFlame(p.x, p.y, p.z, .6);
                else dbPart(p.x, p.y, p.z,
                {
                    col: cols[j],
                    norm: j === 2 ? 0 : 1,
                    op: .85,
                    s: .22,
                    life: .35,
                    v: [0, 0, 0]
                })
            }
            if (c && t > 1)
            {
                const k = Math.min(1, (t - 1) / 1.4);
                c.x = cx + (px - cx) * k * .85;
                c.z = czz + (pz - czz) * k * .85;
                c.b.root.scale.setScalar(1.5 * (1 - k * .7));
                c.b.root.rotation.z = Math.sin(t * 20) * .1 * k;
                cenPose(c, .033)
            }
            await c4Wt(.033)
        }
        core.parent && core.parent.remove(core);
        if (c) cenOff();
        sfx('bust');
        try
        {
            shake(.7)
        }
        catch (e)
        {}
        {
            const fl = new THREE.Sprite(new THREE.SpriteMaterial(
            {
                map: dbTex(),
                color: 0xffffff,
                transparent: true,
                depthWrite: false,
                blending: THREE.AdditiveBlending
            }));
            fl.position.set(px, py, pz);
            fl.scale.setScalar(2);
            dbAdd(fl);
            dbFx(fl, (f, dt) =>
            {
                fl.scale.setScalar(2 + f.t * 30);
                fl.material.opacity = 1 - f.t / .6;
                return f.t > .6
            })
        }
        {
            const f0 = DBF.fx.find(f => f.o === por);
            if (f0) shut = f0.t
        }
        C4.dan.post = null;
        s.pup.post = null;
        await c4Wt(1);
        el2Title('PURGATORY', 'REN IS GONE');
        await c4Wt(2.6);
        c4Shot([x + 2.8, y + 1.6, z - 4.6], [x, y + 1.3, z - 2.4], .8);
        s.pup.look = [P.x, P.z];
        C4.dan.look = [s.x, s.z];
        await c8Lines([
            [DANNY, 'Did we just send a guy to purgatory?'],
            [s, 'We sent him where he was already going. We only held the door.'],
            [s, 'That was the open hand, all the way. Fire, water, air, earth. They are yours now.'],
            [s, 'Use them only when you have to, Daniel-san. And never on a test you did not study for.'],
            [DANNY, 'No promises on that last one.']
        ])
    }, done,
    {
        after: () =>
        {
            cenOff();
            dojoPup(0);
            dojoBossBar(0)
        }
    })
}
const EL2M = [
{
    id: 'dojo2',
    ch: 7,
    side: 1,
    name: 'Side: The Open Hand, Part 2',
    at: DOJO_AT,
    pre: ['c7vincent', 'dojo'],
    steps: () =>
    {
        const [x, z] = dojoAt(), goal = () => !mtnNear() ? [DOJO_AT[0], DOJO_AT[1] - 1] : null; /* on the mountain: no beacon (it stood on Danny) */
        return [
            {
                t: 'cine',
                run: el2Intro
            },
            ...ELK.flatMap(k => [
            {
                t: 'cine',
                run: d => el2Demo(k, d)
            },
            {
                t: 'cond',
                lab: () => elLab(k),
                ok: () =>
                {
                    const d = EL.lesson === k && !EL.tg.some(t => t.k === k);
                    if (d) el2Controls(null);
                    return d
                },
                start: () =>
                {
                    elTargets(k);
                    el2Controls(k)
                },
                goal
            }]),
            {
                t: 'cine',
                run: el2RenCine
            },
            {
                t: 'cond',
                cenF: 1,
                lab: () => 'Defeat Ren with the elements · 1 fire · 2 water · 3 air · 4 earth',
                ok: () => !!(EL.cen && EL.cen.hp <= 0),
                start: () =>
                {
                    S.elem = {
                        fire: 1,
                        water: 1,
                        air: 1,
                        earth: 1
                    }; /* never an unwinnable fight */
                    const c = EL.cen || cenMake(x, z + 5.5);
                    c.a = Math.atan2(P.x - c.x, P.z - c.z);
                    c.fight = 1;
                    c.cd = 2
                },
                goal
            },
            {
                t: 'cine',
                run: el2Fusion
            }
        ]
    },
    fin: () =>
    {
        el2Controls(null);
        S.elemAll = 1;
        elTgClear();
        cenOff();
        dojoBossBar(0);
        rep('athletes', 10);
        big('SIDE STORY COMPLETE', 1800);
        toast('The four elements are yours in every fight: 1 fire, 2 water, 3 air, 4 earth (or the element buttons).', 8000);
        try
        {
            saveGame()
        }
        catch (e)
        {}
    },
    reset: () =>
    {
        el2Controls(null);
        elTgClear();
        cenOff();
        dojoBossBar(0);
        if (DOJO.n && DOJO.n.pup) dojoPup(0)
    }
}];
M.push(...EL2M);
