// ================================================================ V423 SIDE STORY: THE OPEN HAND (a training arc, unlocked once The Fall of Hughes is done)
// Bei Ye Pong, 70, cleaned the Rec Center for thirty-one years and has been a fifth-degree black belt for twenty-nine of them (V425: a long drooping
// mustache and a wide straw hat; he calls Danny "Daniel-san"). He runs a 6 AM class on a wooden deck on the brick plaza outside the Rec Center. He saw the
// Hughes footage and takes Danny on: three lessons on a training dummy (the open hand, the wheel, the bicycle), three weeks of mornings, then the test: put him on the mat. Passing gives S.belt, the Black Belt perk: atkPick (file 21) then draws
// from a much bigger arsenal (roundhouse, spinning back kick, bicycle kick, flying knee, double palm strike, knife-hand) and Danny wears the belt.
const DOJO = {
    n: null,
    dummy: null,
    teach: null,
    bias: .7,
    hits: 0,
    need: 0,
    hide: 0,
    t: 0,
    at: null
};
const DOJO_AT = [450.6, 233];
const DOJOL = [
{
    t: 'The Open Hand',
    mv: ['palmD', 'chop'],
    need: 6,
    nm: 'palm strikes or knife-hand chops'
},
{
    t: 'The Wheel',
    mv: ['kRound', 'kSpin'],
    need: 5,
    nm: 'roundhouse or spinning back kicks'
},
{
    t: 'The Bicycle',
    mv: ['kBike', 'knee'],
    need: 4,
    nm: 'bicycle kicks or flying knees'
}];
const DOJOALL = ['palmD', 'chop', 'kRound', 'kSpin', 'kBike', 'knee'];
const DOJOGI = {
    shirt: 0xf1eee4,
    sleeve: 0xf1eee4,
    pants: 0xf1eee4,
    hair: 0xd4d4d8,
    skin: 0xe2b48e,
    cap: 0,
    noLetters: 1,
    fem: false,
    look:
    {
        cl2: 'tee',
        hs2: 'buzz',
        fh: 0,
        shoe: 0xe9e4d6,
        sole: 0xcfc8b6
    }
};
/* V458 the training spot is the deck on the mountain summit (flat, at ground height); the campus spot is the trail sign on the plaza */
function dojoAt()
{
    return DOJO.at || (DOJO.at = [MTN.x, MTN.z - 2])
}

function dojoCamp()
{
    if (!DOJO.cp) DOJO.cp = c3Free(DOJO_AT[0], DOJO_AT[1] + .6, .6);
    return DOJO.cp
}
/* where the sensei waits: by the trail sign until he has taken Danny up, then on the summit */
function dojoHome()
{
    if (S && S.dojoUp)
    {
        const [x, z] = dojoAt(); /* V486 part 2: off to the side, out of the lesson targets and the centaur's way */
        if (AM && AM.m.id === 'dojo2' && mtnNear()) return [x + 6.5, z + 2.5]; /* off to the side by the pavilion while his students fight */
        if (AM && AM.m.id === 'dojo')
        {
            const st = curStep();
            if (st && st.t === 'fight' && !st.dojoBoss) return [x + 6.2, z - 5.6]
        }
        return [x + 1.2, z - 1.6]
    }
    const [x, z] = dojoCamp();
    return [x + .8, z - .2]
}
const dojoOpen = () => !!(S && S.done && S.done.c5fall);
/* a cloth belt round the hips, knot in front */
function dojoBeltMesh(col)
{
    const g = new THREE.Group(),
        m = mt(col, .85);
    g.userData.noMerge = 1;
    const t = new THREE.Mesh(new THREE.TorusGeometry(.215, .03, 6, 20), m);
    t.rotation.x = PI / 2;
    t.scale.set(1, .82, 1.35);
    g.add(t);
    const k = new THREE.Mesh(bgeo(.08, .07, .05), m);
    k.position.set(0, 0, .2);
    g.add(k);
    for (const sx of [-1, 1])
    {
        const e = new THREE.Mesh(bgeo(.035, .17, .02), m);
        e.position.set(sx * .035, -.1, .215);
        e.rotation.z = sx * .25;
        g.add(e)
    }
    for (const c of g.children) c.userData.noMerge = 1;
    g.position.y = .05;
    return g
}

function dojoGi(n)
{
    if (!n || !n.g) return n;
    try
    {
        bodyBuild(n.g)
    }
    catch (e)
    {}
    const h = n.g.P && n.g.P.hips;
    if (h && !h.getObjectByName('dojobelt'))
    {
        const b = dojoBeltMesh(0x121214);
        b.name = 'dojobelt';
        h.add(b)
    }
    dojoFace(n);
    return n
}
/* V425 the sensei's face and hat: a long grey mustache drooping down past the chin in two tapered strands, bushy brows, and a wide woven straw hat */
function dojoStraw()
{
    return GC.dojoStraw || (GC.dojoStraw = (() =>
    {
        const c = document.createElement('canvas');
        c.width = c.height = 128;
        const q = c.getContext('2d');
        q.fillStyle = '#d9b56a';
        q.fillRect(0, 0, 128, 128);
        for (let i = 0; i < 128; i += 4)
        {
            q.fillStyle = i % 8 ? 'rgba(140,100,40,.28)' : 'rgba(255,240,190,.22)';
            q.fillRect(0, i, 128, 2)
        }
        for (let i = 0; i < 128; i += 8)
        {
            q.fillStyle = 'rgba(120,84,30,.18)';
            q.fillRect(i, 0, 1, 128)
        }
        const t = new THREE.CanvasTexture(c);
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(6, 1);
        return t
    })())
}
/* V503 how far forward the skin of n's head is at (x,y) in head space (null where there is no face there) */
function dojoFaceZ(n)
{
    try
    {
        const m = n.g.P.torso;
        if (!m || !m.isSkinnedMesh) return null;
        const sk = m.skeleton,
            hb = sk.bones.indexOf(n.g.P.head),
            A = m.geometry.attributes,
            M = new THREE.Matrix4().multiplyMatrices(sk.boneInverses[hb], m.bindMatrix),
            v = new THREE.Vector3(),
            ws = A.skinWeight.normalized ? 1 / 255 : 1,
            pts = [];
        for (let i = 0; i < A.position.count; i++)
        {
            let w = 0;
            for (let j = 0; j < 4; j++)
                if (A.skinIndex.array[i * 4 + j] === hb) w += A.skinWeight.array[i * 4 + j] * ws;
            if (w < .5) continue;
            if (A.pid && typeof PS !== 'undefined' && A.pid.getX(i) === PS.hair) continue;
            v.fromBufferAttribute(A.position, i).applyMatrix4(M);
            if (v.z > 0) pts.push(v.x, v.y, v.z)
        }
        return (x, y) =>
        {
            let z = null;
            for (let r = .012; r <= .03 && z == null; r += .009)
                for (let i = 0; i < pts.length; i += 3)
                    if (Math.abs(Math.abs(pts[i]) - x) < r && Math.abs(pts[i + 1] - y) < r && (z == null || pts[i + 2] > z)) z = pts[i + 2];
            return z
        }
    }
    catch (e)
    {
        return null
    }
}

function dojoFace(n)
{
    try
    {
        bodyBuild(n.g)
    }
    catch (e)
    {}
    const hd = n && n.g && n.g.P && n.g.P.head;
    if (!hd || hd.getObjectByName('dojoface')) return;
    const g = new THREE.Group();
    g.name = 'dojoface';
    hd.add(g);
    const hm = new THREE.MeshStandardMaterial(
        {
            color: 0xe2e2e4,
            roughness: .9
        }),
        Y = 1.78 - (typeof BP !== 'undefined' && BP.head ? BP.head[1] : 1.78);
    /* V503 the mustache and brows lie on his real face: the head's skin is sampled for how far forward it is at each height, and every point is set
       just off that surface (they floated in front of the chin before, with the brows down at the nose). Each strand starts under the nose, runs
       along the upper lip, past the corner of the mouth down the cheek, then hangs free below the chin */
    const fz = dojoFaceZ(n);
    for (const sx of [-1, 1])
    {
        const P_ = [
                [.012, .066],
                [.032, .06],
                [.052, .048],
                [.066, .028],
                [.074, 0],
                [.078, -.03],
                [.08, -.065],
                [.082, -.12],
                [.08, -.19],
                [.076, -.27],
                [.07, -.34]
            ],
            pts = [];
        let lz = .15;
        for (const [x, y] of P_)
        {
            let z = fz ? fz(x, y) : null;
            if (z == null) z = lz - .015;
            else z += .013;
            lz = z;
            pts.push(new THREE.Vector3(sx * x, Y + y, z))
        }
        const cv = new THREE.CatmullRomCurve3(pts),
            N = 60,
            geo = new THREE.TubeGeometry(cv, N, .018, 8, false),
            pa = geo.attributes.position;
        /* taper toward the tip */
        for (let i = 0; i < pa.count; i++)
        {
            const ring = Math.floor(i / 9),
                t = ring / N,
                c = cv.getPoint(Math.min(1, t)),
                k = 1 - .75 * Math.max(0, t - .35) / .65;
            pa.setXYZ(i, c.x + (pa.getX(i) - c.x) * k, c.y + (pa.getY(i) - c.y) * k, c.z + (pa.getZ(i) - c.z) * k)
        }
        geo.computeVertexNormals();
        g.add(new THREE.Mesh(geo, hm));
        const bp = [
            [.03, .198],
            [.07, .212],
            [.11, .205]
        ].map(([x, y]) => new THREE.Vector3(sx * x, Y + y, (fz && fz(x, y) != null ? fz(x, y) : .17) + .012));
        g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bp), 10, .014, 6, false), hm))
    }
    /* a wide straw hat with a low round crown, tied under the chin */
    const S_ = new THREE.MeshStandardMaterial(
    {
        color: 0xd8a850,
        map: dojoStraw(),
        roughness: .95,
        side: THREE.DoubleSide
    });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(.38, .47, .07, 28, 1, true), S_);
    brim.position.y = Y + .2;
    g.add(brim);
    const top = new THREE.Mesh(new THREE.RingGeometry(.19, .385, 28), S_);
    top.rotation.x = -PI / 2;
    top.position.y = Y + .234;
    g.add(top);
    const cr = new THREE.Mesh(new THREE.SphereGeometry(.205, 20, 10, 0, TAU, 0, PI / 2), S_);
    cr.scale.set(1, .78, 1); /* V503 taller crown: no hair through the top */
    cr.position.y = Y + .225;
    g.add(cr);
    const und = new THREE.Mesh(new THREE.RingGeometry(.2, .47, 28), S_);
    und.rotation.x = PI / 2;
    und.position.y = Y + .165;
    g.add(und);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(.207, .207, .035, 20, 1, true), new THREE.MeshStandardMaterial(
    {
        color: 0x5a2a1c,
        roughness: .8,
        side: THREE.DoubleSide
    }));
    band.position.y = Y + .245;
    g.add(band);
    for (const sx of [-1, 1])
    {
        const st = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .3, 4), new THREE.MeshStandardMaterial(
        {
            color: 0x5a2a1c
        }));
        st.position.set(sx * .15, Y + .03, .04);
        st.rotation.z = -sx * .42;
        g.add(st)
    }
    g.traverse(o =>
    {
        if (o.isMesh)
        {
            o.castShadow = true;
            o.userData.noMerge = 1
        }
    });
    /* the grey hair would poke through the brim: hide the hair geometry's top by pulling the hat a touch lower on a bald-ish head */
}
/* the black belt on Danny once he has earned it (not over a toga or a caveman skin) */
function dojoBelt()
{
    const h = PM && PM.P && PM.P.hips;
    if (!h) return;
    let b = h.getObjectByName('dojobelt');
    const want = !!(S && S.belt) && !PM.userData.scBare;
    if (want && !b)
    {
        b = dojoBeltMesh(0x101012);
        b.name = 'dojobelt';
        h.add(b)
    }
    if (b) b.visible = want
}
/* the deck: planks, corner posts and rope, a banner frame, a rack of staffs, two stone lanterns */
function dojoYard(on)
{
    return c4Group('dojoyard', on, g =>
    {
        const [x, z] = dojoAt(), y = terrH(x, z), W = 0x8a6a44, D = 0x5a4028;
        const dk = c4M(bgeo(9, .14, 7), mt(W, .8), x, y + .07, z, g);
        dk.receiveShadow = true;
        for (let i = -4; i <= 4; i++) c4M(bgeo(.03, .012, 7), mt(D, .9), x + i, y + .146, z, g);
        for (const sx of [-1, 1])
            for (const sz of [-1, 1])
            {
                c4M(bgeo(.16, 1, .16), mt(D, .8), x + sx * 4.5, y + .5, z + sz * 3.5, g)
            }
        c4M(bgeo(9, .04, .04), mt(0xd8cfae, .9), x, y + .9, z - 3.5, g);
        c4M(bgeo(.04, .04, 7), mt(0xd8cfae, .9), x + 4.5, y + .9, z, g);
        /* banner frame on the north edge (V515: its own group, so dojoGateTick can make it see-through when it blocks a shot) */
        const gg = new THREE.Group();
        gg.name = 'dojogate';
        g.add(gg);
        DOJO.gate = gg;
        for (const sx of [-1, 1]) c4M(bgeo(.2, 3.1, .2), mt(0x6e2a22, .7), x + sx * 2.6, y + 1.55, z - 3.9, gg);
        c4M(bgeo(6.2, .22, .3), mt(0x6e2a22, .7), x, y + 3.1, z - 3.9, gg);
        c4M(bgeo(5.6, .16, .24), mt(0x6e2a22, .7), x, y + 2.6, z - 3.9, gg);
        try
        {
            const s = signMesh('THE OPEN HAND  ·  STAND STILL  ·  BREATHE OUT', 4.8, .62, '#f1eee4', '#6e2a22', 'Georgia');
            s.position.set(x, y + 2.05, z - 3.88);
            gg.add(s)
        }
        catch (e)
        {}
        /* staff rack */
        c4M(bgeo(1.6, .08, .3), mt(D, .8), x - 3.6, y + .3, z - 3, g);
        c4M(bgeo(1.6, .08, .3), mt(D, .8), x - 3.6, y + 1.3, z - 3, g);
        for (const sx of [-.7, .7]) c4M(bgeo(.08, 1.4, .3), mt(D, .8), x - 3.6 + sx, y + .7, z - 3, g);
        for (let i = 0; i < 4; i++)
        {
            const st = c4M(new THREE.CylinderGeometry(.022, .022, 1.75, 6), mt(0xb89460, .7), x - 4.1 + i * .33, y + .95, z - 3, g);
            st.rotation.z = .05 * (i - 1.5)
        }
        /* stone lanterns */
        for (const sx of [-1, 1])
        {
            const lx = x + sx * 5.3,
                lz = z + 3.9;
            c4M(bgeo(.5, .2, .5), mt(0x7c7e80, .95), lx, y + .1, lz, g);
            c4M(bgeo(.2, .7, .2), mt(0x7c7e80, .95), lx, y + .55, lz, g);
            c4M(bgeo(.46, .34, .46), new THREE.MeshStandardMaterial(
            {
                color: 0x8a8c8e,
                roughness: .9,
                emissive: 0xffb347,
                emissiveIntensity: .35
            }), lx, y + 1.07, lz, g);
            c4M(bgeo(.66, .1, .66), mt(0x6c6e70, .95), lx, y + 1.29, lz, g)
        }
    })
}

function dojoSensei()
{
    if (DOJO.n && NP.includes(DOJO.n)) return DOJO.n;
    const [x, z] = dojoHome();
    const n = spawn('staff', 'quad', Object.assign(
    {
        x,
        z,
        a: 0,
        mode: 'idle',
        named: 1,
        lvl: 9,
        name: 'Bei Ye Pong',
        title: 'Sensei · Rec Center Martial Arts'
    }, DOJOGI));
    n.noTalk = 1;
    n.mute = 1;
    n.dojo = 1;
    n.hx = n.x;
    n.hz = n.z;
    n.int = null;
    dojoGi(n);
    DOJO.n = n;
    return n
}
/* V515 the wooden gates (the deck's banner frame, the trail sign on the plaza) turn see-through while it stands between the camera and Danny or anyone in the scene (cutscenes and play) */
function dojoGateTick()
{
    for (const gg of [DOJO.gate, DOJO.tgate]) dojoGateFade(gg)
}

function dojoGateFade(gg)
{
    if (!gg || !gg.parent || !gg.parent.visible || typeof cam === 'undefined') return;
    const bx = new THREE.Box3().setFromObject(gg).expandByScalar(.25),
        C = cam.position,
        ray = new THREE.Ray(),
        hit = new THREE.Vector3();
    let block = bx.containsPoint(C);
    if (!block)
    {
        const who = [
        {
            x: P.x,
            z: P.z,
            y: PM ? PM.position.y : 0
        }].concat((C4.pups || []).filter(n => n && n.g && n.g.visible)).concat(DOJO.n && DOJO.n.g && DOJO.n.g.visible ? [DOJO.n] : []);
        for (const n of who)
        {
            if (Math.hypot(n.x - bx.min.x / 2 - bx.max.x / 2, n.z - bx.min.z / 2 - bx.max.z / 2) > 16) continue;
            for (const h of [.5, 1.5])
            {
                const T = new THREE.Vector3(n.x, (n.g ? n.g.position.y : n.y) + h, n.z),
                    L = T.distanceTo(C);
                ray.set(C, T.clone().sub(C).normalize());
                if (ray.intersectBox(bx, hit) && hit.distanceTo(C) < L - .2)
                {
                    block = true;
                    break
                }
            }
            if (block) break
        }
    }
    const goal = block ? .18 : 1;
    gg.traverse(m =>
    {
        if (!m.isMesh) return;
        if (!m.userData.ownMat)
        {
            m.material = m.material.clone();
            m.userData.ownMat = 1
        }
        const mm = m.material;
        mm.transparent = true;
        mm.opacity += (goal - mm.opacity) * .3;
        if (Math.abs(mm.opacity - goal) < .02) mm.opacity = goal;
        mm.depthWrite = mm.opacity > .95;
        m.castShadow = mm.opacity > .5
    })
}
/* the wooden training dummy: a puppet that can be hit (hitNPC stops at n.dummy) */
function dojoDummy(on)
{
    const d = DOJO.dummy;
    if (!on)
    {
        if (d && NP.includes(d))
        {
            C4.pups = C4.pups.filter(q => q !== d);
            C4.mine = C4.mine.filter(q => q !== d);
            despawn(d)
        }
        DOJO.dummy = null;
        return null
    }
    if (d && NP.includes(d)) return d;
    const [x, z] = dojoAt();
    const n = c4Pup('staff', x - 1.4, z + .6, PI / 2,
    {
        tag: 'dojodum',
        int: null,
        name: 'Training Dummy',
        title: 'Wood and rope',
        lvl: 1,
        shirt: 0x9a6c3c,
        sleeve: 0x9a6c3c,
        pants: 0x7a5430,
        skin: 0xa87844,
        hair: 0x7a5430,
        cap: 0,
        noLetters: 1,
        fem: false,
        look:
        {
            cl2: 'tee',
            fh: 0,
            noMouth: 1,
            shoe: 0x7a5430,
            sole: 0x5a3c20
        }
    });
    if (!n) return null;
    n.actor = 0;
    n.dummy = 1;
    n.temp = 1;
    n.def = 1;
    n.noTalk = 1;
    n.hp = n.mhp = 9999;
    n.pup.frozen = 0;
    n.pup.sp = 0;
    n.pup.arms = .04;
    n.pup.look = [x + 3, z + .6];
    n.a = PI / 2;
    if (AM) AM.temps.push(n); /* not one of the cutscene's own puppets: the clean-up after a cutscene must not take it away */
    C4.mine = C4.mine.filter(q => q !== n);
    DOJO.dummy = n;
    return n
}

function dojoTick(dt)
{
    try
    {
        dojoBandTick()
    }
    catch (e)
    {}
    try
    {
        dojoGateTick()
    }
    catch (e)
    {}
    try
    {
        elTick(dt || 0)
    }
    catch (e)
    {}
    try
    {
        dojoBossTick(dt)
    }
    catch (e)
    {}
    if (typeof mode === 'undefined' || mode === 'title' || mode === 'loading' || !S) return;
    const d = DOJO.dummy;
    if (d && d.pup && d.pup.lean > 0) d.pup.lean = Math.max(0, d.pup.lean - dt * 1.4);
    /* cutscene clean-up hides every prop group: the mountain, the deck and the trail sign are put back every frame (the mountain only when Danny is on it) */
    const near = mtnNear(),
        on = dojoOpen();
    if (C4.props.dojomtn) C4.props.dojomtn.visible = near;
    if (C4.props.dojoyard) C4.props.dojoyard.visible = on && near;
    if (C4.props.dojotrail) C4.props.dojotrail.visible = on && !near;
    if ((DOJO.t -= dt) > 0) return;
    DOJO.t = .5;
    const un = on;
    if (!un && !C4.props.dojoyard && !C4.props.dojotrail) return;
    dojoTrail(un && !near);
    if (near || C4.props.dojomtn)
    {
        mtnGroup(near);
        dojoYard(un && near)
    }
    if (!un || DOJO.hide || (S.dojoGone && !(AM && AM.m.id === 'dojo2')))
    {
        /* V485 after the belt the sensei has gone home to deal with Ren */
        if (DOJO.n && NP.includes(DOJO.n) && !DOJO.n.pup) despawn(DOJO.n);
        if (!un) DOJO.n = null;
        dojoBelt();
        return
    }
    {
        const n = dojoSensei(); /* he lives where he is needed: far from home and not in a scene, he is simply there */
        if (n && !n.pup)
        {
            const [hx, hz] = dojoHome();
            n.hx = hx;
            n.hz = hz;
            if (Math.hypot(n.x - hx, n.z - hz) > 60)
            {
                n.x = hx;
                n.z = hz;
                n.vx = n.vz = 0;
                if (n.g) n.g.position.set(hx, terrH(hx, hz), hz)
            }
        }
    }
    dojoBelt();
    if (!(AM && AM.m.id === 'dojo'))
    {
        DOJO.teach = null;
        if (DOJO.dummy) dojoDummy(0)
    }
    else
    {
        const st = curStep();
        if (st && st.dojoL != null && mode === 'play')
        {
            /* a lesson always has its dummy, standing where it belongs and still a live puppet */
            const q = dojoDummy(1);
            if (q)
            {
                if (!C4.pups.includes(q)) C4.pups.push(q);
                const [x, z] = dojoAt();
                q.x = q.pup.tx = x - 1.4;
                q.z = q.pup.tz = z + .6
            }
        }
    }
}
/* a hit Danny landed: in a lesson, the right move on the dummy counts */
function dojoHit(n, ty)
{
    if (!AM || AM.m.id !== 'dojo' || !DOJO.teach || n !== DOJO.dummy) return;
    const st = curStep();
    if (!st || st.dojoL == null) return;
    if (!DOJO.teach.includes(ty))
    {
        if (DOJO.n && TT > (DOJO.nagT || 0))
        {
            DOJO.nagT = TT + 4;
            bubble(DOJO.n, pick(['That was a punch. I asked for something else.', 'Again. The new one.', 'Closed fist. Start over.']), 2.2)
        }
        return
    }
    DOJO.hits++;
    sfx('ok');
    if (DOJO.n && TT > (DOJO.okT || 0))
    {
        DOJO.okT = TT + 2.5;
        bubble(DOJO.n, pick(['Better.', 'Through him, not at him.', 'Again.', 'Hm. Acceptable.', 'Hips. HIPS. …Yes.', 'Good. Now mean it.']), 1.8)
    }
    updObj()
}

function dojoLesson(i)
{
    const L = DOJOL[i];
    DOJO.teach = L.mv;
    DOJO.bias = .8;
    DOJO.hits = 0;
    DOJO.need = L.need;
    dojoDummy(1)
}
const dojoRide = () => mtnNear() ? '' : '\nRide up the mountain first: the trail sign on the plaza by the Rec Center';
const dojoLab = i => dojoRide() + '\n' + DOJOL[i].t + ': land ' + DOJOL[i].need + ' ' + DOJOL[i].nm + ' on the training dummy (' + Math.min(DOJO.hits, DOJO.need) + '/' + DOJOL[i].need + ')\nStand next to the dummy and attack';
const dojoGoal = () => !mtnNear() ? [DOJO_AT[0], DOJO_AT[1] - 1] : DOJO.dummy ? [DOJO.dummy.x, DOJO.dummy.z] : dojoAt();
/* ---- cutscene helpers: Sensei and Danny perform a move (atkPose driven by hand, not by the fight code) */
function dojoPup(on)
{
    const n = dojoSensei();
    if (on)
    {
        if (!n.pup)
        {
            n.grab = 1;
            n.pup = {
                tx: n.x,
                tz: n.z,
                v: 2.2,
                st: '',
                y: null,
                t: 0,
                face: n.a || 0,
                lean: 0,
                lie: 0
            };
            n.g.rotation.order = 'YXZ';
            if (!C4.pups.includes(n)) C4.pups.push(n)
        }
    }
    else if (n.pup)
    {
        n.pup = null;
        n.grab = 0;
        C4.pups = C4.pups.filter(q => q !== n);
        if (n.g)
        {
            n.g.rotation.x = 0;
            n.g.rotation.z = 0
        }
        n.hx = n.x;
        n.hz = n.z
    }
    return n
}
async function dojoMove(who, ty, hitFn)
{
    const d = ATK[ty].d * 1.35;
    let t = 0,
        hit = 0; /* the conversation box holds a speaker's facing until it is let go */
    SCENE = null;
    if (who !== 'D' && who.pup) who.a = who.pup.look ? Math.atan2(who.pup.look[0] - who.x, who.pup.look[1] - who.z) : who.pup.face;
    const set = k => g =>
    {
        try
        {
            atkPose(g, ty, k)
        }
        catch (e)
        {}
    };
    while (t < d)
    {
        const k = t / d;
        if (who === 'D')
        {
            if (C4.dan) C4.dan.post = set(k)
        }
        else if (who.pup) who.pup.post = set(k);
        if (!hit && k >= .42)
        {
            hit = 1;
            try
            {
                maWhoosh(.05)
            }
            catch (e)
            {}
            if (hitFn) hitFn()
        }
        await c4Wt(.033);
        t += .033
    }
    const clr = g =>
    {
        const q = g.P;
        if (q && q.lR)
        {
            q.lR.rotation.z = 0;
            q.lR.rotation.y = 0;
            if (q.lL)
            {
                q.lL.rotation.z = 0;
                q.lL.rotation.y = 0
            }
            if (q.hR) q.hR.rotation.x = 0;
            if (q.hL) q.hL.rotation.x = 0
        }
        g.HPA = null;
        try
        {
            fistSet(q, null)
        }
        catch (e)
        {}
    };
    if (who === 'D')
    {
        if (C4.dan) C4.dan.post = null;
        clr(PM)
    }
    else
    {
        if (who.pup) who.pup.post = null;
        clr(who.g)
    }
}
const dojoThud = () =>
{
    const d = DOJO.dummy;
    if (d && d.pup) d.pup.lean = .24;
    sfx('hit')
};
/* V458 the intro: on the plaza by the trail sign, then the truck, then the last of the stairs to the summit */
function mtnPath()
{
    const P_ = [];
    for (let i = 22; i >= 0; i -= .5)
    {
        const q = mtnStep(i);
        P_.push([q.x, q.z])
    }
    P_.push([MTN.x - .4, MTN.z + 18.2], [MTN.x, MTN.z + 16.4], [MTN.x + .2, MTN.z + 12.5], [MTN.x + .6, MTN.z + 3.2]);
    const L = [0];
    for (let k = 1; k < P_.length; k++) L.push(L[k - 1] + Math.hypot(P_[k][0] - P_[k - 1][0], P_[k][1] - P_[k - 1][1]));
    return {
        len: L[L.length - 1],
        at: d =>
        {
            d = Math.max(0, Math.min(L[L.length - 1], d));
            let k = 1;
            while (k < L.length - 1 && L[k] < d) k++;
            const t = (d - L[k - 1]) / Math.max(1e-6, L[k] - L[k - 1]);
            return [P_[k - 1][0] + (P_[k][0] - P_[k - 1][0]) * t, P_[k - 1][1] + (P_[k][1] - P_[k - 1][1]) * t]
        }
    }
}
/* V469 both walk the path at one steady speed (the path's own pace), each chasing a point a little ahead on it, so the stride is even and they face along the stairs;
   it used to hand them a target only 45 cm ahead, which they kept reaching and stopping at: feet flickering, and facing snapping about */
async function dojoClimb(s, from, to, secs, camF)
{
    const W = mtnPath(),
        D = C4.dan;
    secs = Math.max(secs, Math.abs(to - from) / 1.45); /* V473 a walking pace (it was nearly a jog, legs a blur) */
    const v = Math.abs(to - from) / secs;
    let t = 0;
    s.pup.look = null;
    D.look = null;
    s.pup.v = D.v = v;
    while (t < secs && !(CINE && CINE.skipped))
    {
        const k = t / secs,
            d = from + (to - from) * k; /* V494 near the top both targets ran off the end of the path and became the same point: Danny walked into the sensei and they merged. Keep him 2 m behind */
        const b = W.at(Math.min(W.len, d + 3.1)),
            a = W.at(Math.min(W.len - 2.1, d + 1.1));
        D.tx = a[0];
        D.tz = a[1];
        s.pup.tx = b[0];
        s.pup.tz = b[1];
        D.y = mtnStairY(P.x, P.z);
        s.pup.y = mtnStairY(s.x, s.z);
        if (camF) camF(k);
        await c4Wt(.033);
        t += .033
    }
    if (CINE && CINE.skipped)
    {
        const a = W.at(to),
            b = W.at(Math.min(W.len, to + 2));
        P.x = D.tx = a[0];
        P.z = D.tz = a[1];
        s.x = s.pup.tx = b[0];
        s.z = s.pup.tz = b[1]
    }
}
async function dojoIntro(done)
{
    const [cx, cz] = dojoCamp(), cy = terrH(cx, cz), [x, z] = dojoAt();
    await c6Cine(async () =>
    {
        const s = dojoPup(1); /* V515 always on the plaza under the trail sign for this scene (a replay or a jump could leave him up on the mountain) */
        {
            s.x = s.pup.tx = cx + .3;
            s.z = s.pup.tz = cz + 1.2;
            try
            {
                c4PupPlace(s, 0)
            }
            catch (e)
            {}
            if (s.g) s.g.position.set(s.x, cy, s.z)
        } /* and Danny beside him, not in the camera's line to him */
        {
            const dx = cx - 1.1,
                dz = cz + 2.1;
            c4DanAt(dx, dz, Math.atan2(s.x - dx, s.z - dz));
            s.pup.look = [dx, dz]
        }
        c4Shot([cx + 7.5, cy + 2.6, cz + 6.5], [cx, cy + 1, cz - .5]);
        c4Shot([cx + 6, cy + 2.2, cz + 5.2], [cx, cy + 1.1, cz - .5], .3);
        await c8Lines([
            [null, 'Six in the morning. On the brick plaza by the Rec Center, under a wooden trail sign nobody has ever read, a small old man in a white uniform and a wide straw hat is waiting like he has been waiting a while. His grey mustache hangs down past his chin.', 4.4]
        ]);
        c4Shot([cx + 4.4, cy + 1.7, cz + 5.4], [cx - .4, cy + 1.3, cz + 1.6]); /* V515 a two-shot in front of the trail sign, so its posts and board stay behind them */
        await c8Lines([
            [s, 'You are the boy from the Hughes footage. Daniel.'],
            [DANNY, 'It\'s Danny.'],
            [s, 'No. I shall call you Daniel-san.'],
            [DANNY, '…We won that, you know.'],
            [s, 'You survived that. I watched it four times. You throw a punch like you are trying to get rid of your own arm.'],
            [DANNY, '…Who are you?'],
            [s, 'Bei Ye Pong. Thirty-one years I mopped that building. Fifth-degree black belt for twenty-nine of them. Nobody ever asks the custodian.'],
            [s, 'The war is over and you are still walking around with your fists closed. That is how the next one starts. Open your hand, Daniel-san.'],
            [DANNY, 'Like this?'], /* V506 'Like this?' is the reply button, then he shows it */ async () =>
                {
                    SCENE = null;
                    await dojoMove('D', 'palmD');
                    await c4Wt(.2)
                }, [s, 'Worse than I thought. Good. Then there is plenty to do.'],
                [DANNY, 'So we train here? On the plaza?'], [s, 'Here there are leaf blowers and people with opinions. Not here. Up.'], [DANNY, 'Up where?'], [s, 'Let us take a walk, Daniel-san.']
        ]);
        /* the mountain: stone pillars standing in a sea of cloud */
        /* V480 the title goes up the moment the mountain is first on screen (big() without 'now' queued it until the cutscene ended) */
        await c4Fade(async () =>
        {
            big('THE MOUNTAIN', 4200, 1);
            S.dojoUp = 1;
            mtnGroup(1);
            dojoYard(1);
            dojoTrail(0);
            const W = mtnPath(),
                a = W.at(.3),
                b = W.at(2.3);
            c4DanAt(a[0], a[1], 0);
            C4.dan.y = mtnStairY(a[0], a[1]);
            s.x = s.pup.tx = b[0];
            s.z = s.pup.tz = b[1];
            s.pup.y = mtnStairY(b[0], b[1]);
            c4PupPlace(s, 0);
            c4Shot([x + 95, 30, z + 120], [x, -12, z]);
            c4Shot([x + 70, 22, z + 92], [x, -6, z], .12)
        });
        c1Sub('', 'Two hours north, past the end of the last bus line, the road gives out at the foot of a stone stair. He does not say how many steps there are. He does not have to.');
        await c4Wt(5.2);
        c1Sub(null);
        /* up the last of the stairs, the camera out over the drop */
        const W = mtnPath(),
            half = W.len - 13;
        await dojoClimb(s, .3, half, 7.5, k =>
        {
            const a = Math.atan2(P.z - MTN.z, P.x - MTN.x),
                r = 31 - 4 * k;
            c4Shot([MTN.x + Math.cos(a + .18) * r, (C4.dan.y || 0) + 4.5 - k, MTN.z + Math.sin(a + .18) * r], [P.x, (C4.dan.y || 0) + 1.1, P.z], 2.2)
        });
        await c8Lines([
            [DANNY, 'How many… steps… was that?'],
            [s, 'Two thousand one hundred and eight. You will count them yourself tomorrow.']
        ]);
        /* through the red gate onto the summit */
        c4Shot([x + 5, 3.6, z + 9], [x, 1.6, z + 15.5]);
        await dojoClimb(s, half, W.len - .5, 6.2, k => c4Shot([x + 4.2, 2.6 + .6 * k, Math.min(z + 12, P.z - 6.5)], [P.x, 1.2, P.z], 2));
        dojoStop(s);
        c4Shot([x + 3.6, 1.9, z + 6.2], [x + .6, 1.3, z + 2.4], 1.6);
        await c8Lines([
            [null, 'A flat stone courtyard at the top of the world. A wooden deck, a rack of staffs, a pavilion, and nothing in any direction but stone and cloud.', 3.6],
            [DANNY, '…Okay. This is better than the plaza.'],
            [s, 'Everything is better than the plaza. Stand there.']
        ])
    }, done,
    {
        fade: async () =>
        {
            const s = dojoPup(1);
            mtnGroup(0);
            c4DanAt(cx + 1.25, cz + .85, Math.atan2(s.x - (cx + 1.25), s.z - (cz + .85)));
            s.pup.look = [P.x, P.z]
        },
        after: () =>
        {
            const s = dojoPup(0);
            if (C4.dan) C4.dan.y = null;
            const [hx, hz] = dojoHome();
            if (s)
            {
                s.x = s.hx = hx;
                s.z = s.hz = hz;
                if (s.g) s.g.position.set(hx, 0, hz)
            }
            if (!mtnNear())
            {
                goOut(x + 1.6, z + 1.4)
            }
        }
    })
}
/* the two of them come to a stop on the deck, facing each other */
function dojoStop(s)
{
    const [x, z] = dojoAt();
    C4.dan.y = null;
    s.pup.y = null;
    C4.dan.v = s.pup.v = 1.6;
    C4.dan.tx = x + .6;
    C4.dan.tz = z + 1.6; /* V480 a conversation apart (about 1.2 m), not across the deck */
    s.pup.tx = x + 1.2;
    s.pup.tz = z + .5; /* they turn to each other once they get there */
    s.pup.look = [x + .6, z + 1.6];
    C4.dan.look = [x + 1.2, z + .5]
}
/* lesson i: he shows the two moves on the dummy, with a line for each */
const DOJOSAY = [
    [
        ['The fist is a hammer, Daniel-san. The open hand is a door. Heel of the palm, both hands, through him. Not at him.', 'And the edge of the hand. Small. Fast. It does not announce itself.'], 'Through him.', 'Six. On the dummy. Go.'
    ],
    [
        ['Daniel-san. You kick like you are closing a car door. A kick is a wheel. The hip turns. The leg only comes along for the ride.', 'And when your back is to him you are not running away. You are loading.'], 'A wheel.', 'Five. And breathe out when it lands.'
    ],
    [
        ['Everybody says never leave the ground. Everybody is right, mostly. The left knee lies. The right foot tells the truth.', 'And if he is too close for any of it: the knee. Pull him down onto it.'], 'That cannot be legal.', 'It is a bicycle, Daniel-san. Four.'
    ]
];
async function dojoDemo(done, i)
{
    const [x, z] = dojoAt(), y = terrH(x, z), L = DOJOL[i], T = DOJOSAY[i];
    await c6Cine(async () =>
    {
        const s = dojoPup(1),
            d = DOJO.dummy;
        c4Shot([x + 2.6, y + 1.9, z + 4.6], [d.x + .5, y + 1.15, d.z]);
        if (i === 0) big('LESSON ONE', 1400);
        else if (i === 1) big('LESSON TWO', 1400);
        else big('LESSON THREE', 1400);
        await c8Lines([
            [s, T[0][0]]
        ]);
        c4Shot([d.x + 1.2, y + 1.5, d.z + 3.4], [d.x + .6, y + 1.1, d.z]);
        await dojoMove(s, L.mv[0], dojoThud);
        await c4Wt(.35);
        await dojoMove(s, L.mv[0], dojoThud);
        await c4Wt(.4);
        await c8Lines([
            [s, T[0][1]]
        ]);
        await dojoMove(s, L.mv[1], dojoThud);
        await c4Wt(.35);
        await dojoMove(s, L.mv[1], dojoThud);
        await c4Wt(.4);
        c4Shot([x + 3.6, y + 1.7, z + 3.2], [x + .6, y + 1.3, z]);
        await c8Lines([
            [DANNY, T[1]],
            [s, T[2]]
        ])
    }, done,
    {
        fade: async () =>
        {
            const d = dojoDummy(1),
                s = dojoPup(1);
            s.x = d.x + 1.25;
            s.z = d.z;
            s.pup.tx = s.x;
            s.pup.tz = s.z;
            s.pup.look = [d.x, d.z];
            s.pup.face = -PI / 2;
            c4PupPlace(s, 0);
            c4DanAt(d.x + 1.95, d.z + 1.25, Math.atan2(-1.3, -1.25))
        },
        after: () =>
        {
            const s = dojoPup(0),
                [x2, z2] = dojoAt();
            s.x = x2 + 2.6;
            s.z = z2 - 1.8;
            s.hx = s.x;
            s.hz = s.z;
            s.a = -.6;
            if (s.g)
            {
                s.g.position.set(s.x, terrH(s.x, s.z), s.z);
                s.g.rotation.y = s.a
            }
        }
    })
}
/* three weeks of mornings: the two of them side by side, the same form, at dawn, at noon, at dusk */
/* V470 the headband: a white cloth band tied round Danny's head (two short tails at the back); and a dark blindfold for the stick drill */
/* V500 a smooth ring round the head between heights lo and hi: at each angle it sits just outside the outermost surface there (hair or skin), so it
   wraps the forehead and goes over the hair without spikes poking through */
function dojoBandRing(g, lo, hi)
{
    const H = dojoHoodGeo(
    {
        g
    }, lo - .02, hi + .02, 0);
    if (!H) return null;
    const P_ = H.attributes.position,
        NB = 48,
        R = new Float32Array(NB);
    for (let i = 0; i < P_.count; i++)
    {
        const x = P_.getX(i),
            z = P_.getZ(i),
            b = ((Math.round(Math.atan2(x, z) / TAU * NB) % NB) + NB) % NB,
            r = Math.hypot(x, z);
        if (r > R[b]) R[b] = r
    }
    for (let it = 0; it < NB; it++)
    {
        if (!R[it])
        {
            let a = 1;
            while (!R[(it + a) % NB] && a < NB) a++;
            R[it] = R[(it + a) % NB]
        }
    }
    const S2 = [];
    for (let i = 0; i < NB; i++) S2.push((R[(i + NB - 1) % NB] + 2 * R[i] + R[(i + 1) % NB]) / 4 + .007);
    const pos = [],
        nor = [],
        ix = [];
    for (let i = 0; i <= NB; i++)
    {
        const a = i / NB * TAU,
            r = S2[i % NB],
            sx = Math.sin(a),
            cz = Math.cos(a);
        pos.push(sx * r, hi, cz * r, sx * (r + .004), lo, cz * (r + .004));
        nor.push(sx, 0, cz, sx, 0, cz)
    }
    for (let i = 0; i < NB; i++)
    {
        const q = i * 2;
        ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2)
    }
    const G = new THREE.BufferGeometry();
    G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    G.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    G.setIndex(ix);
    return G
}

function dojoBand(g, on, dark)
{
    const h = g && g.P && g.P.head;
    if (!h) return;
    const k = dark ? 'dojoBlind' : 'dojoBand';
    if (h.userData[k])
    {
        h.remove(h.userData[k]);
        h.userData[k] = null
    }
    if (!on) return;
    const M = new THREE.MeshStandardMaterial(
        {
            color: dark ? 0x15161a : 0xf4f1ea,
            roughness: .85,
            side: THREE.DoubleSide
        }),
        b = new THREE.Group();
    b.userData.noMerge = 1;
    /* V500 the band is cut from his own head (skin and hair both, lifted 6-8 mm), just above the brows (the blindfold across the eyes), so it wraps the
       forehead and goes over the hair at the sides and back like real cloth; the red sun sits dead centre on its front. Old ring as a fallback */
    const lo = dark ? .112 : .192,
        hi = dark ? .182 : .242,
        G = dojoBandRing(g, lo, hi);
    if (G)
    {
        b.add(new THREE.Mesh(G, M));
        if (!dark)
        {
            const P_ = G.attributes.position,
                N_ = G.attributes.normal;
            let bi = -1,
                bz = -9;
            for (let i = 0; i < P_.count; i++)
            {
                if (Math.abs(P_.getX(i)) < .03 && P_.getZ(i) > bz)
                {
                    bz = P_.getZ(i);
                    bi = i
                }
            }
            if (bi >= 0)
            {
                const red = new THREE.Mesh(new THREE.CircleGeometry(.022, 18), new THREE.MeshStandardMaterial(
                {
                    color: 0xb0202a,
                    roughness: .8
                }));
                const nn = new THREE.Vector3(N_.getX(bi), N_.getY(bi), N_.getZ(bi)).normalize();
                red.position.set(0, (lo + hi) / 2, P_.getZ(bi) + .003);
                red.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), nn);
                b.add(red)
            }
        }
        let bz = 0;
        {
            const P_ = G.attributes.position;
            for (let i = 0; i < P_.count; i++)
                if (Math.abs(P_.getX(i)) < .03 && P_.getZ(i) < bz) bz = P_.getZ(i)
        }
        for (const sx of [-1, 1])
        {
            const t = new THREE.Mesh(bgeo(.035, .17, .006), M);
            t.position.set(sx * .025, (lo + hi) / 2 - .085, bz - .012);
            t.rotation.set(.3, 0, sx * .22);
            b.add(t)
        }
        h.add(b);
        h.userData[k] = b;
        return
    }
    const r = new THREE.Mesh(new THREE.CylinderGeometry(.2, .205, dark ? .07 : .058, 32, 1, true), M);
    r.scale.set(.88, 1, 1.04);
    b.add(r);
    if (!dark)
    {
        const red = new THREE.Mesh(new THREE.CircleGeometry(.024, 16), new THREE.MeshStandardMaterial(
        {
            color: 0xb0202a,
            roughness: .8
        }));
        red.position.set(0, 0, .2155);
        b.add(red)
    }
    for (const sx of [-1, 1])
    {
        const t = new THREE.Mesh(bgeo(.04, .18, .008), M);
        t.position.set(sx * .03, -.09, -.215);
        t.rotation.set(.3, 0, sx * .22);
        b.add(t)
    }
    b.position.set(0, dark ? .135 : .18, .006);
    h.add(b);
    h.userData[k] = b
}
/* worn on the mountain once he has it */
function dojoBandTick()
{
    if (!PM) return;
    const want = !!(S && S.dojoBand && mtnNear());
    const h = PM.P && PM.P.head;
    if (!h) return; /* V481 the headband and the propeller hat never go on together: the hat is off on the mountain while he wears the band, and back on when he leaves */
    if (want && PM.P.prop && PM.P.prop.visible)
    {
        DOJO.hatOff = 1;
        setHat(0)
    }
    else if (!want && DOJO.hatOff && !mtnNear())
    {
        DOJO.hatOff = 0;
        setHat(S.pledged)
    }
    if (want && !h.userData.dojoBand) dojoBand(PM, 1);
    else if (!want && h.userData.dojoBand) dojoBand(PM, 0)
}
/* V475 a line that plays by itself: the same speech balloon as the conversation box (name, line, tail), over the speaker's head, gone after secs; no Continue, the scene keeps moving */
async function dojoSay(n, text, secs)
{
    let e = $('sayb');
    if (!e)
    {
        e = document.createElement('div');
        e.id = 'sayb';
        e.innerHTML = '<div class="sayn"></div><div class="sayl"></div>';
        document.body.appendChild(e)
    }
    e.querySelector('.sayn').textContent = n === DANNY ? 'Danny Kowalski' : [n.name, n.title].filter(Boolean).join(' · ');
    e.querySelector('.sayl').textContent = text;
    e.hidden = false;
    const v = new THREE.Vector3(),
        pos = () =>
        {
            const g = n === DANNY ? PM : n.g;
            const h = g && g.P && g.P.head;
            if (h)
            {
                h.getWorldPosition(v);
                v.y += .45
            }
            else v.set(n.x, (g ? g.position.y : 0) + 2.1, n.z);
            v.project(cam);
            const W = innerWidth,
                H = innerHeight,
                x = clamp((v.x + 1) / 2 * W, e.offsetWidth / 2 + 8, W - e.offsetWidth / 2 - 8),
                y = clamp((1 - v.y) / 2 * H - 16, e.offsetHeight + 10, H - 20);
            e.style.left = x + 'px';
            e.style.top = y + 'px'
        };
    const t0 = performance.now();
    let tt = TT;
    while ((TT - tt) < secs && performance.now() - t0 < secs * 1000 + 4000 && !(CINE && CINE.skipped))
    {
        pos();
        await (CINE ? c4Wt(.033) : new Promise(r => setTimeout(r, 33)))
    }
    e.hidden = true
}
async function dojoMontage(done)
{
    const [x, z] = dojoAt(), y = terrH(x, z), gt0 = S.gt, tmp = [];
    let stick = null;
    const add = m =>
    {
        m.userData.noMerge = 1;
        sc.add(m);
        tmp.push(m);
        return m
    };
    await c6Cine(async () =>
    {
        const s = dojoPup(1); /* C4.dan is replaced by every c4DanAt, so always reach for the current one */
        /* 0. the headband */
        c4Shot([x + 2.6, y + 1.75, z + 2.4], [x + 1, y + 1.45, z], 0);
        c4Shot([x + 2.2, y + 1.7, z + 2], [x + 1, y + 1.5, z], .3);
        /* V495 the three weeks talk opens the montage (it was said before the last practice, long before) */
        await c8Lines([
            [s, 'Good. Now we see what three weeks does to you.'],
            [DANNY, 'Three weeks? I have classes.'],
            [s, 'Mornings. Before your classes, before the sun. Every day.'],
            [DANNY, 'Every day?'],
            [s, 'Every day. Starting now.']
        ]);
        s.pup.post = g =>
        {
            const q = g.P;
            if (q && q.aR)
            {
                q.aR.rotation.set(-1.3, 0, -.1);
                q.eR.rotation.set(-.4, 0, 0)
            }
        };
        const band = add(new THREE.Mesh(new THREE.TorusGeometry(.12, .02, 6, 16), new THREE.MeshStandardMaterial(
        {
            color: 0xf4f1ea,
            roughness: .85
        })));
        {
            const hp = new THREE.Vector3();
            (s.g.P.hR || s.g).getWorldPosition(hp);
            band.position.copy(hp);
            band.rotation.x = PI / 2
        }
        /* V481 first the propeller hat comes off: both hands up to it, lifted away, and set down; he trains bareheaded */
        if (PM.P.prop && PM.P.prop.visible)
        {
            C4.dan.post = g =>
            {
                const q = g.P;
                if (q && q.aL)
                {
                    q.aL.rotation.set(-2.7, 0, -.35);
                    q.aR.rotation.set(-2.7, 0, .35);
                    q.eL.rotation.set(-1.2, 0, 0);
                    q.eR.rotation.set(-1.2, 0, 0)
                }
            };
            await c4Wt(.45);
            DOJO.hatOff = 1;
            setHat(0);
            sfx('ui');
            C4.dan.post = g =>
            {
                const q = g.P;
                if (q && q.aR)
                {
                    q.aR.rotation.set(-1, 0, .2);
                    q.eR.rotation.set(-.6, 0, 0)
                }
            };
            await c4Wt(.4);
            C4.dan.post = null;
            await c4Wt(.2)
        }
        await c8Lines([
            [s, 'Before we begin. This was mine. Now it is yours.'],
            [DANNY, 'A headband?'],
            [s, 'It keeps the sweat out of your eyes. And it reminds you why you came up here. Tie it.']
        ]);
        s.pup.post = null;
        {
            const hp = new THREE.Vector3();
            PM.P.head.getWorldPosition(hp);
            const a = band.position.clone();
            for (let t = 0; t <= 1.001; t += .1)
            {
                band.position.lerpVectors(a, hp, t);
                band.position.y += Math.sin(t * PI) * .2;
                await c4Wt(.04)
            }
            band.visible = false
        }
        C4.dan.post = g =>
        {
            const q = g.P;
            if (q && q.aL)
            {
                const w = Math.sin(TT * 14) * .15;
                q.aL.rotation.set(-2.6, 0, .6);
                q.aR.rotation.set(-2.6, 0, -.6);
                q.eL.rotation.set(-1.6 + w, 0, 0);
                q.eR.rotation.set(-1.6 - w, 0, 0)
            }
        };
        await c4Wt(1.1);
        C4.dan.post = null;
        S.dojoBand = 1;
        dojoBand(PM, 1);
        sfx('ui');
        big('THREE WEEKS', 1800);
        await c4Wt(1);
        const beat = async (gt, cam, mv, sub) =>
        {
            await c4Fade(async () =>
            {
                S.gt = gt;
                try
                {
                    lighting()
                }
                catch (e)
                {}
                c4Shot(cam[0], cam[1]);
                c4Shot(cam[2], cam[1], .2)
            });
            c1Sub('', sub);
            for (const m of mv)
            {
                await Promise.all([dojoMove(s, m), dojoMove('D', m)]);
                await c4Wt(.25)
            }
            c1Sub(null)
        };
        /* 1. the open hand at six in the morning */
        await beat(6.2, [
            [x + 1, y + 1.5, z + 6.2],
            [x + 1, y + 1.15, z],
            [x + 1, y + 1.7, z + 5.2]
        ], ['palmD', 'chop', 'palmD'], 'Every morning at six. The open hand, two hundred times.');
        /* 2. blindfolded, the stick */
        await c4Fade(async () =>
        {
            S.gt = 9.5;
            try
            {
                lighting()
            }
            catch (e)
            {}
            c4DanAt(x, z + .4, PI / 2);
            s.x = s.pup.tx = x + 1.75;
            s.z = s.pup.tz = z + .4;
            s.pup.face = -PI / 2;
            s.pup.look = null;
            c4PupPlace(s, 0);
            dojoBand(PM, 1, 1);
            stick = new THREE.Mesh(new THREE.CylinderGeometry(.018, .022, 1.35, 8), mt(0x8a6a3a, .7));
            stick.userData.noMerge = 1;
            stick.position.set(0, -.62, .04);
            (s.g.P.hR || s.g).add(stick);
            c4Shot([x + .9, y + 1.5, z + 3.6], [x + .85, y + 1.2, z + .4]);
            c4Shot([x + .9, y + 1.4, z + 3.2], [x + .85, y + 1.2, z + .4], .15)
        });
        c1Sub('', 'Blindfolded. He only says "listen."');
        for (let r = 0; r < 5; r++)
        {
            const side = r % 3 === 2 ? 0 : (r % 2 ? 1 : -1);
            let t = 0;
            const T = .95;
            while (t < T)
            {
                const k = t / T,
                    sw = k < .45 ? k / .45 : k < .62 ? 1 : 1 - (k - .62) / .38;
                s.pup.post = g =>
                {
                    const q = g.P;
                    if (q && q.aR)
                    {
                        q.aR.rotation.set(-2.9 + sw * 2.1, 0, -.15);
                        q.eR.rotation.set(-.2, 0, 0)
                    }
                };
                const dg = Math.max(0, Math.min(1, (k - .28) / .2)) * (k < .8 ? 1 : 1 - (k - .8) / .2);
                C4.dan.post = g =>
                {
                    const q = g.P;
                    g.position.x += Math.cos(P.face) * side * .32 * dg;
                    g.position.z -= Math.sin(P.face) * side * .32 * dg;
                    if (!side)
                    {
                        g.position.y -= .45 * dg;
                        g.rotation.x = .35 * dg
                    }
                    else g.rotation.z = -side * .22 * dg;
                    if (q && q.aL)
                    {
                        q.aL.rotation.set(-.6, 0, .4);
                        q.aR.rotation.set(-.6, 0, -.4)
                    }
                };
                if (k > .44 && k < .48) try
                {
                    maWhoosh(.05)
                }
                catch (e)
                {}
                await c4Wt(.033);
                t += .033
            }
            await c4Wt(.15)
        }
        s.pup.post = null;
        C4.dan.post = null;
        c1Sub(null);
        await dojoSay(s, 'Good. You heard it.', 2.2);
        /* 3. V472 balanced on top of a tall bamboo pole that the sensei holds steady at the bottom: one leg out behind, arms out like wings */
        await c4Fade(async () =>
        {
            S.gt = 13.2;
            try
            {
                lighting()
            }
            catch (e)
            {}
            dojoBand(PM, 0, 1);
            if (stick)
            {
                stick.parent && stick.parent.remove(stick);
                stick = null
            }
            const RX = x - 2.6,
                RZ = z - 1.4,
                PH = 4.6,
                BM = new THREE.MeshStandardMaterial(
                {
                    color: 0xc9a24a,
                    roughness: .55
                }),
                BN = new THREE.MeshStandardMaterial(
                {
                    color: 0x9a7a32,
                    roughness: .6
                });
            const pole = add(new THREE.Mesh(new THREE.CylinderGeometry(.045, .055, PH, 10), BM));
            pole.position.set(RX, y + PH / 2, RZ);
            for (let h = .5; h < PH; h += .55)
            {
                const nd = add(new THREE.Mesh(new THREE.CylinderGeometry(.058, .058, .035, 10), BN));
                nd.position.set(RX, y + h, RZ)
            }
            const cap = add(new THREE.Mesh(new THREE.CylinderGeometry(.11, .08, .05, 12), BN));
            cap.position.set(RX, y + PH + .025, RZ);
            const top = y + PH + .05;
            c4DanAt(RX, RZ, PI * .5);
            C4.dan.y = top;
            s.x = s.pup.tx = RX - .42;
            s.z = s.pup.tz = RZ;
            s.pup.face = PI / 2;
            s.pup.look = null;
            c4PupPlace(s, 0);
            s.pup.post = g =>
            {
                const q = g.P;
                if (q && q.aL)
                {
                    q.aL.rotation.set(-1.25, 0, -.1);
                    q.aR.rotation.set(-1.15, 0, .1);
                    q.eL.rotation.set(-.35, 0, 0);
                    q.eR.rotation.set(-.45, 0, 0)
                }
            };
            C4.dan.post = g =>
            {
                const q = g.P;
                if (!q || !q.lL) return;
                const w = Math.sin(TT * 1.6) * .05,
                    w2 = Math.sin(TT * 2.3) * .04;
                g.rotation.x = .28 + w2;
                g.rotation.z = w;
                q.lR.rotation.set(-.28, 0, 0);
                q.kR.rotation.set(.1, 0, 0);
                q.lL.rotation.set(1.25, 0, .05);
                q.kL.rotation.set(.15, 0, 0);
                /* V481 arms out to the sides for balance (the sign had them folded into his chest) */
                q.aL.rotation.set(-.1, 0, -1.45 + w);
                q.aR.rotation.set(-.1, 0, 1.45 + w);
                q.eL.rotation.set(0, 0, 0);
                q.eR.rotation.set(0, 0, 0); /* V475 then slide him so the standing foot is right on the cap */
                if (q.fR)
                {
                    g.updateMatrixWorld(true);
                    const v = q.fR.getWorldPosition(new THREE.Vector3());
                    g.position.x += RX - v.x;
                    g.position.z += RZ - v.z;
                    g.position.y += top + .085 - v.y
                }
            };
            c4Shot([RX + 5.2, y + 1.2, RZ + 3.6], [RX, top - .6, RZ]);
            c4Shot([RX + 4.6, y + 1.4, RZ + 3.2], [RX, top - .3, RZ], .12)
        });
        c1Sub('', 'On one foot, on top of a bamboo pole. The sensei holds the bottom. Some days.');
        await c4Wt(4.2);
        c1Sub(null);
        await dojoSay(s, 'Breathe from the belly.', 2.4);
        C4.dan.post = null;
        C4.dan.y = null;
        s.pup.post = null;
        /* 4. handstand push-ups, counted out loud */
        await c4Fade(async () =>
        {
            S.gt = 17.4;
            try
            {
                lighting()
            }
            catch (e)
            {}
            SCENE = null;
            c4DanAt(x - .6, z + 1.6, PI / 2);
            s.x = s.pup.tx = x + 1.4;
            s.z = s.pup.tz = z + 2.2;
            s.pup.look = [x - .6, z + 1.6];
            s.pup.face = Math.atan2(-2, -.6);
            c4PupPlace(s, 0);
            c4Shot([x + .6, y + 1.2, z + 4.6], [x - .4, y + 1, z + 1.6]);
            c4Shot([x + .5, y + 1.1, z + 4.2], [x - .4, y + 1, z + 1.6], .12)
        });
        let hs = 0;
        C4.dan.post = g =>
        {
            const q = g.P;
            if (!q || !q.aL) return;
            const b = (Math.sin(hs) + 1) / 2;
            g.rotation.x = PI;
            g.position.y = P.y + 2.24 - .16 * b;
            q.aL.rotation.set(-PI + .1, 0, .5 + .35 * b);
            q.aR.rotation.set(-PI + .1, 0, -.5 - .35 * b);
            q.eL.rotation.set(0, 0, -1.3 * b);
            q.eR.rotation.set(0, 0, 1.3 * b);
            q.lL.rotation.set(0, 0, .05);
            q.lR.rotation.set(0, 0, -.05);
            q.kL.rotation.set(0, 0, 0);
            q.kR.rotation.set(0, 0, 0)
        };
        /* he keeps pumping while the sensei counts, in the usual conversation boxes */
        let hsOn = 1;
        (async () =>
        {
            const t0 = TT;
            while (hsOn)
            {
                hs = (TT - t0) / .85 * TAU + PI / 2;
                await new Promise(r => requestAnimationFrame(r))
            }
        })();
        await c4Wt(1.7);
        for (const n of [989, 990, 991, 992]) await dojoSay(s, n + '…', .85);
        await dojoSay(s, 'Nine hundred and ninety-three. Do not stop because I am counting slowly.', 3);
        hsOn = 0;
        C4.dan.post = null;
        /* 5. sparring: punches and blocks */
        await c4Fade(async () =>
        {
            S.gt = 18.1;
            try
            {
                lighting()
            }
            catch (e)
            {}
            SCENE = null;
            c4DanAt(x, z, PI / 2);
            s.x = s.pup.tx = x + .82;
            s.z = s.pup.tz = z;
            s.pup.face = -PI / 2;
            s.pup.look = [x, z];
            c4PupPlace(s, 0);
            C4.dan.look = [x + .82, z];
            c4Shot([x + .6, y + 1.5, z + 3.4], [x + .41, y + 1.25, z]);
            c4Shot([x + .5, y + 1.45, z + 2.8], [x + .41, y + 1.25, z], .12)
        });
        c1Sub('', 'Then he starts hitting back.');
        const block = g =>
        {
            const q = g.P;
            if (q && q.aL)
            {
                q.aL.rotation.set(-1.5, 0, .2);
                q.aR.rotation.set(-1.7, 0, -.25);
                q.eL.rotation.set(-1.9, 0, 0);
                q.eR.rotation.set(-1.7, 0, 0)
            }
        };
        const ex = async (att, mv) =>
        {
            if (att === 'D') s.pup.post = block;
            else C4.dan.post = block;
            await dojoMove(att, mv, () => sfx('hit'));
            s.pup.post = null;
            if (att !== 'D') C4.dan.post = null;
            await c4Wt(.12)
        };
        await ex('D', 'jabL');
        await ex('D', 'jabR');
        await ex(s, 'palm');
        await ex(s, 'chop');
        await ex('D', 'palm');
        await ex(s, 'jabR');
        await ex('D', 'elbow');
        c1Sub(null);
        /* back to the deck at dawn */
        await c4Fade(async () =>
        {
            S.gt = 6.1;
            try
            {
                lighting()
            }
            catch (e)
            {}
            c4DanAt(x + .1, z, 0);
            C4.dan.look = null;
            s.x = s.pup.tx = x + 1.9;
            s.z = s.pup.tz = z;
            s.pup.look = null;
            s.pup.face = 0;
            c4PupPlace(s, 0);
            c4Shot([x + 3.6, y + 1.7, z + 3.2], [x + .6, y + 1.3, z])
        });
        await c8Lines([
            [s, 'Three weeks, Daniel-san. You are no longer embarrassing. That is not the same as good.'],
            [DANNY, 'What\'s left?'],
            [s, 'A small test. Stand in the middle of the deck.']
        ])
    }, done,
    {
        fade: async () =>
        {
            dojoDummy(0);
            const s = dojoPup(1);
            s.x = x + 1.4;
            s.z = z;
            s.pup.tx = s.x;
            s.pup.tz = s.z;
            s.pup.look = null;
            s.pup.face = -PI / 2;
            c4PupPlace(s, 0);
            c4DanAt(x + .3, z, PI / 2)
        },
        after: () =>
        {
            if (stick && stick.parent) stick.parent.remove(stick);
            for (const m of tmp) m.parent && m.parent.remove(m);
            dojoBand(PM, 0, 1);
            if (C4.dan)
            {
                C4.dan.post = null;
                C4.dan.y = null;
                C4.dan.look = null
            }
            if (PM)
            {
                PM.rotation.x = 0;
                PM.rotation.z = 0
            }
            dojoPup(0);
            S.gt = 6.2;
            try
            {
                lighting()
            }
            catch (e)
            {}
            S.dojoBand = 1
        }
    })
}
/* V485 after the boss fight: Danny asks about the fire, the water, the wind and the rock. One day, the sensei says. Then a student drops out of the sky
   with news from his dojo: his top student, Ren, has gone rogue and is killing the others. The training stops today. He ties the black belt on Danny,
   leaps off the mountain with the messenger, and Danny walks back down to the campus plaza where they met. */
async function dojoBeltCine(done)
{
    const [x, z] = dojoAt(), y = terrH(x, z), [cx, cz] = dojoCamp();
    let msg = null;
    await c6Cine(async () =>
    {
        const s = dojoPup(1);
        /* V496 the first thing Danny says is the question */
        c4Shot([x - 1.6, y + 1.55, z + 1.7], [x + .5, y + 1.3, z]);
        await c8Lines([
            [DANNY, 'Hold on. Back up. You threw FIRE at me. Out of your hands.'],
            [DANNY, 'A wave. A tornado. A rock the size of a car. How is any of that real?'],
            [s, 'Fire, water, air, earth. The open hand holds all four. Most people only ever open it halfway.'],
            [DANNY, 'Teach me that. Right now. Please.'],
            [s, 'You are ready to begin, Daniel-san. That was the next lesson. Tomorrow, at dawn, we start with fire.'],
            [DANNY, 'Tomorrow. Yes. Finally.']
        ]);
        /* a student drops out of the sky with bad news */
        const ma = x + 4.2,
            mz = z + .4;
        msg = c4Pup('townies', ma, mz, Math.atan2(s.x - ma, s.z - mz), Object.assign(
        {
            tag: 'dojoMsg',
            int: null,
            name: 'Student',
            title: 'The Open Hand',
            lvl: 5
        }, NINJAO));
        if (msg)
        {
            dojoNinja(msg);
            msg.pup.y = y + 14;
            msg.pup.look = [s.x, s.z];
            c4Shot([x + 2.4, y + 2.6, z + 5.4], [x + 3.4, y + 2.2, z + .4], .3);
            let t = 0;
            const T = .75;
            while (t < T)
            {
                const k = t / T;
                msg.pup.y = y + 14 * (1 - k * k);
                msg.pup.post = g =>
                {
                    g.rotation.x = k * TAU * 1.5;
                    const q = g.P;
                    if (q && q.lL)
                    {
                        q.lL.rotation.set(-1.2, 0, 0);
                        q.lR.rotation.set(-1.2, 0, 0);
                        q.kL.rotation.set(1.8, 0, 0);
                        q.kR.rotation.set(1.8, 0, 0)
                    }
                };
                await c4Wt(.033);
                t += .033
            }
            msg.pup.y = null;
            sfx('hit');
            msg.pup.post = g =>
            {
                g.position.y -= .35;
                const q = g.P;
                if (q && q.lL)
                {
                    q.lL.rotation.set(-1.1, 0, .15);
                    q.lR.rotation.set(-.3, 0, -.15);
                    q.kL.rotation.set(1.9, 0, 0);
                    q.kR.rotation.set(1.3, 0, 0);
                    q.aR.rotation.set(-.4, 0, -.5)
                }
            };
            await c4Wt(.5);
            msg.pup.post = dojoKneel;
            s.pup.look = [ma, mz];
            C4.dan.look = [ma, mz]
        }
        c4Shot([x + 1.2, y + 1.5, z + 3.6], [x + 2.6, y + 1, z + .2], .6);
        /* V507 he turns to the messenger and stays turned to him through the news (the conversation box was turning him back to Danny) */
        const faceMsg = g =>
        {
            if (msg) g.rotation.y = Math.atan2(msg.x - s.x, msg.z - s.z)
        };
        s.pup.post = faceMsg;
        await c8Lines([
            [msg || s, 'Sensei. Forgive me. I ran the whole way.'],
            [s, 'Breathe. Then speak.'],
            [msg || s, 'It is Ren. He has gone rogue.'],
            [msg || s, 'He is taking out the other students, one by one. Not to win. To kill. Three are already gone.'],
            [s, 'Not Ren... He is my best student.'],
            [msg || s, 'He says he is waiting for you.']
        ]);
        s.pup.post = null;
        c4Shot([x + 3, y + 1.5, z + 2.4], [x + .5, y + 1.35, z], .6);
        s.pup.look = [P.x, P.z];
        C4.dan.look = [s.x, s.z];
        await c8Lines([
            [s, 'Then the training stops today, Daniel-san. Not because of you. Because of him.'],
            [DANNY, 'Today? What about the fire? You said tomorrow.'],
            [s, 'I know what I said. Ren comes first. When this is over, I will teach you the rest. Stand still.']
        ]);
        /* the belt */
        c4Shot([x + 1.6, y + 1.25, z + 1.9], [x + .35, y + 1, z]);
        c1Sub('', 'He ties a black belt round his waist, twice, and pulls the knot hard enough to hurt.');
        S.belt = 1;
        dojoBelt();
        sfx('lvl');
        await c4Wt(3.4);
        c1Sub(null);
        big('BLACK BELT', 2200);
        c4Shot([x + 3, y + 1.6, z + 2.6], [x + .4, y + 1.3, z]);
        await c8Lines([
            [s, 'A belt holds up your pants. What you learned holds up everything else.'],
            [s, 'Do not start fights. Finish them. And do not follow me.'],
            [DANNY, 'Will I see you again?'],
            [s, 'When you are ready to open the hand all the way.']
        ]);
        /* he goes: a bow, a crouch, and up off the mountain into the cloud with his student */
        s.pup.post = g =>
        {
            const q = g.P;
            if (q && q.spine) q.spine.rotation.x = .55
        };
        await c4Wt(.9);
        s.pup.post = g =>
        {
            g.position.y -= .25;
            const q = g.P;
            if (q && q.lL)
            {
                q.kL.rotation.set(1.2, 0, 0);
                q.kR.rotation.set(1.2, 0, 0);
                q.lL.rotation.set(-.6, 0, 0);
                q.lR.rotation.set(-.6, 0, 0)
            }
        };
        await c4Wt(.4);
        c4Shot([x - 1.2, y + 1.2, z + 4.2], [x + 1.5, y + 5, z], .4);
        sfx('whiff');
        {
            let t = 0;
            const T = 1.4;
            const sy = y,
                a0 = s.x,
                b0 = s.z;
            while (t < T)
            {
                const k = t / T;
                s.pup.y = sy + 18 * k * k + 3 * k;
                s.pup.post = g =>
                {
                    const q = g.P;
                    if (q && q.aL)
                    {
                        q.aL.rotation.set(-2.9, 0, -.2);
                        q.aR.rotation.set(-2.9, 0, .2)
                    }
                };
                if (msg)
                {
                    msg.pup.y = sy + 18 * k * k + 3 * k;
                    msg.pup.post = null
                }
                {
                    const dx = k * 6;
                    s.x = s.pup.tx = a0 + dx;
                    if (msg)
                    {
                        msg.x = msg.pup.tx = ma + dx
                    }
                }
                await c4Wt(.033);
                t += .033
            }
        }
        c4Off('dojoMsg');
        msg = null;
        s.pup.y = null;
        s.pup.post = null;
        dojoPup(0);
        C4.dan.look = null;
        c4Shot([x - 2.2, y + 1.6, z + 3], [x + 2, y + 3, z - 2], .8);
        c1Sub('', 'Then nothing up there but the wind.');
        await c4Wt(2.6);
        c1Sub(null);
        /* back down to the plaza where it started */
        await c4Fade(async () =>
        {
            S.dojoGone = 1;
            DOJO.hide = 1;
            goOut(cx + 6, cz + 5);
            c4DanAt(cx + 6, cz + 5, Math.atan2(-6, -5));
            C4.dan.v = 1.45;
            C4.dan.tx = cx + 1.2;
            C4.dan.tz = cz + .9;
            c4Shot([cx - 2, terrH(cx, cz) + 3.2, cz - 2], [cx + 3.5, terrH(cx, cz) + 1, cz + 3]) /* V485 clear of the lamp posts; he walks toward the camera */
        });
        big('BACK ON CAMPUS', 2200);
        await c4Wt(4.2);
        C4.dan.tx = P.x;
        C4.dan.tz = P.z;
        c4Shot([cx + 2.6, terrH(cx, cz) + 1.6, cz + 2.8], [cx + 1, terrH(cx, cz) + 1.2, cz + .6], .6);
        await c8Lines([
            [DANNY, 'Right here. This is where he found me.'],
            [DANNY, 'Black belt. Somewhere a guy named Ren is hunting his classmates. And I have a nine a.m.'],
            [null, 'Danny keeps the headband in his pocket.', 3]
        ])
    }, done,
    {
        fade: async () =>
        {
            DOJO.hide = 0;
            for (const n of AM ? AM.temps.slice() : [])
                if (n.dojoFoe && NP.includes(n))
                {
                    despawn(n)
                } const s = dojoPup(1);
            s.x = x + .9;
            s.z = z;
            s.pup.tx = s.x;
            s.pup.tz = s.z;
            s.pup.face = -PI / 2;
            c4PupPlace(s, 0);
            c4DanAt(x - .3, z, PI / 2);
            s.pup.look = [P.x, P.z]
        },
        after: () =>
        {
            try
            {
                c4Off('dojoMsg')
            }
            catch (e)
            {}
            dojoPup(0);
            S.dojoGone = 1;
            DOJO.hide = 1;
            if (mtnNear())
            {
                const [a, b] = dojoCamp();
                goOut(a + 1.2, b + .9)
            }
        }
    })
}
/* V471 THE STUDENTS AND THE BOSS FIGHT. Ten of the sensei's students (black gi, black head wrap, the mouth-and-nose mask cut from their own heads)
   drop out of the sky onto the summit, land crouched, bow to him, and fight Danny together. Then the sensei himself, as a boss: a health bar across the
   top of the screen, three times his normal health, and a line from him at each third */
const NINJAO = {
    shirt: 0x121216,
    sleeve: 0x121216,
    pants: 0x121216,
    hair: 0x0c0c0e,
    cap: 0,
    noLetters: 1,
    fem: false,
    look:
    {
        cl2: 'tee',
        hs2: 'buzz' /* V497 no hair under the hood */ ,
        fh: 0,
        shoe: 0x0c0c0e,
        sole: 0x060608
    }
};
/* V496 a real ninja hood (user: "better masks"): cloth cut from the head's own surface, everything except a slit across the eyes, lifted 1 cm off
   the skin so it follows the skull, brow, cheeks and chin like wrapped cloth; a thin dark-red band across the forehead and two knot tails at the back.
   (The old one was a half-sphere cap with a ring on it. It also called c3Hood, which renamed every student 'Unknown'.) */
function dojoHoodGeo(n, yLo, yHi, lift)
{
    try
    {
        const m = n.g.P.torso;
        if (!m || !m.isSkinnedMesh || !m.skeleton) return null;
        const sk = m.skeleton,
            hb = sk.bones.indexOf(n.g.P.head);
        if (hb < 0) return null;
        const g = m.geometry,
            A = g.attributes,
            SI = A.skinIndex.array,
            SW = A.skinWeight.array,
            Pp = A.position,
            N = A.normal,
            ws = A.skinWeight.normalized ? 1 / 255 : 1,
            ns = N.normalized ? (N.array instanceof Int8Array ? 1 / 127 : 1 / 32767) : 1;
        const M = new THREE.Matrix4().multiplyMatrices(sk.boneInverses[hb], m.bindMatrix),
            NM = new THREE.Matrix3().getNormalMatrix(M),
            cnt = Pp.count,
            ok = new Uint8Array(cnt),
            L = new Float32Array(cnt * 3),
            LN = new Float32Array(cnt * 3),
            v = new THREE.Vector3(),
            nv = new THREE.Vector3();
        for (let i = 0; i < cnt; i++)
        {
            let w = 0;
            for (let j = 0; j < 4; j++)
                if (SI[i * 4 + j] === hb) w += SW[i * 4 + j] * ws;
            if (w < .35) continue;
            v.fromBufferAttribute(Pp, i).applyMatrix4(M);
            nv.set(N.array[i * N.itemSize] * ns, N.array[i * N.itemSize + 1] * ns, N.array[i * N.itemSize + 2] * ns).applyMatrix3(NM).normalize();
            if (yLo != null && (v.y < yLo || v.y > yHi)) continue;
            if (yLo == null && v.z > .06 && v.y > .12 && v.y < .19 && Math.abs(v.x) < .14) continue; /* the eye slit */
            ok[i] = 1;
            L[i * 3] = v.x + nv.x * lift;
            L[i * 3 + 1] = v.y + nv.y * lift;
            L[i * 3 + 2] = v.z + nv.z * lift;
            LN[i * 3] = nv.x;
            LN[i * 3 + 1] = nv.y;
            LN[i * 3 + 2] = nv.z
        }
        const I = g.index ? g.index.array : null,
            T = I ? I.length : cnt,
            pos = [],
            nor = [];
        for (let t = 0; t < T; t += 3)
        {
            const a = I ? I[t] : t,
                b = I ? I[t + 1] : t + 1,
                c = I ? I[t + 2] : t + 2;
            if (!ok[a] || !ok[b] || !ok[c]) continue;
            for (const k of [a, b, c])
            {
                pos.push(L[k * 3], L[k * 3 + 1], L[k * 3 + 2]);
                nor.push(LN[k * 3], LN[k * 3 + 1], LN[k * 3 + 2])
            }
        }
        if (pos.length < 90) return null;
        const G = new THREE.BufferGeometry();
        G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        G.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
        return G
    }
    catch (e)
    {
        console.warn('dojoHoodGeo', e);
        return null
    }
}

function dojoNinja(n)
{
    if (!n || !n.g) return n;
    try
    {
        bodyBuild(n.g)
    }
    catch (e)
    {}
    const h = n.g.P && n.g.P.head;
    if (!h || h.userData.nwrap) return n;
    h.userData.nwrap = 1;
    const C = new THREE.MeshStandardMaterial(
        {
            color: 0x101014,
            roughness: .92,
            side: THREE.DoubleSide
        }),
        R = new THREE.MeshStandardMaterial(
        {
            color: 0x7a1018,
            roughness: .85,
            side: THREE.DoubleSide
        }),
        add = (geo, mat) =>
        {
            const o = new THREE.Mesh(geo, mat);
            o.userData.noMerge = 1;
            h.add(o);
            return o
        };
    const hg = dojoHoodGeo(n, null, null, .011);
    if (hg)
    {
        add(hg, C);
        const bg = dojoHoodGeo(n, .195, .225, .016);
        if (bg) add(bg, R)
    }
    else
    {
        const w = add(new THREE.SphereGeometry(.232, 18, 10, 0, TAU, 0, PI * .5), C);
        w.position.set(0, .13, -.01);
        w.scale.set(1, 1.05, 1.08)
    }
    for (const sx of [-1, 1])
    {
        const t = add(new THREE.BoxGeometry(.045, .2, .008), R);
        t.position.set(sx * .035, .13, -.225);
        t.rotation.set(.35, 0, sx * .25)
    }
    const k = add(new THREE.SphereGeometry(.03, 8, 6), R);
    k.position.set(0, .21, -.215);
    return n
}

function dojoNinjaSpot(i)
{
    const [x, z] = dojoAt(), a = i / 10 * TAU + .3, r = 3.4 + (i % 2) * .9;
    return [x + .6 + Math.cos(a) * r, z + .2 + Math.sin(a) * r * .8]
}
/* V474 kneeling: left foot planted forward, right knee on the ground, right forearm on the raised knee, back and head bowed */
function dojoKneel(g)
{
    const q = g.P;
    if (!q || !q.lL) return;
    g.position.y -= .43;
    q.lL.rotation.set(-1.5, 0, .08);
    q.kL.rotation.set(1.55, 0, 0);
    q.lR.rotation.set(.2, 0, -.05);
    q.kR.rotation.set(1.6, 0, 0);
    if (q.fL)
    {
        q.fL.rotation.set(0, 0, 0);
        q.fR.rotation.set(-.7, 0, 0)
    }
    if (q.spine) q.spine.rotation.x = .28;
    if (q.chest) q.chest.rotation.x = .12;
    if (q.head) q.head.rotation.x = .38;
    if (q.aL)
    {
        q.aL.rotation.set(-.15, 0, .12);
        q.eL.rotation.set(-.2, 0, 0);
        q.aR.rotation.set(-.75, 0, -.05);
        q.eR.rotation.set(-.9, 0, 0)
    }
}
async function dojoNinjaCine(done)
{
    const [x, z] = dojoAt(), y = terrH(x, z), ppl = [];
    await c6Cine(async () =>
    {
        const s = dojoPup(1);
        c4Shot([x + .6, y + 2.4, z + 7.5], [x + .6, y + 2.2, z]);
        await c4Wt(.6);
        await c8Lines([
            [s, 'Students!']
        ]);
        /* they come down out of the sky, spinning, one after another */
        for (let i = 0; i < 10; i++)
        {
            const [a, b] = dojoNinjaSpot(i);
            const n = c4Pup('townies', a, b, Math.atan2(s.x - a, s.z - b), Object.assign(
            {
                tag: 'dojoN',
                int: null,
                name: 'Student',
                title: 'The Open Hand',
                lvl: 5
            }, NINJAO));
            if (!n) continue;
            dojoNinja(n);
            n.pup.y = y + 14;
            n.pup.look = [s.x, s.z];
            ppl.push(n);
            (async () =>
            {
                let t = 0;
                const T = .75;
                while (t < T)
                {
                    const k = t / T;
                    n.pup.y = y + 14 * (1 - k * k);
                    n.pup.post = g =>
                    {
                        g.rotation.x = k * TAU * 1.5;
                        const q = g.P;
                        if (q && q.lL)
                        {
                            q.lL.rotation.set(-1.2, 0, 0);
                            q.lR.rotation.set(-1.2, 0, 0);
                            q.kL.rotation.set(1.8, 0, 0);
                            q.kR.rotation.set(1.8, 0, 0)
                        }
                    };
                    await c4Wt(.033);
                    t += .033
                }
                n.pup.y = null;
                sfx('hit');
                n.pup.post = g =>
                {
                    g.position.y -= .35;
                    const q = g.P;
                    if (q && q.lL)
                    {
                        q.lL.rotation.set(-1.1, 0, .15);
                        q.lR.rotation.set(-.3, 0, -.15);
                        q.kL.rotation.set(1.9, 0, 0);
                        q.kR.rotation.set(1.3, 0, 0);
                        q.aR.rotation.set(-.4, 0, -.5)
                    }
                };
                await c4Wt(.6);
                /* and bow to their teacher: V474 down on one knee, head bowed (it was the whole body tipped forward) */
                n.pup.post = dojoKneel
            })();
            if (i === 2) c4Shot([x + 6.5, y + 3.2, z + 6.5], [x + .6, y + 1.2, z], .3);
            await c4Wt(.28)
        }
        await c4Wt(1.6);
        c4Shot([x + 3.2, y + 1.8, z + 3.6], [x + .6, y + 1.4, z + .2], .8);
        await c8Lines([
            [DANNY, 'Where did they COME from?'],
            [s, 'These are my students. I have trained each of them for twenty years.'],
            [DANNY, 'Each of them? Twenty years? You\'re seventy.'],
            [s, 'I do not sleep much. Students. Show him.']
        ]);
        for (const n of ppl)
        {
            n.pup.post = null;
            n.pup.look = [P.x, P.z];
            n.pup.arms = -.9
        }
        await c4Wt(.8)
    }, done,
    {
        fade: async () =>
        {
            const s = dojoPup(1);
            s.x = s.pup.tx = x + 4.2;
            s.z = s.pup.tz = z - 2.6;
            s.pup.look = [x + .6, z + .2];
            c4PupPlace(s, 0);
            c4DanAt(x + .6, z + .2, Math.atan2(s.x - (x + .6), s.z - (z + .2)))
        },
        after: () =>
        {
            c4Off('dojoN');
            dojoPup(0)
        }
    })
}
async function dojoBossCall(done)
{
    const [x, z] = dojoAt(), y = terrH(x, z);
    await c6Cine(async () =>
    {
        const s = dojoPup(1);
        c4Shot([x + 3, y + 1.7, z + 3.2], [x + 1.4, y + 1.4, z - .4]);
        await c8Lines([
            [s, 'Ten of them. Twenty years each. And you are still standing.'],
            [DANNY, 'Barely. Is that it? Do I get the belt?'],
            [s, 'One opponent is left between you and that belt.'],
            [DANNY, 'Who?']
        ]);
        s.pup.post = g =>
        {
            const q = g.P;
            if (q && q.aL)
            {
                q.aL.rotation.set(-1.4, 0, .3);
                q.aR.rotation.set(-1.6, 0, -.3);
                q.eL.rotation.set(-1.4, 0, 0);
                q.eR.rotation.set(-1.2, 0, 0)
            }
        };
        c4Shot([x + 2.2, y + 1.6, z + 1.4], [s.x, y + 1.5, s.z], 1.2);
        await c8Lines([
            [s, 'Me.']
        ]);
        await c4Wt(.6);
        s.pup.post = null
    }, done,
    {
        fade: async () =>
        {
            dojoStudentsOff();
            const s = dojoPup(1);
            s.x = s.pup.tx = x + 1.9;
            s.z = s.pup.tz = z - .4;
            s.pup.look = [x + .2, z + .6];
            c4PupPlace(s, 0);
            c4DanAt(x + .2, z + .6, Math.atan2(s.x - (x + .2), s.z - (z + .6)))
        },
        after: () =>
        {
            dojoPup(0)
        }
    })
}
/* the beaten students leave the summit (bowing out happens off camera) */
function dojoStudentsOff()
{
    if (!AM) return;
    for (const n of AM.temps.slice())
        if (n.name === 'Student')
        {
            despawn(n);
            AM.temps.splice(AM.temps.indexOf(n), 1)
        }
}
/* the boss bar: across the top of the screen while the sensei is the opponent */
/* V490 the boss bar sits at the bottom (user), fitted into the gap between the health panel (bottom left) and the item slots (bottom right) */
function dojoBarFit(e)
{
    if ((e.fitT = (e.fitT || 0) - 1) > 0) return;
    e.fitT = 20;
    const W = innerWidth,
        H = innerHeight;
    let L = 0,
        R = W;
    for (const [id, side] of [
            ['bl', 0],
            ['slots', 1]
        ])
    {
        const o = $(id);
        if (!o || o.hidden) continue;
        const b = o.getBoundingClientRect();
        if (!b.width || b.bottom < H * .75) continue;
        if (side === 0) L = Math.max(L, b.right + 10);
        else R = Math.min(R, b.left - 10)
    }
    const w = Math.min(900, R - L, W * .94);
    if (w < 300)
    {
        e.style.left = '50%';
        e.style.bottom = Math.round(H * .27) + 'px';
        e.style.width = Math.min(900, W * .92) + 'px'
    }
    else
    {
        e.style.left = Math.round((L + R) / 2) + 'px';
        e.style.bottom = '2.5%';
        e.style.width = Math.round(w) + 'px'
    }
}
/* V501 a cinematic boss bar (user: "more detailed and cinematic"): the name in the display face between gold rules and diamonds, an ornate dark frame
   with gold trim and corner diamonds, a dark ribbed track with quarter marks, a red-to-gold fill with a sheen sweeping across it, a pale damage trail
   that holds for a moment and then drains, and the whole frame pulses red below a quarter. Shared by the sensei and Ren (name argument) */
function bossCSS()
{
    if ($('bosscss')) return; /* V502 the menus (planner, settings, saving, title, minigames) sit above the boss UI: it hides whenever the game is not in play, a cutscene or a conversation */
    setInterval(() =>
    {
        let ok = ['play', 'cine', 'card', 'wheel'].includes(typeof mode !== 'undefined' ? mode : 'play');
        const pl = $('planner');
        if (pl && !pl.hidden && getComputedStyle(pl).display !== 'none' && pl.offsetParent !== null) ok = false;
        for (const id of ['dojoboss', 'dbtitle', 'elhud', 'elctl', 'elcross'])
        {
            const e = $(id);
            if (e) e.style.visibility = ok ? '' : 'hidden'
        }
    }, 120);
    const st = document.createElement('style');
    st.id = 'bosscss';
    st.textContent = `
#dojoboss{position:fixed;left:50%;bottom:2.5%;transform:translateX(-50%);z-index:32;width:min(900px,92vw);pointer-events:none;text-align:center;color:#fff4e0}
#dojoboss .bbn{display:flex;align-items:center;justify-content:center;gap:12px;font-family:var(--fd,Georgia,serif);font-size:clamp(15px,2.4vw,24px);letter-spacing:.16em;text-shadow:0 2px 6px #000,0 0 18px rgba(176,32,42,.7);margin-bottom:6px}
#dojoboss .bbn i{flex:1;height:1px;background:linear-gradient(90deg,transparent,#c9a24a);max-width:160px}#dojoboss .bbn i:last-child{background:linear-gradient(270deg,transparent,#c9a24a)}
#dojoboss .bbn b{display:inline-block;width:7px;height:7px;background:#e2b64c;transform:rotate(45deg);box-shadow:0 0 8px #e2b64c}
#dojoboss .bbf{position:relative;padding:4px;background:linear-gradient(#21140c,#0b0705);border:1px solid #c9a24a;border-radius:2px;box-shadow:inset 0 0 0 1px #3a2a14,0 0 20px rgba(176,32,42,.45),0 6px 22px #000}
#dojoboss .bbf:before,#dojoboss .bbf:after{content:'';position:absolute;top:50%;width:12px;height:12px;margin-top:-6px;background:#1a0f08;border:1px solid #e2b64c;transform:rotate(45deg);box-shadow:0 0 10px rgba(226,182,76,.6)}
#dojoboss .bbf:before{left:-8px}#dojoboss .bbf:after{right:-8px}
#dojoboss .bbt{position:relative;height:clamp(14px,2.2vw,22px);overflow:hidden;background:repeating-linear-gradient(90deg,#150b07 0 5px,#1d110b 5px 10px);box-shadow:inset 0 2px 6px #000}
#dojoboss .bbd{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(#fff1cf,#e8c98a);opacity:.85;transition:width .9s cubic-bezier(.4,0,.6,1) .5s}
#dojoboss #dojobf{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(180deg,rgba(255,255,255,.25),rgba(255,255,255,0) 45%,rgba(0,0,0,.25)),linear-gradient(90deg,#5a0a10,#a8182a 35%,#dc4a32 70%,#f2b05a);transition:width .12s;box-shadow:0 0 12px rgba(220,74,50,.7);overflow:hidden}
#dojoboss #dojobf:after{content:'';position:absolute;top:0;bottom:0;width:120px;left:-140px;background:linear-gradient(90deg,transparent,rgba(255,240,200,.45),transparent);animation:bbsheen 2.6s linear infinite}
@keyframes bbsheen{to{left:110%}}
#dojoboss .bbk{position:absolute;top:0;bottom:0;width:1px;background:rgba(226,182,76,.45)}
#dojoboss #dojobs{margin-top:7px;font:italic 600 clamp(12px,1.6vw,16px) var(--fb,Archivo,Arial,sans-serif);color:#e2b64c;letter-spacing:.04em;text-shadow:0 1px 4px #000}
#dojoboss.low .bbf{animation:bblow .9s ease-in-out infinite}@keyframes bblow{50%{box-shadow:inset 0 0 0 1px #3a2a14,0 0 30px rgba(230,40,40,.9),0 6px 22px #000}}
#dbtitle{position:fixed;inset:0;z-index:33;pointer-events:none;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .5s}
#dbtitle.on{opacity:1}#dbtitle .lb{position:absolute;left:0;right:0;height:0;background:#000;transition:height .7s cubic-bezier(.2,.8,.2,1)}#dbtitle .lb.t{top:0}#dbtitle .lb.b{bottom:0}#dbtitle.on .lb{height:12vh}
#dbtitle .vg{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 35%,rgba(0,0,0,.55))}
#dbtitle .cc{position:relative;text-align:center;color:#fff4e0}
#dbtitle .kk{font:800 clamp(11px,1.6vw,15px) var(--fb,Archivo,Arial);letter-spacing:.5em;color:#e2b64c;opacity:0;transform:translateY(-8px);transition:all .6s .35s}
#dbtitle .rl{display:flex;align-items:center;justify-content:center;gap:14px;margin:10px 0}#dbtitle .rl i{height:1px;width:0;background:linear-gradient(90deg,transparent,#e2b64c);transition:width .9s .25s}#dbtitle .rl i:last-child{background:linear-gradient(270deg,transparent,#e2b64c)}
#dbtitle.on .rl i{width:min(260px,28vw)}#dbtitle .rl b{width:9px;height:9px;background:#e2b64c;transform:rotate(45deg);box-shadow:0 0 12px #e2b64c}
#dbtitle .nm{font-family:var(--fd,Georgia,serif);font-size:clamp(34px,8.5vw,92px);line-height:1;letter-spacing:.5em;opacity:0;filter:blur(6px);text-shadow:0 4px 14px #000,0 0 34px rgba(176,32,42,.9);transition:letter-spacing 1.6s cubic-bezier(.2,.8,.2,1) .2s,opacity .9s .2s,filter .9s .2s}
#dbtitle.on .nm{letter-spacing:.06em;opacity:1;filter:none}#dbtitle.on .kk,#dbtitle.on .ep,#dbtitle.on .ln{opacity:1;transform:none}
#dbtitle .ep{font:700 clamp(12px,1.9vw,18px) var(--fb,Archivo,Arial);letter-spacing:.34em;color:#ffd6a0;opacity:0;transform:translateY(8px);transition:all .7s .8s;text-shadow:0 2px 8px #000}
#dbtitle .ln{margin-top:12px;font:600 clamp(10px,1.5vw,14px) var(--fb,Archivo,Arial);letter-spacing:.2em;color:#d9c7a8;opacity:0;transition:opacity .7s 1.2s;text-shadow:0 2px 6px #000}`;
    document.head.appendChild(st)
}

function dojoBossBar(on, f, sub, name)
{
    let e = $('dojoboss');
    if (!on)
    {
        if (e) e.remove();
        return
    }
    bossCSS();
    name = name || 'SENSEI BEI YE PONG';
    if (!e)
    {
        e = document.createElement('div');
        e.id = 'dojoboss';
        e.innerHTML = `<div class="bbn"><i></i><b></b><span></span><b></b><i></i></div><div class="bbf"><div class="bbt"><div class="bbd"></div><div id="dojobf"></div>${[25,50,75].map(p=>`<div class="bbk" style="left:${p}%"></div>`).join('')}</div></div><div id="dojobs"></div>`;
        document.body.appendChild(e)
    }
    const nm = e.querySelector('.bbn span');
    if (nm.textContent !== name) nm.textContent = name;
    const w = Math.max(0, Math.min(1, f)) * 100 + '%';
    $('dojobf').style.width = w;
    const d = e.querySelector('.bbd');
    if (d.style.width !== w) d.style.width = w;
    e.classList.toggle('low', f < .25);
    $('dojobs').textContent = sub || '';
    try
    {
        dojoBarFit(e)
    }
    catch (x)
    {}
}
/* V501 the cinematic title card: the screen darkens at the edges, black letterbox bars slide in, gold rules draw outward from a diamond, the name
   settles in from wide spacing and a blur, the epithet and a last line rise in after it, and it all fades away. Shared by the sensei and Ren */
function bossCard(o)
{
    bossCSS();
    let e = $('dbtitle');
    if (e) e.remove();
    e = document.createElement('div');
    e.id = 'dbtitle';
    e.innerHTML = `<div class="vg"></div><div class="lb t"></div><div class="lb b"></div><div class="cc">${o.kicker?`<div class="kk">${o.kicker}</div>`:''}<div class="rl"><i></i><b></b><i></i></div><div class="nm">${o.name}</div><div class="rl"><i></i><b></b><i></i></div>${o.epithet?`<div class="ep">${o.epithet}</div>`:''}${o.line?`<div class="ln">${o.line}</div>`:''}</div>`;
    document.body.appendChild(e);
    void e.offsetWidth;
    setTimeout(() => e.classList.add('on'), 30);
    try
    {
        sfx('lvl')
    }
    catch (x)
    {}
    const T = o.ms || 3600;
    setTimeout(() => e.classList.remove('on'), T);
    setTimeout(() =>
    {
        if (e.parentNode) e.remove()
    }, T + 800)
}

function dojoBossTick(dt)
{
    const st = AM && AM.m.id === 'dojo' ? curStep() : null;
    const n = st && st.dojoBoss && st.foes_ && st.foes_[0];
    if (!n || mode === 'title')
    {
        if ($('dojoboss') && !(AM && AM.m.id === 'dojo2')) dojoBossBar(0); /* V486 outside the sensei boss fight the effects still play out (the elements, Ren) */
        if (DBF.mv) dbClear();
        else if (DBF.fx.length && mode !== 'title') dbFxTick(dt || 0);
        return
    }
    /* V478 no tag over his head, a title card to open, and the elements */
    if (!n.dbOn)
    {
        n.dbOn = 1; /* V482 not muted: a muted NPC can't be hit (hitNPC and the punch target both skip .mute); the tag is hidden every frame instead */
        n.mute = 0;
        if (n.tag) n.tag.visible = false;
        dbClear();
        dbTitle()
    }
    n.mute = 0;
    if (n.tag) n.tag.visible = false;
    DBF.boss = n;
    try
    {
        dbBossAI(n, dt || 0)
    }
    catch (e)
    {
        console.warn('dbBossAI', e)
    }
    const f = Math.max(0, n.hp) / n.mhp;
    dojoBossBar(1, f, DBF.sub || (f > .66 ? 'Master of the four elements' : f > .33 ? 'He is not even breathing hard' : 'He is smiling now'));
    for (const [k, t, l] of [
            [.66, 'b1', 'Good. Now I will stop being polite.'],
            [.33, 'b2', 'There it is. That is three weeks, Daniel-san.']
        ])
        if (f < k && !n[t])
        {
            n[t] = 1;
            bubble(n, l, 2.2)
        }
}
const DOJOM = [
{
    id: 'dojo',
    ch: 5,
    side: 1,
    name: 'Side: The Open Hand',
    at: DOJO_AT,
    pre: ['c5fall'],
    steps: () =>
    {
        const [x, z] = dojoAt();
        return [
            {
                t: 'cine',
                run: dojoIntro
            },
            {
                t: 'cine',
                run: d => dojoDemo(d, 0)
            },
            {
                t: 'cond',
                dojoL: 0,
                lab: () => dojoLab(0),
                ok: () => DOJO.hits >= DOJO.need,
                start: () => dojoLesson(0),
                goal: dojoGoal
            },
            {
                t: 'cine',
                run: d => dojoDemo(d, 1)
            },
            {
                t: 'cond',
                dojoL: 1,
                lab: () => dojoLab(1),
                ok: () => DOJO.hits >= DOJO.need,
                start: () => dojoLesson(1),
                goal: dojoGoal
            },
            {
                t: 'cine',
                run: d => dojoDemo(d, 2)
            },
            {
                t: 'cond',
                dojoL: 2,
                lab: () => dojoLab(2),
                ok: () => DOJO.hits >= DOJO.need,
                start: () => dojoLesson(2),
                goal: dojoGoal
            },
            {
                t: 'cine',
                run: dojoMontage
            },
            /* V471 ten students drop out of the sky, bow to their teacher, and come for Danny */
            {
                t: 'cine',
                run: dojoNinjaCine
            },
            {
                t: 'fight',
                x: x + .6,
                z: z + .2,
                label: 'Ten students. Put every one of them down',
                foes: Array.from(
                {
                    length: 10
                }, (_, i) => ['townies', Math.max(3, (S.lvl || 1) - 1), 'Student']),
                fo: Object.assign(
                {
                    lvAbs: 1,
                    title: 'The Open Hand · 20 years'
                }, NINJAO),
                mk: (n, i) =>
                {
                    dojoNinja(n);
                    const [a, b] = dojoNinjaSpot(i);
                    n.x = n.hx = a;
                    n.z = n.hz = b;
                    if (n.g) n.g.position.set(a, terrH(a, b), b);
                    n.aggro = 1;
                    n.tgt = 'P';
                    n.taunt = ['Hai!', 'Twenty years, Kowalski.', 'Sensei is watching.', 'Again.']
                },
                start: () =>
                {
                    DOJO.hide = 0;
                    {
                        const m = dojoSensei();
                        if (m)
                        {
                            const [hx, hz] = dojoHome();
                            m.x = m.hx = hx;
                            m.z = m.hz = hz;
                            m.a = PI * .8;
                            if (m.g) m.g.position.set(hx, terrH(hx, hz), hz)
                        }
                    }
                    dojoDummy(0);
                    DOJO.teach = DOJOALL;
                    DOJO.bias = .55;
                    if (P.inside || !mtnNear())
                    {
                        mtnGroup(1);
                        dojoYard(1);
                        goOut(x + .6, z + .2)
                    }
                }
            },
            {
                t: 'cine',
                run: dojoBossCall
            },
            {
                t: 'fight',
                x: x + .6,
                z: z + .2,
                dojoBoss: 1,
                label: 'The test: put Sensei Pong on the mat',
                goal: () => mtnNear() ? [x + .6, z + .2] : [DOJO_AT[0], DOJO_AT[1] - 1],
                foes: [
                    ['staff', Math.max(6, (S.lvl || 1) + 1), 'Bei Ye Pong']
                ],
                fo: Object.assign(
                {
                    lvAbs: 1,
                    title: 'Sensei · Rec Center Martial Arts'
                }, DOJOGI),
                mk: n =>
                {
                    dojoStudentsOff();
                    dojoGi(n);
                    n.dojoFoe = 1;
                    n.boss = 1;
                    n.hp = n.mhp = Math.round(n.mhp * 3.2);
                    n.taunt = ['Show me three weeks, Daniel-san.', 'Hands open. Begin.', 'Do not be polite about it, Daniel-san.']
                },
                start: () =>
                {
                    DOJO.hide = 1;
                    if (DOJO.n && NP.includes(DOJO.n)) despawn(DOJO.n);
                    DOJO.n = null;
                    dojoDummy(0);
                    DOJO.teach = DOJOALL;
                    DOJO.bias = .55;
                    if (P.inside || !mtnNear())
                    {
                        mtnGroup(1);
                        dojoYard(1);
                        goOut(x + 2, z + 2)
                    }
                }
            },
            {
                t: 'cine',
                run: dojoBeltCine
            }
        ]
    },
    fin: () =>
    {
        S.belt = 1;
        DOJO.teach = null;
        DOJO.hide = 0;
        dojoBelt();
        rep('athletes', 10);
        big('SIDE STORY COMPLETE', 1800);
        toast('Black Belt: roundhouse, spinning back kick, bicycle kick, flying knee, double palm strike and knife-hand are now part of every fight. The third hit of a combo is always a big kick.', 8000);
        try
        {
            saveGame()
        }
        catch (e)
        {}
    },
    reset: () =>
    {
        DOJO.teach = null;
        DOJO.hide = 0;
        dojoDummy(0);
        if (DOJO.n && DOJO.n.pup) dojoPup(0);
        dojoBossBar(0)
    }
}];
M.push(...DOJOM);

// ================================================================ V458 THE MOUNTAIN (user: train up a mountain like the tall rocky mountains of China)
// The Open Hand no longer trains on a deck on the plaza. Sensei Pong meets Danny by a trail sign on the plaza (the intro), then drives him up to a
// mountain of sheer stone pillars standing in a sea of cloud (Zhangjiajie / Guilin style): the lessons, the three weeks, the test and the belt all happen
// on the summit. It is its own outdoor area far south of the map (past the building interiors, which are hidden whenever Danny is outdoors), so nothing
// from campus is in view. The summit is flat at ground height; every other pillar, the stairway and the clouds are built below and around it. Getting
// there and back: "Ride up the mountain" at the trail sign, "Head back down" at the red gate on the summit.
const MTN = {
    x: 560,
    z: 2200,
    R: 16.8
};
const mtnNear = () => !P.inside && Math.abs(P.x - MTN.x) < 420 && Math.abs(P.z - MTN.z) < 420;

function mtnRnd(s)
{
    return () =>
    {
        s |= 0;
        s = s + 0x6D2B79F5 | 0;
        let t = Math.imul(s ^ s >>> 15, 1 | s);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296
    }
}
/* geometry for many pieces gathered into one mesh per material (vertex colours carry the variation) */
function mtnBatch()
{
    return {
        p: [],
        n: [],
        c: []
    }
}

function mtnAdd(B, geo, colFn)
{
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.computeVertexNormals();
    const P_ = g.attributes.position.array,
        N_ = g.attributes.normal.array;
    for (let i = 0; i < P_.length; i += 3)
    {
        B.p.push(P_[i], P_[i + 1], P_[i + 2]);
        B.n.push(N_[i], N_[i + 1], N_[i + 2]);
        const c = colFn(P_[i], P_[i + 1], P_[i + 2]);
        B.c.push(c[0], c[1], c[2])
    }
    g.dispose();
    if (g !== geo) geo.dispose()
}

function mtnMesh(B, mat, par)
{
    if (!B.p.length) return null;
    const G = new THREE.BufferGeometry();
    G.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3));
    G.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3));
    G.setAttribute('color', new THREE.Float32BufferAttribute(B.c, 3));
    G.computeBoundingSphere();
    const m = new THREE.Mesh(G, mat);
    m.userData.noMerge = 1;
    m.receiveShadow = true;
    par.add(m);
    return m
}
/* one stone pillar: a tall open column, wider at the foot, with ledges, bulges and vertical cracks; moss on the top band */
function mtnPillar(B, cx, cz, top, bot, rt, rb, seed, calm)
{
    const h = top - bot,
        seg = Math.max(8, Math.min(30, Math.round(h / 11))),
        r = mtnRnd(seed),
        ph = [r() * 6, r() * 6, r() * 6, r() * 6],
        lx = (r() - .5) * .06,
        lz = (r() - .5) * .06;
    const g = new THREE.CylinderGeometry(1, 1, h, 13, seg, true),
        A = g.attributes.position;
    for (let i = 0; i < A.count; i++)
    {
        const x = A.getX(i),
            y = A.getY(i),
            z = A.getZ(i),
            a = Math.atan2(z, x),
            t = Math.min(1, Math.max(0, (y + h / 2) / h)),
            yy = bot + t * h;
        let rr = rb + (rt - rb) * Math.pow(t, .7);
        let w = .17 * Math.sin(a * 3 + ph[0] + t * 5) + .09 * Math.sin(a * 7 + ph[1]) + .07 * Math.sin(t * 29 + ph[2] + a * 2) + .05 * Math.round(Math.sin(t * 11 + ph[3]) * 2) / 2;
        if (calm) w *= Math.min(1, Math.max(0, (1 - t) * 9));
        rr *= 1 + w;
        A.setXYZ(i, cx + Math.cos(a) * rr + lx * (yy - top), yy, cz + Math.sin(a) * rr + lz * (yy - top))
    }
    const gr = .48 + r() * .08;
    mtnAdd(B.rock, g, (x, y, z) =>
    {
        const t = (y - bot) / h,
            a = Math.atan2(z - cz, x - cx),
            cr = .86 + .14 * Math.sin(a * 17 + ph[1]) * Math.sin(t * 41);
        let k = gr * cr * (.78 + .22 * t);
        if (top - y < Math.min(h * .07, 3.2) * (1 - .3 * Math.sin(a * 5 + ph[2]))) return [.26 * cr, .36 * cr, .2 * cr];
        return [k * 1.02, k, k * .92]
    });
    /* the grassy top, a touch wider so it overhangs the rock like turf */
    const cap = new THREE.CircleGeometry(calm ? rt + .25 : rt * 1.32, calm ? 40 : 13);
    cap.rotateX(-PI / 2);
    cap.translate(cx, top + (calm ? .04 : .05), cz);
    mtnAdd(B.moss, cap, (x, y, z) =>
    {
        const v = .9 + .1 * Math.sin(x * 1.7 + z * 1.3);
        return [.3 * v, .42 * v, .21 * v]
    })
}
/* a cliff pine: a bent trunk and three flat layers of needles */
function mtnPine(B, x, y, z, s, seed)
{
    const r = mtnRnd(seed),
        lean = (r() - .5) * .5,
        a = r() * TAU;
    const tr = new THREE.CylinderGeometry(.12 * s, .22 * s, 2.6 * s, 6);
    tr.rotateZ(lean);
    tr.rotateY(a);
    tr.translate(x, y + 1.25 * s, z);
    mtnAdd(B.wood, tr, () => [.3, .22, .15]);
    const tx = x + Math.sin(-lean) * 1.3 * s * Math.cos(a),
        tz = z + Math.sin(-lean) * 1.3 * s * Math.sin(-a);
    for (let i = 0; i < 3; i++)
    {
        const c = new THREE.ConeGeometry((1.9 - i * .45) * s, .75 * s, 8);
        c.scale(1, 1, .8 + r() * .3);
        c.rotateY(r() * TAU);
        c.translate(tx + (r() - .5) * .5 * s, y + (2.2 + i * .62) * s, tz + (r() - .5) * .5 * s);
        mtnAdd(B.pine, c, () =>
        {
            const v = .85 + r() * .2;
            return [.12 * v, .26 * v, .13 * v]
        })
    }
}
/* the stairway: steps cut into the summit pillar, winding down and around it from the red gate */
const MTNST = {
    r: 18.6,
    a0: PI / 2,
    da: .0245,
    rise: .3,
    n: 96
};
/* the first tread starts just past the landing (four tread widths round from the gate) */
function mtnStep(i)
{
    const a = MTNST.a0 + (i + 4) * MTNST.da;
    return {
        x: MTN.x + Math.cos(a) * MTNST.r,
        z: MTN.z + Math.sin(a) * MTNST.r,
        y: -MTNST.rise * (i + 1),
        a
    }
}

function mtnStairY(x, z)
{
    if (Math.hypot(x - MTN.x, z - MTN.z) < MTN.R) return 0;
    let a = Math.atan2(z - MTN.z, x - MTN.x);
    if (a < MTNST.a0 - .2) a += TAU;
    const i = Math.max(-1, Math.min(MTNST.n - 1, Math.round((a - MTNST.a0) / MTNST.da) - 4));
    return i < 0 ? 0 : mtnStep(i).y
}
/* soft cloud texture for the sea of clouds */
function mtnMist()
{
    return GC.mtnMist || (GC.mtnMist = (() =>
    {
        const c = document.createElement('canvas');
        c.width = c.height = 256;
        const q = c.getContext('2d'),
            r = mtnRnd(77);
        for (let i = 0; i < 46; i++)
        {
            const x = r() * 256,
                y = r() * 256,
                R = 20 + r() * 60,
                g = q.createRadialGradient(x, y, 0, x, y, R);
            g.addColorStop(0, 'rgba(255,255,255,' + (.35 + r() * .35) + ')');
            g.addColorStop(1, 'rgba(255,255,255,0)');
            q.fillStyle = g;
            for (const dx of [-256, 0, 256])
                for (const dy of [-256, 0, 256])
                {
                    q.save();
                    q.translate(dx, dy);
                    q.beginPath();
                    q.arc(x, y, R, 0, TAU);
                    q.fill();
                    q.restore()
                }
        }
        const t = new THREE.CanvasTexture(c);
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(4, 4);
        return t
    })())
}

function mtnBuild(g)
{
    const X = MTN.x,
        Z = MTN.z,
        r = mtnRnd(4581),
        B = {
            rock: mtnBatch(),
            moss: mtnBatch(),
            pine: mtnBatch(),
            wood: mtnBatch(),
            stone: mtnBatch(),
            red: mtnBatch(),
            tile: mtnBatch()
        };
    /* the summit pillar (flat top at walking height) and a crowd of others around it, some taller, some far below */
    mtnPillar(B, X, Z, 0, -320, MTN.R, 25, 11, 1);
    const spots = [];
    for (let k = 0; k < 46; k++)
    {
        let tries = 0,
            x, z, d;
        do {
            const a = r() * TAU;
            d = 36 + Math.pow(r(), .85) * 230;
            x = X + Math.cos(a) * d;
            z = Z + Math.sin(a) * d;
            tries++
        } while (tries < 20 && spots.some(s => Math.hypot(s[0] - x, s[1] - z) < s[2] + 14));
        /* V468 no neighbour may come within reach of the summit stairway or the camera's path round it (it used to: Danny walked into one on the way up) */
        const rt = 5 + r() * 13;
        if (d < rt * 1.8 + 44)
        {
            d = rt * 1.8 + 44;
            const a2 = Math.atan2(z - Z, x - X);
            x = X + Math.cos(a2) * d;
            z = Z + Math.sin(a2) * d
        }
        const top = d < 70 ? -22 - r() * 40 + r() * 58 : -60 + r() * 150;
        spots.push([x, z, rt]);
        mtnPillar(B, x, z, top, -320, rt, rt * (1.25 + r() * .5), 100 + k, 0);
        const np = 1 + Math.floor(r() * Math.min(5, rt / 3));
        for (let j = 0; j < np; j++)
        {
            const a = r() * TAU,
                dd = r() * rt * .7;
            mtnPine(B, x + Math.cos(a) * dd, top, z + Math.sin(a) * dd, .8 + r() * 1.1, 300 + k * 7 + j)
        }
    }
    /* the summit: a paved courtyard, pines leaning out over the edge */
    const pv = new THREE.BoxGeometry(20, .05, 14);
    pv.translate(X, .02, Z - 1.5);
    mtnAdd(B.stone, pv, (x, y, z) =>
    {
        const v = .92 + .08 * Math.sin(Math.floor(x * 1.1) * 3.1 + Math.floor(z * 1.1) * 1.7);
        return [.66 * v, .63 * v, .57 * v]
    });
    for (const [a, s] of [
            [.4, 1.2],
            [1.15, 1],
            [2.45, 1.3],
            [3.5, .95],
            [4.3, 1.15],
            [5.6, 1.05]
        ])
    {
        mtnPine(B, X + Math.cos(a) * (MTN.R - 1.4), 0, Z + Math.sin(a) * (MTN.R - 1.4), s, 900 + Math.round(a * 10))
    }
    /* stone balustrade round the edge, open only where the gate stands */
    const bn = 64;
    for (let i = 0; i < bn; i++)
    {
        const a = i / bn * TAU;
        if (Math.abs(((a - PI / 2 + PI) % TAU) - PI) < .09) continue;
        const x = X + Math.cos(a) * (MTN.R - .45),
            z = Z + Math.sin(a) * (MTN.R - .45);
        const p = new THREE.BoxGeometry(.28, .95, .28);
        p.rotateY(-a);
        p.translate(x, .47, z);
        mtnAdd(B.stone, p, () => [.7, .68, .62]);
        const a2 = (i + 1) / bn * TAU;
        if (Math.abs(((a2 - PI / 2 + PI) % TAU) - PI) < .09) continue;
        const x2 = X + Math.cos(a2) * (MTN.R - .45),
            z2 = Z + Math.sin(a2) * (MTN.R - .45),
            L = Math.hypot(x2 - x, z2 - z);
        const rl = new THREE.BoxGeometry(L, .12, .2);
        rl.rotateY(-Math.atan2(z2 - z, x2 - x));
        rl.translate((x + x2) / 2, .9, (z + z2) / 2);
        mtnAdd(B.stone, rl, () => [.74, .72, .66])
    }
    /* the red gate at the top of the stairs (a paifang): two posts, two beams, a tiled roof with upturned ends */
    const gx = X,
        gz = Z + MTN.R - .3;
    for (const sx of [-1, 1])
    {
        const c = new THREE.CylinderGeometry(.2, .22, 3.6, 10);
        c.translate(gx + sx * 1.7, 1.8, gz);
        mtnAdd(B.red, c, () => [.6, .12, .09]);
        const ft = new THREE.BoxGeometry(.6, .4, .6);
        ft.translate(gx + sx * 1.7, .2, gz);
        mtnAdd(B.stone, ft, () => [.6, .58, .53])
    }
    for (const [y, w] of [
            [3.05, 4.2],
            [3.55, 4.6]
        ])
    {
        const bm = new THREE.BoxGeometry(w, .24, .3);
        bm.translate(gx, y, gz);
        mtnAdd(B.red, bm, () => [.62, .13, .1])
    }
    {
        const rf = new THREE.CylinderGeometry(.01, 1, 1, 4, 1);
        rf.rotateY(PI / 4);
        rf.scale(3.6, .5, .75);
        rf.translate(gx, 4.05, gz);
        mtnAdd(B.tile, rf, () => [.2, .22, .25]);
        for (const sx of [-1, 1])
        {
            const t = new THREE.ConeGeometry(.16, .7, 6);
            t.rotateZ(-sx * 1.05);
            t.translate(gx + sx * 2.7, 3.98, gz);
            mtnAdd(B.tile, t, () => [.2, .22, .25])
        }
    }
    /* a small open pavilion on the north side of the courtyard */
    {
        const px = X + 8.6,
            pz = Z - 8.2,
            base = new THREE.BoxGeometry(4.4, .3, 4.4);
        base.translate(px, .15, pz);
        mtnAdd(B.stone, base, () => [.62, .6, .55]);
        for (const sx of [-1, 1])
            for (const sz of [-1, 1])
            {
                const c = new THREE.CylinderGeometry(.13, .15, 2.7, 8);
                c.translate(px + sx * 1.7, 1.65, pz + sz * 1.7);
                mtnAdd(B.red, c, () => [.6, .12, .09])
            }
        const rf = new THREE.CylinderGeometry(.05, 3.5, 1.5, 4, 1);
        rf.rotateY(PI / 4);
        rf.translate(px, 3.7, pz);
        mtnAdd(B.tile, rf, () => [.2, .22, .25]);
        const rb = new THREE.BoxGeometry(3.9, .18, 3.9);
        rb.translate(px, 3, pz);
        mtnAdd(B.red, rb, () => [.55, .11, .08]);
        for (const sx of [-1, 1])
            for (const sz of [-1, 1])
            {
                const t = new THREE.ConeGeometry(.13, .8, 6);
                t.rotateZ(-sx * 1.0);
                t.rotateX(sz * 1.0);
                t.translate(px + sx * 2.45, 3.05, pz + sz * 2.45);
                mtnAdd(B.tile, t, () => [.2, .22, .25])
            }
        const fn = new THREE.ConeGeometry(.12, .5, 6);
        fn.translate(px, 4.6, pz);
        mtnAdd(B.red, fn, () => [.62, .5, .15])
    }
    /* the stairway, cut into the summit pillar, winding down out of sight with a low rail on the open side */
    {
        const l = new THREE.BoxGeometry(3, .3, 3.2);
        l.translate(gx, -.15, gz + 1.6);
        mtnAdd(B.stone, l, () => [.6, .58, .52]);
        for (let i = 0; i < MTNST.n; i++)
        {
            const s = mtnStep(i),
                st = new THREE.BoxGeometry(.5, 1.4, 2.7);
            st.rotateY(PI / 2 - s.a);
            st.translate(s.x, s.y - .7, s.z);
            mtnAdd(B.stone, st, () =>
            {
                const v = .88 + .12 * Math.sin(i * 1.9);
                return [.6 * v, .58 * v, .52 * v]
            });
            if (i % 3 === 0)
            {
                const ox = Math.cos(s.a) * 1.45,
                    oz = Math.sin(s.a) * 1.45,
                    pp = new THREE.BoxGeometry(.16, .85, .16);
                pp.translate(s.x + ox, s.y + .42, s.z + oz);
                mtnAdd(B.stone, pp, () => [.66, .64, .58])
            }
        }
    }
    const M_ = (c, rough = .95, extra) => new THREE.MeshStandardMaterial(Object.assign(
    {
        color: c,
        vertexColors: true,
        roughness: rough,
        flatShading: true
    }, extra ||
    {}));
    mtnMesh(B.rock, M_(0xffffff), g);
    mtnMesh(B.moss, M_(0xffffff), g);
    mtnMesh(B.pine, M_(0xffffff), g);
    mtnMesh(B.wood, M_(0xffffff), g);
    mtnMesh(B.stone, M_(0xffffff, .9), g);
    mtnMesh(B.red, M_(0xffffff, .6), g);
    mtnMesh(B.tile, M_(0xffffff, .7), g);
    /* the gate's name board */
    try
    {
        const s = signMesh('THE OPEN HAND', 2.4, .42, '#f3d27a', '#6e1a12', 'Georgia');
        s.position.set(gx, 3.3, gz + .17);
        g.add(s);
        const s2 = signMesh('THE OPEN HAND', 2.4, .42, '#f3d27a', '#6e1a12', 'Georgia');
        s2.position.set(gx, 3.3, gz - .17);
        s2.rotation.y = PI;
        g.add(s2)
    }
    catch (e)
    {}
    /* a sea of cloud: three soft layers between the pillars, and a thin veil round the summit's foot */
    for (const [y, o, rp] of [
            [-34, .55, 4],
            [-58, .8, 3],
            [-95, .95, 2]
        ])
    {
        const t = mtnMist().clone();
        t.needsUpdate = true;
        t.repeat.set(rp, rp);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(760, 760), new THREE.MeshBasicMaterial(
        {
            map: t,
            transparent: true,
            opacity: o,
            depthWrite: false,
            color: 0xf4f6f8
        }));
        m.rotation.x = -PI / 2;
        m.position.set(X, y, Z);
        m.userData.noMerge = 1;
        m.renderOrder = 2;
        g.add(m)
    }
    g.traverse(o =>
    {
        if (o.isMesh) o.castShadow = false
    });
    /* walls: the balustrade ring (the gate too: the stairs go down by the prompt, not on foot) */
    for (let a = 0; a < TAU; a += .035)
    {
        const x = X + Math.cos(a) * (MTN.R - .2),
            z = Z + Math.sin(a) * (MTN.R - .2);
        markR(x - .45, z - .45, x + .45, z + .45, 2.6)
    }
    {
        const px = X + 8.6,
            pz = Z - 8.2;
        markR(px - 2.2, pz - 2.2, px + 2.2, pz + 2.2, .3)
    }
}
/* the group: built on first need, shown only near the mountain */
function mtnGroup(on)
{
    const g = c4Group('dojomtn', on, mtnBuild);
    if (g) g.visible = !!on;
    return g
}
/* the trail sign on the plaza where the sensei waits (campus side) */
function dojoTrail(on)
{
    return c4Group('dojotrail', on, g =>
    {
        const [x, z] = DOJO_AT, y = terrH(x, z), D = 0x5a4028;
        const gg = new THREE.Group();
        gg.name = 'dojotrailgate';
        g.add(gg);
        DOJO.tgate = gg;
        c4M(bgeo(.16, 2.4, .16), mt(D, .8), x - 1, y + 1.2, z - 1.2, gg);
        c4M(bgeo(.16, 2.4, .16), mt(D, .8), x + 1, y + 1.2, z - 1.2, gg);
        try
        {
            const s = signMesh('MOUNTAIN TRAIL  ·  SENSEI PONG  ·  6 AM', 2.3, .5, '#f1eee4', '#6e2a22', 'Georgia');
            s.position.set(x, y + 1.9, z - 1.12);
            gg.add(s)
        }
        catch (e)
        {}
        for (const sx of [-1, 1])
        {
            const lx = x + sx * 2,
                lz = z - 1.2;
            c4M(bgeo(.5, .2, .5), mt(0x7c7e80, .95), lx, y + .1, lz, g);
            c4M(bgeo(.2, .7, .2), mt(0x7c7e80, .95), lx, y + .55, lz, g);
            c4M(bgeo(.46, .34, .46), new THREE.MeshStandardMaterial(
            {
                color: 0xf2d48a,
                emissive: 0x7a5520,
                emissiveIntensity: .6
            }), lx, y + 1.07, lz, g);
            c4M(bgeo(.62, .12, .62), mt(0x6a6c6e, .95), lx, y + 1.3, lz, g)
        }
    })
}
/* going up and down: a fade, like the Lake District */
function mtnGo(up)
{
    sfx('ui');
    fadeTo(() =>
    {
        if (up)
        {
            mtnGroup(1);
            dojoYard(1);
            goOut(MTN.x + .6, MTN.z + MTN.R - 2.2);
            P.face = PI
        }
        else goOut(DOJO_AT[0] + .6, DOJO_AT[1] + 1.4);
        try
        {
            if (GREAL) setGoal(GREAL[0], GREAL[1])
        }
        catch (e)
        {}
        toast(up ? 'The mountain' : 'Back on campus', 1600)
    })
}
const dojoUpOk = () => !!(S && S.done && (S.done.dojo || (S.dojoUp && AM && AM.m.id === 'dojo')));

function dojoPrompts(add)
{
    if (P.inside || !dojoOpen()) return;
    if (mtnNear()) add(MTN.x, MTN.z + MTN.R - 1, 2.8, 'Head back down the mountain', () => mtnGo(0), 2);
    else if (S.dojoUp || (S.done && S.done.dojo))
    {
        const [x, z] = DOJO_AT;
        if (Math.hypot(P.x - x, P.z - z) < 6) add(x, z - 1, 3, 'Ride up the mountain', () => mtnGo(1), 2)
    }
}

// ================================================================ V478 THE SENSEI, MASTER OF THE FOUR ELEMENTS (user: a real boss fight)
// Between ordinary exchanges the sensei stops and works an element. Each move has a wind-up you can read (and roll or jump through):
//  FIRE   he traces a burning sign in the air, then throws three fireballs, or pushes both palms out in a fire beam
//  WATER  he swells a bubble three times a man's size and rolls it at Danny, or sweeps a small tsunami across the summit
//  AIR    he crosses his legs and rises on the wind and throws little tornadoes, or launches himself through the air at Danny
//  EARTH  he kneels, touches the stone and a rock wall rises in front of him, or he stomps up a boulder three times his size and throws it
// Only the boss bar shows (no tag over his head); a title card opens the fight.
const DBF = {
    fx: [],
    mv: null,
    cd: 3.5,
    last: null,
    walls: [],
    wait: []
};
const dbAdd = o =>
{
    o.traverse && o.traverse(c =>
    {
        c.userData.noMerge = 1
    });
    sc.add(o);
    return o
};
const dbMat = (c, op, add) => new THREE.MeshBasicMaterial(
{
    color: c,
    transparent: true,
    opacity: op == null ? 1 : op,
    depthWrite: false,
    blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
    side: THREE.DoubleSide
});

function dbFx(obj, tick)
{
    DBF.fx.push(
    {
        o: obj,
        t: 0,
        tick
    })
}

function dbClear()
{
    DBF.abort = 1;
    const w = DBF.wait;
    DBF.wait = [];
    w.forEach(r => r());
    for (const f of DBF.fx)
        if (f.o && f.o.parent) f.o.parent.remove(f.o);
    DBF.fx = [];
    DBF.walls = [];
    DBF.mv = null;
    DBF.cd = 3.5
}

function dbHurt(frac, src)
{
    try
    {
        return c7Hurt(Math.max(4, Math.round(S.mhp * frac)), src)
    }
    catch (e)
    {
        S.hp -= Math.round(S.mhp * frac);
        return 1
    }
}
const dbPY = () => (P.y || 0) + 1;
/* the fight card */
function dbTitle()
{
    bossCard(
    {
        kicker: 'THE FINAL TEST',
        name: 'SENSEI BEI YE PONG',
        epithet: 'MASTER OF THE FOUR ELEMENTS',
        line: '🔥 FIRE · 💧 WATER · 🌪 AIR · ⛰ EARTH'
    })
}
/* poses (drawn after his own animation each frame while a move runs) */
function dbPose(n, f)
{
    const g = n.g,
        q = g && g.P;
    if (!q || !q.aL) return;
    g.position.set(n.x, terrH(n.x, n.z), n.z);
    g.rotation.set(0, n.a, 0);
    try
    {
        animP(g, 0, TT, '')
    }
    catch (e)
    {}
    f(q, g)
}
const dbFace = (n) =>
{
    n.a = Math.atan2(P.x - n.x, P.z - n.z);
    if (n.g) n.g.rotation.y = n.a
};

function dbHand(n, k)
{
    const v = new THREE.Vector3(),
        b = n.g && n.g.P && n.g.P[k];
    if (b) b.getWorldPosition(v);
    else v.set(n.x, 1.3, n.z);
    return v
}
/* ---- FIRE: the burning sign drawn in the air in front of him */
function dbSign(n, col)
{
    const g = new THREE.Group(),
        M = dbMat(col, .95, 1);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.62, .035, 6, 40), M);
    g.add(ring);
    const pts = [];
    for (let i = 0; i < 5; i++)
    {
        const a = i * TAU * 2 / 5 - PI / 2;
        pts.push(new THREE.Vector3(Math.cos(a) * .6, Math.sin(a) * .6, 0))
    }
    for (let i = 0; i < 5; i++)
    {
        const a = pts[i],
            b = pts[(i + 1) % 5],
            d = b.clone().sub(a),
            m = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, d.length(), 5), M);
        m.position.copy(a.clone().add(b).multiplyScalar(.5));
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
        g.add(m)
    }
    g.position.set(n.x + Math.sin(n.a) * .8, 1.45, n.z + Math.cos(n.a) * .8);
    g.rotation.y = n.a;
    g.scale.setScalar(.01);
    dbAdd(g);
    /* V480 it burns: flames licking up off the ring; it fades itself out when .fade is set */
    const v = new THREE.Vector3();
    dbFx(g, (f, dt) =>
    {
        if (g.userData.fade)
        {
            g.userData.ft = (g.userData.ft || 0) + dt;
            g.traverse(c =>
            {
                if (c.material) c.material.opacity = Math.max(0, c.material.opacity - dt * 3)
            });
            g.scale.multiplyScalar(1 + dt);
            return g.userData.ft > .4
        }
        g.updateMatrixWorld(true);
        for (let i = 0; i < 3; i++)
        {
            const a = rnd() * TAU;
            v.set(Math.cos(a) * .62, Math.sin(a) * .62, 0);
            g.localToWorld(v);
            dbFlame(v.x, v.y, v.z, .45)
        }
        if (rnd() < .2) dbEmber(v.x, v.y, v.z);
        return 0
    });
    return g
}

function dbBall(r, col)
{
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.SphereGeometry(r * .8, 14, 10), dbMat(0xfff2c0, 1)));
    const s = new THREE.Sprite(new THREE.SpriteMaterial(
    {
        map: dbTex(),
        color: col,
        transparent: true,
        opacity: .9,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    }));
    s.scale.setScalar(r * 5);
    g.add(s);
    return dbAdd(g)
}
/* V480 element effects that look like their element: flames that rise and cool from white-yellow through orange to red (soft glow sprites), embers, smoke; wind as curling white streaks and swirling dust */
let DBTX = null;

function dbTex()
{
    if (DBTX) return DBTX;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const q = c.getContext('2d'),
        g = q.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(.35, 'rgba(255,255,255,.7)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    q.fillStyle = g;
    q.fillRect(0, 0, 64, 64);
    return DBTX = new THREE.CanvasTexture(c)
}
const DBFC = [new THREE.Color(0xffe27a), new THREE.Color(0xff9a1a), new THREE.Color(0xf2420a), new THREE.Color(0xa01806), new THREE.Color(0x3a2a24)];

function dbPart(x, y, z, o)
{
    if (DBF.fx.length > 460) return;
    const m = new THREE.Sprite(new THREE.SpriteMaterial(
    {
        map: dbTex(),
        color: o.col || 0xffffff,
        transparent: true,
        opacity: o.op == null ? 1 : o.op,
        depthWrite: false,
        blending: o.norm ? THREE.NormalBlending : THREE.AdditiveBlending
    }));
    m.position.set(x, y, z);
    const s0 = o.s || .4;
    m.scale.setScalar(s0);
    dbAdd(m);
    const v = o.v || [0, 0, 0],
        L = o.life || .6,
        op0 = m.material.opacity;
    dbFx(m, (f, dt) =>
    {
        const k = f.t / L;
        m.position.x += v[0] * dt;
        m.position.y += v[1] * dt;
        m.position.z += v[2] * dt;
        if (o.rise) v[1] += o.rise * dt;
        if (o.drag)
        {
            v[0] *= 1 - Math.min(1, o.drag * dt);
            v[2] *= 1 - Math.min(1, o.drag * dt)
        }
        m.scale.setScalar(s0 * (1 + (o.grow || 0) * k));
        if (o.fire)
        {
            const i = Math.min(3.999, k * 4),
                a = Math.floor(i);
            m.material.color.copy(DBFC[a]).lerp(DBFC[a + 1], i - a)
        }
        m.material.opacity = op0 * (k < .15 ? 1 : Math.max(0, 1 - (k - .15) / .85));
        return k >= 1
    })
}

function dbFlame(x, y, z, s, v)
{
    v = v || [0, 0, 0];
    dbPart(x + (rnd() - .5) * .3 * s, y + (rnd() - .5) * .3 * s, z + (rnd() - .5) * .3 * s,
    {
        fire: 1,
        norm: rnd() < .93,
        op: .92,
        s: (.32 + rnd() * .3) * s,
        life: .35 + rnd() * .35,
        v: [v[0] + (rnd() - .5) * 1.2, v[1] + 1 + rnd() * 1.4, v[2] + (rnd() - .5) * 1.2],
        grow: .5,
        rise: 2,
        drag: 2.2
    });
    if (rnd() < .06) dbPart(x, y + .3, z,
    {
        col: 0x3a3430,
        norm: 1,
        op: .35,
        s: .4 * s,
        life: 1,
        v: [0, 1.4, 0],
        grow: 1.6
    })
}

function dbEmber(x, y, z)
{
    dbPart(x, y, z,
    {
        col: 0xffa030,
        s: .08,
        life: .7 + rnd() * .5,
        v: [(rnd() - .5) * 2.4, 1.2 + rnd() * 2, (rnd() - .5) * 2.4],
        rise: -1
    })
}
/* wind: an open curl of white (part of a ring), and a whirl of them stacked into a funnel */
const dbStreak = (r, arc, op) => new THREE.Mesh(new THREE.TorusGeometry(r, .03 + r * .016, 4, 22, arc), dbMat(rnd() < .5 ? 0xd4e4f0 : 0xeef5fa, Math.min(.9, (op || .6) * 1.3))); /* plain (not glowing) pale blue-white: a glow vanishes against the bright stone */
function dbWhirl(H, r0, r1, N, op)
{
    const g = new THREE.Group();
    for (let i = 0; i < N; i++)
    {
        const u = i / (N - 1),
            c = dbStreak(r0 + (r1 - r0) * u, PI * (.55 + rnd() * .8), op * (.55 + rnd() * .45));
        c.rotation.x = PI / 2;
        c.rotation.z = rnd() * TAU;
        c.position.y = u * H;
        c.userData.s = (6 + rnd() * 5) * (1.4 - u * .5);
        g.add(c)
    }
    const fn = new THREE.Mesh(new THREE.CylinderGeometry(r1 * .85, r0 * .55, H, 16, 1, true), dbMat(0xdfe8f0, op * .16));
    fn.position.y = H / 2;
    g.add(fn);
    return g
}

function dbWhirlTick(g, dt)
{
    g.children.forEach(c =>
    {
        if (c.userData.s) c.rotation.z += c.userData.s * dt
    })
}
/* a bit of wind: a short white streak flying along (a,b,c) and fading */
function dbGustLine(x, y, z, vx, vz)
{
    if (DBF.fx.length > 460) return;
    const L = .7 + rnd() * 1.2,
        m = new THREE.Mesh(new THREE.CylinderGeometry(.024, .024, L, 4), dbMat(0xdce9f3, .75));
    m.rotation.order = 'YXZ';
    m.rotation.y = Math.atan2(vx, vz);
    m.rotation.x = PI / 2;
    m.position.set(x, y, z);
    dbAdd(m);
    const w = rnd() * 6;
    dbFx(m, (f, dt) =>
    {
        m.position.x += vx * dt;
        m.position.z += vz * dt;
        m.position.y += Math.sin(f.t * 14 + w) * .03;
        m.material.opacity = .75 * (1 - f.t / .55);
        return f.t > .55
    })
}
/* V482 rock: a jagged, flat-shaded stone (icosahedron with every corner pushed in or out by a fixed hash, so shared corners stay joined), each face its own shade of brown-grey */
let DBROCKM = null;
const DBRC = [0x4a3d31, 0x5a4b3d, 0x3d332b, 0x66553f, 0x4b4744, 0x54473a, 0x352d27]; /* dark: vertex colours come out lighter on screen than they read here */
function dbRockGeo(r, det, jag, base)
{
    const g = base ? base.toNonIndexed() : new THREE.IcosahedronGeometry(r, det),
        p = g.attributes.position,
        h = (x, y, z) =>
        {
            const v = Math.sin(Math.round(x * 997) * 12.9898 + Math.round(y * 997) * 78.233 + Math.round(z * 997) * 37.719) * 43758.5453;
            return v - Math.floor(v)
        };
    for (let i = 0; i < p.count; i++)
    {
        const x = p.getX(i),
            y = p.getY(i),
            z = p.getZ(i),
            k = 1 + (h(x, y, z) - .5) * jag;
        p.setXYZ(i, x * k, y * k, z * k)
    }
    const c = new Float32Array(p.count * 3),
        col = new THREE.Color();
    for (let i = 0; i < p.count; i += 3)
    {
        col.setHex(DBRC[Math.floor(rnd() * DBRC.length)]);
        for (let j = 0; j < 3; j++)
        {
            c[(i + j) * 3] = col.r;
            c[(i + j) * 3 + 1] = col.g;
            c[(i + j) * 3 + 2] = col.b
        }
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    g.computeVertexNormals();
    return g
}

function dbRock(r, det, jag, base)
{
    if (!DBROCKM) DBROCKM = new THREE.MeshStandardMaterial(
    {
        vertexColors: true,
        flatShading: true,
        roughness: .97,
        metalness: 0
    });
    const m = new THREE.Mesh(dbRockGeo(r, det == null ? 1 : det, jag == null ? .35 : jag, base), DBROCKM);
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.noMerge = 1;
    return m
}
/* stone chips flying out and brown dust rolling up */
function dbRubble(p, s)
{
    s = s || 1;
    for (let i = 0; i < Math.round(7 * s) + 3; i++)
    {
        if (DBF.fx.length > 460) break;
        const m = dbRock(.06 + rnd() * .1 * s, 0, .5);
        m.position.copy(p);
        dbAdd(m);
        const v = new THREE.Vector3((rnd() - .5) * 7 * s, 2 + rnd() * 5 * s, (rnd() - .5) * 7 * s),
            sp = new THREE.Vector3(rnd() * 9, rnd() * 9, rnd() * 9);
        dbFx(m, (f, dt) =>
        {
            m.position.addScaledVector(v, dt);
            v.y -= 14 * dt;
            const gy = terrH(m.position.x, m.position.z) + .05;
            if (m.position.y < gy)
            {
                m.position.y = gy;
                v.multiplyScalar(.35);
                v.y = Math.abs(v.y)
            }
            m.rotation.x += sp.x * dt;
            m.rotation.y += sp.y * dt;
            if (f.t > 1.1) m.scale.multiplyScalar(1 - dt * 4);
            return f.t > 1.5
        })
    }
    for (let i = 0; i < Math.round(5 * s) + 2; i++)
    {
        const a = rnd() * TAU,
            r = rnd() * .6 * s;
        dbPart(p.x + Math.cos(a) * r, p.y + .1, p.z + Math.sin(a) * r,
        {
            col: rnd() < .5 ? 0x8a7560 : 0xa39279,
            norm: 1,
            op: .6,
            s: (.5 + rnd() * .5) * s,
            life: 1 + rnd() * .6,
            v: [Math.cos(a) * 2 * s, .8 + rnd(), Math.sin(a) * 2 * s],
            grow: 1.8,
            drag: 2
        })
    }
}
/* a group that stays in the effect list until done is set (so a cleared fight removes it too) */
function dbHold(g)
{
    dbAdd(g);
    dbFx(g, f => !!g.userData.done);
    return g
}
const DBMOVES = {
    fireballs:
    {
        el: 'FIRE',
        name: 'Fireballs',
        run: async n =>
        {
            const sg = dbSign(n, 0xff7a1a);
            await dbAnim(1.2, k =>
            {
                sg.scale.setScalar(Math.min(1, k * 1.3));
                sg.rotation.z = k * 2;
                dbPose(n, q =>
                {
                    const w = Math.sin(k * TAU * 2);
                    q.aR.rotation.set(-1.9 + w * .6, 0, -.6 + w * .5);
                    q.aL.rotation.set(-1.7 - w * .5, 0, .6 + w * .4);
                    q.eR.rotation.set(-.4, 0, 0);
                    q.eL.rotation.set(-.4, 0, 0)
                })
            });
            for (let i = 0; i < 3; i++)
            {
                dbFace(n);
                const h = dbHand(n, 'hR'),
                    b = dbBall(.22, 0xff5a10),
                    tx = P.x,
                    tz = P.z,
                    d = Math.hypot(tx - h.x, tz - h.z) || 1,
                    vx = (tx - h.x) / d * 15,
                    vz = (tz - h.z) / d * 15;
                b.position.copy(h);
                sfx('whiff');
                dbFx(b, (f, dt) =>
                {
                    b.position.x += vx * dt;
                    b.position.z += vz * dt;
                    b.position.y += (dbPY() - b.position.y) * Math.min(1, dt * 3);
                    b.rotation.y += dt * 9;
                    b.scale.setScalar(.85 + rnd() * .3);
                    for (let j = 0; j < 3; j++) dbFlame(b.position.x, b.position.y, b.position.z, 1, [vx * .45, -.6, vz * .45]);
                    if (rnd() < .35) dbEmber(b.position.x, b.position.y, b.position.z);
                    if (Math.hypot(P.x - b.position.x, P.z - b.position.z) < .85 && Math.abs(dbPY() - b.position.y) < 1.2)
                    {
                        dbHurt(.1, [b.position.x, b.position.z]);
                        dbBurst(b.position, 0xff6a10);
                        return 1
                    }
                    return f.t > 2.4
                });
                await dbAnim(.45, k => dbPose(n, q =>
                {
                    q.aR.rotation.set(-1.5 + (k < .3 ? -.8 : 0), 0, -.2);
                    q.eR.rotation.set(-.2, 0, 0);
                    q.aL.rotation.set(-1.3, 0, .3)
                }))
            }
            sg.userData.fade = 1
        }
    },
    beam:
    {
        el: 'FIRE',
        name: 'Fire Beam',
        run: async n =>
        {
            const sg = dbSign(n, 0xff3a10);
            dbFace(n);
            await dbAnim(.9, k =>
            {
                sg.scale.setScalar(Math.min(1, k * 1.4));
                sg.rotation.z = -k * 2;
                dbPose(n, q =>
                {
                    const w = Math.sin(k * TAU * 2);
                    q.aR.rotation.set(-1.9 + w * .6, 0, -.6 + w * .5);
                    q.aL.rotation.set(-1.7 - w * .5, 0, .6 + w * .4)
                })
            });
            sg.userData.fade = 1;
            /* the charge: both hands at the hip, a ball of fire growing between them */
            const ch = dbBall(.05, 0xff8a20);
            dbFace(n);
            const a = n.a;
            await dbAnim(1, k =>
            {
                dbPose(n, (q, g) =>
                {
                    q.aR.rotation.set(.2, 0, -.5);
                    q.aL.rotation.set(.2, 0, .5);
                    q.eR.rotation.set(-1.6, 0, 0);
                    q.eL.rotation.set(-1.6, 0, 0);
                    if (q.chest) q.chest.rotation.y = .5
                });
                const h = dbHand(n, 'hR');
                ch.position.set(h.x, h.y, h.z);
                ch.scale.setScalar(1 + k * 5);
                for (let j = 0; j < 2; j++) dbFlame(h.x, h.y, h.z, .4 + k * .6)
            });
            ch.parent && ch.parent.remove(ch);
            const L = 18,
                bm = new THREE.Group();
            bm.add(new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, L, 14, 1, true), dbMat(0xfff0b0, .95)));
            bm.add(new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, L, 14, 1, true), dbMat(0xff6a10, .35, 1)));
            bm.children.forEach(c =>
            {
                c.rotation.x = PI / 2;
                c.position.z = L / 2
            });
            const hx = n.x + Math.sin(a) * .7,
                hz = n.z + Math.cos(a) * .7;
            bm.position.set(hx, 1.25, hz);
            bm.rotation.y = a;
            dbAdd(bm);
            sfx('bust');
            let tick = 0;
            await dbAnim(1.3, k =>
            {
                bm.scale.set(1 + Math.sin(TT * 40) * .08, 1 + Math.sin(TT * 37) * .08, Math.min(1, k * 6)); /* V480 a river of flame rolling off the beam */
                for (let j = 0; j < 8; j++)
                {
                    const u = rnd() * L * Math.min(1, k * 6);
                    dbFlame(hx + Math.sin(a) * u, 1.25, hz + Math.cos(a) * u, 1.25, [(rnd() - .5) * 2 + Math.sin(a) * 3, -.4, (rnd() - .5) * 2 + Math.cos(a) * 3])
                }
                if (rnd() < .6) dbEmber(hx + Math.sin(a) * rnd() * L, 1.3, hz + Math.cos(a) * rnd() * L);
                dbPose(n, q =>
                {
                    q.aR.rotation.set(-1.55, 0, -.12);
                    q.aL.rotation.set(-1.55, 0, .12);
                    q.eR.rotation.set(0, 0, 0);
                    q.eL.rotation.set(0, 0, 0)
                });
                const dx = P.x - hx,
                    dz = P.z - hz,
                    al = dx * Math.sin(a) + dz * Math.cos(a),
                    pe = Math.abs(dx * Math.cos(a) - dz * Math.sin(a));
                if (al > 0 && al < L * Math.min(1, k * 6) && pe < .95 && (tick -= 1 / 30) <= 0)
                {
                    tick = .3;
                    dbHurt(.06, [hx, hz])
                }
            });
            dbFade(bm)
        }
    },
    bubble:
    {
        el: 'WATER',
        name: 'Bubble',
        run: async n =>
        {
            dbFace(n);
            const R = 2.6,
                b = new THREE.Mesh(new THREE.SphereGeometry(R, 26, 18), new THREE.MeshStandardMaterial(
                {
                    color: 0x6ec3ff,
                    transparent: true,
                    opacity: .35,
                    roughness: .05,
                    metalness: .3,
                    depthWrite: false,
                    side: THREE.DoubleSide
                }));
            const a = n.a,
                cx = n.x + Math.sin(a) * 1.6,
                cz = n.z + Math.cos(a) * 1.6;
            b.position.set(cx, R, cz);
            b.scale.setScalar(.05);
            dbAdd(b);
            await dbAnim(1.4, k =>
            {
                b.scale.setScalar(.05 + k * .95);
                b.rotation.y += .05;
                dbPose(n, q =>
                {
                    q.aR.rotation.set(-1.4, 0, -.9 * k);
                    q.aL.rotation.set(-1.4, 0, .9 * k);
                    q.eR.rotation.set(-.6, 0, 0);
                    q.eL.rotation.set(-.6, 0, 0)
                })
            });
            let caught = 0;
            dbFx(b, (f, dt) =>
            {
                const dx = P.x - b.position.x,
                    dz = P.z - b.position.z,
                    d = Math.hypot(dx, dz) || 1;
                if (!caught)
                {
                    b.position.x += dx / d * 4.2 * dt;
                    b.position.z += dz / d * 4.2 * dt;
                    b.rotation.y += dt * .6;
                    b.scale.setScalar(1 + Math.sin(f.t * 5) * .04);
                    if (d < R * .8)
                    {
                        caught = f.t;
                        sfx('bad');
                        dbHurt(.12, null)
                    }
                }
                else
                {
                    P.vx = P.vz = 0;
                    P.x += (b.position.x - P.x) * Math.min(1, dt * 6);
                    P.z += (b.position.z - P.z) * Math.min(1, dt * 6);
                    if (f.t - caught > 1.6)
                    {
                        dbBurst(b.position, 0x8ad4ff, 2);
                        dbHurt(.06, null);
                        return 1
                    }
                }
                return f.t > 7
            })
        }
    },
    tsunami:
    {
        el: 'WATER',
        name: 'Tsunami',
        run: async n =>
        {
            dbFace(n);
            const a = n.a;
            await dbAnim(.9, k => dbPose(n, q =>
            {
                q.aR.rotation.set(.4 - k * 2.4, 0, -.4);
                q.aL.rotation.set(.4 - k * 2.4, 0, .4);
                if (q.chest) q.chest.rotation.x = -.2 * k
            }));
            const w = new THREE.Group(),
                W = 7,
                H = 2.6;
            const shp = new THREE.Shape();
            shp.moveTo(-W / 2, 0);
            shp.lineTo(-W / 2, H * .7);
            shp.quadraticCurveTo(0, H * 1.15, W / 2, H * .7);
            shp.lineTo(W / 2, 0);
            const wm = new THREE.Mesh(new THREE.ExtrudeGeometry(shp,
            {
                depth: 1.4,
                bevelEnabled: false
            }), new THREE.MeshStandardMaterial(
            {
                color: 0x2a8ad8,
                transparent: true,
                opacity: .7,
                roughness: .1,
                depthWrite: false
            }));
            wm.position.z = -.7;
            w.add(wm);
            const foam = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, W * .95, 8), dbMat(0xeaf8ff, .9));
            foam.rotation.z = PI / 2;
            foam.position.set(0, H * .86, .5);
            w.add(foam);
            let x = n.x + Math.sin(a) * 1.2,
                z = n.z + Math.cos(a) * 1.2;
            w.position.set(x, 0, z);
            w.rotation.y = a;
            w.scale.y = .05;
            dbAdd(w);
            sfx('bust');
            let hit = 0;
            dbPose(n, q =>
            {
                q.aR.rotation.set(-1.6, 0, -.3);
                q.aL.rotation.set(-1.6, 0, .3)
            });
            dbFx(w, (f, dt) =>
            {
                w.scale.y = Math.min(1, f.t * 3);
                x += Math.sin(a) * 9 * dt;
                z += Math.cos(a) * 9 * dt;
                w.position.set(x, 0, z);
                const dx = P.x - x,
                    dz = P.z - z,
                    al = dx * Math.sin(a) + dz * Math.cos(a),
                    pe = Math.abs(dx * Math.cos(a) - dz * Math.sin(a));
                if (!hit && Math.abs(al) < .9 && pe < W / 2 && !(P.jy > 1.2))
                {
                    hit = 1;
                    dbHurt(.13, null);
                    P.vx += Math.sin(a) * 9;
                    P.vz += Math.cos(a) * 9
                }
                if (f.t > 1.6) w.scale.y = Math.max(0, 1 - (f.t - 1.6) * 3);
                return f.t > 1.95
            })
        }
    },
    tornado:
    {
        el: 'AIR',
        name: 'Tornadoes',
        run: async n =>
        {
            const y0 = terrH(n.x, n.z),
                wr = dbHold(dbWhirl(2, .75, 1.25, 9, .6)),
                rings = [wr];
            await dbAnim(1.2, k =>
            {
                dbPose(n, (q, g) =>
                {
                    g.position.y = y0 + 1.4 * k;
                    q.lL.rotation.set(-1.5, -1.3, .7);
                    q.lR.rotation.set(-1.5, 1.3, -.7);
                    q.kL.rotation.set(2.3, 0, 0);
                    q.kR.rotation.set(2.3, 0, 0);
                    q.aL.rotation.set(-.3, 0, 1.2);
                    q.aR.rotation.set(-.3, 0, -1.2)
                });
                wr.position.set(n.x, y0 + 1.4 * k - .2, n.z);
                dbWhirlTick(wr, 1 / 30);
                if (rnd() < .5) dbGustLine(n.x + (rnd() - .5) * 2, y0 + rnd() * 2.5, n.z + (rnd() - .5) * 2, (rnd() - .5) * 5, (rnd() - .5) * 5)
            });
            for (let i = 0; i < 3; i++)
            {
                dbFace(n);
                const t = dbWhirl(3.4, .22, 1.5, 15, .62);
                t.position.set(n.x, terrH(n.x, n.z), n.z);
                dbAdd(t);
                let tx = P.x,
                    tz = P.z;
                const sp = 6.5,
                    wob = rnd() * 6;
                dbFx(t, (f, dt) =>
                {
                    if (f.t < 1.2)
                    {
                        tx = P.x;
                        tz = P.z
                    }
                    const dx = tx - t.position.x,
                        dz = tz - t.position.z,
                        d = Math.hypot(dx, dz) || 1;
                    t.position.x += (dx / d * sp + Math.cos(f.t * 3 + wob) * 2) * dt;
                    t.position.z += (dz / d * sp + Math.sin(f.t * 3 + wob) * 2) * dt;
                    t.rotation.y += dt * 3;
                    dbWhirlTick(t, dt);
                    t.position.y = terrH(t.position.x, t.position.z);
                    t.rotation.z = Math.sin(f.t * 2.3 + wob) * .12;
                    {
                        const a = rnd() * TAU,
                            r = .4 + rnd() * .5;
                        dbPart(t.position.x + Math.cos(a) * r, t.position.y + .15 + rnd() * .3, t.position.z + Math.sin(a) * r,
                        {
                            col: 0xb5a389,
                            norm: 1,
                            op: .55,
                            s: .3 + rnd() * .25,
                            life: .7,
                            v: [-Math.sin(a) * 4, 1.6 + rnd() * 2, Math.cos(a) * 4],
                            grow: 1.2,
                            drag: 1.5
                        })
                    }
                    if (Math.hypot(P.x - t.position.x, P.z - t.position.z) < .9)
                    {
                        dbHurt(.09, [t.position.x, t.position.z]);
                        P.jv = Math.max(P.jv || 0, 6);
                        return 1
                    }
                    return f.t > 4.2
                });
                await dbAnim(.55, k =>
                {
                    dbWhirlTick(wr, 1 / 30);
                    dbPose(n, (q, g) =>
                    {
                        g.position.y = y0 + 1.4;
                        q.lL.rotation.set(-1.5, -1.3, .7);
                        q.lR.rotation.set(-1.5, 1.3, -.7);
                        q.kL.rotation.set(2.3, 0, 0);
                        q.kR.rotation.set(2.3, 0, 0);
                        q.aR.rotation.set(-1.6 + (k < .3 ? -1 : 0), 0, -.3);
                        q.aL.rotation.set(-.3, 0, 1.2)
                    })
                })
            }
            await dbAnim(.5, k =>
            {
                dbWhirlTick(wr, 1 / 30);
                wr.position.y = y0 + 1.4 * (1 - k) - .2;
                dbPose(n, (q, g) =>
                {
                    g.position.y = y0 + 1.4 * (1 - k)
                })
            });
            wr.userData.done = 1
        }
    },
    soar:
    {
        el: 'AIR',
        name: 'Soaring Strike',
        run: async n =>
        {
            await dbAnim(.55, k => dbPose(n, (q, g) =>
            {
                g.position.y -= .3 * k;
                q.kL.rotation.set(1.2 * k, 0, 0);
                q.kR.rotation.set(1.2 * k, 0, 0);
                q.lL.rotation.set(-.7 * k, 0, 0);
                q.lR.rotation.set(-.7 * k, 0, 0);
                q.aL.rotation.set(.6, 0, .3);
                q.aR.rotation.set(.6, 0, -.3)
            }));
            dbFace(n);
            const x0 = n.x,
                z0 = n.z,
                tx = P.x,
                tz = P.z,
                y0 = terrH(x0, z0);
            let hit = 0;
            sfx('whiff');
            const trail = [];
            await dbAnim(.75, k =>
            {
                const e = k;
                n.x = x0 + (tx - x0) * e;
                n.z = z0 + (tz - z0) * e;
                dbPose(n, (q, g) =>
                {
                    g.position.set(n.x, y0 + Math.sin(k * PI) * 3, n.z);
                    g.rotation.x = .9 * Math.sin(k * PI);
                    q.lR.rotation.set(-1.4, 0, 0);
                    q.kR.rotation.set(.1, 0, 0);
                    q.lL.rotation.set(.3, 0, 0);
                    q.kL.rotation.set(1.2, 0, 0);
                    q.aL.rotation.set(-.4, 0, 1.2);
                    q.aR.rotation.set(-.4, 0, -1.2)
                });
                if (!hit && k > .55 && Math.hypot(P.x - n.x, P.z - n.z) < 1.3)
                {
                    hit = 1;
                    dbHurt(.15, [n.x, n.z])
                }
                for (let j = 0; j < 3; j++) dbGustLine(n.x + (rnd() - .5) * 1.2, n.g.position.y + .4 + rnd() * 1.4, n.z + (rnd() - .5) * 1.2, -(tx - x0) * .6, -(tz - z0) * .6)
            });
            n.g.rotation.x = 0;
            n.hx = n.x;
            n.hz = n.z;
            if (typeof freeAt === 'function' && !freeAt(n.x, n.z, .3))
            {
                const f = nearFree(n.x, n.z, .5);
                n.x = f[0];
                n.z = f[1]
            }
            sfx('hit')
        }
    },
    wall:
    {
        el: 'EARTH',
        name: 'Rock Wall',
        run: async n =>
        {
            dbFace(n);
            await dbAnim(.8, k => dbPose(n, (q, g) =>
            {
                g.position.y -= .43 * Math.min(1, k * 2);
                q.lL.rotation.set(-1.5, 0, .08);
                q.kL.rotation.set(1.55, 0, 0);
                q.lR.rotation.set(.2, 0, -.05);
                q.kR.rotation.set(1.6, 0, 0);
                q.aR.rotation.set(-.6, 0, -.1);
                q.eR.rotation.set(-.2, 0, 0);
                if (q.spine) q.spine.rotation.x = .4
            }));
            const a = n.a,
                W = 4.2,
                H = 2.6,
                D = .7,
                wx = n.x + Math.sin(a) * 1.6,
                wz = n.z + Math.cos(a) * 1.6,
                w = new THREE.Group();
            w.userData.occl = 1;
            for (let i = 0; i < 6; i++)
            {
                const sl = dbRock(1, 1, .45),
                    u = (i + .5) / 6 - .5,
                    hh = H / 2 * (.75 + rnd() * .4);
                sl.scale.set(W / 6 * .85, hh, D / 2 * (.8 + rnd() * .4));
                sl.position.set(u * W, hh - H / 2, (rnd() - .5) * .2);
                sl.rotation.set((rnd() - .5) * .25, (rnd() - .5) * .5, (rnd() - .5) * .2);
                w.add(sl)
            }
            w.position.set(wx, -H / 2, wz);
            w.rotation.y = a;
            dbAdd(w);
            sfx('bust');
            dbRubble(new THREE.Vector3(wx, terrH(wx, wz), wz), 1.3);
            const wall = {
                x: wx,
                z: wz,
                a,
                W,
                D,
                on: 1
            };
            DBF.walls.push(wall);
            await dbAnim(.6, k =>
            {
                w.position.y = -H / 2 + H * .9 * k;
                if (rnd() < .35) dbRubble(new THREE.Vector3(wx + (rnd() - .5) * W * Math.cos(a), terrH(wx, wz), wz - (rnd() - .5) * W * Math.sin(a)), .4);
                dbPose(n, (q, g) =>
                {
                    g.position.y -= .43;
                    q.lL.rotation.set(-1.5, 0, .08);
                    q.kL.rotation.set(1.55, 0, 0);
                    q.lR.rotation.set(.2, 0, -.05);
                    q.kR.rotation.set(1.6, 0, 0);
                    q.aR.rotation.set(-.6, 0, -.1);
                    if (q.spine) q.spine.rotation.x = .4
                })
            });
            dbFx(w, (f, dt) =>
            {
                if (f.t > 6)
                {
                    w.position.y -= dt * 3;
                    if (f.t > 7)
                    {
                        wall.on = 0;
                        return 1
                    }
                }
                return 0
            })
        }
    },
    boulder:
    {
        el: 'EARTH',
        name: 'Boulder',
        run: async n =>
        {
            dbFace(n);
            await dbAnim(.5, k => dbPose(n, q =>
            {
                q.lR.rotation.set(-1.4 * Math.sin(k * PI), 0, 0);
                q.kR.rotation.set(1.2 * Math.sin(k * PI), 0, 0);
                q.aL.rotation.set(-.5, 0, .6);
                q.aR.rotation.set(-.5, 0, -.6)
            }));
            sfx('bust');
            try
            {
                shake(.5)
            }
            catch (e)
            {}
            const R = 1.6,
                r = dbRock(R, 1, .38);
            r.userData.occl = 1;
            dbAdd(r);
            dbRubble(new THREE.Vector3(n.x + Math.sin(n.a) * 1.1, terrH(n.x, n.z), n.z + Math.cos(n.a) * 1.1), 1.2);
            const bx = n.x + Math.sin(n.a) * 1.1,
                bz = n.z + Math.cos(n.a) * 1.1;
            await dbAnim(.7, k =>
            {
                r.position.set(bx, -R + (R + .2) * k, bz);
                r.rotation.y += .05;
                if (rnd() < .3) dbRubble(new THREE.Vector3(bx, terrH(bx, bz), bz), .35);
                dbPose(n, q =>
                {
                    q.aL.rotation.set(-1.2 * k, 0, .3);
                    q.aR.rotation.set(-1.2 * k, 0, -.3)
                })
            });
            await dbAnim(.6, k =>
            {
                r.position.set(n.x, 2.4 + R * .7 * k, n.z);
                dbPose(n, q =>
                {
                    q.aL.rotation.set(-2.9, 0, .35);
                    q.aR.rotation.set(-2.9, 0, -.35);
                    q.eL.rotation.set(-.3, 0, 0);
                    q.eR.rotation.set(-.3, 0, 0)
                })
            });
            dbFace(n);
            const x0 = n.x,
                z0 = n.z,
                y0 = r.position.y,
                tx = P.x,
                tz = P.z;
            const mk = new THREE.Mesh(new THREE.RingGeometry(2, 2.3, 32), dbMat(0xff2020, .7));
            mk.rotation.x = -PI / 2;
            mk.position.set(tx, terrH(tx, tz) + .05, tz);
            dbAdd(mk);
            sfx('whiff');
            dbPose(n, q =>
            {
                q.aL.rotation.set(-1.5, 0, .2);
                q.aR.rotation.set(-1.5, 0, -.2)
            });
            dbFx(r, (f, dt) =>
            {
                const k = Math.min(1, f.t / 1.1),
                    gy = terrH(tx, tz);
                r.position.set(x0 + (tx - x0) * k, y0 + (gy + R - y0) * k + Math.sin(k * PI) * 5, z0 + (tz - z0) * k);
                r.rotation.x += dt * 4;
                mk.material.opacity = .4 + .4 * Math.sin(f.t * 20);
                if (k >= 1 && !f.land)
                {
                    f.land = 1;
                    mk.parent && mk.parent.remove(mk);
                    sfx('hit');
                    try
                    {
                        shake(.7)
                    }
                    catch (e)
                    {}
                    dbBurst(r.position, 0x8a7a66, 1.6);
                    if (Math.hypot(P.x - tx, P.z - tz) < 2.4) dbHurt(.2, [tx, tz])
                }
                return f.t > 2.2
            })
        }
    },
    /* V480 the simple ones, quick and close: he only fights with the elements now */
    flamepalm:
    {
        el: 'FIRE',
        name: 'Flame Palm',
        close: 1,
        run: async n =>
        {
            dbFace(n);
            const a = n.a,
                sx = Math.sin(a),
                cz = Math.cos(a);
            await dbAnim(.35, k => dbPose(n, q =>
            {
                q.aR.rotation.set(.3, 0, -.3);
                q.aL.rotation.set(.3, 0, .3);
                q.eR.rotation.set(-1.8 * k, 0, 0);
                q.eL.rotation.set(-1.8 * k, 0, 0)
            }));
            sfx('bust');
            let tick = 0;
            await dbAnim(1, k =>
            {
                dbPose(n, q =>
                {
                    q.aR.rotation.set(-1.55, 0, -.15);
                    q.aL.rotation.set(-1.55, 0, .15);
                    q.eR.rotation.set(0, 0, 0);
                    q.eL.rotation.set(0, 0, 0)
                });
                const hx = n.x + sx * .75,
                    hz = n.z + cz * .75;
                for (let i = 0; i < 6; i++)
                {
                    const sp = 7 + rnd() * 3,
                        sd = (rnd() - .5) * .55;
                    dbFlame(hx, 1.25, hz, .75 + rnd() * .5, [(sx + sd * cz) * sp, -.9, (cz - sd * sx) * sp])
                }
                if (rnd() < .4) dbEmber(hx, 1.3, hz);
                const dx = P.x - n.x,
                    dz = P.z - n.z,
                    al = dx * sx + dz * cz,
                    pe = Math.abs(dx * cz - dz * sx);
                if (al > 0 && al < 4.2 && pe < .6 + al * .3 && (tick -= 1 / 30) <= 0)
                {
                    tick = .3;
                    dbHurt(.05, [n.x, n.z])
                }
            })
        }
    },
    gust:
    {
        el: 'AIR',
        name: 'Gust',
        close: 1,
        run: async n =>
        {
            dbFace(n);
            await dbAnim(.45, k => dbPose(n, q =>
            {
                q.aR.rotation.set(-.4, 0, -.6 - k * .5);
                q.eR.rotation.set(-1.2, 0, 0);
                q.aL.rotation.set(-.4, 0, .6 + k * .5);
                q.eL.rotation.set(-1.2, 0, 0)
            }));
            const a = n.a,
                sx = Math.sin(a),
                cz = Math.cos(a);
            sfx('whiff');
            dbPose(n, q =>
            {
                q.aR.rotation.set(-1.5, 0, -.1);
                q.aL.rotation.set(-1.5, 0, .1)
            });
            const g = new THREE.Group();
            for (let i = 0; i < 7; i++)
            {
                const c = dbStreak(.3 + rnd() * .35, PI * (1 + rnd() * .6), .6);
                c.rotation.y = PI / 2;
                c.position.set((rnd() - .5) * 2.4, .5 + rnd() * 1.5, (rnd() - .5) * .6);
                c.userData.s = 5 + rnd() * 5;
                g.add(c)
            }
            let x = n.x + sx * .8,
                z = n.z + cz * .8,
                hit = 0;
            g.position.set(x, terrH(x, z), z);
            g.rotation.y = a;
            dbAdd(g);
            dbFx(g, (f, dt) =>
            {
                x += sx * 12 * dt;
                z += cz * 12 * dt;
                g.position.set(x, terrH(x, z), z);
                g.children.forEach(c =>
                {
                    c.rotation.x += c.userData.s * dt
                });
                g.scale.set(1 + f.t * .8, 1, 1);
                for (let j = 0; j < 3; j++)
                {
                    const o = (rnd() - .5) * (2.4 + f.t * 2);
                    dbGustLine(x + cz * o, g.position.y + .3 + rnd() * 1.8, z - sx * o, sx * 16, cz * 16)
                }
                const dx = P.x - x,
                    dz = P.z - z,
                    al = dx * sx + dz * cz,
                    pe = Math.abs(dx * cz - dz * sx);
                if (!hit && Math.abs(al) < .9 && pe < 1.4 + f.t)
                {
                    hit = 1;
                    dbHurt(.05, null);
                    P.vx = (P.vx || 0) + sx * 11;
                    P.vz = (P.vz || 0) + cz * 11;
                    P.jv = Math.max(P.jv || 0, 4)
                }
                if (f.t > .6) g.children.forEach(c => c.material.opacity *= 1 - Math.min(1, dt * 4));
                return f.t > .95
            })
        }
    },
    whip:
    {
        el: 'WATER',
        name: 'Water Whip',
        run: async n =>
        {
            dbFace(n);
            await dbAnim(.5, k => dbPose(n, q =>
            {
                q.aR.rotation.set(-2.6 * k, 0, -.5);
                q.eR.rotation.set(-.5, 0, 0)
            }));
            const h = dbHand(n, 'hR'),
                tx = P.x,
                tz = P.z,
                N = 24,
                g = dbHold(new THREE.Group()),
                dr = [];
            sfx('whiff');
            for (let i = 0; i < N; i++)
            {
                const m = new THREE.Mesh(new THREE.SphereGeometry(.17 - i * .004, 8, 6), new THREE.MeshStandardMaterial(
                {
                    color: i % 3 ? 0x2f8ee0 : 0xc4ebff,
                    transparent: true,
                    opacity: .8,
                    roughness: .05,
                    metalness: .25,
                    depthWrite: false
                }));
                m.position.copy(h);
                g.add(m);
                dr.push(m)
            }
            let hit = 0;
            const ca = Math.cos(n.a),
                sa = Math.sin(n.a);
            await dbAnim(.75, k =>
            {
                dbPose(n, q =>
                {
                    q.aR.rotation.set(-2.6 + k * 2.3, 0, -.3);
                    q.eR.rotation.set(-.2, 0, 0)
                });
                for (let i = 0; i < N; i++)
                {
                    const u = Math.max(0, Math.min(1, k * 1.5 - i / N * .5)),
                        b = Math.sin(u * PI);
                    dr[i].position.set(h.x + (tx - h.x) * u + b * ca * 1.4, h.y + b * 1.5 + (dbPY() - .3 - h.y) * u, h.z + (tz - h.z) * u - b * sa * 1.4)
                }
                const e = dr[0].position;
                if (!hit && k > .6 && Math.hypot(P.x - e.x, P.z - e.z) < 1.1)
                {
                    hit = 1;
                    dbHurt(.09, [n.x, n.z]);
                    dbBurst(e, 0x8ad4ff, 1)
                }
            });
            dbBurst(dr[0].position, 0x8ad4ff, 1.2);
            g.userData.done = 1
        }
    },
    spikes:
    {
        el: 'EARTH',
        name: 'Stone Spikes',
        run: async n =>
        {
            dbFace(n);
            await dbAnim(.5, k => dbPose(n, q =>
            {
                q.aR.rotation.set(-2.4 * Math.sin(k * PI / 2), 0, -.2);
                q.aL.rotation.set(-2.4 * Math.sin(k * PI / 2), 0, .2)
            }));
            await dbAnim(.18, k => dbPose(n, q =>
            {
                q.aR.rotation.set(-2.4 + 2.6 * k, 0, -.2);
                q.aL.rotation.set(-2.4 + 2.6 * k, 0, .2);
                if (q.spine) q.spine.rotation.x = .5 * k
            }));
            sfx('bust');
            try
            {
                shake(.3)
            }
            catch (e)
            {}
            const a = Math.atan2(P.x - n.x, P.z - n.z),
                sx = Math.sin(a),
                cz = Math.cos(a),
                g = new THREE.Group();
            dbAdd(g);
            let hit = 0;
            for (let i = 0; i < 10; i++)
            {
                const d = 1.3 + i * .9,
                    px = n.x + sx * d + (rnd() - .5) * .5,
                    pz = n.z + cz * d + (rnd() - .5) * .5,
                    h = 1.1 + rnd() * .8,
                    c = dbRock(1, 0, .35, new THREE.ConeGeometry(.5, 1, 6, 3));
                c.scale.set(.75 + rnd() * .3, h, .75 + rnd() * .3);
                c.rotation.set((rnd() - .5) * .35, rnd() * 3, (rnd() - .5) * .35);
                c.userData = {
                    t0: i * .07,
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
                        dn = f.t > 1.7 ? Math.min(1, (f.t - 1.7) * 2.5) : 0;
                    if (k > 0 && !u.up)
                    {
                        u.up = 1;
                        dbBurst(new THREE.Vector3(u.x, u.y0 + .1, u.z), 0x8a7a66, .45);
                        if (!hit && Math.hypot(P.x - u.x, P.z - u.z) < .85)
                        {
                            hit = 1;
                            dbHurt(.1, [n.x, n.z]);
                            P.jv = Math.max(P.jv || 0, 5)
                        }
                    }
                    c.position.y = u.y0 - u.h / 2 + u.h * (k * (1 - dn)) - .1
                }
                return f.t > 2.2
            })
        }
    }
};
/* V480 between moves he keeps his distance and circles, facing Danny: no punches or kicks, only the elements */
function dbKeep(n, dt)
{
    dbFace(n);
    const d = Math.hypot(P.x - n.x, P.z - n.z) || 1,
        ux = (P.x - n.x) / d,
        uz = (P.z - n.z) / d;
    if ((n.circT = (n.circT || 0) - dt) <= 0)
    {
        n.circT = 2 + rnd() * 2;
        n.circ = rnd() < .5 ? -1 : 1
    }
    const c = n.circ || 1,
        fw = d > 6.5 ? 1.7 : d < 3 ? -1.2 : 0;
    let mx = n.x + (ux * fw - uz * c * .8) * dt,
        mz = n.z + (uz * fw + ux * c * .8) * dt; /* V496 stays on the deck (he backed off the summit, behind the fence and into the pavilion, and seemed to vanish) */
    const [ax, az] = dojoAt(), cx = ax + .6, cz = az + .2, dd = Math.hypot(mx - cx, mz - cz);
    if (dd > 6.5)
    {
        mx = cx + (mx - cx) / dd * 6.5;
        mz = cz + (mz - cz) / dd * 6.5;
        n.circ = -c
    }
    if (freeAt(mx, mz, .3) || dd > 6.5)
    {
        n.x = mx;
        n.z = mz
    }
    n.sp = Math.hypot(fw, .8)
}
/* dust or sparks bursting out from a point */
function dbBurst(p, col, s)
{
    s = s || 1;
    if (col === 0x8a7a66)
    {
        dbRubble(p, s);
        return
    }
    for (let i = 0; i < 10; i++)
    {
        const m = new THREE.Mesh(new THREE.SphereGeometry(.12 * s, 6, 4), dbMat(col, .8, col !== 0x8a7a66));
        m.position.copy(p);
        dbAdd(m);
        const v = new THREE.Vector3(rnd() - .5, rnd() * .8, rnd() - .5).multiplyScalar(6 * s);
        dbFx(m, (f, dt) =>
        {
            m.position.addScaledVector(v, dt);
            v.y -= 9 * dt;
            m.material.opacity *= 1 - dt * 2.5;
            return f.t > .8
        })
    }
}

function dbFade(o)
{
    dbFx(o, (f, dt) =>
    {
        o.traverse(c =>
        {
            if (c.material) c.material.opacity = Math.max(0, (c.material.opacity || 1) - dt * 3)
        });
        o.scale.multiplyScalar(1 + dt);
        return f.t > .4
    })
}
/* a wait that also runs a per-frame pose/effect function */
async function dbAnim(secs, fn)
{
    const t0 = TT;
    let k = 0;
    while (k < 1)
    {
        k = Math.min(1, (TT - t0) / secs);
        try
        {
            fn(k)
        }
        catch (e)
        {}
        await new Promise(r => DBF.wait.push(r));
        if (DBF.abort) throw 'abort'
    }
}
/* the walls push Danny back out */
function dbWalls()
{
    for (const w of DBF.walls)
    {
        if (!w.on) continue;
        const dx = P.x - w.x,
            dz = P.z - w.z,
            c = Math.cos(w.a),
            s = Math.sin(w.a),
            lx = dx * c - dz * s,
            lz = dx * s + dz * c;
        if (Math.abs(lx) < w.W / 2 + .25 && Math.abs(lz) < w.D / 2 + .35)
        {
            const nz = (lz < 0 ? -1 : 1) * (w.D / 2 + .36);
            P.x = w.x + lx * c + nz * s;
            P.z = w.z - lx * s + nz * c
        }
    }
}
/* V504 big pieces of his own elements (the rock wall, the boulder, the bubble) turn see-through while they stand between the camera and the sensei,
   so he never vanishes behind them */
function dbOcclTick()
{
    const n = DBF.boss;
    if (!n || !n.g || typeof cam === 'undefined') return;
    const T = new THREE.Vector3(n.x, (n.g.position.y || 0) + 1.1, n.z),
        C = cam.position,
        seg = T.clone().sub(C),
        L2 = seg.lengthSq(),
        bs = new THREE.Sphere(),
        bx = new THREE.Box3();
    for (const f of DBF.fx)
    {
        const o = f.o;
        if (!o || !o.userData || !o.userData.occl || !o.parent) continue;
        bx.setFromObject(o);
        bx.getBoundingSphere(bs);
        const t = Math.max(0, Math.min(1, bs.center.clone().sub(C).dot(seg) / L2)),
            d = bs.center.distanceTo(C.clone().addScaledVector(seg, t)),
            hide = d < bs.radius * .9 && t < .97;
        o.traverse(m =>
        {
            if (!m.isMesh) return;
            if (!m.userData.ownMat)
            {
                m.material = m.material.clone();
                m.userData.ownMat = 1;
                m.userData.op0 = m.material.opacity
            }
            m.material.transparent = true;
            const goal = hide ? .28 : (m.userData.op0 == null ? 1 : m.userData.op0);
            m.material.opacity += (goal - m.material.opacity) * .25;
            m.material.depthWrite = m.material.opacity > .9
        })
    }
}

function dbFxTick(dt)
{
    try
    {
        dbOcclTick()
    }
    catch (e)
    {}
    {
        const w = DBF.wait;
        DBF.wait = [];
        w.forEach(r => r())
    }
    for (let i = DBF.fx.length - 1; i >= 0; i--)
    {
        const f = DBF.fx[i];
        f.t += dt;
        let done = 0;
        try
        {
            done = f.tick(f, dt)
        }
        catch (e)
        {
            done = 1
        }
        if (done)
        {
            if (f.o && f.o.parent) f.o.parent.remove(f.o);
            DBF.fx.splice(i, 1)
        }
    }
    dbWalls()
}

function dbBossAI(n, dt)
{
    if (mode !== 'play')
    {
        return
    }
    dbFxTick(dt);
    if (DBF.mv || n.down > 0 || !(n.hp > 0)) return;
    if ((DBF.cd -= dt) > 0) return;
    /* V480 close in, the quick close ones (and the wall, the bubble, the wave, the spikes); further out, the ranged ones */
    const dd = Math.hypot(P.x - n.x, P.z - n.z),
        keys = Object.keys(DBMOVES).filter(k => k !== DBF.last && (dd < 3.4 ? (DBMOVES[k].close || ['bubble', 'tsunami', 'wall', 'spikes'].includes(k)) : (!DBMOVES[k].close || k === 'gust'))),
        k = pick(keys),
        m = DBMOVES[k];
    DBF.last = k;
    DBF.mv = k;
    DBF.abort = 0;
    n.grab = 1;
    n.sp = 0;
    n.aggro = 1;
    const sub = $('dojobs');
    DBF.sub = {
        FIRE: '🔥 FIRE',
        WATER: '💧 WATER',
        AIR: '🌪 AIR',
        EARTH: '⛰ EARTH'
    } [m.el] + ' · ' + m.name;
    bubble(n,
    {
        fireballs: 'Fire!',
        beam: 'Feel the sun, Daniel-san!',
        bubble: 'Water has patience.',
        tsunami: 'The tide comes in.',
        tornado: 'The wind is not your friend.',
        soar: 'Up!',
        wall: 'The mountain protects me.',
        boulder: 'Catch.',
        flamepalm: 'Too close, Daniel-san.',
        gust: 'Breathe out.',
        whip: 'Water bends.',
        spikes: 'The ground answers.'
    } [k], 1.4);
    (async () =>
    {
        try
        {
            await m.run(n)
        }
        catch (e)
        {}
        n.grab = 0;
        n.g && (n.g.rotation.x = 0);
        DBF.mv = null;
        DBF.sub = null;
        DBF.cd = 1.3 + rnd() * 1.4
    })()
}
/* every fighter keeps his own space: overlapping fighters (and a fighter inside Danny) slide apart */
function foeSep()
{
    const L = [];
    for (const n of NP)
    {
        if (!n.aggro || n.down > 0 || !n.g || n.grab || n.pup || (n.int || null) !== (P.inside || null)) continue;
        if (Math.abs(n.x - P.x) > 25 || Math.abs(n.z - P.z) > 25) continue;
        L.push(n)
    }
    if (L.length < 1) return;
    const R = .95;
    for (let i = 0; i < L.length; i++)
    {
        const a = L[i];
        for (let j = i + 1; j < L.length; j++)
        {
            const b = L[j],
                dx = b.x - a.x,
                dz = b.z - a.z,
                d = Math.hypot(dx, dz);
            if (d < R)
            {
                const ux = d > .001 ? dx / d : Math.cos(i + j),
                    uz = d > .001 ? dz / d : Math.sin(i + j),
                    o = (R - d) / 2;
                if (freeAt(a.x - ux * o, a.z - uz * o, .25))
                {
                    a.x -= ux * o;
                    a.z -= uz * o
                }
                if (freeAt(b.x + ux * o, b.z + uz * o, .25))
                {
                    b.x += ux * o;
                    b.z += uz * o
                }
            }
        }
        const dx = a.x - P.x,
            dz = a.z - P.z,
            d = Math.hypot(dx, dz);
        if (d < .85 && d > .001)
        {
            const o = .85 - d;
            if (freeAt(a.x + dx / d * o, a.z + dz / d * o, .25))
            {
                a.x += dx / d * o;
                a.z += dz / d * o
            }
        }
    }
}
