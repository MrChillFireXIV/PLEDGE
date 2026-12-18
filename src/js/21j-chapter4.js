// ================================================================ V128 CHAPTER 4 · HOMECOMING (the Lantern Walk finale moves to chapter 5)
// Four new chapters move into the houses the cops shut down. ΑΣΡ is paired with a sorority for Homecoming week; the three star football
// players come to the party; the quarterback overdoses in the upstairs stash room; Danny saves him and then has to start the game.
//  c4welcome Welcome to Homecoming  meet the sorority president, introduce yourself to four members, help Grant plan the weekend
//  c4games   Greek Games            the kickoff at Nippert, the relay, the tug-of-war, the partner egg toss
//  c4stars   The All-Stars          meet the three stars, keep the games organized, keep the stars happy, face one of them
//  c4party   Homecoming Party       help Grant run the party, find someone to spend the party with, find Brett, the disturbance upstairs (last)
//  c4qb      Quarterback Crack      CPR on Trey Lawson, carry him down to Marcus and Deion, Deion's Narcan, Trey asks Danny to start
//  c4game    The Unexpected Starter the practice facility, Coach Brennan, three plays, the opening drive, the last-second touchdown
// This file: renumbering, the new houses, shared helpers, effects and the small games. The football engine and the quests are in 21k.
const C4 = {
    cast:
    {},
    mine: [],
    pups: [],
    frN: [],
    frM:
    {},
    applied: 0,
    orig:
    {},
    stand: null,
    band: null,
    fx: [],
    keys: null,
    tap: null,
    cam: null,
    dan: null,
    carry: null,
    props:
    {},
    relay: null,
    chainT: -99,
    T: 0,
    song: null
};
const C4IDS = ['c4welcome', 'c4games', 'c4stars', 'c4party', 'c4qb', 'c4game'];
const c4S = () => S.c4 || (S.c4 = {
    soro: null,
    met:
    {},
    org:
    {},
    fun:
    {},
    party:
    {},
    clue:
    {},
    face: null,
    plays:
    {},
    side: null,
    hold: null
});

// ---------------------------------------------------------------- the Lantern Walk becomes chapter 5
for (const m of M)
    if (m.ch === 4) m.ch = 5;
CHN[4] = 'Homecoming';
CHN[5] = 'The Lantern Walk';
CHN[6] = 'Epilogue';
CHT[5] = CHT[4];
CHT[4] = 'Four houses on Greek Row went dark. Four new ones opened in the same buildings before the police tape hit the ground.\n\nHomecoming week. Every chapter gets paired with a sorority, the Greek Games pick a winner, and on Saturday the whole campus packs into Nippert.\n\nGrant wants the Homecoming Cup on the mantel.';
XPM[5] = XPM[4];
XPM[4] = 100;

// ---------------------------------------------------------------- the four new chapters (in the shut-down houses) and the teams
//  old house, new id, letters, name, clique, shirt, letter colour, president
const C4FR = [
    ['kto', 'dto', 'ΔΤΩ', 'Delta Tau Omega', 'legacies', 0x2a6a8a, '#f2f2ee', 'Derek Vance'],
    ['opd', 'ble', 'ΒΛΕ', 'Beta Lambda Epsilon', 'studentgov', 0xd8742a, '#1d1d22', 'Nolan Pike'],
    ['kan', 'sdr', 'ΣΔΡ', 'Sigma Delta Rho', 'athletes', 0x4a2a7a, '#e2b64c', 'Jace Moreno'],
    ['gwz', 'gge', 'ΓΓΗ', 'Gamma Gamma Eta', 'legacies', 0x2f7a3a, '#f2efe6', 'Silas Okoro']
];
for (const [, k, L, , , shirt, lc] of C4FR) HOUSE[k] = {
    L,
    shirt,
    lc
};
Object.assign(HOUSE,
{
    hawks:
    {
        L: 'H',
        shirt: 0xb81f2e,
        lc: '#f6f2ea'
    },
    wolves:
    {
        L: 'CV',
        shirt: 0xeeeee8,
        lc: '#1f5a3a'
    },
    scout:
    {
        L: 'S',
        shirt: 0x7a7e84,
        lc: '#f2f2ee'
    }
});
const C4SORO = ['kkg', 'tpa', 'chio', 'phimu', 'kd', 'atht', 'psr'];
// the four sisters Danny meets: [name, what they say when he introduces himself, what they say back]
const C4MEM = [
    ['Madison Cole', '"Madison. I\'m your partner for the Games, apparently. I\'ve won the egg toss three years running. Don\'t drop anything."', '"We\'ll see."'],
    ['Brooke Hayden', '"Brooke. Social chair. If your house plays the same four songs at the party, I am leaving. I mean it."', '"Noted. No four songs."'],
    ['Sienna Park', '"Sienna. Pre-med. I\'m the one sober enough to drive people home. You\'re welcome, in advance."', '"Thank you, in advance."'],
    ['Jordan Ellis', '"Oh my god, you\'re the pledge with the propeller hat! I love the hat. Can I wear the hat? Later. I\'m wearing the hat later."', '"…Sure?"']
];
Object.assign(ACT,
{
    'Kayla Brooks': ['studentgov',
    {
        name: 'Kayla Brooks',
        title: 'Homecoming Emcee',
        fem: true
    }],
    'Coach Hal Brennan': ['athletes',
    {
        name: 'Coach Hal Brennan',
        title: 'Head Coach · Harrowgate Hawks',
        lvl: 10
    }],
    'Mia Torres': ['activists',
    {
        name: 'Mia Torres',
        title: 'HCN Campus News',
        fem: true
    }],
    'Hollis Grady': ['brothers',
    {
        name: 'Hollis Grady',
        title: 'ΑΣΡ Senior Brother',
        house: 'asr'
    }]
});

function c4Soro()
{
    const s = c4S();
    if (!s.soro || !FRATS.find(f => f.id === s.soro)) s.soro = pick(C4SORO);
    const F = FRATS.find(f => f.id === s.soro),
        b = B.find(b => b.id === s.soro);
    return {
        id: s.soro,
        L: F.L,
        name: (b && b.name) || F.L,
        pres: F.pres,
        b
    }
}
const c4Pres = () =>
{
    const so = c4Soro();
    return so.pres + ' · ' + so.L + ' President'
};
/* V385 the lawn: each sister has a good answer, a funny one and a bad one ([text, her reaction]); a bad one puts her off for good, so Danny has to charm 4 of the 7.
   C4MEX are three more sisters who are only on the lawn */
const C4BAD = [
    ['"Egg toss? Is that a real sport?"', '"It is to me. Bye."'],
    ['"We only have the one playlist. It slaps, though."', '"Then I\'m leaving early. Noted."'],
    ['"So you\'re the designated mom."', '"Wow. Okay. Good talk."'],
    ['"Nobody touches the hat."', '"Rude! Fine. Keep your hat."']
];
const C4MEX = [
    ['Avery Quinn', '"Avery. Philanthropy chair. We\'re raising money for the children\'s hospital this week. Will your house donate?"', '"I\'ll personally donate the hat."', ['"What\'s in it for us?"', '"Seriously? Never mind."'], '"Put us down for whatever Grant can afford."'],
    ['Taylor Nguyen', '"Taylor. I\'m building the Homecoming float. It\'s a giant papier-mâché hawk and it is so behind schedule."', '"I can make the wings flap."', ['"Papier-mâché? What is this, third grade?"', '"Okay, you can leave now."'], '"Need a pledge with two free hands?"'],
    ['Lena Ortiz', '"Lena. I heard Alpha Sig almost lost its charter last year. Is that true?"', '"Only the fun parts are true."', ['"You mean the stuff upstairs? I\'m not supposed to talk about that."', '"...What stuff upstairs?" She takes a step back.'], '"We\'re a lot better behaved now. Mostly."']
];
const C4LAWN = () => [...C4MEM.map(([n]) => n), ...C4MEX.map(([n]) => n)];
const c4Mate = () => C4MEM[0][0]; // Madison is Danny's partner for the Games

// ---------------------------------------------------------------- field coordinates on Nippert (u along the field toward the far end zone, v across)
const c4F = (u, v) => [STAD.cx + STAD.ux * u + STAD.vx * v, STAD.cz + STAD.uz * u + STAD.vz * v];
const c4A = (du, dv) => Math.atan2(STAD.ux * du + STAD.vx * dv, STAD.uz * du + STAD.vz * dv); // facing angle for a direction on the field
const c4UV = (x, z) =>
{
    const dx = x - STAD.cx,
        dz = z - STAD.cz;
    return [dx * STAD.ux + dz * STAD.uz, dx * STAD.vx + dz * STAD.vz]
};
const c4FY = () => terrH(STAD.cx, STAD.cz);
const c4P3 = (u, v, h = 0) =>
{
    const [x, z] = c4F(u, v);
    return [x, terrH(x, z) + h, z]
};

// ---------------------------------------------------------------- small helpers
const c4Sl = ms => new Promise(r => setTimeout(r, ms));
const c4LA = (a, b, k) =>
{
    let d = ((b - a + PI) % TAU + TAU) % TAU - PI;
    return a + d * k
};

function c4At(h)
{
    if (h <= S.gt - .01)
    {
        S.day++;
        try
        {
            newDay()
        }
        catch (e)
        {}
    }
    S.gt = h
}
async function c4Fade(f)
{
    const e = $('fade');
    e.style.opacity = 1;
    await c4Sl(480);
    try
    {
        await f()
    }
    catch (err)
    {
        console.warn('c4Fade', err)
    }
    await c4Sl(60);
    e.style.opacity = 0
}
const c4Wt = s => CINE && !CINE.skipped ? c1Wait(s) : Promise.resolve();
const c4Live = n => n && NP.includes(n);

function c4Cast(nm)
{
    const n = C4.cast[nm];
    if (!c4Live(n) || n.hidden) return null;
    if ((n.int || null) !== (P.inside || null)) return null;
    return Math.hypot(n.x - P.x, n.z - P.z) < 30 ? n : null
}

function c4Next(id)
{
    C4.chainT = TT;
    setTimeout(() =>
    {
        if (!AM && !S.done[id])
        {
            const m = M.find(x => x.id === id);
            if (m) startMission(m)
        }
    }, 1400)
}
// a chapter 4 character who stays for the scene (tagged so the scene can clear its own people)
function c4Person(cl, x, z, a, o = {})
{
    const int = o.int !== undefined ? o.int : (P.inside || null);
    const n = spawn(cl, int || o.zone || 'greek', Object.assign(
    {
        x,
        z,
        a,
        temp: 1,
        mode: 'idle',
        lvl: o.lvl || 4,
        fem: false
    }, o,
    {
        int: int || undefined
    }));
    n.hx = x;
    n.hz = z;
    n.ha = a;
    n.a = a;
    n.c4tag = o.tag || 'scene';
    if (n.g)
    {
        n.g.rotation.y = a;
        n.g.visible = true
    }
    if (o.name) C4.cast[o.name] = n;
    C4.mine.push(n);
    return n
}
// a puppet: positioned, turned and animated by this file every frame (npcUpd skips anyone with n.grab)
function c4Pup(cl, x, z, a, o = {})
{
    const n = c4Person(cl, x, z, a, o);
    n.grab = 1;
    n.actor = 1;
    n.noTalk = 1;
    n.pup = {
        tx: x,
        tz: z,
        v: o.v || 3.4,
        st: o.st || '',
        y: o.y,
        t: rnd() * 9,
        face: a,
        lean: 0,
        lie: 0
    };
    if (n.g)
    {
        if (n.g.userData.lazy) bodyBuild(n.g);
        n.g.rotation.order = 'YXZ'
    } /* V537 a puppet's body is built at once: nothing else builds it (it skips the crowd update), and one that stood still stayed invisible */
    C4.pups.push(n);
    c4PupPlace(n, 0);
    return n
}

function c4PupPlace(n, dt)
{
    const p = n.pup,
        g = n.g;
    if (!g) return;
    const y = p.y != null ? p.y : terrH(n.x, n.z);
    n.y = y;
    g.position.set(n.x, y + (p.lie ? .16 : 0) + (p.dy || 0), n.z);
    g.rotation.x = p.lie ? -PI / 2 * p.lie : -p.lean;
    g.rotation.z = p.shake ? Math.sin(TT * 31 + p.t) * .05 * p.shake : 0
}

function c4To(n, x, z, v)
{
    if (!n || !n.pup) return;
    n.pup.tx = x;
    n.pup.tz = z;
    if (v) n.pup.v = v
}

function c4ToF(n, u, v, s)
{
    const [x, z] = c4F(u, v);
    c4To(n, x, z, s)
}

function c4Face(n, a)
{
    if (n && n.pup)
    {
        n.pup.face = a;
        n.pup.look = null
    }
}

function c4Look(n, x, z)
{
    if (n && n.pup) n.pup.look = [x, z]
}
/* V529 someone who talks to Danny in a scene steps up beside him first (they were often across the field): both turn to each other, and the camera cuts to an over-the-shoulder two-shot */
function c4Beside(n, side = 1.1, dist = 1.4)
{
    if (!c4Live(n)) return;
    const DX = PM.position.x,
        DZ = PM.position.z;
    if (Math.hypot(n.x - DX, n.z - DZ) > 2.6)
    {
        const f = PM.rotation.y + side,
            x = DX + Math.sin(f) * dist,
            z = DZ + Math.cos(f) * dist;
        n.x = x;
        n.z = z;
        if (n.pup)
        {
            n.pup.tx = x;
            n.pup.tz = z
        }
        if (n.g) n.g.position.set(x, terrH(x, z), z)
    }
    const fa = Math.atan2(n.x - DX, n.z - DZ);
    if (C4.dan)
    {
        C4.dan.look = [n.x, n.z];
        C4.dan.face = fa
    }
    PM.rotation.y = fa;
    P.face = fa;
    if (n.pup) n.pup.look = [DX, DZ];
    const dx = DX - n.x,
        dz = DZ - n.z,
        L = Math.hypot(dx, dz) || 1,
        y0 = PM.position.y;
    c4Shot([DX + dx / L * 1.9 - dz / L * .9, y0 + 2.05, DZ + dz / L * 1.9 + dx / L * .9], [n.x, y0 + 1.55, n.z], 0)
}

function c4PupUpd(dt)
{
    for (let i = C4.pups.length - 1; i >= 0; i--)
    {
        const n = C4.pups[i];
        if (!c4Live(n))
        {
            C4.pups.splice(i, 1);
            continue
        }
        const p = n.pup;
        if (n.bub && n.bub.visible && n.bubT != null)
        {
            n.bubT -= dt;
            if (n.bubT <= 0)
            {
                n.bub.visible = false;
                n.c1talk = 0
            }
        }
        if (p.carried) continue;
        const dx = p.tx - n.x,
            dz = p.tz - n.z,
            d = Math.hypot(dx, dz);
        let sp = 0; /* V555 someone Danny is talking to stands still (a puppet still walking to his mark used to keep going and leave the conversation, off screen) */
        const tk = SCENE && SCENE.n === n && (mode === 'card' || mode === 'wheel');
        if (d > .04 && dt > 0 && !tk)
        {
            const s = Math.min(d, p.v * dt);
            n.x += dx / d * s;
            n.z += dz / d * s;
            sp = s / dt;
            if (!p.back) p.face = Math.atan2(dx, dz)
        }
        /* V469 someone walking faces where he is going; a 'look at' only turns him once he has stopped (it made people walk backwards or sideways) */
        if (p.look && (sp < .3 || p.back)) p.face = Math.atan2(p.look[0] - n.x, p.look[1] - n.z);
        const ta = SCENE && SCENE.n === n && sp < .3 && !p.look ? n.a : p.face; /* V477 an explicit look-at wins over a talk scene's held heading */ /* a talk scene's hold on someone's heading lets go while he walks */ /* V469 keep the NPC's own heading in step, or a real NPC used as a puppet (the sensei) gets turned back to his old heading by his own update and walks backwards */
        n.a = ta;
        if (n.g)
        {
            n.g.rotation.y = c4LA(n.g.rotation.y, ta, Math.min(1, dt * 9));
            p.t += dt;
            c4PupPlace(n, dt);
            if (!p.frozen)
            {
                try
                {
                    animP(n.g, p.sp != null ? p.sp : sp, p.t, p.st || (n.c1talk ? 'talk' : ''));
                    if (p.arms != null) c4Arms(n.g, p.arms);
                    if (p.post) p.post(n.g)
                }
                catch (e)
                {}
            }
        }
    }
}

function c4Off(tag)
{
    for (const n of C4.mine.slice())
        if (!tag || n.c4tag === tag)
        {
            if (NP.includes(n)) despawn(n);
            C4.mine.splice(C4.mine.indexOf(n), 1);
            for (const k in C4.cast)
                if (C4.cast[k] === n) delete C4.cast[k]
        } C4.pups = C4.pups.filter(n => C4.mine.includes(n))
}

function c4Dup(id, x, z, a, o = {})
{
    const d = NAMED.find(d => d.id === id);
    if (!d) return null;
    const f = o.pup ? c4Pup : c4Person;
    return f(d.cl, x, z, a, Object.assign(
    {
        name: d.name,
        title: d.title,
        lvl: d.lvl,
        shirt: d.shirt,
        sleeve: d.sleeve,
        pants: d.pants,
        hair: d.hair,
        skin: d.skin,
        fem: d.fem || false,
        scale: d.scale,
        pin: d.pin,
        prop: d.prop,
        house: d.house,
        noLetters: d.noLetters,
        named: 1
    }, o))
}
// Danny in a cutscene: placed, turned and animated like a puppet
function c4DanAt(x, z, a)
{
    P.x = x;
    P.z = z;
    P.y = terrH(x, z);
    P.jy = 0;
    P.vx = P.vz = 0;
    P.face = a;
    PM.visible = true;
    PM.rotation.order = 'YXZ';
    PM.position.set(x, P.y, z);
    PM.rotation.set(0, a, 0);
    C4.dan = {
        tx: x,
        tz: z,
        v: 3.3,
        st: '',
        face: a,
        lean: 0,
        dy: 0
    }
}

function c4DanTo(x, z, v)
{
    if (!C4.dan) c4DanAt(P.x, P.z, P.face);
    C4.dan.tx = x;
    C4.dan.tz = z;
    if (v) C4.dan.v = v
}

function c4DanUpd(dt)
{
    const D = C4.dan;
    if (!D || mode === 'play') return;
    const dx = D.tx - P.x,
        dz = D.tz - P.z,
        d = Math.hypot(dx, dz);
    let sp = 0;
    if (d > .04 && dt > 0)
    {
        const s = Math.min(d, D.v * dt);
        P.x += dx / d * s;
        P.z += dz / d * s;
        sp = s / dt;
        if (!D.back) D.face = Math.atan2(dx, dz)
    }
    if (D.look && (sp < .3 || D.back)) D.face = Math.atan2(D.look[0] - P.x, D.look[1] - P.z);
    if (!(SCENE && SCENE.n) || sp > .3) P.face = c4LA(P.face, D.face, Math.min(1, dt * 9));
    P.y = D.y != null ? D.y : terrH(P.x, P.z);
    PM.position.set(P.x, P.y + (D.dy || 0), P.z);
    PM.rotation.set(-(D.lean || 0), P.face, 0);
    try
    {
        animP(PM, D.sp != null ? D.sp : sp, TT, D.st || '');
        if (D.arms != null) c4Arms(PM, D.arms);
        if (D.post) D.post(PM) /* V423 a pose hook for Danny in a cutscene, like a puppet's */
    }
    catch (e)
    {}
}
// both arms reaching forward (a rope, an egg, a chest to push on); a is the shoulder swing, -PI/2 is straight out in front
function c4Arms(g, a)
{
    const p = g && g.P;
    if (!p || !p.aL || !p.aR) return;
    p.aL.rotation.set(a, 0, .14);
    p.aR.rotation.set(a, 0, -.14);
    if (p.eL) p.eL.rotation.set(-.3, 0, 0);
    if (p.eR) p.eR.rotation.set(-.3, 0, 0)
}
async function c4DanSay(t, s = 2.6)
{
    bubble(DANNY, t, s);
    c1Sub('Danny', t);
    await c1Wait(s);
    if (DANNY.bub) DANNY.bub.visible = false;
    c1Sub(null)
}

function c4BubUpd(dt)
{
    if (mode === 'play') return;
    for (const n of C4.mine)
        if (!n.grab && n.bub && n.bub.visible && n.bubT != null)
        {
            n.bubT -= dt;
            if (n.bubT <= 0) n.bub.visible = false
        }
}

function c4DanFree()
{
    C4.dan = null;
    if (PM)
    {
        PM.rotation.order = 'XYZ';
        PM.rotation.set(0, P.face, 0);
        PM.position.y = P.y
    }
}
// the cutscene camera: glides toward the current shot (or follows a function that returns one each frame)
function c4CamOn()
{
    c1CineOn();
    CINE.shot = 'c4';
    const d = new THREE.Vector3();
    cam.getWorldDirection(d);
    C4.cam = {
        p: cam.position.clone(),
        l: cam.position.clone().addScaledVector(d, 10),
        tp: cam.position.clone(),
        tl: cam.position.clone().addScaledVector(d, 10),
        k: 2.4,
        f: null
    };
    CINE.camf = dt => c4CamUpd(dt)
}

function c4Shot(p, l, k)
{
    const c = C4.cam;
    if (!c) return;
    c.f = null;
    c.tp.set(p[0], p[1], p[2]);
    c.tl.set(l[0], l[1], l[2]);
    c.k = k == null ? 2.4 : k;
    if (!k)
    {
        c.p.copy(c.tp);
        c.l.copy(c.tl)
    }
}

function c4ShotF(u, v, h, lu, lv, lh, k)
{
    const y = c4FY(),
        [x, z] = c4F(u, v),
        [lx, lz] = c4F(lu, lv);
    c4Shot([x, y + h, z], [lx, y + lh, lz], k)
}

function c4Follow(f, k)
{
    const c = C4.cam;
    if (c)
    {
        c.f = f;
        if (k != null) c.k = k
    }
}

function c4CamUpd(dt)
{
    const c = C4.cam;
    if (!c) return;
    if (c.f)
    {
        try
        {
            c.f(c.tp, c.tl, dt)
        }
        catch (e)
        {
            c.f = null
        }
    }
    const a = c.k <= 0 ? 1 : 1 - Math.exp(-c.k * dt);
    c.p.lerp(c.tp, a);
    c.l.lerp(c.tl, a);
    cam.position.copy(c.p);
    cam.lookAt(c.l)
}

function c4CamOff()
{
    if (typeof nvDark === 'function')
    {
        nvDark(0, .4); /* V591 a scene's lights-out never outlives the scene */
        nvDrop(DANNY)
    }
    C4.cam = null;
    C4.keys = null;
    C4.noskip = 0;
    C4.tap = null;
    c4Ui(null);
    c1Hud(null);
    try
    {
        c1CineOff()
    }
    catch (e)
    {}
    c4DanFree()
}
// keys and taps for the cutscene games (captured before the game's own handlers, so Space doesn't skip the scene)
addEventListener('keydown', e =>
{
    if (!C4.keys)
    {
        if (C4.noskip && mode === 'cine' && (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape'))
        {
            e.preventDefault();
            e.stopImmediatePropagation()
        }
        return
    }
    const r = C4.keys(e.code, 1, e);
    if (r !== false)
    {
        e.preventDefault();
        e.stopImmediatePropagation()
    }
}, true);
addEventListener('keyup', e =>
{
    if (!C4.keys) return;
    C4.keys(e.code, 0, e);
    e.stopImmediatePropagation()
}, true);
// one panel at the bottom of the screen for the games' controls
function c4Ui(html, cls)
{
    let e = $('c4ui');
    if (!e)
    {
        e = document.createElement('div');
        e.id = 'c4ui';
        e.style.cssText = 'position:fixed;left:50%;bottom:4%;transform:translateX(-50%);z-index:33;max-width:min(860px,94vw);padding:10px 16px;border-radius:12px;background:rgba(14,16,24,.86);border:1px solid #e2b64c;color:#f2e6c8;font:600 15px Archivo,Arial,sans-serif;text-align:center;box-shadow:0 6px 24px #0008';
        document.body.appendChild(e)
    }
    if (html == null || html === false)
    {
        e.hidden = true;
        e.innerHTML = '';
        return e
    } /* V530 '' opens an empty panel to fill (the egg toss and push panels were staying hidden) */
    e.hidden = false;
    e.innerHTML = html;
    e.className = cls || '';
    return e
}

function c4Btn(label, f)
{
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'margin:6px 5px 0;padding:9px 16px;border-radius:9px;border:1px solid #e2b64c;background:#2a2230;color:#f6efe0;font:700 15px Archivo,Arial,sans-serif;cursor:pointer;touch-action:manipulation';
    b.onpointerdown = ev =>
    {
        ev.preventDefault();
        ev.stopPropagation();
        f()
    };
    return b
}
// a phone notification sliding down from the top (texts are shown, not narrated)
function c4Phone(from, text, ms = 4200)
{
    const e = document.createElement('div');
    e.style.cssText = 'position:fixed;left:50%;top:-140px;transform:translateX(-50%);z-index:40;width:min(380px,90vw);padding:12px 14px;border-radius:16px;background:rgba(245,245,248,.97);color:#16161c;font:500 15px -apple-system,Segoe UI,Arial,sans-serif;box-shadow:0 10px 30px #0009;transition:top .45s cubic-bezier(.2,.9,.3,1.2)';
    e.innerHTML = '<div style="font-size:12px;color:#6a6a78;margin-bottom:4px">💬 MESSAGES · now</div><b></b><div style="margin-top:3px"></div>';
    e.querySelector('b').textContent = from;
    e.querySelector('div:last-child').textContent = text;
    document.body.appendChild(e);
    sfx('ui');
    requestAnimationFrame(() => e.style.top = '18px');
    setTimeout(() =>
    {
        e.style.top = '-160px';
        setTimeout(() => e.remove(), 600)
    }, ms);
    return c4Sl(ms + 300)
}

// ---------------------------------------------------------------- the new houses (sign over the old letters, a banner on the lawn, three new brothers)
function c4FrVis(row)
{
    const [id, k, L, name] = row;
    if (C4.frM[id]) return C4.frM[id];
    const b = B.find(b => b.id === id);
    if (!b || !b.face) return null;
    const H = HOUSE[k],
        bg = hexS(H.shirt),
        g = new THREE.Group(),
        ph = 7.4,
        ry = fry(b.face);
    const put = (m, out, y, da = 0) =>
    {
        const [x, z] = fpos(b, b.face, b.da + da, out);
        m.position.set(x, y, z);
        m.rotation.y = ry;
        m.userData.noMerge = 1;
        g.add(m);
        return m
    };
    put(signMesh(L, 10.7, 2.06, bg, H.lc), 3.47, ph + .4);
    put(signMesh(L, 2.5, 1.05, bg, H.lc), 3.36, ph + 2.05);
    // a vinyl banner between two poles on the lawn
    const by = terrH(...fpos(b, b.face, b.da, 9.5));
    put(signMesh(L + ' · NOW RUSHING', 5.4, 1.1, bg, H.lc), 9.5, by + 2.25, -5.5);
    for (const s of [-2.75, 2.75])
    {
        const p = new THREE.Mesh(bgeo(.08, 2.9, .08), mt(0xcfcfcf, .4, .6));
        put(p, 9.5, by + 1.45, -5.5 + s)
    }
    sc.add(g);
    C4.frM[id] = g;
    return g
}

function c4FrPeople()
{
    if (C4.frN.length) return;
    for (const row of C4FR)
    {
        const [id, k, L, name, cl, , , pres] = row, b = B.find(b => b.id === id);
        if (!b) continue;
        for (let i = 0; i < 3; i++)
        {
            const [x0, z0] = fpos(b, b.face, b.da - 5.5 + (i - 1) * 1.8, 8.2 + (i % 2) * .9), [x, z] = c3Free(x0, z0), [fx, fz] = fpos(b, b.face, b.da, 40);
            const n = spawn(cl, 'greek',
            {
                x,
                z,
                a: Math.atan2(fx - x, fz - z),
                temp: 1,
                mode: 'idle',
                house: k,
                lvl: 4 + i,
                name: i ? pick(MN) + ' ' + String.fromCharCode(65 + Math.floor(rnd() * 26)) + '.' : pres,
                title: i ? name : L + ' President',
                greet: i ? '"' + L + '. We\'re new. We\'re legit. Rush is Thursday."' : '"Brand new chapter, same old house. Tell your friends."'
            });
            n.hx = x;
            n.hz = z;
            n.c4fr = 1;
            C4.frN.push(n)
        }
    }
}
const c4Moving = id => !!(C4.applied && C4FR.some(r => r[0] === id));

function c4Apply(on)
{
    on = !!on;
    if (on === !!C4.applied) return;
    C4.applied = on ? 1 : 0;
    for (const row of C4FR)
    {
        const [id, k, L, name, , , , pres] = row, b = B.find(b => b.id === id), ch = CHAPTERS.find(c => c[0] === id);
        if (on)
        {
            if (!C4.orig[id]) C4.orig[id] = {
                L: HOUSE[id] && HOUSE[id].L,
                name: b && b.name,
                pres: ch && ch[3]
            };
            if (HOUSE[id]) HOUSE[id].L = L;
            if (b) b.name = name;
            if (ch) ch[3] = pres;
            const g = c4FrVis(row);
            if (g) g.visible = true;
            if (C3.shutM[id]) C3.shutM[id].visible = false
        }
        else
        {
            const o = C4.orig[id];
            if (o)
            {
                if (HOUSE[id]) HOUSE[id].L = o.L;
                if (b && o.name) b.name = o.name;
                if (ch) ch[3] = o.pres
            }
            if (C4.frM[id]) C4.frM[id].visible = false;
            if (C3.shutM[id]) C3.shutM[id].visible = true
        }
    }
    if (on) c4FrPeople();
    else
    {
        for (const n of C4.frN)
            if (NP.includes(n)) despawn(n);
        C4.frN = []
    }
}

// ---------------------------------------------------------------- effects: confetti, fireworks, a crowd roar, the fight song
function c4Confetti(x, y, z, n = 700, r = 16)
{
    const pos = new Float32Array(n * 3),
        col = new Float32Array(n * 3),
        vel = new Float32Array(n * 2),
        c = new THREE.Color(),
        PAL = [0xc8202e, 0xe2b64c, 0xf2f2ee, 0x2a5aa8, 0xd88aa6, 0xc8202e];
    for (let i = 0; i < n; i++)
    {
        const a = rnd() * TAU,
            d = Math.sqrt(rnd()) * r;
        pos[i * 3] = x + Math.cos(a) * d;
        pos[i * 3 + 1] = y + 2 + rnd() * 10;
        pos[i * 3 + 2] = z + Math.sin(a) * d;
        c.setHex(pick(PAL));
        col[i * 3] = c.r;
        col[i * 3 + 1] = c.g;
        col[i * 3 + 2] = c.b;
        vel[i * 2] = rnd() * TAU;
        vel[i * 2 + 1] = .7 + rnd() * .9
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.Points(g, GC.c4confM || (GC.c4confM = new THREE.PointsMaterial(
    {
        size: .2,
        vertexColors: true,
        sizeAttenuation: true
    })));
    m.frustumCulled = false;
    m.userData.noMerge = 1;
    sc.add(m);
    C4.fx.push(
    {
        m,
        t: 0,
        life: 11,
        k: 'conf',
        vel,
        floor: y
    })
}

function c4Firework(x, y, z, col)
{
    const n = 140,
        pos = new Float32Array(n * 3),
        vel = new Float32Array(n * 3);
    for (let i = 0; i < n; i++)
    {
        const u = rnd() * 2 - 1,
            a = rnd() * TAU,
            s = Math.sqrt(1 - u * u),
            sp = 7 + rnd() * 3;
        vel[i * 3] = s * Math.cos(a) * sp;
        vel[i * 3 + 1] = u * sp;
        vel[i * 3 + 2] = s * Math.sin(a) * sp;
        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = z
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.Points(g, new THREE.PointsMaterial(
    {
        color: col || pick([0xffd84a, 0xff4a5a, 0x6ad8ff, 0xf2f2ee]),
        size: .55,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    }));
    m.frustumCulled = false;
    m.userData.noMerge = 1;
    sc.add(m);
    C4.fx.push(
    {
        m,
        t: 0,
        life: 1.9,
        k: 'fw',
        vel
    });
    tone(90, .25, 'sawtooth', .06);
    noise(.35, .12, 500)
}

function c4FxUpd(dt)
{
    for (let i = C4.fx.length - 1; i >= 0; i--)
    {
        const f = C4.fx[i];
        f.t += dt;
        const a = f.m.geometry.attributes.position,
            p = a.array;
        if (f.k === 'conf')
        {
            for (let j = 0; j < p.length / 3; j++)
            {
                if (p[j * 3 + 1] <= f.floor) continue;
                const w = f.vel[j * 2];
                p[j * 3] += Math.sin(f.t * 2 + w) * dt * .8;
                p[j * 3 + 2] += Math.cos(f.t * 1.7 + w) * dt * .8;
                p[j * 3 + 1] -= f.vel[j * 2 + 1] * dt
            }
        }
        else
        {
            for (let j = 0; j < p.length / 3; j++)
            {
                p[j * 3] += f.vel[j * 3] * dt;
                p[j * 3 + 1] += f.vel[j * 3 + 1] * dt;
                p[j * 3 + 2] += f.vel[j * 3 + 2] * dt;
                f.vel[j * 3 + 1] -= 4 * dt;
                f.vel[j * 3] *= .985;
                f.vel[j * 3 + 2] *= .985
            }
            f.m.material.opacity = Math.max(0, 1 - f.t / f.life)
        }
        a.needsUpdate = true;
        if (f.t > f.life)
        {
            sc.remove(f.m);
            if (f.k === 'fw') f.m.material.dispose();
            f.m.geometry.dispose();
            C4.fx.splice(i, 1)
        }
    }
}

function c4Roar(v = .09, d = 1.8)
{
    noise(d, v, 650);
    noise(d * .8, v * .6, 1400)
}
// the Harrowgate fight song, square-wave brass and a bass drum, looping while the band is out
const C4SONG = [
    [392, .25],
    [523, .25],
    [659, .25],
    [784, .5],
    [659, .25],
    [523, .25],
    [587, .5],
    [659, .25],
    [523, .25],
    [440, .25],
    [494, .25],
    [523, .75],
    [0, .25],
    [392, .25],
    [440, .25],
    [494, .25],
    [523, .25],
    [587, .25],
    [659, .25],
    [698, .25],
    [784, .75],
    [659, .25],
    [587, .25],
    [523, 1]
];

function c4Song(on)
{
    C4.song = on ?
    {
        t: 0,
        i: 0,
        next: 0
    } : null
}

function c4SongUpd(dt)
{
    const s = C4.song;
    if (!s || typeof AC === 'undefined' || !AC) return;
    s.t += dt;
    while (s.t >= s.next)
    {
        const [f, d] = C4SONG[s.i]; /* V537 no 8-bit fight song: the band is heard through the stadium crowd, just its bass drum */
        if (s.i % 2 === 0) noise(.07, .08, 120);
        s.next += d * .55;
        s.i = (s.i + 1) % C4SONG.length;
        if (s.i === 0) s.next += .6
    }
}

// ---------------------------------------------------------------- the stadium crowd (instanced fans on the stands, both sides) and the band
/* V527 seats: every bleacher row is a walkable stand-deck polygon (07 standDeck). Along each line across the stand, the front edge of each row is found,
   and a fan sits in the middle of each tread (between that row's front edge and the next row's), not on the lip or floating over the step */
function c4Seats(s)
{
    const rows = [];
    for (const d of DECKS)
        if (d.k === 'stand')
            for (const w of d.rows) rows.push(w);
    const out = []; /* the aisle stairs are their own decks ('st'): nobody sits on them */
    const ST = DECKS.filter(d => d.k === 'st' && d.P && d.P.length > 1),
        segD = (x, z, a, b) =>
        {
            const ex = b[0] - a[0],
                ez = b[1] - a[1],
                L2 = ex * ex + ez * ez || 1,
                t = clamp(((x - a[0]) * ex + (z - a[1]) * ez) / L2, 0, 1);
            return Math.hypot(x - a[0] - ex * t, z - a[1] - ez * t)
        },
        onStair = (x, z) => ST.some(d =>
        {
            for (let i = 0; i + 1 < d.P.length; i++)
                if (segD(x, z, d.P[i], d.P[i + 1]) < (d.hw || 1) + .3) return true;
            return false
        });
    const lv = (u, v) => c4F(u, v);
    for (let u = -66; u <= 42; u += .64)
    {
        /* V537 the whole length of the stands, end zones too */
        const [ax, az] = lv(u, 0), dx = STAD.vx, dz = STAD.vz, edges = [];
        for (const w of rows)
        {
            const r = w.r,
                ts = [];
            for (let i = 0; i < r.length; i++)
            {
                const p = r[i],
                    q = r[(i + 1) % r.length],
                    ex = q[0] - p[0],
                    ez = q[1] - p[1],
                    den = dx * ez - dz * ex;
                if (Math.abs(den) < 1e-9) continue;
                const t = ((p[0] - ax) * ez - (p[1] - az) * ex) / den,
                    k = ((p[0] - ax) * dz - (p[1] - az) * dx) / den;
                if (k >= 0 && k < 1) ts.push(t)
            }
            const fr = ts.filter(t => t * s > 0).map(t => Math.abs(t));
            if (fr.length) edges.push([w.y, Math.min(...fr)])
        }
        const by = new Map();
        for (const [y, e] of edges)
        {
            const k = y.toFixed(2);
            if (!by.has(k) || by.get(k)[1] > e) by.set(k, [y, e])
        }
        const L = [...by.values()].sort((a, b) => a[0] - b[0]);
        for (let i = 0; i + 1 < L.length; i++)
        {
            const [y, e0] = L[i], e1 = L[i + 1][1], w = e1 - e0;
            if (w < .45 || w > 1.6 || e0 < 20 || e0 > 58) continue;
            if (rnd() < .03) continue;
            const v = (e0 + w * .42) * s,
                [x, z] = c4F(u + (rnd() - .5) * .12, v);
            if (onStair(x, z)) continue;
            out.push([x, z, c4A(0, -s), y])
        }
    }
    /* V537 the north bleachers fill up too: they face the field along u */
    if (s < 0)
    {
        const nd = DECKS.find(d => d.k === 'stand' && d.rows.length === 7);
        if (nd)
            for (const w of nd.rows)
            {
                const uv = w.r.map(p => c4UV(p[0], p[1])),
                    u0 = Math.min(...uv.map(a => a[0])),
                    v0 = Math.min(...uv.map(a => a[1])),
                    v1 = Math.max(...uv.map(a => a[1]));
                for (let v = v0 + .5; v <= v1 - .5; v += .62)
                {
                    if (rnd() < .03) continue;
                    const [x, z] = c4F(u0 + .45, v + (rnd() - .5) * .1);
                    if (standY(nd, x, z) !== w.y || onStair(x, z)) continue;
                    out.push([x, z, c4A(-1, 0), w.y])
                }
            }
    }
    return out
}
/* fans: detailed instanced people in two poses (seated / standing, for jumping up and storming the field) */
function c4FanGeo()
{
    if (C4.fanG) return C4.fanG;
    const T = (g, m) =>
        {
            g.applyMatrix4(m);
            return g
        },
        M = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1));
    const cyl = (r0, r1, h, x, y, z, rx = 0, rz = 0, sx = 1, sz = 1) =>
        {
            const g = new THREE.CylinderGeometry(r1, r0, h, 6, 1); /* V567 low-poly: 3,000+ fans, seen from the field */
            g.scale(sx, 1, sz);
            return T(g, M(x, y, z, rx, 0, rz))
        },
        sph = (r, x, y, z, sx = 1, sy = 1, sz = 1, ws = 6, hs = 4, t0 = 0, t1 = PI) =>
        {
            const g = new THREE.SphereGeometry(r, ws, hs, 0, TAU, t0, t1);
            g.scale(sx, sy, sz);
            g.translate(x, y, z);
            return g
        };
    const merge = gs =>
    {
        const p = [],
            n = [];
        for (const g0 of gs)
        {
            const g = g0.index ? g0.toNonIndexed() : g0;
            p.push(...g.attributes.position.array);
            n.push(...g.attributes.normal.array)
        }
        const r = new THREE.BufferGeometry();
        r.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
        r.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
        return r
    };
    const head = (y, z = 0) => [sph(.115, 0, y, z, .9, 1.05, .95, 9, 6)],
        hair = (y, z = 0) => [sph(.122, 0, y + .012, z - .01, .95, 1, 1, 9, 3, 0, PI * .5), sph(.11, 0, y - .01, z - .04, .95, .9, .9, 7, 2, PI * .35, PI * .4)];
    /* seated: seat at y 0, facing +z; thighs forward, shins down to the row below, hands on knees */
    const seat = {
        shirt: merge([cyl(.15, .17, .5, 0, .33, -.02, 0, 0, 1.15, .75), cyl(.05, .045, .28, -.21, .42, .04, -.5, .12), cyl(.05, .045, .28, .21, .42, .04, -.5, -.12)]),
        pants: merge([cyl(.15, .15, .12, 0, .08, -.02, 0, 0, 1.15, .8), cyl(.07, .06, .42, -.09, .06, .2, PI / 2), cyl(.07, .06, .42, .09, .06, .2, PI / 2), cyl(.055, .05, .44, -.09, -.17, .42), cyl(.055, .05, .44, .09, -.17, .42)]),
        skin: merge([...head(.72), cyl(.045, .045, .08, 0, .6, -.01), cyl(.04, .036, .24, -.22, .24, .2, -1.25, .05), cyl(.04, .036, .24, .22, .24, .2, -1.25, -.05), sph(.045, -.2, .18, .33, 1, 1, 1, 5, 3), sph(.045, .2, .18, .33, 1, 1, 1, 5, 3)]),
        hair: merge(hair(.72)),
        shoe: merge([sph(.06, -.09, -.42, .46, 1, .6, 1.7, 6, 3), sph(.06, .09, -.42, .46, 1, .6, 1.7, 6, 3)])
    };
    /* standing: feet at y -.9 below the seat level, so the same instance position works for both poses */
    const sy = -.9,
        stand = {
            shirt: merge([cyl(.15, .17, .52, 0, sy + 1.24, 0, 0, 0, 1.15, .75), cyl(.05, .045, .3, -.23, sy + 1.33, 0, 0, .15), cyl(.05, .045, .3, .23, sy + 1.33, 0, 0, -.15)]),
            pants: merge([cyl(.15, .15, .12, 0, sy + .92, 0, 0, 0, 1.15, .8), cyl(.07, .055, .86, -.09, sy + .45, 0), cyl(.07, .055, .86, .09, sy + .45, 0)]),
            skin: merge([...head(sy + 1.64), cyl(.045, .045, .08, 0, sy + 1.52, 0), cyl(.04, .036, .28, -.26, sy + 1.05, 0, 0, .08), cyl(.04, .036, .28, .26, sy + 1.05, 0, 0, -.08), sph(.045, -.27, sy + .88, 0, 1, 1, 1, 5, 3), sph(.045, .27, sy + .88, 0, 1, 1, 1, 5, 3)]),
            hair: merge(hair(sy + 1.64)),
            shoe: merge([sph(.06, -.09, sy + .03, .05, 1, .6, 1.7, 6, 3), sph(.06, .09, sy + .03, .05, 1, .6, 1.7, 6, 3)])
        };
    return C4.fanG = {
        seat,
        stand
    }
}

function c4FanCrowd(spots, pal)
{
    const N = spots.length,
        G = c4FanGeo(),
        g = new THREE.Group(),
        meshes = [],
        col = new THREE.Color(),
        data = spots.map(([x, z, a, y]) => (
        {
            x,
            z,
            a,
            y,
            ph: rnd() * TAU,
            sp: 2.4 + rnd() * 2.4,
            amp: .01 + rnd() * .03,
            s: .94 + rnd() * .12,
            up0: rnd() < .45,
            ms: [],
            mt: []
        }));
    const cols = data.map(() =>
    {
        const sh = pick(pal.SH);
        return {
            shirt: sh,
            pants: pick(pal.PA),
            skin: pick(SKIN),
            hair: pick(HAIR),
            shoe: pick([0xeae8e2, 0x23242a, 0xeae8e2, 0x8a2a2a, 0x2c3a5a])
        }
    });
    const pm = {
        seat: [],
        stand: []
    };
    for (const pose of ['seat', 'stand'])
        for (const k of ['shirt', 'pants', 'skin', 'hair', 'shoe'])
        {
            const m = new THREE.InstancedMesh(G[pose][k], new THREE.MeshLambertMaterial(
            {
                color: 0xffffff
            }), N);
            m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
            m.frustumCulled = false;
            m.userData.noMerge = 1;
            for (let i = 0; i < N; i++)
            {
                m.setColorAt(i, col.setHex(cols[i][k]));
                (pose === 'seat' ? data[i].ms : data[i].mt).push([m, i])
            }
            m.instanceColor.needsUpdate = true;
            g.add(m);
            meshes.push(m);
            pm[pose].push([m, k])
        }
    const C = {
        g,
        meshes,
        N,
        data,
        fan: 1,
        hype: 0,
        pm,
        cols
    };
    c4FanUpd(C, 0);
    return C
}
const _c4z = new THREE.Matrix4().makeScale(0, 0, 0),
    _c4col = new THREE.Color();

function c4FanUpd(C, t)
{
    if (GPU && !C.noGpu)
    {
        try
        {
            gpuCrowdSync(C, t, 'c4');
            return
        }
        catch (e)
        {
            gpuCrowdOff(C, e)
        }
    }
    const hy = (C4.stand && C4.stand.hype) || 0;
    /* V567 each fan is drawn in one pose only: seated fans fill the first slots of the seated meshes and standing fans the first slots of the
       standing meshes, and each mesh draws just that many (it used to draw every fan in both poses, the unused one shrunk to nothing: ~10 million
       triangles a frame). The slots are re-dealt, colours too, only when someone sits down or stands up. */
    const U = C.upA || (C.upA = new Uint8Array(C.N).fill(2)),
        sl = C.slot || (C.slot = new Int32Array(C.N));
    let ch = 0;
    for (let i = 0; i < C.N; i++)
    {
        const d = C.data[i],
            up = d.x0 != null || (hy > .45 && d.up0) ? 1 : 0;
        if (U[i] !== up)
        {
            U[i] = up;
            ch = 1
        }
    }
    if (ch)
    {
        let ns = 0,
            nt = 0;
        for (let i = 0; i < C.N; i++)
        {
            const j = U[i] ? nt++ : ns++,
                L = U[i] ? C.pm.stand : C.pm.seat;
            sl[i] = j;
            for (const [m, k] of L) m.setColorAt(j, _c4col.setHex(C.cols[i][k]))
        }
        for (const [m] of C.pm.seat)
        {
            m.count = ns;
            m.instanceColor.needsUpdate = true
        }
        for (const [m] of C.pm.stand)
        {
            m.count = nt;
            m.instanceColor.needsUpdate = true
        }
    }
    for (let i = 0; i < C.N; i++)
    {
        const d = C.data[i],
            up = U[i],
            b = Math.abs(Math.sin(t * d.sp + d.ph)) * d.amp * (up ? 1 : .35);
        _c1e.set(0, d.a + Math.sin(t * .9 + d.ph) * (up ? .25 : .12), 0);
        _c1q.setFromEuler(_c1e);
        _c1v.set(d.x, (d.y || 0) + b + (up ? .9 : 0), d.z);
        _c1s.set(d.s, d.s, d.s);
        _c1m.compose(_c1v, _c1q, _c1s);
        for (const [m] of up ? C.pm.stand : C.pm.seat) m.setMatrixAt(sl[i], _c1m)
    }
    for (const m of C.meshes)
    {
        const A = m.instanceMatrix;
        if (A.clearUpdateRanges)
        {
            A.clearUpdateRanges();
            A.addUpdateRange(0, m.count * 16)
        }
        A.needsUpdate = true
    }
}

function c4Stands()
{
    if (C4.stand) return C4.stand;
    const mk = (s, pal) =>
    {
        const C = c4FanCrowd(c4Seats(s), pal);
        C.data.forEach(d =>
        {
            d.amp0 = d.amp;
            d.sp0 = d.sp
        });
        sc.add(C.g);
        C.g.visible = false;
        return C
    };
    C4.stand = {
        home: mk(-1,
        {
            block: 1,
            k: 'c4home',
            SH: [0xc8202e, 0xc8202e, 0xc8202e, 0x1d1d22, 0xf2f2ee, 0xe2b64c, 0x7d1f2c],
            PA: [0x2e3d5c, 0x1d1f24, 0x34486e, 0x4a4038],
            fem: .45
        }),
        away: mk(1,
        {
            block: 1,
            k: 'c4away',
            SH: [0xc8202e, 0xc8202e, 0xf2f2ee, 0x1f5a3a, 0x1d1d22, 0xc8202e],
            PA: [0x2e3d5c, 0x1d1f24, 0x34486e],
            fem: .4
        }),
        hype: 0,
        storm: 0
    };
    return C4.stand
}

function c4StandsOn(on)
{
    const C = c4Stands();
    for (const k of ['home', 'away']) C[k].g.visible = !!on;
    if (!on)
    {
        C.storm = 0;
        c4Hype(0);
        for (const k of ['home', 'away'])
            for (const d of C[k].data)
                if (d.x0 != null)
                {
                    d.x = d.x0;
                    d.z = d.z0;
                    d.y = d.y00;
                    d.x0 = null
                }
    }
}

function c4Hype(h)
{
    const C = c4Stands();
    C.hype = h;
    for (const k of ['home', 'away'])
        for (const d of C[k].data)
        {
            d.amp = d.amp0 * (1 + h * 6);
            d.sp = d.sp0 * (1 + h * .8)
        }
}
// the student section pours down onto the field
function c4Storm()
{
    const C = c4Stands();
    C.storm = 1;
    C.stT = 0;
    for (const d of C.home.data)
    {
        if (rnd() < .55) continue;
        d.x0 = d.x;
        d.z0 = d.z;
        d.y00 = d.y;
        const [u] = c4UV(d.x, d.z);
        const [x, z] = c4F(clamp(u * .6 + (rnd() - .5) * 8, -28, 28), -(rnd() * 11 + 1));
        d.gx = x;
        d.gz = z;
        d.gy = terrH(x, z);
        d.dl = rnd() * 2.5
    }
}

function c4StandUpd(dt)
{
    const C = C4.stand;
    if (!C || !C.home.g.visible) return;
    if (C.storm)
    {
        C.stT += dt;
        for (const d of C.home.data)
        {
            if (d.x0 == null) continue;
            const k = clamp((C.stT - d.dl) / 3.2, 0, 1),
                e = k * k * (3 - 2 * k);
            d.x = lerp(d.x0, d.gx, e);
            d.z = lerp(d.z0, d.gz, e);
            d.y = lerp(d.y00, d.gy, e) + Math.sin(e * PI) * 1.2
        }
    }
    c4FanUpd(C.home, TT);
    c4FanUpd(C.away, TT)
}
/* V531 the marching band reads as a band: red shako hats with white plumes, gold horns in the front rows and drums in the back row, and it marches up
   and down the far side of the field (behind everyone on the field) turning round at each end, instead of looping through the houses' lines */
function c4Band(on)
{
    if (!C4.band)
    {
        const sp = [];
        for (let r = 0; r < 4; r++)
            for (let c = 0; c < 6; c++) sp.push([0, 0, 0]);
        const C = c1Crowd(sp,
        {
            k: 'c4band',
            SH: [0xc8202e],
            PA: [0xf2f2ee],
            HA: [0x151515],
            fem: .3
        });
        C.data.forEach((d, i) =>
        {
            d.r = Math.floor(i / 6);
            d.c = i % 6;
            d.amp = .05;
            d.sp = 6
        });
        const prop = (geo, col, who) =>
            {
                const L = C.data.filter(who),
                    m = new THREE.InstancedMesh(geo, mt(col, .5, .2), L.length);
                m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
                m.frustumCulled = false;
                m.userData.noMerge = 1;
                L.forEach((d, j) => d.ms.push([m, j]));
                C.g.add(m);
                C.meshes.push(m)
            },
            T = (g, x, y, z) =>
            {
                g.translate(x, y, z);
                return g
            },
            all = () => true,
            horn = d => d.r < 3,
            drum = d => d.r === 3;
        prop(T(new THREE.CylinderGeometry(.13, .12, .26, 10), 0, 1.86, 0), 0x9e1020, all);
        prop(T(new THREE.CylinderGeometry(.135, .135, .04, 10), 0, 1.75, 0), 0xd9b44a, all);
        prop(T(new THREE.ConeGeometry(.05, .22, 6), 0, 2.08, 0), 0xf6f4ee, all);
        prop(T(new THREE.CylinderGeometry(.05, .13, .22, 10).rotateX(PI / 2), 0, 1.45, .62), 0xd9b44a, horn);
        prop(T(new THREE.CylinderGeometry(.025, .025, .5, 6).rotateX(PI / 2), 0, 1.42, .36), 0xc9a440, horn);
        prop(T(new THREE.CylinderGeometry(.24, .24, .3, 14).rotateX(PI / 2), 0, 1.0, .3), 0xf2f2ee, drum);
        prop(T(new THREE.CylinderGeometry(.245, .245, .06, 14).rotateX(PI / 2), 0, 1.0, .3), 0xc8202e, drum);
        sc.add(C.g);
        C.g.visible = false;
        C4.band = C
    }
    C4.band.g.visible = !!on;
    C4.band.t = 0;
    c4Song(on)
}

function c4BandUpd(dt)
{
    const C = C4.band;
    if (!C || !C.g.visible) return;
    C.t += dt;
    const y = c4FY(),
        L = 34;
    for (const d of C.data)
    {
        const p = ((C.t * 1.1 - d.r * 1.4) % (2 * L) + 2 * L) % (2 * L),
            dir = p < L ? 1 : -1;
        const [x, z] = c4F(-17 + (p < L ? p : 2 * L - p), 9 + d.c * 1.6);
        d.x = x;
        d.z = z;
        d.y = y;
        d.a = c4A(dir, 0)
    } /* each row follows the one ahead, so they wheel round at the end one row at a time */
    c1CrowdUpd(C, TT)
}

// ---------------------------------------------------------------- props
const c4M = (geo, col, x, y, z, par) =>
{
    const m = new THREE.Mesh(geo, typeof col === 'number' ? mt(col, .6) : col);
    m.position.set(x, y, z);
    m.userData.noMerge = 1;
    m.castShadow = true;
    (par || sc).add(m);
    return m
};

function c4Group(name, on, build)
{
    let g = C4.props[name];
    if (on && !g)
    {
        g = new THREE.Group();
        g.userData.noMerge = 1;
        try
        {
            build(g)
        }
        catch (e)
        {
            console.warn('c4Group ' + name, e)
        }
        sc.add(g);
        C4.props[name] = g
    }
    if (g) g.visible = !!on;
    return g
}

function c4Cup(par, x, y, z)
{
    const g = new THREE.Group(),
        gold = mt(0xe2b64c, .25, .85);
    const b = c4M(new THREE.CylinderGeometry(.16, .22, .12, 16), gold, 0, .06, 0, g);
    c4M(new THREE.CylinderGeometry(.04, .06, .32, 10), gold, 0, .28, 0, g);
    c4M(new THREE.CylinderGeometry(.24, .1, .36, 18), gold, 0, .6, 0, g);
    for (const s of [-1, 1])
    {
        const h = c4M(new THREE.TorusGeometry(.1, .025, 6, 12), gold, s * .26, .62, 0, g);
        h.rotation.y = PI / 2
    }
    g.position.set(x, y, z);
    par.add(g);
    return g
}
// Nippert dressed for the kickoff: a stage with a podium, the Homecoming banner and the Cup on a table
function c4KickSet(on)
{
    return c4Group('kick', on, g =>
    {
        const y = c4FY(),
            [x, z] = c4F(0, -12.6),
            a = c4A(0, 1);
        const s = new THREE.Group();
        s.position.set(x, y, z);
        s.rotation.y = a;
        g.add(s);
        c4M(bgeo(7, .5, 3.2), 0x2a2a32, 0, .25, 0, s);
        c4M(bgeo(.8, 1.1, .5), 0x7d1f2c, -1.4, 1.05, .6, s);
        const bn = signMesh('HOMECOMING · HARROWGATE', 6.4, 1.2, '#c8202e', '#f6efe0', 'Archivo');
        bn.position.set(0, 3.1, -1.5);
        s.add(bn);
        for (const q of [-3.1, 3.1]) c4M(bgeo(.1, 3.6, .1), 0xcfcfcf, q, 1.8, -1.5, s);
        /* V532 the Cup's table stands at the back right of the stage, out of the line between Danny and the emcee (it hid her) */
        c4M(bgeo(1.4, .06, .7), 0xf2f2ee, 2.3, 1.25, -.5, s);
        for (const q of [
                [-.6, -.25],
                [.6, -.25],
                [-.6, .25],
                [.6, .25]
            ]) c4M(bgeo(.05, .75, .05), 0xbcbcbc, 2.3 + q[0], .87, -.5 + q[1], s);
        C4.cup = c4Cup(s, 2.3, 1.28, -.5)
    })
}
// the Greek Games: four relay lanes, the tug-of-war rope, egg crates, the snack sideline
const C4LANE = [-4.2, -1.4, 1.4, 4.2],
    C4RU0 = -25,
    C4RU1 = 21,
    C4PILE = [33, 6],
    C4CRATE = [-15.5, 8],
    C4TUGV = 7.5;
/* V583 an egg crate with its eggs (on the field, and in Danny's arms when he carries it back) */
function c4CrateMesh(par)
{
    const g = new THREE.Group(),
        egg = mt(0xf4efe2, .5);
    c4M(bgeo(.6, .2, .4), 0xc8a874, 0, .1, 0, g);
    for (let a = 0; a < 5; a++)
        for (let b = 0; b < 3; b++) c4M(GC.c4egg || (GC.c4egg = new THREE.SphereGeometry(.045, 8, 6)), egg, -.22 + a * .11, .22, -.12 + b * .12, g);
    par.add(g);
    return g
}
/* the tug-of-war rope lying on its line: a straight run along the field (line, scaled in x from its start) with a coil at the far end */
function c4RopeMesh(par, y)
{
    const g = new THREE.Group(),
        col = mt(0xc8a46a, .8),
        [x, z] = c4F(-5, C4TUGV);
    g.position.set(x, y + .035, z);
    g.rotation.y = c4A(1, 0) - PI / 2;
    const run = new THREE.Group(),
        m = c4M(GC.c4rope || (GC.c4rope = new THREE.CylinderGeometry(.035, .035, 1, 6)), col, .5, 0, 0, run);
    m.rotation.z = PI / 2;
    run.scale.x = 10;
    g.add(run);
    const coil = new THREE.Group();
    for (let j = 0; j < 3; j++)
    {
        const t = c4M(new THREE.TorusGeometry(.3 - j * .04, .035, 6, 20), col, 0, j * .06, 0, coil);
        t.rotation.x = PI / 2
    }
    coil.position.set(10.3, 0, 0);
    g.add(coil);
    g.userData.run = run;
    g.userData.coil = coil;
    par.add(g);
    return g
}

function c4GamesSet(on)
{
    return c4Group('games', on, g =>
    {
        const y = c4FY() + .03,
            cone = mt(0xf07a1a, .6),
            white = bm(0xf6f6f0);
        const far = [];
        for (const v of C4LANE)
            for (const u of [C4RU0, C4RU1])
            {
                const [x, z] = c4F(u, v - 1.4),
                    m = c4M(new THREE.ConeGeometry(.16, .42, 10), cone, x, y + .21, z, g);
                if (u === C4RU1) far.push(m)
            }
        /* V583 the far line's cones (Danny sets them back out in the All-Stars), the pile Delta Tau Omega left them in, the tug-of-war rope laid out on its line */
        g.userData.far = far;
        {
            const [px, pz] = c4F(C4PILE[0], C4PILE[1]),
                pile = new THREE.Group();
            pile.position.set(px, y, pz);
            pile.rotation.y = .5;
            for (let i = 0; i < 4; i++) c4M(new THREE.ConeGeometry(.16, .42, 10), cone, 0, .21 + i * .075, 0, pile);
            const lay = c4M(new THREE.ConeGeometry(.16, .42, 10), cone, .42, .15, .2, pile);
            lay.rotation.set(0, 0, PI / 2 - .2);
            g.add(pile);
            g.userData.pile = pile
        }
        g.userData.rope = c4RopeMesh(g, y);
        for (const u of [C4RU0, C4RU1])
        {
            const [x, z] = c4F(u, 0), l = new THREE.Mesh(bgeo(.12, .02, 11.4), white);
            l.position.set(x, y, z);
            l.rotation.y = c4A(1, 0);
            l.userData.noMerge = 1;
            g.add(l)
        }
        // relay finish ring for Danny's lane
        {
            const [x, z] = c4F(C4RU1, C4LANE[1]);
            const r = new THREE.Mesh(new THREE.RingGeometry(.9, 1.15, 28), new THREE.MeshBasicMaterial(
            {
                color: 0xe2b64c,
                transparent: true,
                opacity: .85,
                side: THREE.DoubleSide
            }));
            r.rotation.x = -PI / 2;
            r.position.set(x, y + .02, z);
            r.userData.noMerge = 1;
            g.add(r);
            C4.ring = r
        }
        // snacks, a cooler and a speaker on the home sideline (for the stars)
        const [cx, cz] = c4F(-6, -13.4);
        c4M(bgeo(.9, .55, .55), 0x2a6ad8, cx, y + .28, cz, g);
        c4M(bgeo(.95, .08, .6), 0xf2f2ee, cx, y + .58, cz, g);
        const [tx, tz] = c4F(4, -13.4);
        c4M(bgeo(1.8, .05, .8), 0xe8e2d6, tx, y + .78, tz, g);
        for (const q of [-.8, .8]) c4M(bgeo(.05, .76, .7), 0x8a8d90, tx + STAD.ux * q, y + .38, tz + STAD.uz * q, g);
        c4M(new THREE.CylinderGeometry(.3, .3, .06, 14), 0xb8672a, tx, y + .84, tz, g);
        const [sx, sz] = c4F(9, -13.4);
        const sp = c4M(bgeo(.6, 1.1, .5), 0x1d1d22, sx, y + .55, sz, g);
        sp.rotation.y = c4A(0, 1);
        c4M(new THREE.CylinderGeometry(.18, .18, .03, 14), 0x3a3a40, sx + STAD.vx * .26, y + .75, sz + STAD.vz * .26, g).rotation.x = PI / 2;
        // an egg crate by the egg toss
        const [ex, ez] = c4F(C4CRATE[0], C4CRATE[1]),
            cr = c4CrateMesh(g);
        cr.position.set(ex, y, ez);
        cr.rotation.y = c4A(1, 0);
        g.userData.crate = cr
    })
}

// ================================================================ the small games
// ---- relay: a real race (Danny runs it himself, hold Shift to sprint); the anchor leg is a cutscene
// cfg: {opp:[pup...], lanes:[v of each opp], sp:[speeds], anchor:{mate, opps}, win, label}
function c4RelayStart(cfg)
{
    const R = C4.relay = {
        cfg,
        state: 'wait',
        t: 0
    };
    c4RelayReset();
    return R
}

function c4RelayReset()
{
    const R = C4.relay;
    if (!R) return;
    R.state = 'wait';
    R.t = 0;
    R.first = null;
    R.arr = [];
    R.ancFin = null;
    const c = R.cfg;
    c.opp.forEach((n, i) =>
    {
        n.rl = null;
        if (n.pup) n.pup.lie = 0;
        const [x, z] = c4F(C4RU0, c.lanes[i]);
        n.x = x;
        n.z = z;
        c4To(n, x, z, c.sp[i]);
        c4Face(n, c4A(1, 0));
        n.pup.st = ''
    });
    /* V554 the anchors (and Madison) go back to the handoff line on a re-run */
    if (c.anchor)
    {
        const a = c.anchor;
        a.opps.forEach((n, i) =>
        {
            n.rl = null;
            if (n.pup) n.pup.lie = 0;
            const [x, z] = c4F(C4RU1 + .8, c.lanes[i]);
            n.x = x;
            n.z = z;
            c4To(n, x, z);
            c4Face(n, c4A(-1, 0))
        });
        if (a.mate)
        {
            const [x, z] = c4F(C4RU1 + .8, C4LANE[1]);
            a.mate.x = x;
            a.mate.z = z;
            c4To(a.mate, x, z);
            c4Face(a.mate, c4A(-1, 0))
        }
    }
}

function c4RelayGo()
{
    const R = C4.relay;
    if (!R || R.state !== 'wait') return;
    R.state = 'count';
    R.t = 3.4;
    R.cd = 4;
    P.bike = 0;
    S.sta = staMax();
    const [x, z] = c4F(C4RU0, C4LANE[1]);
    if (P.inside) goOut(x, z);
    else
    {
        P.x = x;
        P.z = z;
        P.y = terrH(x, z)
    }
    P.face = c4A(1, 0);
    yaw = P.face + PI;
    R.px = x;
    R.pz = z
}
/* V554 every runner on the track: the first-leg opponents, plus any anchor already running */
function c4RelayRunners(R)
{
    const c = R.cfg,
        o = c.opp.slice();
    if (c.anchor) c.anchor.opps.forEach((n, i) =>
    {
        if (R.arr && R.arr[i]) o.push(n)
    });
    return o
}
/* V554 Danny can get in the way: running into a runner trips him for a moment, a punch or kick puts him on the turf. A downed runner gets up and carries on */
function c4RelayContact(R, dt)
{
    for (const n of c4RelayRunners(R))
    {
        if (!c4Live(n) || !n.pup) continue;
        const p = n.pup;
        if (n.rl)
        {
            n.rl.t -= dt;
            p.tx = n.x;
            p.tz = n.z;
            if (n.rl.t <= 0)
            {
                p.lie = 0;
                p.st = '';
                c4To(n, n.rl.tx, n.rl.tz, n.rl.v);
                n.rl = null
            }
            continue
        }
        const dx = n.x - P.x,
            dz = n.z - P.z,
            d = Math.hypot(dx, dz);
        if (d > 2.2) continue;
        const hit = P.atk && P.atk.t < .25 && P.atk !== n.rlAtk && d < 1.9 && (dx * Math.sin(P.face) + dz * Math.cos(P.face)) / (d || 1) > .3;
        if (hit)
        {
            n.rlAtk = P.atk;
            n.rl = {
                t: 2.4,
                tx: p.tx,
                tz: p.tz,
                v: p.v
            };
            p.lie = 1;
            p.st = '';
            const l = d || 1;
            n.x += dx / l * .8;
            n.z += dz / l * .8;
            sfx('hit');
            try
            {
                c4Roar(.06, .8)
            }
            catch (e)
            {}
            bubble(n, pick(['OW! That\'s a FOUL!', 'Ref! REF!', 'Are you serious?!', 'Cheap shot, pledge!']), 2.2);
            continue
        }
        if (d < .8)
        {
            n.rl = {
                t: .9,
                tx: p.tx,
                tz: p.tz,
                v: p.v
            };
            p.st = '';
            const l = d || 1;
            n.x += dx / l * .55;
            n.z += dz / l * .55;
            P.x -= dx / l * .2;
            P.z -= dz / l * .2;
            sfx('bump');
            bubble(n, pick(['Hey! Watch it!', 'Stay in your lane!', 'Get OFF me!']), 1.8)
        }
    }
}

function c4RelayTick(dt)
{
    const R = C4.relay;
    if (!R || mode !== 'play') return;
    const c = R.cfg;
    if ((R.state === 'count' || R.state === 'run') && P.bike)
    {
        c4RelayFoul(R);
        return
    }
    if (R.state === 'lostw')
    {
        R.lw -= dt;
        if (R.lw <= 0) R.state = 'done';
        return
    }
    if (R.state === 'count')
    {
        R.t -= dt;
        P.x = R.px;
        P.z = R.pz;
        PM.position.set(P.x, P.y, P.z);
        P.face = c4A(1, 0);
        const k = Math.ceil(R.t - .4);
        if (k !== R.cd && k >= 1 && k <= 3)
        {
            R.cd = k;
            big(String(k), 700);
            tone(440, .12, 'square', .08)
        }
        if (R.t <= .4)
        {
            R.state = 'run';
            R.t = 0;
            R.arr = [];
            big('GO!', 800);
            sfx('whistle');
            c.opp.forEach((n, i) =>
            {
                const [x, z] = c4F(C4RU1 + .6, c.lanes[i]);
                c4To(n, x, z, c.sp[i])
            })
        }
        return
    }
    if (C4.auto && R.state === 'wait') c4RelayGo();
    if (R.state !== 'run') return;
    R.t += dt;
    if (C4.auto)
    {
        const [au, av] = c4UV(P.x, P.z), [x, z] = c4F(au + 6.6 * dt, av);
        P.x = x;
        P.z = z
    }
    const [u] = c4UV(P.x, P.z);
    c1Hud(`${c.label||'RELAY'} · ${Math.max(0,Math.round((C4RU1-u)/.6076))} YARDS TO GO`);
    c4RelayContact(R, dt);
    c.opp.forEach((n, i) =>
    {
        if (n.rl) return;
        const [ou] = c4UV(n.x, n.z);
        if (ou >= C4RU1 - .05)
        {
            if (!R.first) R.first = n;
            /* V554 each anchor goes the moment his own teammate gets there, even while Danny is still running */
            if (c.anchor && !R.arr[i])
            {
                R.arr[i] = 1;
                const a = c.anchor.opps[i];
                if (c4Live(a))
                {
                    const [x, z] = c4F(C4RU0 - 1.5, c.lanes[i]);
                    c4To(a, x, z, c4RelayASp(i));
                    c4Face(a, c4A(-1, 0));
                    bubble(n, 'GO GO GO!', 1.4)
                }
            }
        }
    });
    if (c.anchor) c.anchor.opps.forEach((a, i) =>
    {
        if (R.arr[i] && !a.rl && !R.ancFin)
        {
            const [au] = c4UV(a.x, a.z);
            if (au <= C4RU0 - 1) R.ancFin = a
        }
    });
    const lose = () =>
    {
        c1Hud(null);
        sfx('bad');
        if (c.once)
        {
            /* V569 the Greek Games count every event once: a lost relay is a lost relay */
            const w = R.ancFin || R.first,
                i = c.anchor ? c.anchor.opps.indexOf(w) : c.opp.indexOf(w);
            R.won = 0;
            R.winI = i < 0 ? c.opp.indexOf(w) : i;
            big(String(w.name).split(' (')[0].toUpperCase() + ' TAKES IT', 2200);
            if (c.anchor && c.anchor.mate) bubble(c.anchor.mate, 'No no no… they beat us to the line!', 2.4);
            R.state = 'lostw';
            R.lw = 2.4;
            return
        }
        R.state = 'lostc';
        const w = R.ancFin || R.first;
        card(
        {
            title: c.label || 'The Relay',
            sp: w.name + ' · ' + (w.title || ''),
            text: '"' + pick(['Too slow, pledge!', 'Was that your sprint? That was your SPRINT?', 'Better luck next year.']) + '"',
            ch: [
                ['Line up again', () =>
                {
                    c4RelayReset()
                }]
            ]
        })
    };
    if (R.ancFin)
    {
        lose();
        return
    }
    if (u >= C4RU1 - .3)
    {
        if (c.anchor)
        {
            c1Hud(null);
            c4RelayAnchor();
            return
        }
        c1Hud(null);
        if (R.first) lose();
        else
        {
            sfx('ok');
            c4Roar();
            R.won = 1;
            R.state = 'done'
        }
    }
}

/* V568 riding a bike in a race is a foul: whistle, a warning, everyone stops, the teammate (or the rival) calls it out in the conversation box,
   then a fade puts every runner and Danny back on the start line to run it again on foot */
function c4RelayFoul(R)
{
    const c = R.cfg;
    R.state = 'foul';
    P.bike = 0;
    c1Hud(null);
    sfx('whistle');
    big('WARNING: NO BIKES · RACE RESTARTS', 2400);
    for (const n of c.opp.concat(c.anchor ? c.anchor.opps : []))
        if (c4Live(n))
        {
            n.rl = null;
            if (n.pup)
            {
                n.pup.lie = 0;
                n.pup.st = ''
            }
            c4To(n, n.x, n.z)
        }
    /* the nearest runner calls it, so the conversation camera frames the two of them up close */
    let w = null,
        wd = 1e9;
    for (const n of c.opp)
        if (c4Live(n))
        {
            const d = Math.hypot(n.x - P.x, n.z - P.z);
            if (d < wd)
            {
                wd = d;
                w = n
            }
        }
    if (w) bubble(w, 'A BIKE?!', 1.6);
    setTimeout(() => c6Cine(async () =>
    {
        if (w)
        {
            /* a low side-on shot from the infield edge of the track, Danny and the runner who called it in frame */
            const [du, dv] = c4UV(P.x, P.z), [wu, wv] = c4UV(w.x, w.z), mu = (du + wu) / 2, mv = (dv + wv) / 2;
            c4DanAt(P.x, P.z, Math.atan2(w.x - P.x, w.z - P.z));
            c4Face(w, Math.atan2(P.x - w.x, P.z - w.z));
            c4ShotF(mu + 2.2, mv - 6.5, 1.9, mu, mv, 1.25, 0)
        }
        if (w) await c1Line(w, c.anchor ? 'A BIKE? Are you kidding me? The ref is calling it, everybody goes again. On FOOT this time, pledge.' : 'A bike? Nah, man. Back to the line. We run this one on our feet.', 'Got it. On foot.');
        await c4Fade(async () =>
        {
            c4RelayReset();
            const [x, z] = c4F(C4RU0 - 1.2, C4LANE[1]);
            P.bike = 0;
            P.x = x;
            P.z = z;
            P.y = terrH(x, z);
            P.face = c4A(1, 0);
            yaw = P.face + PI;
            PM.position.set(P.x, P.y, P.z)
        })
    }, () =>
    {
        if (C4.relay === R && R.state === 'foul') c4RelayReset();
        toast('Warning: no bikes in the race. Take your mark and run it on foot.', 3200)
    },
    {
        noskip: 1
    }), 900)
}

function c4RelayASp(i)
{
    return 5.6 - i * .25
}
async function c4RelayAnchor()
{
    const R = C4.relay,
        c = R.cfg,
        a = c.anchor;
    R.state = 'anchor';
    let won = 1;
    try
    {
        c4CamOn();
        $('cineskip').hidden = true;
        c4DanAt(P.x, P.z, c4A(1, 0));
        const ops = a.opps,
            lanes = c.lanes; /* V554 the anchors who already left keep running from where they are; the rest only go when their own first leg gets there */
        const [mx, mz] = c4F(C4RU1 + .8, C4LANE[1]);
        a.mate.x = mx;
        a.mate.z = mz;
        c4Face(a.mate, c4A(-1, 0));
        for (const n of c.opp.concat(ops))
            if (n.rl)
            {
                if (n.pup)
                {
                    n.pup.lie = 0;
                    n.pup.st = ''
                }
                c4To(n, n.rl.tx, n.rl.tz, n.rl.v);
                n.rl = null
            }
        c4Follow((tp, tl) =>
        {
            const [u] = c4UV(a.mate.x, a.mate.z), y = c4FY();
            const [x, z] = c4F(u - 1, -15);
            tp.set(x, y + 4, z);
            const [lx, lz] = c4F(u - 3, 0);
            tl.set(lx, y + 1, lz)
        }, 3);
        c1Say(a.mate, 'GO GO GO!', 2);
        await c4Wt(.5);
        sfx('ok');
        const [ex, ez] = c4F(C4RU0 - 1.5, C4LANE[1]);
        c4To(a.mate, ex, ez, 6.1);
        let win = null;
        for (let k = 0; k < 200 && !win; k++)
        {
            c.opp.forEach((n, i) =>
            {
                const [ou] = c4UV(n.x, n.z);
                if (ou >= C4RU1 - .05 && !R.arr[i])
                {
                    R.arr[i] = 1;
                    const [x, z] = c4F(C4RU0 - 1.5, lanes[i]);
                    c4To(ops[i], x, z, c4RelayASp(i));
                    c4Face(ops[i], c4A(-1, 0))
                }
            });
            const fin = n => c4UV(n.x, n.z)[0] <= C4RU0 - 1;
            if (fin(a.mate)) win = a.mate;
            else
            {
                const o = ops.find((n, i) => R.arr[i] && fin(n));
                if (o) win = o
            }
            if (!win) await c4Wt(.05)
        }
        won = !win || win === a.mate;
        R.won = won ? 1 : 0;
        R.winI = won ? -1 : ops.indexOf(win);
        if (won)
        {
            c4Roar(.12, 2.2);
            big(c.win || 'RELAY WON', 2400);
            c1Say(a.mate, 'That\'s how it\'s DONE!', 2.4);
            {
                const [cx, cz] = c4F(C4RU0, 0);
                c4Confetti(cx, c4FY(), cz, 500, 10)
            }
            await c4Wt(2.6)
        }
        else
        {
            sfx('bad');
            big(win.name.split(' (')[0].toUpperCase() + ' TAKES IT', 2200);
            c1Say(a.mate, 'No no no… they had a head start!', 2.4);
            await c4Wt(2.4)
        }
    }
    catch (e)
    {
        console.warn('relay anchor', e)
    }
    c4CamOff();
    if (won || c.once) R.state = 'done';
    else
    {
        R.state = 'lostc';
        card(
        {
            title: c.label || 'The Relay',
            sp: a.mate.name || 'Madison',
            text: '"They got the jump on us at the handoff. Run it again, faster this time."',
            ch: [
                ['Line up again', () =>
                {
                    c4RelayReset()
                }]
            ]
        })
    }
}

// ---- tug-of-war: mash A / D (or tap PULL). ours pull toward -u; o > 0 means the rope is coming our way
async function c4Tug(cfg)
{
    C4.noskip = 1;
    const uc = cfg.u || 0,
        vt = cfg.v || 7.5,
        y = c4FY(),
        ours = cfg.ours,
        theirs = cfg.theirs,
        T = {
            o: 0,
            vel: 0,
            t: 0,
            surge: 0,
            sT: 1.5,
            done: 0
        };
    if (!C4.cam) c4CamOn();
    $('cineskip').hidden = true;
    const flagM = new THREE.Mesh(bgeo(.05, .5, .35), mt(0xc8202e, .6)),
        rope = new THREE.Mesh(GC.c4rope || (GC.c4rope = new THREE.CylinderGeometry(.035, .035, 1, 6)), mt(0xc8a46a, .8));
    rope.userData.noMerge = flagM.userData.noMerge = 1;
    sc.add(rope);
    sc.add(flagM);
    const mk = (u0, v) =>
    {
        const [x, z] = c4F(u0, vt + v);
        return new THREE.Mesh(bgeo(.08, .02, 1.6), bm(0xf6f6f0))
    };
    const lines = [-2.4, 2.4].map(q =>
    {
        const m = mk(uc + q, 0),
            [x, z] = c4F(uc + q, vt);
        m.position.set(x, y + .02, z);
        m.rotation.y = c4A(1, 0);
        m.userData.noMerge = 1;
        sc.add(m);
        return m
    });
    const all = [...ours.map((n, i) => (
    {
        n,
        side: -1,
        i
    })), ...theirs.map((n, i) => (
    {
        n,
        side: 1,
        i
    }))];
    const place = () =>
    {
        for (const q of all)
        {
            const u = uc + q.side * (1.2 + q.i * 1.05) - T.o,
                v = vt + (q.i % 2 ? .28 : -.28);
            const [x, z] = c4F(u, v);
            const face = c4A(-q.side, 0),
                lean = .32 + Math.min(.25, Math.abs(T.vel) * .25);
            if (q.n === DANNY)
            {
                c4DanTo(x, z, 20);
                P.x = x;
                P.z = z;
                C4.dan.face = face;
                C4.dan.back = 1;
                C4.dan.st = '';
                C4.dan.arms = -1.2;
                C4.dan.lean = lean;
                C4.dan.sp = Math.abs(T.vel) * 3
            }
            else
            {
                q.n.x = x;
                q.n.z = z;
                c4To(q.n, x, z);
                c4Face(q.n, face);
                q.n.pup.back = 1;
                q.n.pup.st = '';
                q.n.pup.arms = -1.2;
                q.n.pup.lean = lean;
                q.n.pup.sp = Math.abs(T.vel) * 3
            }
        }
        const a = c4P3(uc - (1.2 + (ours.length - 1) * 1.05) - .4 - T.o, vt, 1.0),
            b = c4P3(uc + (1.2 + (theirs.length - 1) * 1.05) + .4 - T.o, vt, 1.0),
            A = new THREE.Vector3(...a),
            Bv = new THREE.Vector3(...b),
            d = Bv.clone().sub(A);
        rope.position.copy(A).addScaledVector(d, .5);
        rope.scale.set(1, d.length(), 1);
        rope.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
        const [fx, fz] = c4F(uc - T.o, vt);
        flagM.position.set(fx, y + .78, fz);
        flagM.rotation.y = c4A(1, 0)
    };
    if (ours.includes(DANNY)) c4DanAt(P.x, P.z, 0);
    place();
    c4ShotF(uc, vt + 10.5, 3.6, uc, vt, 1, 0);
    const bar = () => `<div style="margin-bottom:6px">${cfg.title||'TUG-OF-WAR'} · mash <b>A</b> / <b>D</b> (or tap PULL)</div><div style="position:relative;height:14px;border-radius:7px;background:linear-gradient(90deg,#c8202e 0 18%,#3a3442 18% 82%,${cfg.col||'#2a6a8a'} 82%);width:min(420px,80vw);margin:0 auto"><div style="position:absolute;top:-4px;left:${clamp(50-T.o/2.4*32,2,98)}%;width:6px;height:22px;margin-left:-3px;background:#f6efe0;border-radius:3px"></div></div>`;
    const e = c4Ui(bar());
    const btn = c4Btn('PULL', () => pull());
    e.appendChild(btn);
    let last = '';
    const pull = () =>
    {
        if (T.done || T.t < 0) return;
        T.vel += .2;
        tone(150 + rnd() * 40, .04, 'square', .03)
    };
    C4.keys = (code, dn, ev) =>
    {
        if (!dn || ev.repeat) return;
        if (['KeyA', 'KeyD', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyE'].includes(code))
        {
            if (code !== last || code === 'Space' || code === 'KeyE') pull();
            last = code
        }
    };
    big('READY…', 900);
    await c1Wait(1);
    big('PULL!', 800);
    sfx('whistle');
    const res = await new Promise(res =>
    {
        C4.tugUpd = dt =>
        {
            T.t += dt;
            if (C4.auto) T.vel += 2.1 * dt;
            T.sT -= dt;
            if (T.sT <= 0)
            {
                T.surge = .75 + rnd() * .5;
                T.sT = 1.6 + rnd() * 1.6;
                const n = pick(theirs);
                if (n && n.pup) bubble(n, pick(cfg.taunts || ['HEAVE!', 'PULL!', 'Again!']), 1)
            }
            const sv = T.surge > 0 ? (T.surge -= dt, cfg.surge || .9) : 0; /* V554 cfg.surge: how hard their heaves hit */
            T.vel -= (cfg.base || .5) * dt + sv * dt;
            T.vel *= Math.pow(.18, dt);
            T.o += T.vel * dt * 1.6;
            place();
            const bb = e.firstChild && e.firstChild.nextSibling && e.firstChild.nextSibling.firstChild;
            if (bb) bb.style.left = clamp(50 - T.o / 2.4 * 32, 2, 98) + '%';
            if (T.o >= 2.4 || T.o <= -2.4 || T.t > 30)
            {
                T.done = 1;
                C4.tugUpd = null;
                res(T.o > 0)
            }
        }
    });
    C4.keys = null;
    c4Ui(null);
    for (const n of [rope, flagM, ...lines]) sc.remove(n);
    for (const q of all)
    {
        if (q.n === DANNY)
        {
            C4.dan.st = '';
            C4.dan.arms = null;
            C4.dan.lean = 0;
            C4.dan.back = 0;
            C4.dan.sp = null
        }
        else if (q.n.pup)
        {
            q.n.pup.st = '';
            q.n.pup.arms = null;
            q.n.pup.lean = 0;
            q.n.pup.back = 0;
            q.n.pup.sp = null
        }
    }
    // the losing side goes down in a heap
    for (const q of all)
        if ((q.side > 0) === res && q.n !== DANNY && q.n.pup)
        {
            q.n.pup.lie = .8;
            setTimeout(() =>
            {
                if (q.n.pup) q.n.pup.lie = 0
            }, 2600)
        }
    if (res)
    {
        c4Roar();
        big(cfg.win || 'YOU WIN!', 2000);
        sfx('ok')
    }
    else
    {
        big('THEY WIN', 1600);
        sfx('bad')
    }
    await c4Wt(2.2);
    return res
}

// ---- egg toss: the egg arcs over; press when the shrinking ring meets the circle (Space / E / tap)
async function c4Egg(cfg)
{
    C4.noskip = 1;
    const thrower = cfg.thrower,
        rounds = cfg.rounds || 5,
        ue = cfg.u != null ? cfg.u : -15.5,
        ve = cfg.v != null ? cfg.v : 6.5,
        y = c4FY();
    let ok = 0;
    if (!C4.cam) c4CamOn();
    $('cineskip').hidden = true;
    const egg = c4M(GC.c4egg || (GC.c4egg = new THREE.SphereGeometry(.07, 10, 8)), mt(0xf6f0e2, .5), 0, 0, 0);
    egg.scale.set(1, 1.3, 1);
    const ring = c4Ui('');
    ring.innerHTML = `<div style="margin-bottom:6px">${cfg.title||'PARTNER EGG TOSS'} · press <b>Space</b> when the rings meet</div><div style="position:relative;width:110px;height:110px;margin:0 auto"><div id="c4rt" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);box-sizing:border-box;width:46px;height:46px;border-radius:50%;border:3px solid #e2b64c"></div><div id="c4ro" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);box-sizing:border-box;border-radius:50%;border:3px solid #f6efe0"></div></div><div id="c4rs" style="margin-top:4px;font-size:13px;color:#cfc6b0"></div>`;
    let pressed = null;
    const press = () =>
    {
        if (pressed === null) pressed = TT
    };
    ring.appendChild(c4Btn('CATCH', press));
    C4.keys = (code, dn, ev) =>
    {
        if (dn && !ev.repeat && (code === 'Space' || code === 'KeyE' || code === 'Enter')) press()
    };
    const ro = $('c4ro'),
        rs = $('c4rs');
    let slips = 0;
    /* V532 between tosses the egg is in her hand (it hung in the air where it landed while she walked back) */
    const inHand = () =>
    {
        C4.eggUpd = () =>
        {
            const P_ = thrower.g && thrower.g.P;
            if (P_ && P_.hR)
            {
                thrower.g.updateMatrixWorld(true);
                P_.hR.getWorldPosition(egg.position)
            }
            else egg.position.set(thrower.x, (thrower.g ? thrower.g.position.y : y) + 1.1, thrower.z)
        }
    };
    for (let r = 0; r < rounds; r++)
    {
        const d = (cfg.d0 || 3) + r * (cfg.dd || 1.5),
            [dx, dz] = c4F(ue, ve),
            [tx, tz] = c4F(ue + d, ve);
        if (!r)
        {
            c4DanAt(dx, dz, c4A(1, 0));
            thrower.x = tx;
            thrower.z = tz
        }
        else if (!C4.dan) c4DanAt(P.x, P.z, P.face);
        c4DanTo(dx, dz, 3);
        C4.dan.look = [tx, tz];
        c4To(thrower, tx, tz, 3);
        c4Look(thrower, dx, dz);
        thrower.a = Math.atan2(dx - tx, dz - tz); /* V367 she faces Danny even while the last conversation still holds her (SCENE uses n.a) */
        egg.visible = true;
        inHand();
        c4ShotF(ue + d / 2, ve + 6 + d * .55, 2.6 + d * .12, ue + d / 2, ve, 1, r ? 2 : 0);
        rs.textContent = `Toss ${r+1} of ${rounds}` + (cfg.need ? ` · catch all ${rounds}` : '');
        await c1Wait(r ? 1.1 : .6);
        /* V532 three times in ten her own toss slips: the egg drops short, she owns it and throws that one again (at most three slips a game) */
        if (slips < 3 && rnd() < .3)
        {
            slips++;
            thrower.pup.st = 'throw';
            setTimeout(() =>
            {
                if (thrower.pup) thrower.pup.st = ''
            }, 450);
            const t1 = TT + .2,
                A = c4P3(ue + d - .3, ve, 1.35),
                Bq = c4P3(ue + d * .62, ve + .4, .05);
            await new Promise(res =>
            {
                C4.eggUpd = () =>
                {
                    const k = clamp((TT - t1) / .55, 0, 1);
                    egg.position.set(lerp(A[0], Bq[0], k), lerp(A[1], Bq[1], k) + Math.sin(k * PI) * .35, lerp(A[2], Bq[2], k));
                    egg.rotation.x += .3;
                    if (k >= 1)
                    {
                        C4.eggUpd = null;
                        res()
                    }
                }
            });
            sfx('bad');
            {
                const s2 = new THREE.Mesh(GC.c3puff || (GC.c3puff = new THREE.SphereGeometry(1, 12, 8)), new THREE.MeshBasicMaterial(
                {
                    color: 0xf2d24a,
                    transparent: true,
                    opacity: .8,
                    depthWrite: false
                }));
                s2.scale.setScalar(.3);
                s2.position.set(Bq[0], Bq[1] + .05, Bq[2]);
                sc.add(s2);
                puffs.push([s2, 0])
            }
            egg.visible = false;
            rs.textContent = 'Her slip. That one doesn\'t count.';
            c1Say(thrower, pick(['Oops, it slipped!', 'Oops! It slipped. My bad!', 'Okay, that one\'s on me. It slipped!']), 2.2);
            await c1Wait(2);
            r--;
            continue
        }
        // the throw
        C4.eggUpd = null;
        thrower.pup.st = 'throw';
        setTimeout(() =>
        {
            if (thrower.pup) thrower.pup.st = ''
        }, 450);
        const fl = .75 + d * .07,
            win = Math.max(.09, (cfg.w0 || .24) - r * .03);
        pressed = null;
        const t0 = TT + .3;
        let caught = null;
        await new Promise(res =>
        {
            C4.eggUpd = () =>
            {
                const k = clamp((TT - t0) / fl, 0, 1.15),
                    A = c4P3(ue + d - .3, ve, 1.35),
                    Bp = c4P3(ue + .35, ve, 1.2);
                egg.position.set(lerp(A[0], Bp[0], k), lerp(A[1], Bp[1], k) + Math.sin(Math.min(k, 1) * PI) * (1 + d * .25), lerp(A[2], Bp[2], k));
                egg.rotation.x += .3;
                const left = t0 + fl - TT,
                    s = 40 + Math.max(0, left) * 70;
                ro.style.width = ro.style.height = (s + 6) + 'px'; /* V537 both rings are centred the same way (the moving one sat a few pixels off) */
                ro.style.borderColor = Math.abs(left) < win ? '#7fe07a' : '#f6efe0';
                if (C4.auto && pressed === null && Math.abs(TT - (t0 + fl)) < .04) pressed = TT;
                if (pressed !== null && caught === null)
                {
                    caught = Math.abs(pressed - (t0 + fl)) < win
                }
                if (TT > t0 + fl + win + .05 || caught !== null && TT > t0 + fl - .02)
                {
                    C4.eggUpd = null;
                    res()
                }
            }
        });
        if (caught)
        {
            ok++;
            sfx('ok');
            C4.dan.arms = -1.1;
            rs.textContent = 'Caught!';
            const P3 = c4P3(ue + .35, ve, 1.2);
            egg.position.set(...P3);
            await c1Wait(.5);
            C4.dan.arms = null;
            C4.dan.st = 'throw';
            // Danny tosses it back
            const t1 = TT;
            await new Promise(res =>
            {
                C4.eggUpd = () =>
                {
                    const k = clamp((TT - t1) / fl, 0, 1),
                        A = c4P3(ue + .35, ve, 1.3),
                        Bp = c4P3(ue + d - .3, ve, 1.3);
                    egg.position.set(lerp(A[0], Bp[0], k), lerp(A[1], Bp[1], k) + Math.sin(k * PI) * (1 + d * .25), lerp(A[2], Bp[2], k));
                    if (k >= 1)
                    {
                        C4.eggUpd = null;
                        res()
                    }
                }
            });
            C4.dan.st = '';
            thrower.pup.arms = -1.1;
            setTimeout(() =>
            {
                if (thrower.pup) thrower.pup.arms = null
            }, 500)
        }
        else
        {
            sfx('bad');
            const [px, py, pz] = c4P3(ue + .35, ve, 1.25);
            const s = new THREE.Mesh(GC.c3puff || (GC.c3puff = new THREE.SphereGeometry(1, 12, 8)), new THREE.MeshBasicMaterial(
            {
                color: 0xf2d24a,
                transparent: true,
                opacity: .8,
                depthWrite: false
            }));
            s.scale.setScalar(.35);
            s.position.set(px, py, pz);
            sc.add(s);
            puffs.push([s, 0]);
            egg.visible = false;
            rs.textContent = 'SPLAT.';
            if (cfg.miss) c1Say(thrower, cfg.miss, 2.2);
            await c1Wait(1.8);
            break
        }
    }
    C4.keys = null;
    c4Ui(null);
    sc.remove(egg);
    const won = ok >= rounds;
    if (won)
    {
        c4Roar();
        big(cfg.win || 'PERFECT TOSS', 2000)
    }
    await c1Wait(won ? 1.8 : .2);
    return won
}

// ---- CPR: thirty compressions on the beat, two breaths, until he breathes (Space / tap on each beat)
async function c4CPR(cfg)
{
    C4.noskip = 1;
    const beat = 60 / 110;
    let good = 0,
        cyc = 0,
        ok = false;
    $('cineskip').hidden = true;
    const e = c4Ui('');
    e.innerHTML = `<div style="margin-bottom:6px">CPR · press <b>Space</b> when the circle is smallest · 30 compressions, then 2 breaths</div><div style="display:flex;align-items:center;justify-content:center;gap:14px"><div id="c4cb" style="width:54px;height:54px;border-radius:50%;background:#e8e0cc;box-shadow:0 0 0 3px #c8202e;transition:transform .08s,background .12s"></div><div style="text-align:left;min-width:170px"><div id="c4cn" style="font-size:22px">0 / 30</div><div id="c4cq" style="font-size:13px;color:#cfc6b0"></div></div></div><div id="c4cp" style="display:flex;gap:3px;justify-content:center;margin-top:8px;flex-wrap:wrap"></div>`;
    let hit = null;
    const press = () =>
    {
        if (hit === null) hit = TT
    };
    e.appendChild(c4Btn('PUSH', press));
    C4.keys = (code, dn, ev) =>
    {
        if (dn && !ev.repeat && (code === 'Space' || code === 'KeyE' || code === 'Enter')) press()
    };
    const cb = $('c4cb'),
        cn = $('c4cn'),
        cq = $('c4cq'),
        cp = $('c4cp');
    /* V577 every beat shows whether it landed: the circle flashes green (on the beat) or red (missed), and a pip per beat keeps the score */
    let fl = 0;
    const mark = g =>
    {
        cb.style.background = g ? '#3fbf5a' : '#d8333f';
        clearTimeout(fl);
        fl = setTimeout(() => cb.style.background = '#e8e0cc', 220);
        const d = document.createElement('i');
        d.style.cssText = 'width:9px;height:9px;border-radius:50%;display:inline-block;background:' + (g ? '#3fbf5a' : '#d8333f');
        cp.appendChild(d)
    };
    while (!ok && cyc < 4)
    {
        cyc++;
        good = 0;
        cp.innerHTML = '';
        let n = 0;
        const t0 = TT + .8;
        cq.textContent = cyc > 1 ? 'Again. Keep the rhythm.' : 'Hands in the middle of his chest. Push hard and fast.';
        while (n < 30)
        {
            const tb = t0 + n * beat;
            hit = null;
            await new Promise(res =>
            {
                C4.cprUpd = () =>
                {
                    if (C4.auto && hit === null && Math.abs(TT - tb) < .05) hit = TT;
                    const k = 1 - clamp(Math.abs(TT - tb) / (beat / 2), 0, 1);
                    cb.style.transform = 'scale(' + (1.3 - k * .65) + ')'; /* V589 the circle is smallest ON the beat: press when it shrinks down */
                    if (TT > tb + beat * .45)
                    {
                        C4.cprUpd = null;
                        res()
                    }
                }
            });
            n++;
            const g = hit !== null && Math.abs(hit - tb) < .17;
            mark(g);
            if (g)
            {
                good++;
                tone(70, .08, 'sine', .12)
            }
            else tone(220, .05, 'square', .03);
            cn.textContent = n + ' / 30';
            if (C4.dan)
            {
                C4.dan.dy = -.62;
                setTimeout(() =>
                {
                    if (C4.dan) C4.dan.dy = -.55
                }, 90)
            }
            if (cfg.onPush) cfg.onPush(g)
        }
        cq.textContent = 'Two breaths.';
        cn.textContent = 'Breathe';
        for (let b = 0; b < 2; b++)
        {
            hit = null;
            const tb = TT + 1.1;
            await new Promise(res =>
            {
                C4.cprUpd = () =>
                {
                    if (C4.auto && hit === null && TT > tb - .3) hit = TT;
                    cb.style.transform = 'scale(' + (1.3 - clamp(1 - Math.abs(TT - tb), 0, 1) * .65) + ')';
                    if (hit !== null || TT > tb + 1)
                    {
                        C4.cprUpd = null;
                        res()
                    }
                }
            });
            mark(hit !== null);
            noise(.5, .04, 500);
            await c1Wait(.4)
        }
        ok = good >= 20 || cyc >= 3;
        if (!ok && cfg.onFail) await cfg.onFail(cyc)
    }
    C4.keys = null;
    c4Ui(null);
    return ok
}

// ---- planning the weekend on Grant's corkboard (a 2D board in the minigame window)
function c4PlanBoard(done)
{
    const so = c4Soro(),
        EV = {
            kick: 'Homecoming Kickoff · Nippert Stadium',
            games: 'Greek Games · Nippert field',
            party: 'ΑΣΡ × ' + so.L + ' Party · the house',
            game: 'Homecoming Game · Hawks vs. Cedar Valley'
        },
        SL = [
            ['thu', 'Thursday · 6 PM'],
            ['fri', 'Friday · 2 PM'],
            ['frin', 'Friday · 10 PM'],
            ['sat', 'Saturday · 3 PM']
        ],
        ANS = {
            thu: 'kick',
            fri: 'games',
            frin: 'party',
            sat: 'game'
        };
    openMG('Homecoming Weekend', "Grant's corkboard · pin every event in its slot", (el, close) =>
    {
        const at = {};
        let sel = null;
        el.innerHTML = '<p class="mgintro">Click an event card, then click the slot it belongs in. Grant\'s sticky notes are the rules.</p><div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center"><div id="c4pe" style="display:flex;flex-direction:column;gap:8px;min-width:230px"></div><div id="c4ps" style="display:flex;flex-direction:column;gap:8px;min-width:250px"></div></div><div id="c4pn" style="margin:12px auto 0;max-width:520px;padding:8px 12px;background:#f4e27a;color:#3a3010;border-radius:4px;transform:rotate(-1deg);font:600 14px \'Comic Sans MS\',Archivo,sans-serif;text-align:left">• The game is Saturday. It is always Saturday.<br>• The athletes can\'t come to anything until the Games are over.<br>• Kickoff opens the week. That\'s why it\'s called kickoff.</div><div style="text-align:center;margin-top:10px" id="c4pb"></div>';
        const pe = el.querySelector('#c4pe'),
            ps = el.querySelector('#c4ps'),
            pn = el.querySelector('#c4pn'),
            pb = el.querySelector('#c4pb');
        const st = 'padding:10px 12px;border-radius:8px;border:1px solid #6a5a3a;background:#f2ead6;color:#2a2418;font:700 14px Archivo,Arial,sans-serif;cursor:pointer;text-align:left';
        const draw = () =>
        {
            pe.innerHTML = '';
            ps.innerHTML = '';
            for (const k in EV)
            {
                if (Object.values(at).includes(k)) continue;
                const b = document.createElement('button');
                b.type = 'button';
                b.style.cssText = st + (sel === k ? ';outline:3px solid #c8202e' : '');
                b.textContent = EV[k];
                b.onclick = () =>
                {
                    sel = k;
                    sfx('ui');
                    draw()
                };
                pe.appendChild(b)
            }
            for (const [s, l] of SL)
            {
                const b = document.createElement('button');
                b.type = 'button';
                b.style.cssText = st + ';background:#e6dcc4;min-height:52px';
                b.innerHTML = '<small style="color:#7d1f2c">' + l + '</small><br>';
                b.appendChild(document.createTextNode(at[s] ? EV[at[s]] : '— empty —'));
                b.onclick = () =>
                {
                    if (sel)
                    {
                        for (const q in at)
                            if (at[q] === sel) delete at[q];
                        at[s] = sel;
                        sel = null
                    }
                    else if (at[s])
                    {
                        sel = at[s];
                        delete at[s]
                    }
                    sfx('ui');
                    draw()
                };
                ps.appendChild(b)
            }
            pb.innerHTML = '';
            const lk = document.createElement('button');
            lk.type = 'button';
            lk.className = 'mgbtn';
            lk.textContent = 'Lock it in';
            lk.disabled = Object.keys(at).length < 4;
            lk.onclick = () =>
            {
                const bad = SL.filter(([s]) => at[s] !== ANS[s]);
                if (!bad.length)
                {
                    sfx('ok');
                    pn.innerHTML = '<b>GRANT:</b> "Look at that. A pledge who can read a calendar."';
                    setTimeout(() => close(done), 1400);
                    return
                }
                sfx('bad');
                const why = at.sat !== 'game' ? '"Saturday. The GAME is Saturday."' : at.thu !== 'kick' ? '"Kickoff. Opens. The. Week."' : '"If the party is before the Games, nobody wins the Games. Party after."';
                pn.innerHTML = '<b>GRANT:</b> ' + why;
                for (const [s] of bad) delete at[s];
                draw()
            };
            pb.appendChild(lk)
        };
        draw();
        if (C4.auto) setTimeout(() => close(done), 60)
    })
}
