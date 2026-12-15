/* V575 the item Danny has highlighted in his slots is the one in his hand.
   Pressing a slot's number (or tapping it) highlights it and Danny takes that item out; pressing it again puts a story item away, or uses a
   pocket item (eat, drink, bandage…). An empty slot means empty hands. S.hsel remembers the choice by what it is ('job', 'kit:Rope',
   'inv:burger', '' for empty hands; null = the default: the pledge job item when Danny has one). A newly picked-up story item comes out at once.
   A pledge whose job is something he carries (the fruit, the clipboard, the microphone…) must keep it out: if a brother sees him without it
   (and he isn't holding a story item a quest needs), the brother asks where it is, and a few seconds later the brothers nearby fight him.
   Taking it back out calls them off. Only ΑΣΡ brothers do this. */
const HELD = {
    key: '',
    g: null,
    hid: new Set(),
    prk: null,
    hold0: null,
    q: 0,
    qt: 0,
    who: null,
    fought: [],
    t: 0,
    npc: []
};

function slotDesc(i)
{
    let V = [];
    try
    {
        V = kitOverlay()
    }
    catch (e)
    {}
    const v = V[i];
    if (v) return {
        key: v.job ? 'job' : 'kit:' + v.n,
        n: v.n,
        ic: v.ic,
        job: !!v.job,
        kit: !v.job
    };
    const k = S.inv[i];
    if (k && ITM[k]) return {
        key: 'inv:' + k,
        n: ITM[k].n,
        ic: ITM[k].ic,
        k,
        inv: 1
    };
    return null
}

function heldSlots()
{
    const N_ = invSize(),
        L = [];
    for (let i = 0; i < N_; i++) L.push(slotDesc(i));
    return L
}
/* the key of what is in Danny's hand now, and its slot (-1 = empty hands) */
function heldNow()
{
    const L = heldSlots();
    let k = S.hsel;
    if (k != null && k !== '' && !L.some(d => d && d.key === k)) k = null;
    if (k == null) k = L.some(d => d && d.job) ? 'job' : '';
    return {
        key: k,
        i: k ? L.findIndex(d => d && d.key === k) : -1,
        d: k ? L.find(d => d && d.key === k) : null,
        L
    }
}

function useSlot(i)
{
    if (i >= invSize()) return;
    const d = slotDesc(i),
        h = heldNow();
    if (!d)
    {
        if (h.key)
        {
            S.hsel = '';
            sfx('ui');
            toast('Hands empty.', 1200)
        }
    }
    else if (h.key === d.key)
    {
        if (d.inv)
        {
            useInv(d.k);
            S.hsel = null
        }
        else
        {
            S.hsel = '';
            sfx('ui');
            toast(d.ic + ' ' + d.n + ' put away.', 1400)
        }
    }
    else
    {
        S.hsel = d.key;
        sfx('ui');
        toast(d.ic + ' ' + d.n + (d.inv ? ' · press ' + (i + 1) + ' again to use it' : ''), 1800)
    }
    renderInv()
}

function heldMark()
{
    const h = heldNow();
    for (let i = 0; i < 6; i++)
    {
        const e = $('s' + i);
        if (e) e.classList.toggle('sel', i === h.i)
    }
}
/* a picked-up story item comes straight out */
function heldTake(n)
{
    S.hsel = 'kit:' + n;
    try
    {
        renderInv()
    }
    catch (e)
    {}
}

// ---- the models: small things a hand can hold, by what the item is called
function heldMesh(n, par)
{
    const g = new THREE.Group(),
        add = (geo, col, x, y, z, rx = 0, ry = 0, rz = 0, r = .7) =>
        {
            const m = new THREE.Mesh(geo, typeof col === 'number' ? mt(col, r) : col);
            m.position.set(x, y, z);
            m.rotation.set(rx, ry, rz);
            m.castShadow = true;
            g.add(m);
            return m
        },
        s = String(n).toLowerCase();
    if (/rope|cord|line\b/.test(s))
    {
        /* a coiled tug-of-war rope with a tail hanging down */
        for (let j = 0; j < 4; j++) add(new THREE.TorusGeometry(.15 - j * .012, .026, 6, 18), 0xcbb07a, 0, -.02 - j * .045, .05, PI / 2, 0, 0, .95);
        add(new THREE.CylinderGeometry(.024, .024, .36, 6), 0xb89a62, .1, -.3, .1, 0, 0, .15, .95);
        g.position.set(0, -.08, .02);
        g.rotation.set(0, 0, PI / 2)
    }
    else if (/trash|garbage/.test(s))
    {
        /* a tied black bin bag hanging from his fist */
        const b = add(new THREE.IcosahedronGeometry(.24, 1), 0x161618, 0, -.36, .04, 0, 0, 0, .35);
        b.scale.set(1, 1.2, .85);
        add(new THREE.ConeGeometry(.06, .14, 6), 0x161618, 0, -.08, .02, PI, 0, 0, .35);
        g.position.set(0, -.04, .02)
    }
    else if (/backpack|laptop bag/.test(s))
    {
        /* a backpack hanging by its top strap */
        add(bgeo(.3, .38, .14), /laptop/.test(s) ? 0x2a2a2e : 0x2a4a8a, 0, -.26, .04, 0, 0, 0, .8);
        add(bgeo(.24, .14, .05), /laptop/.test(s) ? 0x3a3a40 : 0x3a5a9a, 0, -.32, .12, 0, 0, 0, .8);
        add(new THREE.TorusGeometry(.05, .012, 5, 10, PI), 0x1a1a1c, 0, -.06, .04, 0, 0, 0, .7);
        g.position.set(0, -.02, .02)
    }
    else if (/keys?\b/.test(s))
    {
        add(new THREE.TorusGeometry(.03, .006, 5, 12), 0xc0c0c0, 0, 0, 0, 0, 0, 0, .3);
        for (let j = 0; j < 3; j++) add(bgeo(.015, .07, .004), 0xd8c070, -.02 + j * .02, -.05, 0, 0, 0, (j - 1) * .3, .3);
        g.position.set(0, -.08, .05)
    }
    else if (/calculator/.test(s))
    {
        add(bgeo(.09, .17, .02), 0x2a2a30, 0, 0, 0, 0, 0, 0, .5);
        add(bgeo(.07, .04, .004), 0x9ab08a, 0, .05, .012, 0, 0, 0, .3);
        g.position.set(0, -.1, .05)
    }
    else if (/retainer/.test(s))
    {
        add(bgeo(.09, .04, .07), 0x3a8ad6, 0, 0, 0, 0, 0, 0, .4);
        g.position.set(0, -.08, .05)
    }
    else if (/helmet/.test(s))
    {
        add(new THREE.SphereGeometry(.15, 12, 8, 0, TAU, 0, PI * .6), 0x2a5aa8, 0, 0, 0, -.3, 0, 0, .4);
        g.position.set(0, -.16, .08)
    }
    else if (/egg/.test(s))
    {
        add(bgeo(.34, .1, .24), 0xc8a874, 0, 0, 0);
        for (let a = 0; a < 3; a++)
            for (let b = 0; b < 2; b++) add(new THREE.SphereGeometry(.035, 8, 6), 0xf4efe2, -.1 + a * .1, .06, -.055 + b * .11, 0, 0, 0, .5);
        g.position.set(0, -.16, .12)
    }
    else if (/gear|shirt|hoodie/.test(s))
    {
        /* V583 a stack of folded shirts and hoodies */
        for (let j = 0; j < 3; j++) add(bgeo(.26, .05, .2), [0x2a3a8a, 0xe8e2d4, 0x2a3a8a][j], 0, j * .05, 0, 0, .1 * j, 0, .95);
        g.position.set(0, -.16, .12)
    }
    else if (/banner/.test(s))
    {
        /* V583 rolled-up banners */
        for (let j = 0; j < 2; j++) add(new THREE.CylinderGeometry(.045, .045, .7, 10), j ? 0x2a3a8a : 0xe2b64c, 0, 0, j * .07, PI / 2, 0, 0, .9);
        g.position.set(0, -.1, .06)
    }
    else if (/homecoming cup|trophy/.test(s))
    {
        /* V583 a small gold trophy cup */
        add(new THREE.CylinderGeometry(.06, .08, .05, 12), 0xe2b64c, 0, -.05, 0, 0, 0, 0, .25);
        add(new THREE.CylinderGeometry(.015, .025, .1, 8), 0xe2b64c, 0, .02, 0, 0, 0, 0, .25);
        add(new THREE.CylinderGeometry(.09, .04, .13, 14), 0xe2b64c, 0, .12, 0, 0, 0, 0, .25);
        g.position.set(0, -.1, .06)
    }
    else if (/charter|frame/.test(s))
    {
        /* V583 a framed document under the arm */
        add(bgeo(.36, .46, .04), 0x2a1a10, 0, 0, 0, 0, 0, 0, .5);
        add(bgeo(.3, .4, .01), 0xf2ead0, 0, 0, .022, 0, 0, 0, .9);
        g.position.set(0, -.2, .1);
        g.rotation.set(0, PI / 2, 0)
    }
    else if (/gatorade|drink|soda|cup|coffee|bottle|beer|shake|water|can\b/.test(s))
    {
        add(new THREE.CylinderGeometry(.04, .036, .17, 12), /gatorade/.test(s) ? 0x2f7fe0 : /coffee/.test(s) ? 0xf0ece2 : /beer|genesee/.test(s) ? 0xc8902a : 0xc0302a, 0, 0, 0, 0, 0, 0, .35);
        add(new THREE.CylinderGeometry(.03, .03, .025, 10), 0xf2f2ee, 0, .095, 0, 0, 0, 0, .4);
        g.position.set(-.02, -.09, .05)
    }
    else if (/wing|plate|burger|pizza|sandwich|chips|food|snack|taco|fries/.test(s))
    {
        add(new THREE.CylinderGeometry(.13, .11, .02, 16), 0xf2f0ea, 0, 0, 0, 0, 0, 0, .5);
        for (let j = 0; j < 4; j++) add(new THREE.SphereGeometry(.04, 7, 5), /wing/.test(s) ? 0xb0501e : /pizza/.test(s) ? 0xe0a040 : 0x8a5a2a, -.06 + (j % 2) * .1, .035, -.04 + (j >> 1) * .08, 0, 0, 0, .8);
        g.position.set(0, -.12, .1)
    }
    else if (/bandage|gauze|tape/.test(s))
    {
        add(new THREE.CylinderGeometry(.045, .045, .06, 12), 0xf4f1e8, 0, 0, 0, PI / 2, 0, 0, .9);
        g.position.set(0, -.09, .05)
    }
    else if (/phone/.test(s))
    {
        add(bgeo(.07, .14, .01), 0x1c1d22, 0, 0, 0, 0, 0, 0, .3);
        g.position.set(0, -.1, .05)
    }
    else if (/cash|money|wallet|\$/.test(s))
    {
        add(bgeo(.13, .01, .06), 0x5a8a4a, 0, 0, 0);
        g.position.set(0, -.09, .06)
    }
    else if (/letter|note|paper|schedule|card|map|list|book|file|folder|photo|envelope|ledger|invite|report|flyer/.test(s))
    {
        add(bgeo(.2, .01, .26), 0xf4f1e8, 0, 0, 0, 0, 0, 0, .9);
        g.position.set(0, -.12, .08);
        g.rotation.x = -PI / 2.6
    }
    else if (/strip|cloth|rag\b|scarf/.test(s))
    {
        /* a torn strip of black cloth hanging from his fingers */
        add(bgeo(.05, .22, .012), 0x141416, 0, -.1, 0, 0, 0, .12, .95);
        g.position.set(0, -.06, .05)
    }
    else if (/8 ball|paper bag/.test(s))
    {
        /* the five 8 balls ride in the brown paper bag Grant handed over (the buyers talk about "that bag") */
        add(bgeo(.13, .17, .08), 0xb08a5a, 0, 0, 0, 0, 0, 0, .95);
        add(bgeo(.13, .04, .05), 0xa07a4a, 0, .1, 0, -.3, 0, 0, .95);
        g.position.set(0, -.15, .06)
    }
    else if (/^bags?$|baggie|stash|cocaine/.test(s))
    {
        /* V583 a small zip bag of white powder (the ring's bags in chapter 3), not a football */
        add(bgeo(.07, .1, .02), new THREE.MeshStandardMaterial(
        {
            color: 0xe8eef2,
            roughness: .2,
            transparent: true,
            opacity: .55
        }), 0, 0, 0);
        add(bgeo(.055, .065, .014), 0xf4f4f2, 0, -.012, 0, 0, 0, 0, .95);
        add(bgeo(.072, .008, .022), 0x3a6ac0, 0, .046, 0, 0, 0, 0, .5);
        g.position.set(0, -.09, .05)
    }
    else if (/ball/.test(s))
    {
        add(new THREE.SphereGeometry(.11, 12, 9), 0x7a3a1e, 0, 0, 0);
        g.scale.set(1, 1, 1.5);
        g.position.set(0, -.13, .08)
    }
    else if (/stink|bomb|grenade/.test(s))
    {
        add(new THREE.SphereGeometry(.05, 10, 8), 0x6a7a2a, 0, 0, 0, 0, 0, 0, .6);
        g.position.set(0, -.09, .05)
    }
    else if (/gum|pill|candy/.test(s))
    {
        add(bgeo(.06, .02, .08), 0xe05a8a, 0, 0, 0);
        g.position.set(0, -.08, .05)
    }
    else
    {
        /* anything else: a small parcel */
        add(bgeo(.16, .12, .12), 0x9a7a4a, 0, 0, 0, 0, 0, 0, .8);
        add(bgeo(.165, .02, .125), 0xd8c8a0, 0, .02, 0);
        g.position.set(0, -.13, .07)
    }
    par.add(g);
    return g
}

function heldHandheld(o)
{
    const p = PM && PM.P;
    if (!p) return false;
    for (let q = o.parent; q; q = q.parent)
        if (q === p.hR || q === p.hL) return true;
    return false
}
/* the pledge job props that sit in his hands (not his outfit) */
function heldJobParts()
{
    const u = PM.userData,
        L = (u.rp || []).filter(m => m.parent && heldHandheld(m));
    /* carried in front rather than in a hand bone: the watermelon, the snack tray, the boombox */
    for (const m of [u.fruit, u.tray, u.box, u.mic, u.can, u.club, u.mega])
        if (m && m.parent && !L.includes(m)) L.push(m);
    return L
}

function heldTick(dt)
{
    if (!PM || !PM.P || !S || !S.inv) return;
    const p = PM.P,
        h = heldNow();
    if ((HELD.t -= dt) <= 0)
    {
        HELD.t = .25;
        heldMark()
    }
    /* the pledge job item: shown only while it is the highlighted one */
    if (HELD.prk !== PM.userData.prk)
    {
        HELD.prk = PM.userData.prk;
        HELD.hold0 = PM.HOLD;
        HELD.melon = 0;
        HELD.hid = new Set()
    }
    const jobOut = h.key === 'job',
        parts = S.pledged && PRITEM[S.prole] ? heldJobParts() : [];
    if (!jobOut)
    {
        for (const m of parts)
            if (m.visible)
            {
                m.visible = false;
                HELD.hid.add(m)
            }
        if (HELD.hold0 && PM.HOLD === HELD.hold0) PM.HOLD = null;
        if (PM.userData.melon)
        {
            HELD.melon = 1;
            PM.userData.melon = 0
        }
    }
    else if (HELD.hid.size)
    {
        for (const m of HELD.hid) m.visible = true;
        HELD.hid.clear();
        if (HELD.hold0 && !PM.HOLD) PM.HOLD = HELD.hold0;
        if (HELD.melon) PM.userData.melon = 1;
        HELD.melon = 0
    }
    /* any other highlighted item: a small model in his right hand */
    const want = h.d && !h.d.job ? h.d.n : '';
    if (HELD.g && (HELD.key !== want || HELD.g.parent !== p.hR))
    {
        if (HELD.g.parent) HELD.g.parent.remove(HELD.g);
        HELD.g = null
    }
    if (want && !HELD.g && p.hR)
    {
        HELD.g = heldMesh(want, p.hR);
        HELD.key = want
    }
    if (!want) HELD.key = '';
    /* V583 a story prop already in his right hand (the Haze Room paddle, a Hell Week candle, the Lantern Walk lantern) or the wizard's staff
       wins: no second thing drawn through it */
    if (HELD.g)
    {
        const busy = p.hR.children.some(c => c !== HELD.g && !c.isBone && c.visible) || !!PM.userData.c7staff;
        HELD.g.visible = !(PM.HOLD && PM.HOLD !== HELD.hold0) && PM.visible !== false && !busy
    }
    heldBros(dt, h, parts.length > 0);
    heldNpcTick()
}

function heldBro(n)
{
    return (n.cl === 'brothers' || n.house === 'asr') && !n.fem && !n.down && !n.hidden && !n.actor && !n.auth && !n.ally && !n.follow && !n.pup && n.id !== 'grant' && nid(n) !== 'grant' && (n.int || null) === (P.inside || null)
}

function heldBros(dt, h, job)
{
    const it = job ? (typeof PRITEM[S.prole][0] === 'function' ? PRITEM[S.prole][0]() : PRITEM[S.prole][0]) : '',
        bad = job && h.key !== 'job' && !(h.d && h.d.kit) && mode === 'play' && !CINE && !EV,
        slot = h.L.findIndex(d => d && d.job);
    if (!bad)
    {
        if (HELD.q)
        {
            const w = HELD.who;
            if (HELD.q === 2)
            {
                for (const n of HELD.fought)
                    if (!n.down)
                    {
                        n.aggro = 0;
                        n.tgt = null;
                        n.chase = 0
                    }
                if (w && !w.down) bubble(w, 'Better. Keep it OUT, pledge.', 2.4)
            }
            else if (w && !w.down && job && h.key === 'job') bubble(w, 'That\'s what I thought.', 2)
        }
        HELD.q = 0;
        HELD.who = null;
        HELD.fought = [];
        return
    }
    if (HELD.q === 0)
    {
        const b = NP.filter(heldBro).filter(n => canSee(n, 10)).sort((a, c) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(c.x - P.x, c.z - P.z))[0];
        if (!b) return;
        HELD.q = 1;
        HELD.qt = 3.5;
        HELD.who = b;
        bubble(b, pick(['Kowalski! Where\'s your ' + it.toLowerCase() + '?', 'Pledge. Why isn\'t the ' + it.toLowerCase() + ' in your hand?', 'Hey! The ' + it.toLowerCase() + '. Out. Now.']), 3.2);
        if (slot >= 0) toast('Press ' + (slot + 1) + ' to take out your ' + it + ' before the brothers lose it.', 3200);
        sfx('bad')
    }
    else if (HELD.q === 1)
    {
        HELD.qt -= dt;
        if (HELD.qt > 0) return;
        HELD.q = 2;
        HELD.fought = NP.filter(heldBro).filter(n => Math.hypot(n.x - P.x, n.z - P.z) < 14).sort((a, c) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(c.x - P.x, c.z - P.z)).slice(0, 3);
        if (HELD.who && !HELD.fought.includes(HELD.who) && !HELD.who.down) HELD.fought.unshift(HELD.who);
        for (const n of HELD.fought)
        {
            n.aggro = 1;
            n.tgt = 'P'
        }
        if (HELD.who) bubble(HELD.who, 'You were TOLD. Get him!', 2.4)
    }
}

// ---- story items an NPC holds until Danny takes them (Chapter 4: the rope from Delta Tau Omega, the egg crate from Gamma Gamma Eta)
function heldNpcTick()
{
    const want = [];
    try
    {
        if (AM && AM.m && AM.m.id === 'c4stars' && typeof c4OrgSpots === 'function' && C4.gm)
        {
            const s = c4S(),
                sp = c4OrgSpots();
            for (const [k, n] of [
                    ['rope', sp.rope],
                    ['eggs', sp.eggs]
                ])
                if (n && !Array.isArray(n) && !(s.org && s.org[k]) && s.oh !== k && c4Live(n)) want.push([n, k === 'rope' ? 'Rope' : 'Egg crate']);
            /* V583 what Danny brought the stars stays in their hands */
            for (const [k, w, nm] of [
                    ['gator', 'Gatorade', 'Trey Lawson'],
                    ['wings', 'Plate of wings', 'Marcus Booker']
                ])
                if (s.fun && s.fun[k] === 2 && c4Live(C4.cast[nm])) want.push([C4.cast[nm], w])
        }
    }
    catch (e)
    {}
    for (const e of HELD.npc.slice())
        if (!want.some(([n, w]) => n === e.n && w === e.w) || !e.g.parent)
        {
            if (e.g.parent) e.g.parent.remove(e.g);
            HELD.npc.splice(HELD.npc.indexOf(e), 1)
        }
    for (const [n, w] of want)
    {
        if (HELD.npc.some(e => e.n === n && e.w === w)) continue;
        const hr = n.g && n.g.P && n.g.P.hR;
        if (!hr) continue;
        HELD.npc.push(
        {
            n,
            w,
            g: heldMesh(w, hr)
        })
    }
}
