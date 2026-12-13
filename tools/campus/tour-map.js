/* ================================================================ UC Tour: the campus map
   M (or the Map button) opens the map: the campus drawn the way the game draws its map (prerenderMap, MAPLBL and the building notes BLDINFO
   are exported from the game's map files into map-game.js), with the street and district names, a you-are-here arrow, buildings that light up
   under the pointer, and a card for each building (what it is, what's inside, how tall) with a button that walks you there.
   Drag to pan, scroll or pinch to zoom, click or tap a building for its card. */
const TMV = {
    on: 0,
    k: 1,
    ox: 0,
    oz: 0,
    sel: null,
    hov: null,
    list: null
};
const tmEsc = s => String(s).replace(/[&<>"]/g, c => (
{
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
})[c]);
const TM_GREEK = /Fraternit|Sorority|Theta|Kappa|Sigma|Alpha|Delta|Omega|Phi|Chi|Triangle|Beta|Gamma|Lambda|Upsilon|Zeta|Tau|Psi|Rho|Epsilon|Mu$/;
/* the tour's own notes, over the game's */
const TM_INFO = {
    'Hughes High School': ['Hughes STEM High School', 'High School · Cincinnati Public Schools', 'Hughes STEM High School, a Cincinnati public high school beside campus on Clifton Avenue, in a 1910 Tudor Gothic building: dark red-brown brick, cream terracotta trim and a 145-foot tower with domed turrets and gargoyles.'],
    'Boathouse': [null, 'Boathouse', 'The boathouse down by the lake.'],
    'Campus Recreation Center': [null, 'Recreation & Gym', 'The CRC: gym, pools, climbing wall and dining.'],
    'Tangeman University Center': [null, 'Student Union', 'TUC: food court, bookstore and student offices under the clock tower.'],
    'Steger Student Life Center': [null, 'Student Life', 'Student organizations and meeting rooms along MainStreet.'],
    'Van Wormer Hall': [null, 'Administration', 'Some of the university\'s oldest offices, under the dome.']
};

function tmList()
{
    if (TMV.list) return TMV.list;
    const L = [],
        seen = new Set();
    const add = (name, poly, t, h) =>
    {
        if (!name || seen.has(name) || TM_GREEK.test(name)) return;
        seen.add(name);
        const bb = bbox(poly);
        let sx = 0,
            sz = 0;
        for (const [x, z] of poly)
        {
            sx += x;
            sz += z
        }
        L.push(
        {
            name,
            poly,
            bb,
            t,
            h,
            c: [sx / poly.length, sz / poly.length],
            area: (bb[2] - bb[0]) * (bb[3] - bb[1])
        })
    };
    for (const b of B)
    {
        if (!b.name || b.z0 >= OD) continue;
        const u = (UCD.B || []).find(u => u.n === b.name);
        add(b.name, b.poly || [
            [b.x0, b.z0],
            [b.x1, b.z0],
            [b.x1, b.z1],
            [b.x0, b.z1]
        ], u && u.t, u ? u.h : b.h)
    }
    for (const u of UCD.B || [])
    {
        if (!u.n) continue;
        const a = u.p[0],
            poly = [];
        for (let i = 0; i < a.length; i += 2) poly.push([a[i], a[i + 1]]);
        add(u.n, poly, u.t, u.h)
    }
    L.sort((a, b) => a.area - b.area);
    return TMV.list = L
}

function tmAbout(e)
{
    const o = TM_INFO[e.name];
    if (o) return {
        name: o[0] || e.name,
        cat: o[1],
        about: o[2]
    };
    const g = BLDINFO[e.name];
    if (g) return {
        name: e.name,
        cat: g[0],
        about: g[1]
    };
    if (/Garage$/.test(e.name)) return {
        name: e.name,
        cat: 'Parking',
        about: 'A parking garage.'
    };
    if (e.t === 'dormitory') return {
        name: e.name,
        cat: 'Residence Hall',
        about: 'Student rooms.'
    };
    if (e.t === 'apartments') return {
        name: e.name,
        cat: 'Apartments',
        about: 'Student apartments.'
    };
    if (e.t === 'university') return {
        name: e.name,
        cat: 'Academic Building',
        about: 'Classrooms and university offices.'
    };
    return {
        name: e.name,
        cat: HBTYP[e.t] || 'Campus Building',
        about: 'Part of the campus.'
    }
}

function tmInPoly(x, z, p)
{
    let ins = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++)
    {
        const [xi, zi] = p[i],
            [xj, zj] = p[j];
        if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) ins = !ins
    }
    return ins
}

function tmPick(wx, wz)
{
    for (const e of tmList())
        if (wx >= e.bb[0] && wx <= e.bb[2] && wz >= e.bb[1] && wz <= e.bb[3] && tmInPoly(wx, wz, e.poly)) return e;
    return null
}
const tmX = x => (x - TMV.ox) * TMV.k,
    tmZ = z => (z - TMV.oz) * TMV.k,
    tmWX = px => px / TMV.k + TMV.ox,
    tmWZ = py => py / TMV.k + TMV.oz;

/* the whole map fits the screen at the smallest zoom; you can drag a little past each edge (Hughes and the south blocks sit right on it) */
const TM_PAD = 60;

function tmFitK()
{
    const c = TMV.cv;
    return Math.min(c.clientWidth / (WW + 20), c.clientHeight / (OD + 20))
}

function tmClampView()
{
    const c = TMV.cv,
        w = c.clientWidth,
        h = c.clientHeight;
    TMV.k = clamp(TMV.k, tmFitK(), 14);
    const vw = w / TMV.k,
        vh = h / TMV.k;
    TMV.ox = vw >= WW + 2 * TM_PAD ? (WW - vw) / 2 : clamp(TMV.ox, -TM_PAD, WW + TM_PAD - vw);
    TMV.oz = vh >= OD + 2 * TM_PAD ? (OD - vh) / 2 : clamp(TMV.oz, -TM_PAD, OD + TM_PAD - vh)
}

function tmDraw()
{
    if (!TMV.on) return;
    const c = TMV.cv,
        q = TMV.q,
        dpr = Math.min(2, devicePixelRatio || 1),
        w = c.clientWidth,
        h = c.clientHeight;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr))
    {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr)
    }
    tmClampView();
    q.setTransform(dpr, 0, 0, dpr, 0, 0);
    q.fillStyle = '#14182a';
    q.fillRect(0, 0, w, h);
    if (!WORLDC) WORLDC = prerenderMap();
    q.imageSmoothingEnabled = TMV.k < 4;
    q.drawImage(WORLDC, 0, 0, WW * 2, OD * 2, tmX(0), tmZ(0), WW * TMV.k, OD * TMV.k);
    const poly = (e) =>
    {
        q.beginPath();
        e.poly.forEach(([x, z], i) => i ? q.lineTo(tmX(x), tmZ(z)) : q.moveTo(tmX(x), tmZ(z)));
        q.closePath()
    };
    if (TMV.hov && TMV.hov !== TMV.sel)
    {
        poly(TMV.hov);
        q.fillStyle = 'rgba(226,182,76,.45)';
        q.fill();
        q.strokeStyle = '#e2b64c';
        q.lineWidth = 1.5;
        q.stroke()
    }
    if (TMV.sel)
    {
        poly(TMV.sel);
        q.fillStyle = 'rgba(226,182,76,.7)';
        q.fill();
        q.strokeStyle = '#fff3c8';
        q.lineWidth = 2.5;
        q.stroke()
    }
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    /* district and street names (the game's), then building names once zoomed in */
    for (const [t, x, z] of MAPLBL)
    {
        if (z >= OD) continue;
        const big = t === t.toUpperCase();
        q.font = (big ? '700 ' + Math.round(clamp(11 * Math.sqrt(TMV.k), 11, 22)) + 'px Graduate,Georgia' : 'italic 600 ' + Math.round(clamp(9 * Math.sqrt(TMV.k), 10, 16)) + 'px Archivo,Arial');
        q.lineWidth = 3;
        q.strokeStyle = 'rgba(10,14,24,.75)';
        q.strokeText(t, tmX(x), tmZ(z));
        q.fillStyle = big ? '#f2e6c8' : '#e8e2d2';
        q.fillText(t, tmX(x), tmZ(z))
    }
    if (TMV.k > 2.1)
    {
        q.font = '700 ' + Math.round(clamp(4.2 * TMV.k, 10, 14)) + 'px Archivo,Arial';
        for (const e of tmList())
        {
            const sw = (e.bb[2] - e.bb[0]) * TMV.k;
            if (sw < 46 || (!BLDINFO[e.name] && !TM_INFO[e.name] && TMV.k < 4.5)) continue;
            const nm = tmAbout(e).name,
                x = tmX(e.c[0]),
                y = tmZ(e.c[1]);
            if (x < -60 || y < -20 || x > w + 60 || y > h + 20) continue;
            q.lineWidth = 3;
            q.strokeStyle = 'rgba(10,14,24,.8)';
            q.strokeText(nm, x, y);
            q.fillStyle = '#fff';
            q.fillText(nm, x, y)
        }
    }
    /* you are here: the arrow points where you're looking */
    {
        const x = tmX(P.x),
            y = tmZ(P.z),
            fx = -Math.sin(yaw),
            fz = -Math.cos(yaw),
            a = Math.atan2(fz, fx);
        q.save();
        q.translate(x, y);
        q.rotate(a);
        q.fillStyle = 'rgba(80,160,255,.22)';
        q.beginPath();
        q.moveTo(0, 0);
        q.arc(0, 0, 34, -.55, .55);
        q.closePath();
        q.fill();
        q.fillStyle = '#e2b64c';
        q.strokeStyle = '#121a2c';
        q.lineWidth = 2;
        q.beginPath();
        q.moveTo(11, 0);
        q.lineTo(-7, 7);
        q.lineTo(-3, 0);
        q.lineTo(-7, -7);
        q.closePath();
        q.fill();
        q.stroke();
        q.restore()
    }
}

function tmCard(e, cx, cy)
{
    const el = $('tmcard');
    if (!e)
    {
        el.hidden = true;
        TMV.sel = null;
        tmDraw();
        return
    }
    TMV.sel = e;
    const A = tmAbout(e),
        sub = [HBTYP[e.t] || (A.cat === 'Campus Building' ? '' : 'Campus building'), e.h ? Math.max(1, Math.round(e.h / 3.6)) + ' storeys' : ''].filter(Boolean).join(' · ');
    el.innerHTML = '<button class="mcx" aria-label="Close">✕</button><div class="mck">' + tmEsc(A.cat) + '</div><div class="mcn">' + tmEsc(A.name) + '</div>' + (sub ? '<div class="mcs">' + tmEsc(sub) + '</div>' : '') + '<p class="mca">' + tmEsc(A.about) + '</p><div class="mcb"><button class="mcgo">🚶 Walk here</button></div>';
    el.hidden = false;
    const W = innerWidth,
        H = innerHeight,
        w = el.offsetWidth,
        h = el.offsetHeight;
    let x = cx + 18;
    if (x + w > W - 8) x = cx - w - 18;
    el.style.left = Math.max(8, Math.min(W - w - 8, x)) + 'px';
    el.style.top = Math.max(8, Math.min(H - h - 8, cy - h / 2)) + 'px';
    el.querySelector('.mcx').onclick = () => tmCard(null);
    el.querySelector('.mcgo').onclick = () => tmGo(e);
    tmDraw()
}
/* walk here: an open spot a few metres out from the building, with room around it (not squeezed against a neighbour), facing the building */
function tmGo(e)
{
    let best = null,
        bd = 1e9;
    const [x0, z0, x1, z1] = e.bb;
    for (const pad of [7, 10, 4, 14])
    {
        for (let t = 0; t <= 1; t += .025)
            for (const [x, z] of [
                    [lerp(x0, x1, t), z0 - pad],
                    [lerp(x0, x1, t), z1 + pad],
                    [x0 - pad, lerp(z0, z1, t)],
                    [x1 + pad, lerp(z0, z1, t)]
                ])
            {
                if (x < 1 || z < 1 || x > WW - 1 || z > OD - 1 || !mvOK(x, z, .35) || tmPick(x, z)) continue;
                let room = 0;
                for (let a = 0; a < 8; a++)
                {
                    const ax = x + Math.cos(a / 8 * TAU) * 3,
                        az = z + Math.sin(a / 8 * TAU) * 3;
                    if (mvOK(ax, az, .3)) room++
                }
                if (room < 6) continue;
                /* nothing else in the way between the spot and the building */
                let clear = 1;
                for (let k = .15; k < .9; k += .15)
                {
                    const h = tmPick(lerp(x, e.c[0], k), lerp(z, e.c[1], k));
                    if (h && h !== e)
                    {
                        clear = 0;
                        break
                    }
                }
                if (!clear) continue;
                const d = Math.hypot(x - e.c[0], z - e.c[1]) - room * .6;
                if (d < bd)
                {
                    bd = d;
                    best = [x, z]
                }
            }
        if (best) break
    }
    if (!best) return;
    P.x = best[0];
    P.z = best[1];
    P.vx = P.vz = 0;
    P.dk = null;
    P.sup = 0;
    P.jy = 0;
    FP.fly = 0;
    P.roof = 0;
    P.y = fpGround();
    FP.ey = null;
    yaw = Math.atan2(-(e.c[0] - P.x), -(e.c[1] - P.z));
    pitch = .08;
    tmToggle(0)
}

function tmToggle(on)
{
    on = on == null ? !TMV.on : !!on;
    if (on === !!TMV.on) return;
    TMV.on = on ? 1 : 0;
    $('tmap').hidden = !on;
    if (on)
    {
        try
        {
            document.exitPointerLock()
        }
        catch (e)
        {}
        $('start').hidden = true;
        K = {};
        const c = TMV.cv,
            w = c.clientWidth,
            h = c.clientHeight;
        /* opens on the whole campus; scroll, pinch or double-click to zoom in */
        TMV.k = tmFitK();
        TMV.ox = (WW - w / TMV.k) / 2;
        TMV.oz = (OD - h / TMV.k) / 2;
        tmCard(null)
    }
    else
    {
        $('tmcard').hidden = true;
        TMV.sel = TMV.hov = null;
        if (!FP.touch) $('start').hidden = false
    }
}

function tmInit()
{
    const c = TMV.cv = $('tmc');
    TMV.q = c.getContext('2d');
    const zoomAt = (px, py, f) =>
    {
        const wx = tmWX(px),
            wz = tmWZ(py);
        TMV.k *= f;
        tmClampView();
        TMV.ox = wx - px / TMV.k;
        TMV.oz = wz - py / TMV.k;
        tmDraw()
    };
    const ptr = new Map();
    let drag = null,
        moved = 0,
        pinch = null;
    c.addEventListener('pointerdown', e =>
    {
        c.setPointerCapture(e.pointerId);
        ptr.set(e.pointerId, [e.offsetX, e.offsetY]);
        if (ptr.size === 1)
        {
            drag = [e.offsetX, e.offsetY, TMV.ox, TMV.oz];
            moved = 0
        }
        else if (ptr.size === 2)
        {
            const [a, b] = [...ptr.values()];
            pinch = [Math.hypot(a[0] - b[0], a[1] - b[1]), TMV.k];
            drag = null;
            moved = 1
        }
    });
    c.addEventListener('pointermove', e =>
    {
        if (ptr.has(e.pointerId)) ptr.set(e.pointerId, [e.offsetX, e.offsetY]);
        if (pinch && ptr.size === 2)
        {
            const [a, b] = [...ptr.values()],
                d = Math.hypot(a[0] - b[0], a[1] - b[1]),
                mx = (a[0] + b[0]) / 2,
                my = (a[1] + b[1]) / 2;
            zoomAt(mx, my, pinch[1] * d / pinch[0] / TMV.k);
            return
        }
        if (drag)
        {
            const dx = e.offsetX - drag[0],
                dy = e.offsetY - drag[1];
            if (Math.abs(dx) + Math.abs(dy) > 5) moved = 1;
            TMV.ox = drag[2] - dx / TMV.k;
            TMV.oz = drag[3] - dy / TMV.k;
            tmDraw();
            return
        }
        if (e.pointerType === 'mouse')
        {
            const h = tmPick(tmWX(e.offsetX), tmWZ(e.offsetY));
            c.style.cursor = h ? 'pointer' : 'grab';
            if (h !== TMV.hov)
            {
                TMV.hov = h;
                tmDraw()
            }
        }
    });
    const up = e =>
    {
        ptr.delete(e.pointerId);
        if (ptr.size < 2) pinch = null;
        if (drag && !moved)
        {
            const h = tmPick(tmWX(e.offsetX), tmWZ(e.offsetY)),
                r = c.getBoundingClientRect();
            tmCard(h, r.left + e.offsetX, r.top + e.offsetY)
        }
        drag = null
    };
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    c.addEventListener('dblclick', e => zoomAt(e.offsetX, e.offsetY, 2));
    c.addEventListener('wheel', e =>
    {
        e.preventDefault();
        zoomAt(e.offsetX, e.offsetY, Math.exp(-e.deltaY * .0015))
    },
    {
        passive: false
    });
    $('tmx').onclick = () => tmToggle(0);
    $('mapbtn').onclick = e =>
    {
        e.stopPropagation();
        tmToggle(1)
    };
    addEventListener('keydown', e =>
    {
        if (e.code === 'KeyM' && !e.repeat && document.activeElement !== $('tod')) tmToggle();
        else if (e.code === 'Escape' && TMV.on) tmToggle(0)
    });
    addEventListener('resize', () => tmDraw())
}
