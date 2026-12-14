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
    const cnt = side === 'in' ? 5 : 3; /* V582 the inmates outnumber each house */
    for (let i = 0; i < cnt; i++)
    {
        const off = (i - (cnt - 1) / 2) * 1.6,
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

/* V582 the horde: during The Hughes Incident the streets around Hughes are full of inmates tearing the place apart, on top of the street fights.
   - crews of four walk up to a parked car, rock it (it sways harder and harder while they shout), and flip it onto its roof, cheer, then
     move on to the next car (a crew leaves at most three flipped cars behind; the oldest are cleared)
   - pairs walk up to a standing street lamp and beat on it (sparks, clangs) until it topples over, then go for another
   - the rest roam the street in loose packs, shouting
   They are scripted puppets (they don't stop for Danny and can't be hit), with their own removable collision for the cars. */
const C5HD = {
    on: 0,
    crews: [],
    smash: [],
    roam: [],
    t: 0
};

function c5HdSpot(road, r)
{
    const [x0, z0, x1, z1] = C5WZR;
    for (let t = 0; t < 120; t++)
    {
        const x = x0 + rnd() * (x1 - x0),
            z = z0 + rnd() * (z1 - z0);
        if (road != null && onRoad(x, z) !== road) continue;
        if (road === false && !(onRoad(x + 4, z) || onRoad(x - 4, z) || onRoad(x, z + 4) || onRoad(x, z - 4))) continue;
        if (!freeAt(x, z, r)) continue;
        if (C5HD.crews.some(c => c.car && Math.hypot(c.car.position.x - x, c.car.position.z - z) < 8)) continue;
        return [x, z]
    }
    return null
}

function c5HdCircs(x, z, a)
{
    const L = [],
        fx = Math.sin(a),
        fz = Math.cos(a);
    for (const s of [-1.1, 0, 1.1])
    {
        c5WzCirc(x + fx * s, z + fz * s, .85);
        L.push(C5WZ.circ[C5WZ.circ.length - 1])
    }
    return L
}

function c5HdUncirc(L)
{
    for (const e of L || [])
    {
        const [k, c] = e,
        a = CCOL.get(k);
        if (a)
        {
            const i = a.indexOf(c);
            if (i >= 0) a.splice(i, 1)
        }
        const j = C5WZ.circ.indexOf(e);
        if (j >= 0) C5WZ.circ.splice(j, 1)
    }
}

function c5HdInmate(x, z, a)
{
    const n = c5Inmate(x, z, a,
    {
        pup: 1,
        tag: 'c5hd',
        lvl: 5
    });
    n.c5hd = 1;
    n.noTalk = 1;
    return n
}

function c5HdNewCar(C)
{
    const p = c5HdSpot(true, 2.2);
    if (!p) return false;
    const [x, z] = p,
    a = rnd() * TAU,
        g = mkCarMesh();
    g.rotation.order = 'YXZ';
    g.rotation.set(0, a, 0);
    g.position.set(x, terrH(x, z), z);
    g.userData.noMerge = 1;
    sc.add(g);
    C.car = g;
    C.y0 = g.position.y;
    C.a = a;
    C.circ = c5HdCircs(x, z, a);
    C.cars.push(
    {
        g,
        circ: C.circ
    });
    while (C.cars.length > 3)
    {
        const o = C.cars.shift();
        sc.remove(o.g);
        c5HdUncirc(o.circ)
    }
    C.st = 'walk';
    C.t = 0;
    /* the crew lines up along one long side of the car */
    const sx = Math.cos(a),
        sz = -Math.sin(a),
        fx = Math.sin(a),
        fz = Math.cos(a);
    C.slots = [-1.3, -.45, .45, 1.3].map(o => [x + sx * 1.55 + fx * o, z + sz * 1.55 + fz * o]);
    C.n.forEach((n, i) =>
    {
        n.pup.st = '';
        n.pup.lean = 0;
        c4To(n, C.slots[i][0], C.slots[i][1], 3.4 + rnd() * .6)
    });
    return true
}

function c5HdNewLamp(K)
{
    const p = c5HdSpot(false, .8);
    if (!p) return false;
    const [x, z] = p,
    g = new THREE.Group(),
        steel = mt(0x2c2f34, .55, .6),
        pole = new THREE.Mesh(GC.c5wzPole || (GC.c5wzPole = new THREE.CylinderGeometry(.07, .1, 5.2, 8)), steel),
        arm = new THREE.Mesh(GC.c5wzArm || (GC.c5wzArm = new THREE.BoxGeometry(.08, .08, 1.1).translate(0, 0, .5)), steel),
        head = new THREE.Mesh(GC.c5wzHead || (GC.c5wzHead = new THREE.BoxGeometry(.32, .14, .55)), GC.c5hdLampOn || (GC.c5hdLampOn = new THREE.MeshBasicMaterial(
        {
            color: 0xffe6a8
        })));
    pole.position.y = 2.6;
    arm.position.y = 5.1;
    head.position.set(0, 5.0, .95);
    g.add(pole, arm, head);
    g.rotation.order = 'YXZ';
    g.rotation.y = rnd() * TAU;
    g.position.set(x, terrH(x, z), z);
    g.userData.noMerge = 1;
    sc.add(g);
    K.lamp = g;
    K.head = head;
    K.lamps.push(g);
    while (K.lamps.length > 3) sc.remove(K.lamps.shift());
    K.st = 'walk';
    K.t = 0;
    K.n.forEach((n, i) =>
    {
        const a = i ? 2.2 : -.6;
        n.pup.st = '';
        c4To(n, x + Math.sin(a) * .9, z + Math.cos(a) * .9, 3.6)
    });
    return true
}

function c5Horde(on)
{
    on = !!on;
    if (on === !!C5HD.on) return;
    C5HD.on = on ? 1 : 0;
    if (!on)
    {
        c4Off('c5hd');
        for (const C of C5HD.crews)
            for (const o of C.cars)
            {
                sc.remove(o.g);
                c5HdUncirc(o.circ)
            }
        for (const K of C5HD.smash)
            for (const l of K.lamps) sc.remove(l);
        C5HD.crews = [];
        C5HD.smash = [];
        C5HD.roam = [];
        return
    }
    for (let c = 0; c < 4; c++)
    {
        const p = c5HdSpot(true, 1);
        if (!p) continue;
        const C = {
            n: [],
            cars: []
        };
        for (let i = 0; i < 4; i++) C.n.push(c5HdInmate(p[0] + i * .8, p[1], 0));
        C5HD.crews.push(C);
        c5HdNewCar(C)
    }
    for (let k = 0; k < 3; k++)
    {
        const p = c5HdSpot(false, 1);
        if (!p) continue;
        const K = {
            n: [c5HdInmate(p[0], p[1], 0), c5HdInmate(p[0] + 1, p[1], 0)],
            lamps: []
        };
        C5HD.smash.push(K);
        c5HdNewLamp(K)
    }
    for (let r = 0; r < 4; r++)
    {
        const p = c5HdSpot(true, 1);
        if (!p) continue;
        for (let i = 0; i < 3; i++)
        {
            const n = c5HdInmate(p[0] + (rnd() - .5) * 3, p[1] + (rnd() - .5) * 3, rnd() * TAU);
            n.c5hdT = rnd() * 3;
            C5HD.roam.push(n)
        }
    }
}

function c5HdTick(dt)
{
    const want = !!(AM && AM.m && AM.m.id === 'c5incident' && C5.world);
    if (want !== !!C5HD.on) c5Horde(want);
    if (!C5HD.on) return;
    const near = (n, x, z, r) => Math.hypot(n.x - x, n.z - z) < r,
        shout = (n, L, p) =>
        {
            if (rnd() < p) bubble(n, pick(L), 1.4)
        };
    /* ---- car-flipping crews */
    for (const C of C5HD.crews)
    {
        const g = C.car;
        if (!g) continue;
        C.t += dt;
        const live = C.n.filter(n => c4Live(n));
        if (C.st === 'walk')
        {
            if (live.every((n, i) => near(n, C.slots[i][0], C.slots[i][1], .45)) || C.t > 9)
            {
                C.st = 'push';
                C.t = 0;
                live.forEach(n =>
                {
                    c4Look(n, g.position.x, g.position.z);
                    n.pup.st = 'carry';
                    n.pup.lean = .45
                });
                shout(live[0], ['FLIP IT!', 'GET UNDER IT!', 'ON THREE!'], 1)
            }
        }
        else if (C.st === 'push')
        {
            const amp = Math.min(.32, .04 + C.t * .07),
                r = Math.sin(C.t * 5.5) * amp;
            g.rotation.z = Math.max(0, r) + amp * .3;
            g.position.y = C.y0 + Math.abs(r) * .5;
            live.forEach((n, i) => n.pup.lean = .35 + Math.max(0, Math.sin(C.t * 5.5 + i)) * .2);
            if (rnd() < dt * 1.2) shout(pick(live), ['HEAVE!', 'ONE MORE!', 'PUSH!', 'HUP!'], 1);
            if (C.t > 4.6)
            {
                C.st = 'flip';
                C.t = 0;
                C.r0 = g.rotation.z
            }
        }
        else if (C.st === 'flip')
        {
            const k = Math.min(1, C.t / .9),
                e = k * k;
            g.rotation.z = C.r0 + (PI - C.r0) * e;
            g.position.y = C.y0 + Math.sin(k * PI) * 1.1 + e * 1.35;
            if (k >= 1)
            {
                C.st = 'rest';
                C.t = 0;
                sfx('hit');
                noise(.5, .3, 180);
                live.forEach(n =>
                {
                    n.pup.st = 'wave';
                    n.pup.lean = 0
                });
                shout(live[0], ['YEAHHH!', 'NEXT ONE!', 'HUGHES!'], 1)
            }
        }
        else if (C.st === 'rest' && C.t > 3.5)
        {
            live.forEach(n => n.pup.st = '');
            if (!c5HdNewCar(C)) C.t = 0
        }
    }
    /* ---- lamp smashers */
    for (const K of C5HD.smash)
    {
        const g = K.lamp;
        if (!g) continue;
        K.t += dt;
        const live = K.n.filter(n => c4Live(n));
        if (K.st === 'walk')
        {
            if (live.every(n => near(n, g.position.x, g.position.z, 1.3)) || K.t > 9)
            {
                K.st = 'beat';
                K.t = 0;
                K.hitT = 0;
                live.forEach(n => c4Look(n, g.position.x, g.position.z))
            }
        }
        else if (K.st === 'beat')
        {
            if ((K.hitT -= dt) <= 0)
            {
                K.hitT = .45;
                const n = pick(live);
                if (n)
                {
                    n.pup.st = 'punch';
                    setTimeout(() =>
                    {
                        if (n.pup) n.pup.st = ''
                    }, 280)
                }
                g.rotation.x = Math.min(.25, K.t * .05) + (rnd() - .5) * .04;
                if (Math.hypot(P.x - g.position.x, P.z - g.position.z) < 25)
                {
                    sfx('hit');
                    dmgNum(g.position.x, 1.4, g.position.z, '✶', '#ffd27a')
                }
                if (rnd() < .25) shout(n, ['LIGHTS OUT!', 'TAKE IT DOWN!', 'AGAIN!'], 1)
            }
            if (K.t > 3.8)
            {
                K.st = 'fall';
                K.t = 0;
                K.x0 = g.rotation.x;
                K.head.material = mt(0x1a1c20, .5)
            }
        }
        else if (K.st === 'fall')
        {
            const k = Math.min(1, K.t / 1.1);
            g.rotation.x = K.x0 + (PI / 2 - .03 - K.x0) * k * k;
            if (k >= 1)
            {
                K.st = 'rest';
                K.t = 0;
                if (Math.hypot(P.x - g.position.x, P.z - g.position.z) < 40)
                {
                    sfx('hit');
                    noise(.4, .2, 400)
                }
                live.forEach(n => n.pup.st = 'wave')
            }
        }
        else if (K.st === 'rest' && K.t > 2.5)
        {
            live.forEach(n => n.pup.st = '');
            if (!c5HdNewLamp(K)) K.t = 0
        }
    }
    /* ---- roaming packs */
    for (const n of C5HD.roam)
    {
        if (!c4Live(n) || (n.c5hdT -= dt) > 0) continue;
        n.c5hdT = 3 + rnd() * 4;
        const p = c5HdSpot(null, .6);
        if (p && Math.hypot(p[0] - n.x, p[1] - n.z) < 30) c4To(n, p[0], p[1], 2.6 + rnd() * 2);
        n.pup.st = rnd() < .3 ? 'wave' : '';
        shout(n, ['HUGHES!', 'BURN IT!', 'WHOSE STREET?!', 'NO MORE WALLS!', 'GET THE FRAT BOYS!'], .35)
    }
}
