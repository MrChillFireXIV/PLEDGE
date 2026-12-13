/* V580 the streets around Hughes look like a war zone while it burns (Chapter 5): burnt-out and overturned cars, knocked-down street lamps,
   orange-and-white barriers, sandbag walls, rubble heaps, tyres, oil barrels (some on fire), scattered debris and scorch marks.
   Everything is instanced (a few draw calls whatever the count), placed from a fixed seed so the street is the same every time, kept off
   building footprints, and the cars, barriers, sandbags and barrels block movement (removable collision circles) with gaps left to walk
   through. Built with c5World(1), removed with c5World(0). */
const C5WZ = {
    on: 0,
    objs: [],
    circ: [],
    fires: []
};
const C5WZR = [-6, 455, 152, 732]; // the area: Hughes, the Greek Row streets around it

function c5WzCirc(x, z, r)
{
    circAdd(x, z, r);
    const k = Math.floor(x / 4) * 65536 + Math.floor(z / 4),
        a = CCOL.get(k);
    C5WZ.circ.push([k, a[a.length - 1]])
}

function c5WzInst(geo, mat, list, shadow)
{
    if (!list.length) return;
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((M, i) => m.setMatrixAt(i, M));
    m.instanceMatrix.needsUpdate = true;
    m.castShadow = !!shadow;
    m.receiveShadow = true;
    m.frustumCulled = false;
    m.userData.noMerge = 1;
    sc.add(m);
    C5WZ.objs.push(m)
}

function c5WarZone(on)
{
    on = !!on;
    if (on === !!C5WZ.on) return;
    C5WZ.on = on ? 1 : 0;
    if (!on)
    {
        for (const o of C5WZ.objs) sc.remove(o);
        C5WZ.objs = [];
        for (const [k, c] of C5WZ.circ)
        {
            const a = CCOL.get(k);
            if (!a) continue;
            const i = a.indexOf(c);
            if (i >= 0) a.splice(i, 1);
            if (!a.length) CCOL.delete(k)
        }
        C5WZ.circ = [];
        for (const F of C5WZ.fires) c5FireOff(F);
        C5WZ.fires = [];
        return
    }
    const R = mulberry(51713),
        [x0, z0, x1, z1] = C5WZR,
        used = [],
        M4 = () => new THREE.Matrix4(),
        q = new THREE.Quaternion(),
        e = new THREE.Euler(),
        mat = (x, y, z, rx, ry, rz, sx, sy, sz) => M4().compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy == null ? sx : sy, sz == null ? sx : sz)),
        clear = (x, z, r) => !used.some(([ux, uz, ur]) => (ux - x) ** 2 + (uz - z) ** 2 < (ur + r) ** 2),
        /* a spot in the area, outside buildings, with room r around it; road: true = on a road, false = off it, null = anywhere */
        spot = (r, road) =>
        {
            for (let t = 0; t < 90; t++)
            {
                const x = x0 + R() * (x1 - x0),
                    z = z0 + R() * (z1 - z0);
                if (!freeAt(x, z, r) || P.inside === null && Math.hypot(x - P.x, z - P.z) < 3) continue;
                if (road != null && onRoad(x, z) !== road) continue;
                /* off-road things stay by the streets (sidewalks, verges, front lawns), not out in the middle of a lawn */
                if (road === false && !(onRoad(x + 5, z) || onRoad(x - 5, z) || onRoad(x, z + 5) || onRoad(x, z - 5))) continue;
                if (!clear(x, z, r)) continue;
                used.push([x, z, r]);
                return [x, z]
            }
            return null
        },
        M5 = c5Mats();
    /* ---- cars: burnt shells, some on their roof or their side, by body type */
    const CT = ['sedan', 'hatch', 'suv', 'pick'],
        cars = {},
        rust = mt(0x3a2a22, .95),
        glassless = mt(0x141210, 1);
    const cars2 = {};
    CT.forEach(k =>
    {
        cars[k] = [];
        cars2[k] = []
    });
    const carSpots = [];
    for (let i = 0; i < 130; i++)
    {
        const p = spot(2.2, R() < .88);
        if (!p) continue;
        const [x, z] = p,
        k = CT[(R() * CT.length) | 0],
            a = R() * TAU,
            y = terrH(x, z),
            roll = R();
        let M;
        if (roll < .16) M = mat(x, y + 1.35, z, 0, a, PI * (.9 + R() * .1), 1, .82, 1); // on its roof, crushed
        else if (roll < .3) M = mat(x, y + .9, z, PI / 2 * .95, a, 0, 1, .9, 1); // on its side
        else M = mat(x, y - .12, z, (R() - .5) * .08, a, (R() - .5) * .1, 1, .9 + R() * .1, 1); // sitting on its rims
        (R() < .4 ? cars2[k] : cars[k]).push(M);
        carSpots.push([x, z, a]);
        const fx = Math.sin(a),
            fz = Math.cos(a);
        for (const s of [-1.1, 0, 1.1]) c5WzCirc(x + fx * s, z + fz * s, .85)
    }
    for (const k of CT)
    {
        const T = carType(k);
        c5WzInst(T.body, M5.char || rust, cars[k], 1);
        c5WzInst(T.det, glassless, cars[k], 0);
        /* abandoned ones: dusty dented paint, windows out */
        c5WzInst(T.body, GC['c5wzP' + k] || (GC['c5wzP' + k] = mt([0x5e6268, 0x6a5a48, 0x3e4a58, 0x7a6e60][CT.indexOf(k)], .8, .2)), cars2[k], 1);
        c5WzInst(T.det, glassless, cars2[k], 0)
    }
    /* ---- street lamps: knocked flat, or bent over */
    const poles = [],
        arms = [],
        heads = [];
    for (let i = 0; i < 60; i++)
    {
        const p = spot(.8, false);
        if (!p) continue;
        const [x, z] = p,
        a = R() * TAU,
            y = terrH(x, z),
            flat = R() < .65,
            tilt = flat ? PI / 2 - .04 : .35 + R() * .4,
            dx = Math.sin(a),
            dz = Math.cos(a),
            h = 5.2,
            /* the pole's centre, given the lean */
            cx = x + dx * Math.sin(tilt) * h / 2,
            cz = z + dz * Math.sin(tilt) * h / 2,
            cy = y + Math.cos(tilt) * h / 2 + (flat ? .1 : 0);
        poles.push(mat(cx, cy, cz, tilt, a, 0, 1));
        const tx = x + dx * Math.sin(tilt) * h,
            tz = z + dz * Math.sin(tilt) * h,
            ty = y + Math.cos(tilt) * h + (flat ? .15 : 0);
        arms.push(mat(tx, ty, tz, tilt, a, 0, 1));
        heads.push(mat(tx + dx * .5 * Math.cos(tilt), ty - .1, tz + dz * .5 * Math.cos(tilt), tilt, a, 0, 1))
    }
    const steel = mt(0x2c2f34, .55, .6);
    c5WzInst(GC.c5wzPole || (GC.c5wzPole = new THREE.CylinderGeometry(.07, .1, 5.2, 8)), steel, poles, 1);
    c5WzInst(GC.c5wzArm || (GC.c5wzArm = new THREE.BoxGeometry(.08, .08, 1.1).translate(0, 0, .5)), steel, arms, 1);
    c5WzInst(GC.c5wzHead || (GC.c5wzHead = new THREE.BoxGeometry(.32, .14, .55)), mt(0x1a1c20, .5), heads, 0);
    /* ---- barriers (orange and white) and sandbag walls, mostly across the roads */
    const bar = [],
        barS = [],
        bags = [];
    for (let i = 0; i < 70; i++)
    {
        const p = spot(1.4, true);
        if (!p) continue;
        const [x, z] = p,
        a = R() * TAU,
            y = terrH(x, z),
            knocked = R() < .3;
        bar.push(mat(x, y + (knocked ? .32 : .5), z, knocked ? PI / 2 : 0, a, 0, 1));
        barS.push(mat(x, y + (knocked ? .32 : .62), z, knocked ? PI / 2 : 0, a, 0, 1.01, 1, 1.01));
        c5WzCirc(x + Math.sin(a + PI / 2) * .6, z + Math.cos(a + PI / 2) * .6, .45);
        c5WzCirc(x - Math.sin(a + PI / 2) * .6, z - Math.cos(a + PI / 2) * .6, .45)
    }
    c5WzInst(GC.c5wzBar || (GC.c5wzBar = new THREE.BoxGeometry(1.9, 1, .5)), mt(0xd8621c, .6), bar, 1);
    c5WzInst(GC.c5wzBarS || (GC.c5wzBarS = new THREE.BoxGeometry(1.9, .16, .52)), mt(0xf2f0ea, .6), barS, 0);
    for (let i = 0; i < 30; i++)
    {
        const p = spot(2.2, null);
        if (!p) continue;
        const [x, z] = p,
        a = R() * TAU,
            y = terrH(x, z),
            fx = Math.sin(a + PI / 2),
            fz = Math.cos(a + PI / 2);
        /* a short wall: two rows of bags, staggered */
        for (let r = 0; r < 2; r++)
            for (let b = -2; b <= 2; b++)
            {
                const o = b * .62 + (r ? .31 : 0);
                if (r && b === 2) continue;
                bags.push(mat(x + fx * o, y + .14 + r * .26, z + fz * o, (R() - .5) * .1, a + (R() - .5) * .2, 0, 1))
            }
        for (const s of [-1, 0, 1]) c5WzCirc(x + fx * s, z + fz * s, .5)
    }
    c5WzInst(GC.c5wzBag || (GC.c5wzBag = new THREE.CapsuleGeometry(.14, .36, 3, 8).rotateZ(PI / 2)), mt(0x8a7a58, .95), bags, 1);
    /* ---- rubble heaps, loose chunks, tyres, oil barrels */
    const rub = [],
        chunks = [],
        tyres = [],
        barrels = [];
    for (let i = 0; i < 90; i++)
    {
        const p = spot(1.2, null);
        if (!p) continue;
        const [x, z] = p,
        y = terrH(x, z),
            s = .7 + R() * 1.1;
        rub.push(mat(x, y - .15 * s, z, R(), R() * TAU, R(), s * 1.3, s * .55, s));
        for (let c = 0; c < 4; c++) chunks.push(mat(x + (R() - .5) * 2.6 * s, y + .1, z + (R() - .5) * 2.6 * s, R() * 3, R() * 3, R() * 3, .18 + R() * .25))
    }
    c5WzInst(GC.c5wzRub || (GC.c5wzRub = new THREE.DodecahedronGeometry(1, 0)), mt(0x6e6862, .95), rub, 1);
    c5WzInst(GC.c5wzChunk || (GC.c5wzChunk = new THREE.BoxGeometry(1, .6, .8)), mt(0x8a847c, .9), chunks, 1);
    for (let i = 0; i < 60; i++)
    {
        const p = spot(.7, null);
        if (!p) continue;
        const [x, z] = p,
        y = terrH(x, z),
            n = 1 + ((R() * 3) | 0);
        for (let t = 0; t < n; t++) tyres.push(mat(x + (R() - .5) * .2, y + .12 + t * .22, z + (R() - .5) * .2, PI / 2, R() * TAU, 0, 1))
    }
    c5WzInst(GC.c5wzTyre || (GC.c5wzTyre = new THREE.TorusGeometry(.3, .12, 6, 12)), mt(0x141416, .9), tyres, 1);
    const burnAt = [];
    for (let i = 0; i < 50; i++)
    {
        const p = spot(.6, null);
        if (!p) continue;
        const [x, z] = p,
        y = terrH(x, z),
            down = R() < .3;
        barrels.push(mat(x, y + (down ? .3 : .45), z, down ? PI / 2 : 0, R() * TAU, 0, 1));
        if (!down) c5WzCirc(x, z, .35);
        if (!down && burnAt.length < 8 && R() < .4) burnAt.push([x, y + .95, z])
    }
    c5WzInst(GC.c5wzBarrel || (GC.c5wzBarrel = new THREE.CylinderGeometry(.3, .3, .9, 10)), mt(0x3a4a5a, .6, .3), barrels, 1);
    /* ---- scorch marks and paper/plank debris on the ground */
    const sc_ = [],
        planks = [];
    for (let i = 0; i < 140; i++)
    {
        const x = x0 + R() * (x1 - x0),
            z = z0 + R() * (z1 - z0);
        if (!freeAt(x, z, .5)) continue;
        const y = terrH(x, z) + .03 + i * .0004;
        sc_.push(mat(x, y, z, -PI / 2, 0, R() * TAU, 1.5 + R() * 2.5))
    }
    c5WzInst(GC.c5wzScorch || (GC.c5wzScorch = new THREE.CircleGeometry(1, 14)), GC.c5wzScM || (GC.c5wzScM = new THREE.MeshBasicMaterial(
    {
        color: 0x0c0a08,
        transparent: true,
        opacity: .62,
        depthWrite: false
    })), sc_, 0);
    for (let i = 0; i < 300; i++)
    {
        const x = x0 + R() * (x1 - x0),
            z = z0 + R() * (z1 - z0);
        if (!freeAt(x, z, .3)) continue;
        planks.push(mat(x, terrH(x, z) + .04, z, 0, R() * TAU, 0, .5 + R() * 1.2, 1, 1))
    }
    c5WzInst(GC.c5wzPlank || (GC.c5wzPlank = new THREE.BoxGeometry(1, .05, .16)), mt(0x5a4630, .9), planks, 0);
    /* ---- fires: in a handful of the wrecks and barrels */
    for (let i = 0; i < carSpots.length && C5WZ.fires.length < 9; i += 9)
    {
        const [x, z] = carSpots[i];
        C5WZ.fires.push(c5Fire(x, terrH(x, z) + 1.1, z, 1.3,
        {
            tag: 'wz'
        }))
    }
    for (const [x, y, z] of burnAt) C5WZ.fires.push(c5Fire(x, y, z, .6,
    {
        tag: 'wz'
    }))
}

/* V581 during the first quest of Chapter 5 (The Hughes Incident) the inmates are already in the streets fighting the fraternity houses
   nearest Hughes: in front of each of four houses, three inmates against three brothers in their letters. They fight each other (real NPC
   fights), each fighter picks the nearest enemy of the other side, and when one side of a fight is all down a fresh group comes in a few
   seconds later, so the street never goes quiet. They leave Danny alone unless he joins in. All of it goes away when the quest ends. */
const C5SK = {
    on: 0,
    g: [],
    t: 0
};
const C5SKH = ['dtd', 'btp', 'pdt', 'atht'];

function c5SkSpawn(G, side)
{
    const b = G.b,
        [cx, cz] = G.at,
        L = [];
    for (let i = 0; i < 3; i++)
    {
        const off = (i - 1) * 1.8,
            sgn = side === 'in' ? 1 : -1,
            [x, z] = c3Free(cx + G.nx * sgn * 2.4 + G.tx * off, cz + G.nz * sgn * 2.4 + G.tz * off),
            a = Math.atan2(-G.nx * sgn, -G.nz * sgn),
            n = side === 'in' ? c5Inmate(x, z, a,
            {
                tag: 'c5sk',
                lvl: 5
            }) : c5Greek(x, z, a, b.id,
            {
                tag: 'c5sk',
                lvl: 5,
                armor: rnd() < .5
            });
        n.c5sk = side;
        n.mode = 'idle';
        n.hp = n.mhp = 60;
        L.push(n)
    }
    G[side] = L;
    G.dead[side] = 0
}

function c5Skirmish(on)
{
    on = !!on;
    if (on === !!C5SK.on) return;
    C5SK.on = on ? 1 : 0;
    if (!on)
    {
        c4Off('c5sk');
        C5SK.g = [];
        return
    }
    for (const id of C5SKH)
    {
        const b = B.find(q => q.id === id);
        if (!b || b.face == null) continue;
        const [fx, fz] = FACE[b.face],
            mid = fx ? (b.z0 + b.z1) / 2 : (b.x0 + b.x1) / 2,
            at = fpos(b, b.face, mid, 7),
            G = {
                b,
                at,
                nx: fx,
                nz: fz,
                tx: fz ? 1 : 0,
                tz: fx ? 1 : 0,
                dead:
                {}
            };
        c5SkSpawn(G, 'in');
        c5SkSpawn(G, 'gr');
        C5SK.g.push(G)
    }
}

function c5SkTick(dt)
{
    const want = !!(AM && AM.m && AM.m.id === 'c5incident' && C5.world);
    if (want !== !!C5SK.on) c5Skirmish(want);
    if (!C5SK.on || (C5SK.t -= dt) > 0) return;
    C5SK.t = .4;
    const up = n => c4Live(n) && !n.down && !n.c5gone;
    for (const G of C5SK.g)
    {
        for (const [side, foe] of [
                ['in', 'gr'],
                ['gr', 'in']
            ])
        {
            const mine = G[side] || [],
                them = (G[foe] || []).filter(up);
            for (const n of mine)
            {
                if (!up(n)) continue;
                /* Danny hit him: that one fights Danny; otherwise he keeps on the other side */
                if (n.tgt === 'P') continue;
                if (!them.length)
                {
                    n.aggro = 0;
                    n.tgt = null;
                    continue
                }
                if (!n.tgt || n.tgt === 'P' || !up(n.tgt))
                {
                    let best = them[0],
                        bd = 1e9;
                    for (const m of them)
                    {
                        const d = Math.hypot(m.x - n.x, m.z - n.z);
                        if (d < bd)
                        {
                            bd = d;
                            best = m
                        }
                    }
                    n.tgt = best
                }
                n.aggro = 1
            }
            /* a side that is all down is replaced (the downed are cleared) a few seconds later */
            if (mine.length && !mine.some(up))
            {
                G.dead[side] = (G.dead[side] || 0) + .4;
                if (G.dead[side] > 6)
                {
                    for (const n of mine)
                        if (c4Live(n)) despawn(n);
                    c5SkSpawn(G, side)
                }
            }
        }
    }
}
