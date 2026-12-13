/* ================================================================ UC TOUR
   The campus with nobody in it: the world files build the map, and this file adds a first-person
   walker (keyboard + mouse, or touch), the sky and the day/night lighting (copied from the game's 24-planner-save-lighting-main-boot.js,
   trimmed to the outdoors), a time-of-day slider and the main loop. No story, people or gameplay. */
const _SUNO = new THREE.Color(0xff8c3a),
    _GLS = new THREE.Color(0xff7a32),
    _GLD = new THREE.Color(0xfff2d0),
    _GLM = new THREE.Color(0x6f86c8),
    C_HM = new THREE.Color(0xcfe3ff),
    C_DT = new THREE.Color(0x3f7fd0),
    C_DB = new THREE.Color(0xc4dcf0),
    C_NT = new THREE.Color(0x050916),
    C_NB = new THREE.Color(0x182242),
    C_SB = new THREE.Color(0xf09a5a),
    C_ST = new THREE.Color(0x3a4a8a),
    tc = new THREE.Color(),
    bc = new THREE.Color();
const sstep = (a, b, x) =>
{
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t)
};
let CLOUDS = null;

function mkClouds()
{
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const q = c.getContext('2d');
    for (let i = 0; i < 14; i++)
    {
        const x = 40 + rnd() * 176,
            y = 58 + (rnd() - .5) * 36 * (1 - Math.abs(x - 128) / 140),
            r = 22 + rnd() * 26;
        const g = q.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(255,255,255,.95)');
        g.addColorStop(.6, 'rgba(255,255,255,.55)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        q.fillStyle = g;
        q.beginPath();
        q.arc(x, y, r, 0, TAU);
        q.fill()
    }
    const tex = new THREE.CanvasTexture(c);
    CLOUDS = [];
    for (let i = 0; i < 16; i++)
    {
        const m = new THREE.Sprite(new THREE.SpriteMaterial(
        {
            map: tex,
            transparent: true,
            depthWrite: false,
            fog: false,
            opacity: .85
        }));
        const s = 50 + rnd() * 50;
        m.scale.set(s, s * .45, 1);
        m.renderOrder = -1;
        sc.add(m);
        const a = rnd() * TAU,
            r = 80 + rnd() * 140;
        CLOUDS.push(
        {
            m,
            ox: Math.cos(a) * r,
            oz: Math.sin(a) * r,
            y: 48 + rnd() * 30,
            sp: .8 + rnd() * 1.2
        })
    }
}
const _cc = new THREE.Color(),
    _cn = new THREE.Color(0x2a3248),
    _cd = new THREE.Color(0xffb88a),
    _cw = new THREE.Color(0xffffff);

function cloudTick(dt)
{
    if (!CLOUDS) mkClouds();
    const day = 1 - NIGHT;
    _cc.copy(_cn).lerp(_cd, clamp(day * 1.6, 0, 1)).lerp(_cw, clamp(day * 1.4 - .4, 0, 1));
    for (const c of CLOUDS)
    {
        c.ox += c.sp * dt * 1.4;
        c.oz += c.sp * dt * .35;
        if (c.ox > 240) c.ox -= 480;
        if (c.oz > 240) c.oz -= 480;
        c.m.position.set(cam.position.x + c.ox, c.y, cam.position.z + c.oz);
        c.m.material.color.copy(_cc);
        c.m.material.opacity = .45 + .4 * day
    }
}
/* the game's lighting(), outdoors only */
function lighting()
{
    const a = (S.gt - 6) / 24 * TAU,
        el = Math.sin(a),
        day = sstep(-.36, .4, el),
        dusk = sstep(.36, 0, Math.abs(el - .03));
    NIGHT = 1 - day;
    tc.copy(C_NT).lerp(C_DT, day).lerp(C_ST, dusk * .5);
    bc.copy(C_NB).lerp(C_DB, day).lerp(C_SB, dusk * .75);
    skyU.top.value.copy(tc);
    skyU.bot.value.copy(bc);
    sc.fog.color.copy(bc);
    sc.fog.near = lerp(35, 80, day);
    sc.fog.far = lerp(130, 220, day);
    const sdx = Math.cos(a),
        sdy = el,
        moon = el < 0,
        sunK = sstep(-.02, .16, el),
        moonK = sstep(.02, -.18, el);
    const dir = moon ? V3(-sdx * .7, -sdy + .25, -.4).normalize() : V3(sdx * .8, Math.max(.12, sdy), .45).normalize();
    sun.position.set(P.x + dir.x * 100, dir.y * 100, P.z + dir.z * 100);
    sun.target.position.set(P.x, 0, P.z);
    sun.intensity = moon ? .32 * moonK : (.25 + 1.2 * day) * sunK;
    if (moon) sun.color.setHex(0x9fb4ff);
    else sun.color.setHex(0xfff0d8).lerp(_SUNO, clamp(dusk * 1.3, 0, 1));
    if (skyU.sunDir)
    {
        const sd = moon ? skyU.sunDir.value.set(-sdx, -sdy, -.44) : skyU.sunDir.value.set(sdx, sdy, .44);
        sd.normalize();
        skyU.glowK.value = moon ? .06 * moonK : clamp(dusk * 1.05 + .18 * day, 0, 1.1);
        skyU.glow.value.copy(moon ? _GLM : _GLD).lerp(_GLS, moon ? 0 : dusk)
    }
    hemi.intensity = GFX === 'enhanced' ? (.32 + .34 * day) : .18 + .56 * day;
    hemi.color.copy(tc).lerp(C_HM, .5);
    hemi.groundColor.setRGB(lerp(lerp(.1, .5, day), .58, dusk * .5), lerp(lerp(.125, .38, day), .32, dusk * .5), lerp(lerp(.19, .24, day), .3, dusk * .5));
    if (typeof CHR_RIM !== 'undefined')
    {
        const k = dusk * .6;
        CHR_RIM.value = .1 + .24 * day;
        CHR_RIMS.value = .42 + .55 * NIGHT;
        CHR_RIMC.value.setRGB(lerp(lerp(.22, .5, day), 1, k), lerp(lerp(.44, .68, day), .5, k), lerp(lerp(1.25, .95, day), .55, k));
        CHR_BNC.value.setRGB(.01 + .09 * day, .013 + .055 * day, .03 + .005 * day);
        CHR_SKY.value.setRGB(.012 + .035 * day, .02 + .05 * day, .04 + .075 * day)
    }
    sunDisc.position.set(cam.position.x + sdx * 250, cam.position.y + sdy * 250, cam.position.z + 110);
    moonDisc.position.set(cam.position.x - sdx * 250, cam.position.y - sdy * 250, cam.position.z - 110);
    sunDisc.visible = el > -.1;
    {
        const lo = clamp(1 - el / .3, 0, 1);
        sunDisc.scale.setScalar(1 + lo * .45);
        sunDisc.material.color.setHex(0xfff3c8).lerp(_SUNO, lo * .85)
    }
    moonDisc.visible = el < .12;
    if (stars)
    {
        stars.position.copy(cam.position);
        stars.material.opacity = clamp(NIGHT * 1.7 - .75, 0, 1)
    }
    sky.position.copy(cam.position);
    sky.visible = true;
    const em = clamp(NIGHT * 1.15 - .1, 0, 1);
    for (const m of FMLIST) m.emissiveIntensity = em * (GFX === 'enhanced' ? 1.25 : .9);
    if (typeof bulbs !== 'undefined' && bulbs) bulbs.material.color.setHex(em > .2 ? 0xfff0b8 : 0xd8d4c8);
    plamp.intensity = em * 1.1;
    plamp.visible = GFX === 'enhanced' || em > .25;
    try
    {
        nightTick(1 / 60, em)
    }
    catch (e)
    {}
    plamp.position.set(P.x, P.y + 3.2, P.z);
    sun.shadow.normalBias = SHB[1];
    {
        const c = sun.shadow.camera;
        if (c.far !== 220 || c.near !== 1)
        {
            c.near = 1;
            c.far = 220;
            c.updateProjectionMatrix();
            R.shadowMap.needsUpdate = true
        }
        sun.shadow.bias = SHB[0]
    }
    {
        /* snap the shadow camera to its texel grid so shadows don't crawl as you walk (as in the game) */
        const E = sun.shadow.camera.right,
            tx = 2 * E / sun.shadow.mapSize.x,
            dx = sun.position.x - sun.target.position.x,
            dy = sun.position.y - sun.target.position.y,
            dz = sun.position.z - sun.target.position.z,
            dl = Math.hypot(dx, dy, dz) || 1,
            fx = dx / dl,
            fy = dy / dl,
            fz = dz / dl;
        let rx = fz,
            rz = -fx;
        const rl = Math.hypot(rx, rz) || 1;
        rx /= rl;
        rz /= rl;
        const ux = fy * rz,
            uy = fz * rx - fx * rz,
            uz = -fy * rx;
        const T = sun.target.position,
            pr = T.x * rx + T.z * rz,
            pu = T.x * ux + T.y * uy + T.z * uz,
            sr = pr - Math.round(pr / tx) * tx,
            su = pu - Math.round(pu / tx) * tx;
        const pf = T.x * fx + T.y * fy + T.z * fz,
            sf = pf - Math.round(pf / .5) * .5;
        const ox = -(sr * rx + su * ux + sf * fx),
            oy = -(su * uy + sf * fy),
            oz = -(sr * rz + su * uz + sf * fz);
        T.x += ox;
        T.y += oy;
        T.z += oz;
        sun.position.x += ox;
        sun.position.y += oy;
        sun.position.z += oz
    }
}
// ---------------------------------------------------------------- first-person walker
const FP = {
    eye: 1.62,
    walk: 4.4,
    run: 8.5,
    fly: 0,
    lock: 0,
    touch: 0,
    mx: 0,
    mz: 0,
    lookDX: 0,
    lookDY: 0
};

function fpGround()
{
    const dy = deckHere();
    if (dy != null) return dy;
    return onDock(P.x, P.z) ? .5 : terrH(P.x, P.z)
}

function fpMove(dt)
{
    /* look */
    yaw -= FP.lookDX * .0022;
    pitch = clamp(pitch - FP.lookDY * .0022, -1.45, 1.45);
    FP.lookDX = FP.lookDY = 0;
    /* wish direction */
    let ix = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0) + FP.mx,
        iz = (K.KeyW || K.ArrowUp ? 1 : 0) - (K.KeyS || K.ArrowDown ? 1 : 0) + FP.mz;
    const il = Math.hypot(ix, iz);
    if (il > 1)
    {
        ix /= il;
        iz /= il
    }
    const fx = -Math.sin(yaw),
        fz = -Math.cos(yaw),
        rx = -fz,
        rz = fx,
        run = K.ShiftLeft || K.ShiftRight || il > .92 && FP.touch,
        sp = FP.fly ? (run ? 30 : 12) : run ? FP.run : FP.walk;
    let tx = (fx * iz + rx * ix) * sp,
        tz = (fz * iz + rz * ix) * sp;
    if (FP.fly)
    {
        /* flying is no longer noclip: walls stop you until you're above the roof, and you can land on roofs */
        const cp = Math.cos(pitch),
            nx = P.x + (fx * iz * cp + rx * ix) * sp * dt,
            nz = P.z + (fz * iz * cp + rz * ix) * sp * dt;
        P.y += (Math.sin(pitch) * iz * sp + ((K.Space ? 1 : 0) - (K.KeyC || K.ControlLeft ? 1 : 0)) * sp) * dt;
        if (flyOK(nx, P.z)) P.x = nx;
        if (flyOK(P.x, nz)) P.z = nz;
        P.y = Math.max(P.y, flyFloor(P.x, P.z) + .3);
        P.dk = null;
        return
    }
    if (P.roof)
    {
        roofMove(dt, tx, tz);
        return
    }
    const k = Math.min(1, 12 * dt);
    P.vx += (tx - P.vx) * k;
    P.vz += (tz - P.vz) * k;
    const r = .32;
    FH = P.sup + P.jy;
    if (P.dk == null && !mvOK(P.x, P.z, r))
    {
        /* standing inside something (spawned on a wall corner, or after flying): ease out to the nearest clear spot */
        for (const d of [.15, .3, .5, .8, 1.2, 1.8, 2.6, 4])
        {
            let ok = 0;
            for (let a = 0; a < 16; a++)
            {
                const an = a / 16 * TAU,
                    x = P.x + Math.cos(an) * d,
                    z = P.z + Math.sin(an) * d;
                if (mvOK(x, z, r))
                {
                    P.x = x;
                    P.z = z;
                    ok = 1;
                    break
                }
            }
            if (ok) break
        }
    }
    const ivx = P.vx,
        ivz = P.vz,
        ox = P.x,
        oz = P.z;
    if (mvOK(P.x + P.vx * dt, P.z, r)) P.x += P.vx * dt;
    else P.vx = 0;
    if (mvOK(P.x, P.z + P.vz * dt, r)) P.z += P.vz * dt;
    else P.vz = 0;
    {
        /* slide round corners and posts instead of sticking (the game's V113 glide) */
        const want = Math.hypot(ivx, ivz) * dt,
            got = Math.hypot(P.x - ox, P.z - oz);
        if (P.dk == null && want > .004 && got < want * .5 && P.jy <= 0)
        {
            const rem = want - got,
                gs = P.gs || 1,
                L = Math.hypot(ivx, ivz);
            for (const an of [.45 * gs, -.45 * gs, .9 * gs, -.9 * gs, 1.35 * gs, -1.35 * gs])
            {
                const c = Math.cos(an),
                    sn = Math.sin(an),
                    dx = (ivx * c - ivz * sn) / L,
                    dz = (ivx * sn + ivz * c) / L,
                    st = rem * Math.max(.55, Math.cos(an));
                if (mvOK(P.x + dx * st, P.z + dz * st, r))
                {
                    P.x += dx * st;
                    P.z += dz * st;
                    P.gs = an > 0 ? 1 : -1;
                    break
                }
            }
        }
    }
    FH = -1;
    /* standing on low objects (benches, ledges), jumping and falling, as in the game */
    if (P.dk == null)
    {
        const ns = supTop(P.x, P.z);
        if (ns !== P.sup)
        {
            const H = P.sup + P.jy;
            if (ns < P.sup)
            {
                P.jy = H - ns;
                P.sup = ns
            }
            else if (H >= ns - .13)
            {
                P.jy = Math.max(0, H - ns);
                P.sup = ns
            }
        }
    }
    else P.sup = 0;
    if (FP.jump && P.jy <= 0)
    {
        P.jv = 6.2;
        P.jy = .001
    }
    FP.jump = 0;
    if (P.jy > 0 || P.jv !== 0)
    {
        P.jv -= 19 * dt;
        P.jy += P.jv * dt;
        if (P.jy <= 0)
        {
            P.jy = 0;
            P.jv = 0
        }
    }
    const spd = Math.hypot(P.vx, P.vz);
    if (spd > .5 && P.jy <= 0) FP.bob += dt * spd * 1.9;
    P.y = fpGround() + P.sup + P.jy
}
FP.bob = 0;
FP.ey = null;

/* walking on a roof: you can step up a little (ledges, parapets under 0.6 m), walk off an edge and fall to whatever is below, and jump;
   once you're back down at street level the normal walker takes over */
function roofMove(dt, tx, tz)
{
    const k = Math.min(1, 12 * dt);
    P.vx += (tx - P.vx) * k;
    P.vz += (tz - P.vz) * k;
    const nx = P.x + P.vx * dt,
        nz = P.z + P.vz * dt,
        ok = (x, z) => x > 1 && z > 1 && x < WW - 1 && z < OD - 1 && flyFloor(x, z) <= P.y + .6;
    if (ok(nx, P.z)) P.x = nx;
    else P.vx = 0;
    if (ok(P.x, nz)) P.z = nz;
    else P.vz = 0;
    const gy = flyFloor(P.x, P.z);
    if (FP.jump && P.y <= gy + .02)
    {
        P.jv = 6.2;
        P.y = gy + .01
    }
    FP.jump = 0;
    if (P.y > gy + .02 || P.jv > 0)
    {
        P.jv -= 19 * dt;
        P.y += P.jv * dt;
        if (P.y <= gy)
        {
            P.y = gy;
            P.jv = 0
        }
    }
    else
    {
        P.y = gy;
        P.jv = 0
    }
    const spd = Math.hypot(P.vx, P.vz);
    if (spd > .5 && P.y <= gy + .02) FP.bob += dt * spd * 1.9;
    /* back at street level and standing somewhere open */
    if (gy - terrH(P.x, P.z) < .5 && P.y <= gy + .02 && mvOK(P.x, P.z, .32))
    {
        P.roof = 0;
        P.jy = 0;
        P.sup = 0;
        P.y = fpGround()
    }
}
/* what's under a point while flying: the ground, or the top of whatever stands there (buildings, walls, the stadium) */
function flyFloor(x, z)
{
    let top = 0;
    for (const [dx, dz] of [
            [0, 0],
            [-.4, -.4],
            [.4, -.4],
            [-.4, .4],
            [.4, .4]
        ])
    {
        const k = cidx(x + dx, z + dz);
        if (k < 0) return 999;
        if (WG[k] === 1 && HG[k] > top) top = HG[k]
    }
    return terrH(x, z) + top
}

function flyOK(x, z)
{
    if (x < 1 || z < 1 || x > WW - 1 || z > OD - 1) return false;
    if (P.y < flyFloor(x, z) + .1) return false;
    /* tree trunks, posts and lamps only matter down low */
    return P.y - terrH(x, z) > 3 || CIRC_OFF || !circHit(x, z, .3)
}

function fpCam(dt)
{
    /* smooth the eye height over steps and stairs, a little head bob when walking */
    const ty = P.y + FP.eye;
    FP.ey = FP.ey == null || FP.fly ? ty : FP.ey + (ty - FP.ey) * Math.min(1, (ty < FP.ey ? 14 : 10) * dt);
    const b = FP.fly ? 0 : Math.sin(FP.bob * 2) * .035 * Math.min(1, Math.hypot(P.vx, P.vz) / 4);
    cam.position.set(P.x, (FP.fly ? ty : FP.ey) + b, P.z);
    cam.rotation.order = 'YXZ';
    cam.rotation.set(pitch, yaw, 0);
    cam.updateMatrixWorld()
}
// ---------------------------------------------------------------- input
function fpInput()
{
    const gl = R.domElement,
        st = $('start');
    addEventListener('keydown', e =>
    {
        K[e.code] = 1;
        if (e.code === 'Space')
        {
            FP.jump = 1;
            e.preventDefault()
        }
        if (e.code === 'KeyF' && !e.repeat)
        {
            FP.fly = !FP.fly;
            FP.ey = null;
            if (!FP.fly)
            {
                /* landing while over a building keeps you on its roof */
                const top = flyFloor(P.x, P.z);
                if (top - terrH(P.x, P.z) > 1.2)
                {
                    P.roof = 1;
                    P.jy = 0;
                    P.jv = 0;
                    P.vx = P.vz = 0
                }
                else
                {
                    P.roof = 0;
                    P.y = fpGround()
                }
            }
            else P.roof = 0
        }
    });
    addEventListener('keyup', e =>
    {
        K[e.code] = 0
    });
    addEventListener('blur', () =>
    {
        K = {}
    });
    const lockOn = () => document.pointerLockElement === gl;
    st.onclick = () =>
    {
        if (FP.touch)
        {
            st.hidden = true;
            return
        }
        try
        {
            const p = gl.requestPointerLock();
            if (p && p.catch) p.catch(() => {})
        }
        catch (e)
        {}
    };
    document.addEventListener('pointerlockchange', () =>
    {
        FP.lock = lockOn() ? 1 : 0;
        st.hidden = !!FP.lock;
        if (!FP.lock) K = {}
    });
    addEventListener('mousemove', e =>
    {
        if (!FP.lock) return;
        FP.lookDX += e.movementX || 0;
        FP.lookDY += e.movementY || 0
    });
    /* touch: drag on the left to walk (a stick appears under the thumb), drag on the right to look, double-tap on the right to jump */
    if (matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window)
    {
        FP.touch = 1;
        document.body.classList.add('touch');
        $('start').querySelector('.go').textContent = 'Tap to walk';
        $('start').querySelector('.keys').innerHTML = '<span><kbd>Left side</kbd></span><span>Drag to walk (push far to run)</span><span><kbd>Right side</kbd></span><span>Drag to look around</span><span><kbd>Double-tap</kbd></span><span>Jump</span>';
        const L = $('touchL'),
            Rr = $('touchR'),
            stick = $('stick'),
            knob = stick.firstChild;
        let lid = null,
            lx = 0,
            ly = 0,
            rid = null,
            rx = 0,
            ry = 0,
            lastTap = 0;
        L.addEventListener('touchstart', e =>
        {
            const t = e.changedTouches[0];
            lid = t.identifier;
            lx = t.clientX;
            ly = t.clientY;
            stick.style.left = lx + 'px';
            stick.style.top = ly + 'px';
            stick.style.display = 'block';
            e.preventDefault()
        },
        {
            passive: false
        });
        L.addEventListener('touchmove', e =>
        {
            for (const t of e.changedTouches)
                if (t.identifier === lid)
                {
                    let dx = (t.clientX - lx) / 50,
                        dy = (t.clientY - ly) / 50;
                    const l = Math.hypot(dx, dy);
                    if (l > 1)
                    {
                        dx /= l;
                        dy /= l
                    }
                    FP.mx = dx;
                    FP.mz = -dy;
                    knob.style.transform = 'translate(' + dx * 32 + 'px,' + dy * 32 + 'px)'
                }
            e.preventDefault()
        },
        {
            passive: false
        });
        const lend = e =>
        {
            for (const t of e.changedTouches)
                if (t.identifier === lid)
                {
                    lid = null;
                    FP.mx = FP.mz = 0;
                    stick.style.display = 'none';
                    knob.style.transform = ''
                }
        };
        L.addEventListener('touchend', lend);
        L.addEventListener('touchcancel', lend);
        Rr.addEventListener('touchstart', e =>
        {
            const t = e.changedTouches[0];
            rid = t.identifier;
            rx = t.clientX;
            ry = t.clientY;
            const now = performance.now();
            if (now - lastTap < 300) FP.jump = 1;
            lastTap = now;
            e.preventDefault()
        },
        {
            passive: false
        });
        Rr.addEventListener('touchmove', e =>
        {
            for (const t of e.changedTouches)
                if (t.identifier === rid)
                {
                    FP.lookDX += (t.clientX - rx) * 1.6;
                    FP.lookDY += (t.clientY - ry) * 1.6;
                    rx = t.clientX;
                    ry = t.clientY
                }
            e.preventDefault()
        },
        {
            passive: false
        });
        Rr.addEventListener('touchend', () =>
        {
            rid = null
        })
    }
    const tod = $('tod'),
        tv = $('todv'),
        show = () =>
        {
            tv.textContent = fmtT(S.gt)
        };
    tod.oninput = () =>
    {
        S.gt = +tod.value;
        show()
    };
    tod.onkeydown = e => e.stopPropagation();
    show()
}
/* the name of the building you're closest to (within 25 m), shown under the time slider */
function fpWhere()
{
    let best = null,
        bd = 25;
    for (const b of B)
    {
        if (!b.name) continue;
        const dx = Math.max(b.x0 - P.x, 0, P.x - b.x1),
            dz = Math.max(b.z0 - P.z, 0, P.z - b.z1),
            d = Math.hypot(dx, dz);
        if (d < bd)
        {
            bd = d;
            best = b
        }
    }
    $('where').textContent = best ? (bd < 1 ? 'At ' : 'Near ') + best.name : ''
}
/* the compass strip at the top of the screen (the game's, from 21d-chapter1.js) */
const CMP = {
        q: null,
        h: 1e9
    },
    CMPL = {
        0: 'N',
        45: 'NE',
        90: 'E',
        135: 'SE',
        180: 'S',
        225: 'SW',
        270: 'W',
        315: 'NW'
    };

function compassTick()
{
    const q = CMP.q || (CMP.q = $('cmpc').getContext('2d')),
        e = cam.matrixWorld.elements,
        h = (((Math.atan2(-e[8], e[10]) * 180 / PI) % 360) + 360) % 360,
        dd = Math.abs(h - CMP.h);
    if (CMP.h <= 360 && Math.min(dd, 360 - dd) < .05) return;
    CMP.h = h;
    const W = 560,
        H = 34,
        PPD = W / 110,
        ctr = W / 2;
    q.clearRect(0, 0, W, H);
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    for (let a = Math.ceil((h - 58) / 5) * 5; a <= h + 58; a += 5)
    {
        const x = ctr + (a - h) * PPD,
            n = ((a % 360) + 360) % 360,
            l = CMPL[n];
        if (l)
        {
            q.font = (l.length === 1 ? '700 17px' : '700 12px') + ' Graduate,Georgia';
            q.fillStyle = l === 'N' ? '#e2b64c' : '#f2e6c8';
            q.shadowColor = 'rgba(0,0,0,.8)';
            q.shadowBlur = 3;
            q.fillText(l, x, 13);
            q.shadowBlur = 0;
            q.fillRect(x - .75, 26, 1.5, 7)
        }
        else
        {
            q.fillStyle = n % 15 === 0 ? 'rgba(242,230,200,.85)' : 'rgba(242,230,200,.45)';
            q.fillRect(x - .5, n % 15 === 0 ? 24 : 28, 1, n % 15 === 0 ? 9 : 5)
        }
    }
    q.fillStyle = '#e2b64c';
    q.beginPath();
    q.moveTo(ctr - 5, 0);
    q.lineTo(ctr + 5, 0);
    q.lineTo(ctr, 6);
    q.closePath();
    q.fill()
}

// ---------------------------------------------------------------- boot + main loop
async function campusBoot()
{
    try
    {
        await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))])
    }
    catch (e)
    {}
    buildWorld();
    optimizeScene();
    const q = new URLSearchParams(location.search),
        at = (q.get('at') || '').split(',').map(Number);
    if (at.length >= 2 && at.every(isFinite))
    {
        P.x = at[0];
        P.z = at[1];
        if (at.length > 2) yaw = at[2]
    }
    else
    {
        P.x = CAMPUS_START[0];
        P.z = CAMPUS_START[1];
        yaw = CAMPUS_START[2]
    }
    if (q.has('t')) S.gt = clamp(+q.get('t') || 13.5, 0, 24);
    $('tod').value = S.gt;
    tmInit();
    P.dk = null;
    P.y = fpGround();
    fpInput();
    /* the canvas was sized for the window at load: follow the window (as the game does) */
    const fit = () =>
    {
        R.setSize(innerWidth, innerHeight);
        cam.aspect = innerWidth / innerHeight;
        cam.updateProjectionMatrix()
    };
    addEventListener('resize', fit);
    if (window.visualViewport) visualViewport.addEventListener('resize', fit);
    fit();
    mode = 'play';
    $('loading').hidden = true;
    $('start').hidden = false;
    let last = NOW(),
        fN = 0,
        fT = 0,
        wT = 0;
    (function tick()
    {
        requestAnimationFrame(tick);
        const t = NOW(),
            rdt = t - last,
            dt = Math.min(.05, rdt);
        last = t;
        fN++;
        fT += rdt;
        if (fT >= .5)
        {
            $('fps').textContent = Math.round(fN / fT) + ' FPS';
            fN = 0;
            fT = 0
        }
        campusStep(dt);
        if (TMV.on) return;
        if ((wT -= dt) <= 0)
        {
            wT = .5;
            fpWhere()
        }
        if (TMV.on) return; /* the map covers the screen: no 3D while it's open */
        try
        {
            compassTick()
        }
        catch (e)
        {}
        renderFrame()
    })()
}
const CAMPUS_START = [73, 100, PI];

function campusStep(dt)
{
    TT += dt;
    fpMove(dt);
    fpCam(dt);
    try
    {
        envUpdate()
    }
    catch (e)
    {}
    lighting();
    cloudTick(dt)
}
campusBoot().catch(e =>
{
    console.error(e);
    $('loading').textContent = 'Could not build the campus: ' + e.message
});
