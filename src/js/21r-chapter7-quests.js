// ================================================================ V132 CHAPTER 7 · WIZARDS AND SLUTS, part 2: scenes, quests
const c7Cine = (run, done, o) => c6Cine(run, done, o);
// a delay in game time (it pauses with the game, and the test runner can step it)
function c7T(f, ms)
{
    let t = 0;
    c5Anim(dt =>
    {
        t += dt * 1000;
        if (t >= ms)
        {
            try
            {
                f()
            }
            catch (e)
            {
                console.warn('c7T', e)
            }
            return 1
        }
    })
}
const c7Free = (x, z) => c3Free(x, z);
const c7Ask = (n, title, text, ch) => new Promise(res => card(
{
    title,
    sp: n ? (n.name + (n.title ? ' · ' + n.title : '')) : '',
    text,
    focus: n || DANNY,
    ch: ch.map(([l, v]) => [l, () =>
    {
        mode = 'cine';
        const m = /^"(.+)"$/.exec(l);
        if (m) c7Bub(DANNY, m[1], 2.6);
        res(v)
    }])
}));
// the wizard and Derek, made once and reused while the party lasts (Derek trails the wizard on the leash)
function c7WD(at, casual)
{
    let w = C4.cast['Merlin the Magnificent'];
    if (!c4Live(w))
    {
        const [x, z] = c7Free(...at);
        w = casual ? c7MerlinCasual(x, z, 0) : c7Merlin(x, z, 0)
    }
    let d = C4.cast['Derek Vance'];
    if (!c4Live(d) || !C6.leash || C6.leash.a !== w)
    {
        if (c4Live(d)) despawn(d);
        if (C6.leash)
        {
            sc.remove(C6.leash.line);
            C6.leash = null
        }
        const [x, z] = c7Free(w.x + 1.3, w.z - 1.1);
        d = c7Derek(x, z, 0, w)
    }
    C7.w = w;
    C7.d = d;
    C7.dFollow = 1;
    return {
        w,
        d
    }
}

function c7FollowUpd()
{
    const w = C7.w,
        d = C7.d;
    if (!C7.dFollow || !c4Live(w) || !c4Live(d) || !d.pup || CINE && !C7.cineFollow) return;
    const a = w.g ? w.g.rotation.y : 0,
        tx = w.x - Math.sin(a) * 1.5 + Math.cos(a) * .6,
        tz = w.z - Math.cos(a) * 1.5 - Math.sin(a) * .6;
    if (Math.hypot(d.x - tx, d.z - tz) > .6) c4To(d, tx, tz, Math.min(6, 2.4 + Math.hypot(d.x - tx, d.z - tz)))
}
const C7FLIRT = ['Good evening, my lady. Have you heard of me? From history?', 'I have waited four hundred years for this kegger.', 'Is that your real hair? Mine is real. All of it.', 'Would you like to see my staff? It does SPARKLES.', 'I once dated a mermaid. Very wet. Lovely girl.', 'Do they still call it "the funnel"? Marvelous.'];

// ---------------------------------------------------------------- chapter 7 opening: the news, two photos, the flyer
function c7Press(on)
{
    if (!on)
    {
        c4Group('c7pre', 0);
        return
    }
    c4Group('c7pre', 1, g =>
    {
        const [cx, cz] = C6RAM, y = terrH(cx, cz - 4) + .4;
        c4M(bgeo(.6, 1.1, .4), mt(0x2a2a30, .6), cx, y + .55, cz - 3.2, g);
        for (let i = 0; i < 5; i++)
        {
            const m = c4M(GC.c7mic || (GC.c7mic = new THREE.CylinderGeometry(.03, .02, .5, 6)), mt(0x111111, .4), cx - .3 + i * .15, y + 1.2, cz - 3.05, g);
            m.rotation.x = -.5;
            c4M(GC.c7mh || (GC.c7mh = new THREE.SphereGeometry(.05, 8, 6)), mt([0xc8202e, 0x2a5aa8, 0xe2b64c, 0x2f7a3a, 0x111111][i], .5), cx - .3 + i * .15, y + 1.42, cz - 2.92, g)
        }
        const s = signMesh('WHRG 9', .6, .2, '#c8202e', '#ffffff');
        s.position.set(cx - .3, y + 1.15, cz - 2.84);
        g.add(s)
    })
}
CHSCENE[7] = async function()
{
    const fade = $('fade');
    fade.style.opacity = 1;
    await c4Sl(500);
    endScene();
    C1.act = [];
    if (P.inside) goOut(78, 70);
    c4At(9.5);
    c4CamOn();
    c7S().open = 1;
    c7Signs(1);
    // the helicopter shot over Greek Row, the anchor
    c5News(1, 'AFTER THE "UPRISING": DELTA GAMMA RHO SAYS IT HAS NEVER BEEN STRONGER', 'UNIVERSITY: CLASSES RESUME MONDAY · THREE ΔΓΡ FOUNDERS "TAKING TIME AWAY" · INTERIM CHAIR VINCENT CROSS: "WE ARE HEALING" · HIKERS REPORT PURPLE LIGHTS IN THE LAKE DISTRICT · CAMPUS POLICE: "NO COMMENT ON THE FROG" · ');
    let a = 0;
    c4Follow((tp, tl, dt) =>
    {
        a += dt * .12;
        tp.set(70 + Math.cos(a) * 55, 42, 45 + Math.sin(a) * 55);
        tl.set(70, 0, 40)
    }, 0);
    fade.style.opacity = 0;
    big('CHAPTER 7 · WIZARDS AND SLUTS', 2800);
    await c4Wt(2.4);
    c1Sub('Anchor · WHRG 9', 'A week after what students are calling the Delta Gamma Rho uprising, the university says campus is getting back to normal.');
    await c4Wt(3.8);
    c1Sub('Anchor · WHRG 9', 'The fraternity\'s three founding presidents have not been seen in public since. Its new interim chair has been everywhere.');
    await c4Wt(3.8);
    c1Sub(null);
    c4Follow(null);
    // Vincent's press conference at the ram
    await c4Fade(async () =>
    {
        c5News(1, 'LIVE · ΔΓΡ INTERIM CHAIR VINCENT CROSS SPEAKS TO REPORTERS', '"WE ARE HEALING" · ΔΓΡ MEMBERSHIP NOW 212 · ASKED ABOUT THE FOUNDERS: "I TALK TO THEM EVERY DAY" · ');
        c6Stage(1);
        c7Press(1);
        const [cx, cz] = C6RAM, y = terrH(cx, cz - 4) + .4;
        const v = c7Vin(cx, cz - 3.8, 0,
        {
            tag: 'c7open',
            y
        });
        const reps = [0, 1, 2, 3].map(i =>
        {
            const [x, z] = c7Free(cx - 2.4 + i * 1.6, cz + 1.4 + (i % 2) * .8);
            const n = c4Pup(i % 2 ? 'townies' : 'athletes', x, z, PI,
            {
                tag: 'c7open',
                name: ['Reporter (WHRG 9)', 'Reporter (The Herald)', 'Reporter (campus radio)', 'Reporter (a blog)'][i],
                title: 'Press',
                lvl: 2,
                fem: i % 2 === 1,
                shirt: 0x3a3a40,
                sleeve: 0x3a3a40
            });
            const cam_ = c4M(bgeo(.24, .18, .3), mt(0x1a1a1c, .4, .4), 0, 1.45, .3, n.g);
            return n
        });
        C7.o = {
            v,
            reps
        }
    });
    {
        const
        {
            v,
            reps
        } = C7.o, [cx, cz] = C6RAM;
        c4Shot([cx + 2.6, 2.2, cz + 3.2], [cx, 2, cz - 3.8], 0);
        const fl = setInterval(() =>
        {
            const r = pick(reps);
            if (c4Live(r)) c6Spark(r.x, 1.6, r.z, 0xffffff, 6)
        }, 420);
        await c7Lines([
            [v, 'Delta Gamma Rho has never been stronger. Two hundred and twelve brothers. One voice.'],
            [reps[0], 'Where are Grant Ashby, Derek Vance and Silas Okoro?', 2.6], () => c6Glint(v), [v, 'Taking some well-deserved time for themselves. I talk to them every day.'],
            [reps[1], 'Is it true you\'re planning a party?', 2.4],
            [v, 'Stay tuned. You\'re all invited. Well. Not all of you.', 3]
        ]);
        clearInterval(fl)
    }
    // the ΑΣΡ living room: an unknown number, two photos
    await c4Fade(async () =>
    {
        c5News(0);
        c4Off('c7open');
        c6Stage(0);
        c7Press(0);
        c4At(20.5);
        goIn('asr', 16, 27);
        const I = INT.asr;
        c4DanAt(I.x0 + 15.5, I.z0 + 27.6, PI * .85);
        c4Shot([I.x0 + 18, 1.9, I.z0 + 30], [I.x0 + 15.5, 1.3, I.z0 + 27.6], 0)
    });
    tone(880, .1, 'sine', .05);
    tone(1180, .12, 'sine', .05, .12);
    await c4Wt(.6);
    await c7DanSay('(Unknown number. Two photos. No name.)', 2.4);
    await c7Still([
        [c7DrawFrogPic, 420, 560, '"house frog" lol'],
        [c7DrawLeashPic, 420, 560, 'is that DEREK??']
    ],
    {
        phone: 1,
        head: 'UNKNOWN NUMBER · 2 PHOTOS',
        ms: 5600
    });
    await c7Lines([
        [DANNY, '(That\'s Grant. In a tiny ΔΓΡ shirt. In a fish tank. In THIS house.)', 3.2],
        [DANNY, '(And that\'s Derek. On a leash. A glowing one.)', 2.8],
        [DANNY, '(They\'re alive. Both of them. And it\'s worse than I thought.)', 3.2]
    ]);
    // the old Kappa house, now the Delta Gamma Rho House: the flyer on the door
    await c4Fade(async () =>
    {
        goOut(57, 33);
        c4At(21.4);
        c7FlyerMesh(1);
        c4DanAt(55.5, 32.4, -PI / 2);
        c4Shot([60, 3.2, 36], [48, 6.2, 32], 0)
    });
    await c4Wt(1.2);
    await c7DanSay('(The old Kappa house. ΔΓΡ letters over the door now. Vincent moved the whole brotherhood in.)', 3.4);
    c4DanTo(52.6, 32.1, 2.4);
    c4Shot([54.2, 1.8, 33.6], [50.3, 1.6, 32], 1.4);
    await c4Wt(2);
    await c7DanSay('(Somebody taped a flyer to the door.)', 2.2);
    await c7Still([
        [c7DrawFlyer, 512, 720]
    ],
    {
        ms: 5600
    });
    c4Shot([51.2, 1.75, 31.4], [52.6, 1.6, 32.1], 1.6);
    await c4Wt(1.2);
    await c7DanSay('(Purple robe. Pointy hat. That staff.)', 2.6);
    await c4Wt(.6);
    await c7DanSay('You\'ve got to be fucking kidding me.', 3.2);
    big('THE MISSION BEGINS', 2200);
    await c4Wt(2.2);
    await c4Fade(async () =>
    {
        c4CamOff()
    });
    c5Next('c7price');
    saveGame()
};

function c7FlyerMesh(on)
{
    if (!on)
    {
        c4Group('c7flyer', 0);
        return
    }
    c4Group('c7flyer', 1, g =>
    {
        const t = GC.c7flyT || (GC.c7flyT = ctex(512, 720, c7DrawFlyer));
        const m = new THREE.Mesh(new THREE.PlaneGeometry(.62, .87), new THREE.MeshBasicMaterial(
        {
            map: t
        }));
        const b = B.find(b => b.id === 'kto'),
            [x, z] = fpos(b, b.face, b.da + .95, .1);
        m.position.set(x, terrH(x, z) + 1.75, z);
        m.rotation.y = fry(b.face);
        g.add(m)
    })
}

// ---------------------------------------------------------------- quest a: The Price of the Pact
const C7TOP = () => c5AP(46, 26, 'asr_top');

function c7TopTerr()
{
    const p = C7TOP(),
        [x, z] = c3Free(p.x, p.z);
    C7.top = {
        int: 'asr_top',
        x,
        z: z + 1.2
    };
    return c7Terrarium('c7tr', x, z, 0, 'asr_top', 0)
}
async function c7FoundGrant(done)
{
    await c7Cine(async () =>
    {
        const I = INT.asr_top,
            T = C7.top ||
            {
                x: I.x0 + 46,
                z: I.z0 + 27
            };
        let fr = C4.cast['Grant Ashby'];
        if (!c4Live(fr)) fr = c7TopTerr();
        c4DanAt(T.x, T.z + 1.1, PI);
        c4Shot([T.x + 1.8, 1.6, T.z + 2], [T.x, 1.05, T.z - 1.2], 0);
        await c4Wt(.8);
        await c7Lines([
            [DANNY, '(A terrarium. A heat lamp. A frog in a tiny ΔΓΡ shirt.)', 3],
            [DANNY, 'Grant?', 1.6],
            [fr, 'Ribbit.', 1.8],
            [DANNY, 'Grant. It\'s me. Blink if it\'s you.', 2.4],
            [fr, 'Ribbit.', 1.8],
            async () =>
            {
                await c4Wt(.6);
                await nvFrogBlink(fr, 0, 1);
                await c4Wt(1.2)
            }
        ])
    }, done)
}
async function c7FrogTalk(done)
{
    await c7Cine(async () =>
    {
        const I = INT.asr_top,
            T = C7.top ||
            {
                x: I.x0 + 46,
                z: I.z0 + 27
            };
        c4At(21.6);
        let fr = C4.cast['Grant Ashby'];
        if (!c4Live(fr)) fr = c7TopTerr();
        c4DanAt(T.x + .4, T.z + 1.2, PI * 1.05);
        c4Shot([T.x - 1.6, 1.4, T.z + 1.8], [T.x, 1.05, T.z - 1.2], 0);
        await nvJump(
        {
            from: 15,
            h: 21.6,
            inside: 1,
            place: 'Grant\'s tank · after dark'
        });
        await c4Wt(2.6);
        c6Spark(fr.x, 1.2, fr.z, 0x7fe07a, 10);
        await c4Wt(.6);
        await c7Lines([
            [fr, 'Frogs only talk at night. That wizard thinks he\'s HILARIOUS.'],
            [DANNY, 'You can talk!', 1.8],
            [fr, 'I\'ve been talking for three days, Danny. Nobody can hear me until dark. Tank thinks I\'m a very loud frog.'],
            [fr, 'Vincent\'s guys put me in here. Tiny shirt. "House frog." They feed me CRICKETS.'],
            [DANNY, 'I\'m getting you out of there.', 2.2],
            [fr, 'No. If the tank\'s gone, Vincent knows somebody\'s onto him. Leave me. Find Derek. The wizard walks him around the quad like a golden retriever.'],
            [DANNY, 'And Silas?', 1.8],
            [fr, '…Go ask ΓΓΗ. I can\'t.']
        ])
    }, done)
}
async function c7DerekQuad(done)
{
    await c7Cine(async () =>
    {
        const [cx, cz] = C6QUAD, o = {
            tag: 'c7quad'
        };
        c4Off('c7wiz');
        const w = c7MerlinCasual(cx, cz, PI * .25,
        {
            tag: 'c7wiz'
        });
        const d = c7Derek(cx + 1.4, cz - 1.1, PI * .2, w);
        const g1 = c4Pup('townies', cx + 2.2, cz + 1.6, -PI * .75, Object.assign(
            {
                name: 'Kayla (ΚΚΓ)',
                title: 'Sophomore',
                fem: true,
                lvl: 2
            }, o)),
            g2 = c4Pup('townies', cx + 3.1, cz + .6, -PI * .6, Object.assign(
            {
                name: 'Brooke (ΚΚΓ)',
                title: 'Sophomore',
                fem: true,
                lvl: 2
            }, o));
        c4DanAt(cx - 7, cz + 6, PI * .75);
        c4Shot([cx - 4.2, 1.8, cz + 4.6], [cx + 1, 1.4, cz], 0);
        await c4Wt(.6);
        await c7Lines([
            [w, 'Ladies. I am Merlin. THE Merlin. Well. A Merlin.'],
            [g1, 'Is that guy on a… leash?', 2.4],
            [w, 'My personal assistant. Very loyal. The leather is from 1611. Breathable.'], () =>
            {
                c6Beam(c6Orb(w), [d.x, 1.4, d.z], 0xc9a4ff, .5);
                c4To(d, w.x + .9, w.z - .6, 7);
                c6Spark(d.x, 1.4, d.z, 0xc9a4ff, 10)
            },
            [w, 'Familiar! Fetch me one of those "iced lattes". With the foam.', 2.8],
            [d, 'MMMPH.', 1.8],
            [g2, 'Okay but the sparkles were kind of cool.', 2.4],
            [w, 'Everything about me is cool. And real. Especially the beard.', 2.8]
        ]);
        c4Shot([cx - 6, 1.7, cz + 5.4], [cx - 7, 1.6, cz + 6], 1.4);
        await c4Wt(.6);
        await c7DanSay('(Derek Vance. President of Delta Tau Omega. Fetching lattes.)', 3.2)
    }, done,
    {
        after: () =>
        {
            c4Off('c7quad');
            c4Off('c7wiz');
            if (C6.leash)
            {
                sc.remove(C6.leash.line);
                C6.leash = null
            }
        }
    })
}
// the ΓΓΗ lawn: a memorial, a jar, a phone
function c7Memorial(on)
{
    if (!on)
    {
        c4Group('c7mem', 0);
        c4Off('c7gge');
        return
    }
    const [mx, mz] = C7GWZ();
    c4Group('c7mem', 1, g =>
    {
        const y = terrH(mx, mz);
        for (let i = 0; i < 14; i++)
        {
            const a = i / 14 * TAU,
                r = 1 + (i % 2) * .35,
                x = mx + Math.cos(a) * r,
                z = mz + Math.sin(a) * r;
            c4M(GC.c7cdl || (GC.c7cdl = new THREE.CylinderGeometry(.045, .045, .2, 8)), mt(0xf2ead6, .6), x, y + .1, z, g);
            c4M(GC.c6fl2 || (GC.c6fl2 = new THREE.SphereGeometry(.035, 6, 4)), bm(0xffc86a), x, y + .24, z, g)
        }
        const e = c4M(bgeo(.7, .9, .04), new THREE.MeshBasicMaterial(
        {
            map: c5Photo('Silas Okoro', ['SILAS OKORO', 'ΓΓΗ PRESIDENT'])
        }), mx, y + 1.25, mz - .2, g);
        e.rotation.y = fry(B.find(b => b.id === 'gwz').face);
        for (const s of [-.3, .3]) c4M(bgeo(.04, 1.2, .04), 0x4a3626, mx + s, y + .6, mz - .26, g);
        const [jx, jz] = c6Lawn('gwz', 2.4, 4), jy = terrH(jx, jz);
        c4M(bgeo(.7, .05, .5), mt(0x6a4a2a, .8), jx, jy + .72, jz, g);
        for (const sx of [-.3, .3])
            for (const sz of [-.2, .2]) c4M(bgeo(.05, .72, .05), 0x3a2614, jx + sx, jy + .36, jz + sz, g);
        const jar = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .24, 14), new THREE.MeshStandardMaterial(
        {
            color: 0xe8f4ff,
            transparent: true,
            opacity: .35,
            roughness: .05
        }));
        jar.position.set(jx, jy + .87, jz);
        g.add(jar);
        c4M(new THREE.CylinderGeometry(.09, .09, .13, 14), mt(0xf6f6f2, .95), jx, jy + .81, jz, g);
        c4M(new THREE.CylinderGeometry(.105, .105, .04, 14), mt(0x9a8a6a, .4, .6), jx, jy + 1.0, jz, g);
        const lb = signMesh('SILAS (PROBABLY)', .3, .07, '#f2ead6', '#1d1a16');
        const b = B.find(b => b.id === 'gwz');
        lb.position.set(jx, jy + .86, jz);
        lb.rotation.y = fry(b.face);
        lb.translateZ(.11);
        g.add(lb);
        /* Silas's ring sits on the lid, as Mason says */
        c4M(new THREE.TorusGeometry(.035, .01, 6, 14), mt(0xd8b048, .3, .85), jx, jy + 1.03, jz, g).rotation.x = PI / 2;
        const [px, pz] = c6Lawn('gwz', -2.4, 4);
        /* the phone on the steps; once Danny has picked it up it is in his hand, not on the ground */
        C7.memPhone = c4M(bgeo(.08, .012, .15), mt(0x111114, .3, .4), px, terrH(px, pz) + .02, pz, g);
        C7.memPhone.visible = !c5S().d.q7a6
    })
}
const C7GGE = [
    ['q7g1', 'Mason Pratt', '"We went out to the woods looking for him. We found… a pile. Andre recognized his ring in it."\n\nMason doesn\'t say anything for a while. "We put the ring on the jar. It felt right."'],
    ['q7g2', 'Andre Okafor', '"Vincent came by with flowers the next day. He cried. Real tears."\n\n"Then he asked if ΓΓΗ would be voting ΔΓΡ at the next meeting. While he was still crying."'],
    ['q7g3', 'Theo Banks', '"We keep setting his place at dinner. Nobody says anything. We just do it."\n\n"Is ΓΓΗ even a thing without him? I don\'t know, man."']
];

function c7GgeCast()
{
    c4Off('c7gge');
    const [mx, mz] = C7GWZ(), d = c5S().d;
    C7GGE.forEach(([k, nm], i) =>
    {
        if (d[k]) return;
        const a = i / 3 * TAU + .6,
            [x, z] = c7Free(mx + Math.cos(a) * 2.6, mz + Math.sin(a) * 2.6);
        const n = c5Greek(x, z, Math.atan2(mx - x, mz - z), 'gge',
        {
            tag: 'c7gge',
            pup: 1,
            armor: false,
            name: nm,
            title: 'ΓΓΗ Brother'
        });
        n.c7k = k;
        n.pup.st = 'sit'
    })
}

// ---------------------------------------------------------------- quest b: Wizards and Sluts
async function c7AnnounceCine(done)
{
    await c7Cine(async () =>
    {
        const [cx, cz] = C6RAM;
        c6Stage(1);
        const y = terrH(cx, cz - 4) + .4;
        const v = c7Vin(cx, cz - 4, 0,
        {
            tag: 'c7ann',
            y
        });
        c6Crowd(1, c6Rows(cx, cz + 1.6, PI, 10, 4), 'c7ann', [0x1b2e57, 0x1b2e57, 0x24386a, 0xe2b64c]);
        c4DanAt(cx + 4.4, cz + 2.4, -PI * .8);
        c4Shot([cx, 5, cz + 11], [cx, 2, cz - 4], 0);
        await c4Wt(1.4);
        c4Shot([cx - 1.4, 2.2, cz + 4], [cx, 2.2, cz - 4], 1.4);
        await c7Lines([
            [v, 'Brothers. It\'s been a hard few weeks. Our founders are… away. But look around. Look at us.'],
            [v, 'This Saturday, Delta Gamma Rho throws the biggest party this campus has ever seen.'], () =>
            {
                c4Roar(.07, 1.6)
            },
            [v, 'The theme…'], 1
        ]);
        big('WIZARDS & SLUTS', 2600);
        c4Roar(.12, 2.6);
        for (const C of C6.crowds) C.data.forEach(q => q.amp = .14);
        c7Confetti(cx, y + 5, cz, 300, 6);
        await c4Wt(2.6);
        await c7Lines([
            [v, 'And our guest of honor. Please welcome… MERLIN THE MAGNIFICENT!']
        ]);
        for (let i = 0; i < 3; i++)
        {
            c7Bolt(cx - 1.6 + i * 1.6, cz - 4.2,
            {
                y1: y
            });
            await c4Wt(.25)
        }
        c6Poof(cx + 1.6, y + 1.2, cz - 4, 0xc9a4ff);
        const w = c7Merlin(cx + 1.6, cz - 4, 0,
        {
            tag: 'c7ann',
            y
        });
        c7Flash(220);
        c4Roar(.14, 2.4);
        c4Shot([cx + 2.2, 2.3, cz + 2.6], [cx + 1.6, 2.2, cz - 4], 1.3);
        await c4Wt(1.2);
        await c7Lines([
            [w, 'Thank you! Thank you. Four hundred years I have waited for an invitation like this one.'],
            [w, 'I will, of course, be wearing my TRADITIONAL robes.'],
            [v, 'Of course.', 1.8],
            [w, 'And I expect women. Music. ATTENTION. And the thing with the funnel.'],
            [v, 'All of it. Saturday.', 2.2]
        ]);
        c4Shot([cx + 5.6, 1.7, cz + 3.4], [cx + 4.4, 1.6, cz + 2.4], 1.2);
        await c4Wt(.6);
        await c7DanSay('(Two hundred guys cheering for the man who turned their president into a frog.)', 3.4)
    }, done,
    {
        after: () =>
        {
            c4Off('c7ann');
            c6Crowd(0);
            c6Stage(0)
        }
    })
}

function c7AnnCast()
{
    c4Off('c7an2');
    const [cx, cz] = C6RAM;
    c6Stage(1);
    const v = c7Vin(...c7Free(cx - 3, cz - 6.4), PI / 2,
        {
            tag: 'c7an2'
        }),
        b = c6Bro(...c7Free(cx - 1.6, cz - 6.4), -PI / 2,
        {
            tag: 'c7an2',
            name: 'Cody Vance'
        });
    v.c7k = 'q7b1';
    c4Group('c7sheet', 1, g =>
    {
        const y = terrH(cx + 2.4, cz - 4) + .82;
        const m = c4M(bgeo(.3, .02, .42), mt(0xf2ead6, .6), cx + 2.4, y, cz - 3.2, g);
        m.rotation.y = .3
    })
}

function c7LeashCast()
{
    c4Off('c7wiz');
    c4Off('c7ls');
    const b = B.find(b => b.id === 'kto'),
        [wx, wz] = fpos(b, b.face, b.da + 2.2, 2.6);
    const w = c7MerlinCasual(wx, wz, fry(b.face) + PI,
    {
        tag: 'c7wiz'
    });
    w.pup.st = 'sit';
    const [dx, dz] = c7Free(...fpos(b, b.face, b.da - 3.6, 7.4));
    const d = c7Derek(dx, dz, -PI / 2, w);
    C7.w = w;
    C7.d = d;
    C7.dFollow = 0;
    c4Group('c7book', 1, g =>
    {
        const [x, z] = fpos(b, b.face, b.da + 3.4, 2.6), y = terrH(x, z);
        c4M(bgeo(.5, .06, .4), mt(0x6a4a2a, .8), x, y + .5, z, g);
        c4M(bgeo(.06, .5, .06), 0x3a2614, x, y + .25, z, g);
        const bk = c4M(bgeo(.42, .07, .32), mt(0x4a2a6a, .7), x, y + .57, z, g);
        bk.rotation.y = .4
    })
}
async function c7SnoozeLines()
{
    const w = C7.w;
    if (c4Live(w))
    {
        w.pup.st = 'sit';
        c7Bub(w, 'Zzz… one more kegger… zzz…', 4)
    }
}
const C7RUN = ['q7b2', 'Read the run-of-show on the stage', () => [C6RAM[0] + 2.4, C6RAM[1] - 2.6], 'RUN OF SHOW · SATURDAY\n\n10:00 Doors (costumes MANDATORY)\n10:30 DJ\n11:11 MERLIN ARRIVES. Exactly 11:11. Do NOT be late, he WILL turn you into something.\n11:40 "VIP spells" in the tent\n1:00 ??? (Merlin\'s surprise. He won\'t tell us.)'];
const C7PAGE = {
    bind: ['ON BINDINGS & FAMILIARS', ['The familiar is bound', 'to the binder\'s STAFF,', 'not to his hand.'], '⛓'],
    frog: ['TRANSFORMATIONS · AMPHIBIAN', ['The subject keeps his mind', 'but may speak only by night.', '(Delightful.)'], '🐸'],
    counter: ['REVERSALS', ['Spoken by the CASTER only,', 'his staff in hand. Anoint the subject', 'with a drop of the caster\'s own brew.'], '✦'],
    release: ['THE LEASH OF NINEFOLD SHAME', ['RELEASED when the binder is bested', 'in honest combat, or forswears', 'his familiar by name.'], '⛓'],
    grand: ['INTERRUPTING A GRAND SPELL', ['Words from the page.', 'The caster\'s own brew.', 'The caster\'s own staff. In that order.'], '☄']
};
const c7PageStill = k =>
{
    const [t, l, f] = C7PAGE[k];
    return c7Still([
        [(q, w, h) => c7DrawPage(q, w, h, t, l, f), 480, 640]
    ],
    {
        ms: 5200
    })
};

// ---------------------------------------------------------------- quest c: The Guest of Honor (the party)
async function c7PartyOpen(done)
{
    await c7Cine(async () =>
    {
        c4At(22.2);
        c7S().party = 1;
        c7Party(1);
        const [sx, sz] = C7STAGE, [dx, dz] = C7DANCE, sy = terrH(sx, sz) + .8;
        c4DanAt(C7GATE[0], C7GATE[1] + 2.4, PI);
        let a = 0;
        c4Follow((tp, tl, dt) =>
        {
            a += dt * .16;
            tp.set(dx + Math.cos(a) * 16, 7, dz + Math.sin(a) * 16);
            tl.set(dx, 1.4, dz)
        }, 0);
        big('WIZARDS & SLUTS', 2600);
        for (let i = 0; i < 3; i++)
        {
            c7Confetti(dx, 6, dz, 240, 6);
            await c4Wt(1.3)
        }
        c4Follow(null);
        const v = c7Vin(sx - 1.4, sz + .6, 0,
        {
            tag: 'c7po',
            y: sy
        });
        c4Shot([sx, 2.6, sz + 9], [sx, 2.4, sz], 0);
        await c4Wt(.4);
        c7Say(v, 'Brothers! It is 11:11!', 2.2);
        await c4Wt(2.2);
        // the grand entrance: fog, three bolts, the wizard
        for (let i = 0; i < 6; i++) c6Poof(sx - 3 + i * 1.2, sy + .4, sz + 1.6, 0xcab8e8);
        for (let i = 0; i < 3; i++)
        {
            c7Bolt(sx - 1 + i, sz + .4,
            {
                y1: sy
            });
            await c4Wt(.22)
        }
        c7Flash(260);
        c6Poof(sx + 1.2, sy + 1.2, sz + .6, 0xc9a4ff);
        c4Off('c7wiz');
        const w = c7Merlin(sx + 1.2, sz + .6, 0,
        {
            tag: 'c7wiz',
            y: sy
        });
        const d = c7Derek(sx + 2.6, sz - .2, 0, w);
        c4Roar(.15, 2.8);
        c4Shot([sx + .4, 2.4, sz + 5.6], [sx + 1.2, 2.3, sz + .6], 1.4);
        await c4Wt(1);
        await c7Lines([
            [v, 'Our guest of honor… MERLIN THE MAGNIFICENT!', 2.6],
            [w, 'Thank you! THANK you. Four hundred years. Four hundred years I waited for this.', 3.2], () =>
            {
                for (let i = 0; i < 5; i++) c7T(() => c4Firework(sx - 6 + i * 3, sy + 14, sz - 2, [0xc9a4ff, 0xff8ac0, 0xffd84a][i % 3]), i * 260)
            },
            [w, 'Now where are the WOMEN?', 2.4]
        ]);
        // straight into the crowd, straight to the girls
        await c4Fade(async () =>
        {
            w.pup.y = null;
            w.x = dx + 3;
            w.z = dz + 4;
            w.pup.tx = w.x;
            w.pup.tz = w.z;
            d.pup.y = null;
            d.x = dx + 4.4;
            d.z = dz + 3.2;
            d.pup.tx = d.x;
            d.pup.tz = d.z;
            const g1 = c4Pup('townies', dx + 4.6, dz + 5.4, -PI * .7,
            {
                tag: 'c7po',
                name: 'Kayla (ΚΚΓ)',
                title: 'Dressed as a witch',
                fem: true,
                lvl: 2,
                shirt: 0x1a1a1c,
                sleeve: 0x1a1a1c
            });
            c7Hat(g1.g, 0x1a1a1c);
            const g2 = c4Pup('townies', dx + 5.4, dz + 4.4, -PI * .6,
            {
                tag: 'c7po',
                name: 'Brooke (ΚΚΓ)',
                title: 'Dressed as a cat',
                fem: true,
                lvl: 2,
                shirt: 0xff8ac0,
                sleeve: 0xff8ac0
            });
            c7Ears(g2.g);
            c4Look(w, g1.x, g1.z);
            C7.po = {
                g1,
                g2
            };
            c4Shot([dx + 1.6, 1.9, dz + 6.8], [dx + 4, 1.5, dz + 4.6], 0)
        });
        const
        {
            g1,
            g2
        } = C7.po;
        await c7Lines([
            [w, 'Good evening, my lady. I am Merlin the Magnificent. You may know me from… history.'],
            [g1, 'Is that your real beard?', 2],
            [w, 'Everything about me is real. Especially the magic.', 2.4], () =>
            {
                c6Spark(g1.x, 1.5, g1.z, 0xff8ac0, 16);
                c6Poof(g1.x + .3, 1.4, g1.z, 0xffd0e8)
            },
            [g2, 'Okay. That was kind of cool.', 2.2],
            [w, 'Wait until you see what else I can do with this staff.', 2.8]
        ]);
        await c4Fade(async () =>
        {
            c4DanAt(C7GATE[0], C7GATE[1] + 1.6, PI);
            c4Shot([C7GATE[0] + 2.4, 2, C7GATE[1] + 4.6], [C7GATE[0], 1.6, C7GATE[1] - 6], 0)
        });
        await c7DanSay('(Getting in is easy. Vincent walking the whole party is the problem.)', 3.2)
    }, done,
    {
        after: () =>
        {
            c4Off('c7po');
            c4Off('c7wiz');
            if (C6.leash)
            {
                sc.remove(C6.leash.line);
                C6.leash = null
            }
        }
    })
}

function c7TerrCast(at, name)
{
    c4Off('c7gaw');
    const [x, z] = c7Free(...at), fr = c7Terrarium(name || 'c7tr2', x, z, 0, null);
    C7.terr = {
        x,
        z,
        name: name || 'c7tr2'
    };
    const br = [0, 1, 2].map(i =>
    {
        const a = PI * .6 + i * .5,
            [bx, bz] = c7Free(x + Math.cos(a) * 1.8, z + Math.sin(a) * 1.8);
        const n = c6Bro(bx, bz, Math.atan2(x - bx, z - bz),
        {
            tag: 'c7gaw',
            name: pick(MN) + ' (ΔΓΡ)'
        });
        if (i === 1) c7Hat(n.g, 0x1b2e57);
        return n
    });
    C7.gaw = br;
    return fr
}
async function c7FrogShow(done)
{
    await c7Cine(async () =>
    {
        const T = C7.terr,
            fr = C4.cast['Grant Ashby'],
            br = C7.gaw || [];
        c4DanAt(T.x + 2.6, T.z + 2.4, -PI * .75);
        c4Shot([T.x + 3.4, 1.8, T.z + 3.6], [T.x, 1.1, T.z], 0);
        await c4Wt(.4);
        await c7Lines([
            [br[0], 'Look at his little SHIRT!', 2],
            [br[1], 'President Ribbit! Speech! SPEECH!', 2.4],
            [fr, 'I will END every single one of you.', 2.6],
            [br[2], '…Did the frog just say something?', 2.4],
            [br[0], 'Dude. You are SO drunk.', 2.2],
            [DANNY, '(Not now, Grant. Not yet.)', 2.4],
            [fr, '…Ribbit.', 1.8]
        ])
    }, done)
}
// the wizard's tricks, one per checklist item
function c7Trick(k)
{
    const
    {
        w
    } = c7WD(C7WPATH[0]);
    const at = {
        q7c1: [C7BAR[0] + 1.6, C7BAR[1] - 1.6],
        q7c2: [59.5, 27.6],
        q7c3: [C7DANCE[0] + 3, C7DANCE[1] + 4],
        q7c4: [63.5, 38.5]
    } [k];
    c7Blink2(w, at[0], at[1]);
    if (k === 'q7c1')
    {
        c7Say(w, 'Behold! A BOTTOMLESS keg!', 2.6);
        let t = 0;
        c5Anim(dt =>
        {
            t += dt;
            if (rnd() < dt * 14) c6Spark(C7BAR[0] + .4, terrH(C7BAR[0], C7BAR[1]) + 1, C7BAR[1] - .9, 0xb04aff, 4);
            return t > 3
        })
    }
    if (k === 'q7c2')
    {
        c7Say(w, 'Up, little table! UP!', 2.4);
        const g = c4Group('c7bp', 1, G =>
        {
            c4M(bgeo(2.4, .06, 1.2), mt(0x2a5aa8, .6), 0, .76, 0, G);
            for (const sx of [-1.1, 1.1])
                for (const sz of [-.5, .5]) c4M(bgeo(.06, .76, .06), 0x222222, sx, .38, sz, G);
            for (let i = 0; i < 6; i++) c4M(GC.c7cup || (GC.c7cup = new THREE.CylinderGeometry(.045, .035, .12, 8)), mt(0xc8202e, .5), -1 + (i % 3) * .1, .85, -.1 + Math.floor(i / 3) * .12, G)
        });
        g.position.set(59, terrH(59, 26), 26);
        let t = 0;
        c5Anim(dt =>
        {
            t += dt;
            g.position.y = terrH(59, 26) + Math.sin(Math.min(t, 4) / 4 * PI) * 2.6;
            g.rotation.y += dt * 2;
            if (t > 4)
            {
                g.position.y = terrH(59, 26);
                g.rotation.y = 0;
                return 1
            }
        })
    }
    if (k === 'q7c3')
    {
        c7Say(w, 'For the LADIES!', 2.2);
        for (let i = 0; i < 5; i++) c7T(() =>
        {
            c6Beam(c6Orb(w), [w.x + (i - 2) * 2, 16, w.z - 4], 0xffd84a, .4);
            c4Firework(w.x + (i - 2) * 2, 16, w.z - 4, [0xc9a4ff, 0xff8ac0, 0xffd84a, 0x7ad8ff, 0xffffff][i])
        }, i * 300)
    }
    if (k === 'q7c4')
    {
        c7Say(w, 'Nice hat. Better as a DOVE.', 2.4);
        const [x, z] = at;
        c6Poof(x + 1, 1.8, z, 0xffffff);
        const dove = c4M(new THREE.SphereGeometry(.14, 8, 6), mt(0xf6f6f2, .6), x + 1, 1.8, z);
        dove.scale.set(1, .7, 1.6);
        let t = 0;
        c5Anim(dt =>
        {
            t += dt;
            dove.position.y += dt * 3;
            dove.position.x += dt * 1.5;
            dove.rotation.z = Math.sin(t * 20) * .4;
            if (t > 3)
            {
                sc.remove(dove);
                return 1
            }
        })
    }
}

function c7Blink2(w, x, z)
{
    if (!c4Live(w)) return;
    if (Math.hypot(w.x - x, w.z - z) < 1.5) return;
    c6Poof(w.x, 1.2, w.z, 0xc9a4ff);
    w.x = x;
    w.z = z;
    w.pup.tx = x;
    w.pup.tz = z;
    c6Poof(x, 1.2, z, 0xc9a4ff);
    const d = C7.d;
    if (c4Live(d))
    {
        d.x = x + 1.3;
        d.z = z - 1;
        d.pup.tx = d.x;
        d.pup.tz = d.z
    }
}
const C7TRICK = [
    ['q7c1', 'Watch him turn a keg into a fountain', 'The keg is now a fountain. Of what, nobody knows. It\'s purple. It glows. Brothers are drinking it anyway.'],
    ['q7c2', 'Watch him levitate the beer pong table', 'The table floats up, does a slow spin over the lawn, and comes back down. Not one cup falls over. Everybody screams.'],
    ['q7c3', 'Watch the fireworks from his staff', 'He points the staff at the sky and it bursts into fireworks in ΔΓΡ navy and gold. Then purple. Then a color that doesn\'t have a name.'],
    ['q7c4', 'Watch him turn a brother\'s hat into a dove', 'A ΔΓΡ brother\'s wizard hat turns into a white dove and flies away. The brother claps. He doesn\'t seem to realize it was his hat.']
];

function c7StaffProp(on)
{
    if (!on)
    {
        c4Group('c7staffP', 0);
        return
    }
    c4Group('c7staffP', 1, g =>
    {
        const [sx, sz] = C7STAGE, y = terrH(sx, sz) + .8;
        const st = c4M(GC.c6staff || (GC.c6staff = new THREE.CylinderGeometry(.03, .035, 1.7, 6)), mt(0x5a3a22, .8), sx + 1.6, y + .85, sz + 1.9, g);
        st.rotation.z = .25;
        const o = c4M(GC.c6orb || (GC.c6orb = new THREE.SphereGeometry(.09, 12, 8)), bm(0xc9a4ff), sx + 1.6 - .22, y + 1.67, sz + 1.9, g);
        C7.sp = o
    })
}

// ---------------------------------------------------------------- quest d: A Frog Among Men
async function c7FrogMock(done)
{
    await c7Cine(async () =>
    {
        const T = C7.terr ||
        {
            x: C7TERR[0],
            z: C7TERR[1]
        };
        let fr = C4.cast['Grant Ashby'];
        if (!c4Live(fr)) fr = c7TerrCast(C7TERR);
        const v = c7Vin(...c7Free(T.x + 1.2, T.z + 1.4), PI * 1.2,
        {
            tag: 'c7fm'
        });
        c4DanAt(...c7Free(T.x - 2.8, T.z + 3), PI * .8);
        c4Shot([T.x - .8, 1.8, T.z + 3.8], [T.x, 1.1, T.z], 0);
        await c4Wt(.4);
        await c7Lines([
            [v, 'Look at him. So serious. Like a little president.'], () =>
            {
                for (const b of C7.gaw || [])
                    if (c4Live(b)) c7Bub(b, pick(['HAHAHA', 'Hail to the chief!', 'President Ribbit!']), 2)
            },
            2, [fr, 'Vincent. When I get out of here, I am going to—', 2.6], () =>
            {
                c4To(v, T.x + .5, T.z + .6, 2)
            },
            [v, 'Ribbit ribbit, buddy.', 2.2],
            [v, 'Bring him to the bar. Shots with the president!', 2.6]
        ]);
        c4Shot([T.x - 2.4, 1.7, T.z + 3.6], [T.x - 2.8, 1.6, T.z + 3], 1.2);
        await c4Wt(.4);
        await c7Lines([
            [fr, 'DANNY. Reverse this. NOW.', 2.4],
            [DANNY, '(Working on it.)', 2]
        ])
    }, done,
    {
        after: () =>
        {
            c4Off('c7fm');
            const [x, z] = [C7BAR[0] + 2.6, C7BAR[1] - 1.8];
            c7TerrCast([x, z], 'c7tr3');
            c4Group('c7tr2', 0)
        }
    })
}

function c7FrogSpk()
{
    const f = PM.userData.c7frog;
    if (!f) return null;
    return C7.fs || (C7.fs = {
        name: 'Grant Ashby',
        title: 'currently a frog',
        g: f,
        c7by: .62,
        c7bs: .85,
        c7keep: 1
    })
}

function c7GSay(t, d = 2.8)
{
    const s = c7FrogSpk();
    if (!s) return;
    if (s.g !== PM.userData.c7frog) s.g = PM.userData.c7frog;
    if (s.c7b && s.c7b.parent !== s.g) s.c7b = null;
    c7Say(s, t, d)
}

// ---------------------------------------------------------------- quest e: The Leashed President
async function c7SummonCine(done)
{
    await c7Cine(async () =>
    {
        const
        {
            w,
            d
        } = c7WD([72, 30]);
        C7.dFollow = 0;
        c7Blink2(w, 72, 30);
        const g1 = c4Pup('townies', ...c7Free(73.6, 31.6), -PI * .7,
        {
            tag: 'c7sm',
            name: 'Sierra (ΚΚΓ)',
            title: 'Dressed as an angel',
            fem: true,
            lvl: 2,
            shirt: 0xf2f2ee,
            sleeve: 0xf2f2ee
        });
        c7Halo(g1.g);
        c4Look(w, g1.x, g1.z);
        c4To(d, 67.5, 33, 3);
        c4DanAt(...c7Free(66, 36.4), PI * .7);
        c4Shot([66.4, 1.9, 37.2], [71, 1.4, 31], 0);
        await c4Wt(.8);
        await c7Lines([
            [w, 'Have you met my personal assistant? DEREK! Heel!', 2.6], () =>
            {
                c6Beam(c6Orb(w), [d.x, 1.4, d.z], 0xc9a4ff, .6);
                d.pup.v = 12;
                c4To(d, w.x + .8, w.z - .7, 12);
                let t = 0;
                c5Anim(dt =>
                {
                    t += dt;
                    if (rnd() < dt * 20 && c4Live(d)) c6Spark(d.x, 1.3, d.z, 0xc9a4ff, 3);
                    return t > .9
                })
            },
            1, [d, 'MMMMPH!', 1.8],
            [w, 'He\'s shy.', 1.6],
            [g1, 'Is he… okay?', 1.8],
            [w, 'He has never been better. Look at that posture.', 2.6]
        ]);
        C7.dFollow = 1;
        C7.girl = g1
    }, done,
    {
        after: () =>
        {}
    })
}
async function c7DerekTalk(done)
{
    await c7Cine(async () =>
    {
        const [tx, tz] = C7TENT, x = tx - 3.4, z = tz - 1.6;
        const d = C7.d && c4Live(C7.d) ? C7.d : c7WD([72, 30]).d;
        C7.dFollow = 0;
        d.x = x;
        d.z = z;
        d.pup.tx = x;
        d.pup.tz = z;
        c4DanAt(x + 1.3, z + .6, -PI * .6);
        c4Look(d, P.x, P.z);
        if (C6.leash) C6.leash.line.visible = false;
        c4Shot([x + 2.6, 1.7, z + 1.6], [x, 1.6, z], 0);
        await c4Wt(.6);
        nvSign('', 'Behind the VIP tent');
        await c4Wt(3);
        await c7Lines([
            [d, 'Danny. DANNY. Do you know what he makes me do? I hold his HAT. I carry his little purse of newt eyes.'],
            [d, 'When the staff\'s out of his hand I can talk. Ten seconds, maybe. So listen.'],
            [d, 'Beat him. In a fair fight. That\'s the release, it\'s in the book. Beat him and I\'m free.'],
            [d, 'And then I\'m going to kill Vincent.'],
            [DANNY, 'Nobody\'s killing anybody.', 2.2],
            [d, 'Fine. I\'m going to be VERY mean to Vincent.']
        ]);
        c7Say(C7.w || d, 'FAMILIAR!', 1.6);
        await c4Wt(.6);
        if (C6.leash) C6.leash.line.visible = true;
        d.pup.v = 11;
        c4To(d, 70, 30, 11);
        c6Spark(d.x, 1.4, d.z, 0xc9a4ff, 14);
        c7Say(d, 'MMMPH—', 1.4);
        await c4Wt(1.6)
    }, done,
    {
        after: () =>
        {
            C7.dFollow = 1;
            if (C6.leash) C6.leash.line.visible = true
        }
    })
}

// ---------------------------------------------------------------- quest f: The Wizard's Night Out, and the vortex
function c7NightTrick(k)
{
    const
    {
        w
    } = c7WD(C7WPATH[0]);
    if (k === 'q7f1')
    {
        c7Blink2(w, C7BAR[0] + .6, C7BAR[1] + 1.4);
        const br = [0, 1, 2].map(i => c6Bro(...c7Free(C7BAR[0] - .8 + i * .9, C7BAR[1] + 2.6), PI,
        {
            tag: 'c7nt'
        }));
        br.forEach((b, i) => c7T(() =>
        {
            if (c4Live(b)) c7Bub(b, 'CHUG! CHUG! CHUG!', 1.8)
        }, i * 300));
        c7T(() =>
        {
            if (c4Live(w))
            {
                c7Say(w, 'FOUR! HUNDRED! YEARS!', 2.4);
                w.pup.y = (terrH(w.x, w.z)) + 1.2;
                c6Spark(w.x, 2.6, w.z, 0xb04aff, 20)
            }
        }, 1600);
        c7T(() =>
        {
            if (c4Live(w)) w.pup.y = null
        }, 4200);
        c7T(() => c4Off('c7nt'), 7000)
    }
    if (k === 'q7f2')
    {
        c7Blink2(w, C7DANCE[0], C7DANCE[1]);
        const b = c6Bro(...c7Free(C7DANCE[0] + 1.6, C7DANCE[1]), -PI / 2,
        {
            tag: 'c7nt',
            name: 'Tank Hale'
        });
        b.pup.st = 'wave';
        c7Bub(b, 'DANCE-OFF! Me versus the old guy!', 2.4);
        c7T(() =>
        {
            if (!c4Live(w)) return;
            c7Say(w, 'Old? OLD?', 1.6);
            for (let i = 0; i < 12; i++)
            {
                const a = i / 12 * TAU;
                c7T(() => c6Spark(w.x + Math.cos(a) * 2.4, .6, w.z + Math.sin(a) * 2.4, i % 2 ? 0xff8ac0 : 0xb07aff, 6), i * 90)
            }
            w.pup.dy = .3
        }, 1800);
        c7T(() =>
        {
            if (c4Live(w)) w.pup.dy = 0;
            if (c4Live(b)) c7Bub(b, '…I yield.', 2)
        }, 3600);
        c7T(() => c4Off('c7nt'), 7000)
    }
    if (k === 'q7f3')
    {
        const [sx, sz] = C7STAGE;
        c7Blink2(w, sx, sz + 1.4);
        c7T(() =>
        {
            if (c4Live(w)) c7Say(w, '♪ I have waited… FOUR HUNDRED YEARS… for a night like THIS ♪', 3.4)
        }, 600);
        c7T(() => c7Confetti(sx, 6, sz + 2, 200, 5), 1200)
    }
}
const C7NIGHT = [
    ['q7f1', 'Watch him do the thing with the funnel', 'He does the funnel. Then he does it again, upside down, floating a foot off the ground. The brothers carry him around on their shoulders for a lap.'],
    ['q7f2', 'Watch the dance-off', 'Tank challenges him to a dance-off. The wizard answers with a ring of light and a move from the Renaissance. Tank yields. Nobody has ever seen Tank yield.'],
    ['q7f3', 'Watch him serenade the crowd from the stage', 'He grabs the DJ\'s microphone and sings a ballad about waiting four hundred years for a party. It\'s in Old English. Three girls cry.']
];
async function c7VortexCine(done)
{
    await c7Cine(async () =>
    {
        const
        {
            w,
            d
        } = c7WD([C7TENT[0] + 2.4, C7TENT[1] + .4]);
        C7.dFollow = 0;
        const [tx, tz] = C7TENT;
        c7Blink2(w, tx + 2.6, tz + 1.2);
        c4DanAt(tx + .4, tz + 2.6, PI * .4);
        c4Look(w, P.x, P.z);
        c4Shot([tx + 4.6, 2.1, tz + 4.2], [tx + 1.6, 1.6, tz + 1.6], 0);
        await c4Wt(.6);
        await c7Lines([
            [w, 'Where… is… my… STAFF?', 2.6], () =>
            {
                noise(.6, .18, 180)
            },
            async () =>
                {
                    nvDark(.35, .25);
                    c4Shot([tx - 6, 2.6, tz + 7], [tx + 1, 1.6, tz + 1], .5);
                    await c4Wt(1.6);
                    nvDark(0, .6);
                    c4Shot([tx + 4.6, 2.1, tz + 4.2], [tx + 1.6, 1.6, tz + 1.6], .6)
                },
                [w, 'You. Little wizard with the fake beard.', 2.4], () =>
                {
                    c7Costume(0);
                    c6Poof(P.x, 2, P.z, 0xdcdcdc)
                },
                [w, 'The pledge from the woods. With MY staff. And my FROG.', 2.8]
        ]);
        const v = c7Vin(...c7Free(tx + 5.4, tz + 4.4), -PI * .75,
        {
            tag: 'c7vx'
        });
        await c7Lines([
            [v, 'Danny?! Somebody get him OUT of here!', 2.4],
            [w, 'No, no, no. Nobody leaves. Luckily, I always carry a SPARE.', 3]
        ]);
        c6Poof(w.x + .4, 1.5, w.z, 0xc9a4ff);
        c7Staff(w);
        // the sky opens: a funnel over Greek Row, lightning, the whole party lifting off the ground
        const [sx, sz] = C7STAGE, [dx, dz] = C7DANCE;
        const fun = c4Group('c7fun', 1, g =>
        {
            const m = new THREE.Mesh(new THREE.CylinderGeometry(30, 4, 26, 40, 1, true), new THREE.MeshBasicMaterial(
            {
                map: C7.nx && C7.nx.swTex,
                color: 0xc9a4ff,
                transparent: true,
                opacity: .6,
                side: THREE.DoubleSide,
                depthWrite: false,
                blending: THREE.AdditiveBlending
            }));
            m.position.set(dx, 34, dz);
            g.add(m);
            C7.fun = m
        });
        c4Shot([dx + 18, 4, dz + 22], [dx, 12, dz], 0);
        c7Say(w, 'If we are going to do this, we are doing it PROPERLY.', 3);
        let t = 0;
        c5Anim(dt =>
        {
            t += dt;
            if (C7.fun)
            {
                C7.fun.rotation.y += dt * (1 + t);
                C7.fun.position.y = 34 - Math.min(t, 3) * 4
            }
            for (const C of C7.crowds)
                if (!C.nx) C.data.forEach(q =>
                {
                    q.y += dt * Math.min(t, 4) * .9;
                    q.a += dt * 2
                });
            for (const n of C7.dancers)
                if (c4Live(n) && n.pup)
                {
                    n.pup.y = (n.pup.y || terrH(n.x, n.z)) + dt * Math.min(t, 4) * .9;
                    n.pup.lean = Math.sin(t * 3) * .4
                } return t > 5
        });
        for (let i = 0; i < 8; i++)
        {
            const a = rnd() * TAU;
            c7Bolt(dx + Math.cos(a) * (6 + rnd() * 12), dz + Math.sin(a) * (6 + rnd() * 12),
            {
                y0: 30
            });
            await c4Wt(.35)
        }
        c4Roar(.14, 2.4);
        await c4Wt(1.4);
        c7Flash(700);
        await c4Wt(.4);
        // the Nexus
        await c4Fade(async () =>
        {
            c4Off('c7vx');
            c4Group('c7fun', 0);
            C7.fun = null;
            c7S().partyDone = 1;
            c7Party(0);
            c4Off('c7wiz');
            if (C6.leash)
            {
                sc.remove(C6.leash.line);
                C6.leash = null
            }
            goIn('c7nexus', 30, 46);
            c7NexusCrowd(1);
            const I = INT.c7nexus;
            c4DanAt(I.x0 + 30, I.z0 + 44, PI);
            const w2 = c7Merlin(I.x0 + 30, I.z0 + 24, 0,
            {
                tag: 'c7wiz',
                int: 'c7nexus'
            });
            C7.w2 = w2;
            c4Shot([I.x0 + 30, 3, I.z0 + 50], [I.x0 + 30, 3, I.z0 + 30], 0)
        });
        const I = INT.c7nexus,
            R = C7.nx;
        big('THE NEXUS', 2400);
        let b = 0;
        c4Follow((tp, tl, dt) =>
        {
            b += dt * .18;
            tp.set(R.cx + Math.sin(b) * 26, 6 + b * 2, R.cz + Math.cos(b) * 26);
            tl.set(R.cx, 4, R.cz)
        }, 0);
        await c4Wt(4.2);
        c4Follow(null);
        c4Shot([I.x0 + 31.6, 2, I.z0 + 40], [I.x0 + 30, 2.4, I.z0 + 24], 1.2);
        await c7Lines([
            [C7.w2, 'Welcome to my realm. Your friends are fine. Mostly. They\'re very… suspended.'],
            [DANNY, 'Give them back. Grant. Derek. All of it.', 2.6],
            [C7.w2, 'MAKE me, pledge.']
        ])
    }, done,
    {
        after: () =>
        {
            c4Off('c7wiz');
            C7.w2 = null
        }
    })
}

// ---------------------------------------------------------------- quest g: after the duel
async function c7DuelEnd(done)
{
    await c7Cine(async () =>
    {
        const I = INT.c7nexus,
            cx = I.x0 + 30,
            cz = I.z0 + 30;
        c7BossEnd();
        c4Off('c7boss');
        const w = c7Merlin(cx, cz - 2, 0,
        {
            tag: 'c7wiz',
            int: 'c7nexus',
            st: 'sit'
        });
        w.pup.st = 'sit';
        c4DanAt(cx, cz + 1.6, PI);
        c4Shot([cx + 3, 1.7, cz + 3.2], [cx, 1.1, cz - 2], 0);
        await c4Wt(.6);
        await c7Lines([
            [w, 'Fine! FINE. Uncle. Mercy. Whatever you children say now.'],
            [DANNY, 'Reverse it. Grant first.', 2.2],
            [w, 'Caster only, staff in hand. Yes, yes, I wrote the book.', 2.8]
        ]);
        // the staff back in his hand, the frog on the floor, a drop of his own punch
        c7S().punchUsed = 1;
        c7StaffOnP(0);
        c7Staff(w);
        w.pup.st = '';
        const ff = PM.userData.c7frog;
        c7FrogOnP(0);
        const fr = c6Frog(cx - 1.2, cz - .4, 0, .02);
        fr.int = 'c7nexus';
        c7FrogShirt(fr.frogM);
        fr.c7by = 1.05;
        fr.c7bs = .85;
        c4Shot([cx - 2.6, 1.4, cz + 2], [cx - 1.2, .6, cz - .4], 1.2);
        await c4Wt(1);
        c7Say(fr, 'Do it before I change my mind about letting you live.', 2.6);
        await c4Wt(2.4);
        c6Beam(c6Orb(w), [fr.x, .6, fr.z], 0x7fe07a, .8);
        await c4Wt(.6);
        c6Poof(fr.x, 1, fr.z, 0xb4e0a0);
        c6Spark(fr.x, 1, fr.z, 0x7fe07a, 30);
        c7Flash(240, '#d8ffd0');
        despawn(fr);
        const g = c4Dup('grant', cx - 1.2, cz - .4, 0, Object.assign(
        {
            tag: 'c7end',
            pup: 1,
            int: 'c7nexus'
        }, DG));
        C7.g = g;
        c4Shot([cx - 2.6, 1.7, cz + 2], [cx - 1.2, 1.5, cz - .4], 1.2);
        await c4Wt(.8);
        await c7Lines([
            [g, 'I can feel my FINGERS.', 2.2],
            [g, 'Danny. I can feel my FINGERS.', 2.4]
        ]);
        // Derek: the leash comes apart bead by bead, the mask falls off
        const d = c5Pres('Derek Vance', cx + 1.6, cz - .6, -PI / 4,
        {
            tag: 'c7end',
            pup: 1,
            int: 'c7nexus',
            shirt: SKIN[3] || 0x8a5a3a,
            sleeve: SKIN[3] || 0x8a5a3a,
            pants: 0x121214,
            title: 'Released'
        });
        c4Shot([cx + 3.4, 1.7, cz + 2.4], [cx + 1.6, 1.5, cz - .6], 1.2);
        await c4Wt(.6);
        await c7Lines([
            [w, 'And YOU, familiar. Derek Vance, I release you. Bested fair and square. Embarrassing for everyone.', 3.2]
        ]);
        for (let i = 0; i < 10; i++)
        {
            c6Spark(cx + 1.6 - i * .12, 1.4 + i * .04, cz - .6, 0xc9a4ff, 4);
            await c4Wt(.06)
        }
        c6Poof(d.x, 1.8, d.z, 0x2a2a2e);
        await c7Lines([
            [d, 'I\'m going to need a shirt. And a lawyer. And a shirt.', 2.8],
            [w, 'There. I fulfilled my agreement with Vincent Cross. One party, as promised. Ten out of ten, by the way.'],
            [w, 'I owe your little brotherhood NOTHING further.'],
            [DANNY, 'What about Silas?', 2],
            [w, 'Some spells don\'t come back, pledge. That one was… very pure.', 3],
            () =>
            {
                const sc_ = c4M(bgeo(.24, .32, .02), mt(0xf2ead6, .6), w.x, 1.6, w.z);
                let t = 0;
                c5Anim(dt =>
                {
                    t += dt;
                    const k = Math.min(1, t / .9);
                    sc_.position.set(w.x + (P.x - w.x) * k, 1.6 + Math.sin(k * PI) * 1.2, w.z + (P.z - w.z) * k);
                    sc_.rotation.y += dt * 8;
                    if (t > 1)
                    {
                        sc.remove(sc_);
                        return 1
                    }
                })
            },
            1,
            [w, 'Here. Your sophomore\'s contract, with his signature. Signed in ink. I have no further use for it.', 3.2],
            [w, 'Now. Everybody OUT of my realm.', 2.4]
        ]);
        c7S().contract = 1;
        c7S().grantBack = 1;
        c7Flash(600);
        await c4Wt(.3)
    }, done,
    {
        after: () =>
        {
            c4Off('c7end');
            c4Off('c7wiz');
            c7NexusCrowd(0);
            goOut(C7GATE[0], C7GATE[1] - 2);
            c4At(6.2);
            c7S().partyDone = 1;
            c7Party(0);
            toast('Dawn on Greek Row. Confetti everywhere. Nobody remembers how they got home.', 4200)
        }
    })
}

// ---------------------------------------------------------------- quest h: The Fall of Vincent
function c7Gather(on)
{
    if (!on)
    {
        c4Off('c7gt');
        c6Crowd(0);
        c6Stage(0);
        c4Group('c7scr', 0);
        return
    }
    const [cx, cz] = C6RAM, y = terrH(cx, cz - 4) + .4;
    c6Stage(1);
    if (!C6.crowds.length) c6Crowd(1, c6Rows(cx, cz + 2, PI, 11, 5), 'c7gt', [0x1b2e57, 0x1b2e57, 0x24386a, 0xe2b64c]);
    if (!c4Live(C4.cast['Vincent Cross'])) c7Vin(cx, cz - 4, 0,
    {
        tag: 'c7gt',
        y
    });
    const fr = [0, 1, 2, 3, 4].map(i =>
    {
        const n = C4.cast['c7front' + i];
        if (c4Live(n)) return n;
        const [x, z] = c7Free(cx - 3 + i * 1.5, cz + .6);
        const b = c6Bro(x, z, PI,
        {
            tag: 'c7gt',
            name: ['Tank Hale', 'Cody Vance', 'Mason Pratt', 'Owen Park', 'Eli Strand'][i]
        });
        C4.cast['c7front' + i] = b;
        return b
    });
    C7.front = fr;
    c4Group('c7scr', 1, g =>
    {
        const x = cx + 4.6,
            z = cz - 4.4,
            yy = terrH(x, z);
        const sc_ = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.3), new THREE.MeshBasicMaterial(
        {
            color: 0xffffff
        }));
        sc_.position.set(x, yy + 2.6, z);
        sc_.rotation.y = -.35;
        g.add(sc_);
        C7.scr = sc_;
        for (const k of [-1.7, 1.7]) c4M(bgeo(.08, 3.8, .08), 0x222222, x + k * Math.cos(.35), yy + 1.9, z + k * Math.sin(.35), g)
    })
}

function c7ScreenShow(draw)
{
    if (!C7.scr) return;
    const t = ctex(720, 460, draw);
    if (C7.scr.material.map) C7.scr.material.map.dispose();
    C7.scr.material.map = t;
    C7.scr.material.needsUpdate = true
}
const C7EV = {
    contract: (q, w, h) =>
    {
        q.fillStyle = '#efe2c4';
        q.fillRect(0, 0, w, h);
        q.fillStyle = '#3a2a1a';
        q.textAlign = 'center';
        q.font = '700 34px serif';
        q.fillText('AGREEMENT', w / 2, 60);
        q.font = 'italic 24px serif';
        ['Payment upon delivery: ONE (1) invitation', 'to the biggest party of the year.', 'In exchange: THE THREE. Signed in ink.', 'No plus-ones.'].forEach((l, i) => q.fillText(l, w / 2, 120 + i * 40));
        q.font = 'italic 34px cursive';
        q.fillStyle = '#1b2e57';
        q.fillText('Vincent Cross', w * .32, h - 60);
        q.fillStyle = '#5b2a86';
        q.beginPath();
        q.arc(w * .75, h - 80, 44, 0, TAU);
        q.fill();
        q.fillStyle = '#e2b64c';
        q.font = '700 26px serif';
        q.fillText('M', w * .75, h - 70)
    },
    chant: (q, w, h) =>
    {
        q.fillStyle = '#1b2e57';
        q.fillRect(0, 0, w, h);
        q.fillStyle = '#e2b64c';
        q.textAlign = 'center';
        q.font = '800 30px Archivo,Arial';
        for (let i = 0; i < 7; i++) q.fillText(i % 2 ? '"THEY FORGOT WHO THIS BROTHERHOOD BELONGS TO"' : '"NO ONE ABOVE US"', w / 2, 52 + i * 58);
        q.fillStyle = 'rgba(176,122,255,.9)';
        q.font = '700 20px Archivo,Arial';
        q.fillText('200 brothers. Same words. Same second.', w / 2, h - 14)
    },
    polaroid: (q, w, h) =>
    {
        q.fillStyle = '#2a2418';
        q.fillRect(0, 0, w, h);
        ['GRANT', 'DEREK', 'SILAS'].forEach((n, i) =>
        {
            const x = 40 + i * 225;
            q.fillStyle = '#f2ead6';
            q.fillRect(x, 60, 190, 250);
            q.fillStyle = '#8a8070';
            q.fillRect(x + 15, 75, 160, 170);
            q.fillStyle = '#d8c0a0';
            q.beginPath();
            q.arc(x + 95, 150, 42, 0, TAU);
            q.fill();
            q.strokeStyle = '#b07aff';
            q.lineWidth = 7;
            q.beginPath();
            q.arc(x + 95, 150, 58, 0, TAU);
            q.stroke();
            q.fillStyle = '#3a2a1a';
            q.font = '700 24px Archivo,Arial';
            q.textAlign = 'center';
            q.fillText(n, x + 95, 290)
        });
        q.fillStyle = '#e2b64c';
        q.font = '700 22px Archivo,Arial';
        q.fillText('from under Vincent Cross\'s bed', w / 2, h - 40)
    },
    trans: (q, w, h) =>
    {
        c7DrawFrogPic(q, w / 2, h);
        q.save();
        q.translate(w / 2, 0);
        c7DrawLeashPic(q, w / 2, h);
        q.restore()
    },
    silas: (q, w, h) =>
    {
        q.fillStyle = '#1a1a1c';
        q.fillRect(0, 0, w, h);
        q.fillStyle = 'rgba(232,244,255,.35)';
        q.fillRect(w / 2 - 70, 120, 140, 200);
        q.fillStyle = '#f6f6f2';
        q.fillRect(w / 2 - 64, 220, 128, 96);
        q.fillStyle = '#9a8a6a';
        q.fillRect(w / 2 - 76, 104, 152, 24);
        q.fillStyle = '#f2ead6';
        q.fillRect(w / 2 - 60, 250, 120, 30);
        q.fillStyle = '#1d1a16';
        q.font = '700 18px Archivo,Arial';
        q.textAlign = 'center';
        q.fillText('SILAS (PROBABLY)', w / 2, 271);
        q.fillStyle = '#e2b64c';
        q.font = '700 26px Archivo,Arial';
        q.fillText('SILAS OKORO · ΓΓΗ PRESIDENT', w / 2, 60);
        q.font = '600 20px Archivo,Arial';
        q.fillStyle = '#d8d0c0';
        q.fillText('He answered Vincent\'s text. He went to the woods. This is what came back.', w / 2, h - 30)
    }
};
const C7CASE = [
    ['q7h1', 'Present the evidence of Vincent\'s deal with the wizard', 'contract', [
        [DANNY, 'This is a contract. Vincent signed it. In ink. A party, in exchange for "the three."', 3.2],
        ['c', 0, '"The three"?', 1.8],
        ['c', 1, 'He means the presidents…', 2]
    ]],
    ['q7h2', 'Explain how the wizard manipulated the uprising', 'chant', [
        [DANNY, 'Every protest. Every chant. Two hundred of you said the same sentence in the same second. That wasn\'t you. That was a spell.', 3.6],
        ['c', 3, 'I DID say that. I don\'t know why I said that.', 2.6]
    ]],
    ['q7h3', 'Reveal that Vincent engineered the downfall of the three presidents', 'polaroid', [
        [DANNY, 'He kept their pictures under his bed. Circled in purple. He planned every step of it before any of you knew his name.', 3.6],
        ['c', 2, 'Nobody remembers bidding him. NOBODY.', 2.4]
    ]],
    ['q7h4', 'Expose the magical transformations of Grant and Derek', 'trans', [
        ['g', 'He turned me into a frog. I lived in a fish tank. You fed me CRICKETS, Tank.', 3.2],
        ['c', 0, '…I thought you liked the crickets.', 2.2],
        ['d', 'And me he put on a leash and handed to a wizard. Look at my neck.', 3]
    ]],
    ['q7h5', 'Explain what happened to the ΓΓΗ president', 'silas', [
        [DANNY, 'Silas Okoro answered a text from Vincent. He went to the woods. He didn\'t come back. Not as Silas.', 3.4],
        ['c', 2, 'He\'s in a jar on our porch, man. A JAR.', 2.6],
        [null, '', 3]
    ]]
];
async function c7CaseScene(k, fin)
{
    const r = C7CASE.find(r => r[0] === k);
    if (!r)
    {
        fin();
        return
    }
    await c7Cine(async () =>
    {
        const [cx, cz] = C6RAM;
        c7ScreenShow(C7EV[r[2]]);
        c4DanAt(cx, cz - 1.6, 0);
        c4Shot([cx - 3.2, 2.3, cz + 3.6], [cx + 2.2, 2.2, cz - 4], 0);
        await c4Wt(.6);
        for (const [s, a, b, c] of r[3])
        {
            if (s === DANNY)
            {
                await c7DanSay(a, b);
                continue
            }
            if (s === null)
            {
                c1Sub('', a);
                await c4Wt(b);
                c1Sub(null);
                continue
            }
            const n = s === 'c' ? C7.front && C7.front[a] : s === 'g' ? C4.cast['Grant Ashby'] : C4.cast['Derek Vance'];
            const t = s === 'c' ? b : a,
                d = s === 'c' ? c : b;
            if (c4Live(n))
            {
                c7Say(n, t, d);
                await c4Wt(d)
            }
        }
        c4Roar(.05, 1.2)
    }, () => fin())
}
async function c7Interrupt(done)
{
    await c7Cine(async () =>
    {
        c7Gather(1);
        const [cx, cz] = C6RAM, v = C4.cast['Vincent Cross'];
        const g = C7.esc && C7.esc.fol[0] || C4.cast['Grant Ashby'],
            d = C7.esc && C7.esc.fol[1] || C4.cast['Derek Vance'];
        c4DanAt(cx - 1, cz + 6.4, PI);
        if (c4Live(g))
        {
            g.x = cx - 2.2;
            g.z = cz + 6.8;
            g.pup.tx = g.x;
            g.pup.tz = g.z
        }
        if (c4Live(d))
        {
            d.x = cx + .4;
            d.z = cz + 7;
            d.pup.tx = d.x;
            d.pup.tz = d.z
        }
        c4Shot([cx + 3, 2.4, cz + 3], [cx, 2.2, cz - 4], 0);
        await c7Lines([
            [v, '…and that is why Delta Gamma Rho needs ONE leader. Not three. Not a committee. One voice that—', 3.6]
        ]);
        c4Shot([cx + 1.6, 2, cz + 1], [cx - 1, 1.5, cz + 6.6], 1.2);
        await c4Wt(1);
        c4Roar(.08, 1.6);
        await c4Wt(2.8);
        c1Sub(null);
        c4Shot([cx + 2.2, 2.3, cz + 2.2], [cx, 2.2, cz - 4], 1.2);
        await c7Lines([
            [v, 'Grant. Derek. You\'re… back. That\'s wonderful. That\'s wonderful news, brothers!', 3.2],
            [g, 'Save it, Vincent.', 2],
            [d, 'Yeah. Save it.', 1.8]
        ]);
        c4DanTo(cx, cz - 1.6, 2.6);
        c4Shot([cx - 3, 2.2, cz + 3.4], [cx, 1.8, cz - 1.6], 1.4);
        await c4Wt(2);
        await c7DanSay('Everybody. You need to hear what really happened this semester.', 3)
    }, done)
}
async function c7Confront(done)
{
    await c7Cine(async () =>
    {
        const [cx, cz] = C6RAM, v = C4.cast['Vincent Cross'], F = C7.front || [];
        c4Shot([cx + 2.6, 2.3, cz + 2.6], [cx, 2.2, cz - 4], 0);
        await c7Lines([
            [v, 'This is INSANE. A wizard? Brothers. Listen to yourselves. He\'s a PLEDGE.', 3],
            [F[0], 'He did say he talks to them every day…', 2.4],
            [F[1], 'Why WAS there a wizard at our party?', 2.4],
            [F[4], 'Who approved eleven grand on a fog machine?', 2.4], () =>
            {
                c4Roar(.06, 1.4)
            },
            [v, 'Fine. Let\'s do this properly. Danny, convince them.', 2.8]
        ])
    }, done)
}
const C7PERS = [
    ['Who gave you two hundred brothers? Who gave you the biggest party in history? Me.', [
        ['"A wizard gave you all of it. And you paid him with three presidents."', 1],
        ['"The party was pretty good, honestly."', 0],
        ['"You\'re just a bad person, Vincent."', 0]
    ], 1],
    ['Grant and Derek abandoned this brotherhood. I stayed.', [
        ['"Grant\'s been through a lot. Give him a break."', 0],
        ['"One of them was in a fish tank and the other was on a leash. Look at his neck."', 1],
        ['"Derek has always been like this."', 0]
    ], 0],
    ['Even if there was a wizard, so what? It WORKED. Look at us.', [
        ['"It didn\'t work that well."', 0],
        ['"Magic is cheating."', 0],
        ['"Silas Okoro is in a jar on the ΓΓΗ porch. That\'s what it cost. Who\'s next on his list?"', 1]
    ], 2]
];
async function c7PersuadeCine(done)
{
    await c7Cine(async () =>
    {
        const [cx, cz] = C6RAM, v = C4.cast['Vincent Cross'], F = C7.front || [];
        let won = 0;
        c4Shot([cx - 2.8, 2.3, cz + 3.2], [cx, 2.1, cz - 3], 0);
        for (let r = 0; r < C7PERS.length; r++)
        {
            const [vl, opts0] = C7PERS[r];
            let opts = opts0.slice(),
                tries = 0;
            while (tries < 4)
            {
                tries++;
                c1Hud(`BROTHERS ON YOUR SIDE · ${won} OF 3 ARGUMENTS`);
                c7Bub(v, vl, 90);
                const pick_ = C4.auto ? opts.findIndex(o => o[1]) : -1;
                const res = pick_ >= 0 ? opts[pick_][1] : await c7Ask(v, 'The Fall of Vincent', `Vincent: "${vl}"`, opts.map(o => [o[0], o[1]]));
                c7Unbub(v);
                if (res)
                {
                    won++;
                    c4Roar(.07, 1.4);
                    const n = F[(r * 2) % Math.max(1, F.length)];
                    if (c4Live(n)) c7Say(n, pick(['He\'s right.', '…Yeah. Yeah, he\'s right.', 'Oh my God. The jar.']), 2.2);
                    await c4Wt(2.2);
                    break
                }
                opts = opts.filter(o => o[1] || o !== opts.find(x => !x[1]));
                c7Say(v, pick(['See? He\'s got nothing.', 'That\'s it? That\'s your argument?', 'Brothers, this is who you want instead of me?']), 2.4);
                await c4Wt(2.4)
            }
        }
        c1Hud(`BROTHERS ON YOUR SIDE · ${won} OF 3 ARGUMENTS`);
        await c4Wt(1);
        c1Hud(null)
    }, done)
}
async function c7VincentFalls(done)
{
    await c7Cine(async () =>
    {
        const [cx, cz] = C6RAM, v = C4.cast['Vincent Cross'], F = C7.front || [], g = C4.cast['Grant Ashby'];
        c4Shot([cx, 4.4, cz + 10], [cx, 2, cz - 3], 0);
        await c7Lines([
            [g, 'All in favor of removing Vincent Cross from Delta Gamma Rho. Right now.', 3]
        ]);
        for (const n of F)
            if (c4Live(n) && n.pup)
            {
                n.pup.arms = PI * .95
            } for (const C of C6.crowds) C.data.forEach(q => q.amp = .16);
        c4Roar(.12, 2.4);
        await c4Wt(2.4);
        c4Shot([cx + 1.4, 2.4, cz - .6], [cx, 2.2, cz - 4], 1.2);
        await c4Wt(.6);
        await c7Lines([
            [v, 'You\'ll regret this. All of you. You have no idea what I—', 2.8], () =>
            {
                c6Glint(v)
            },
            async () =>
                {
                    nvPose(v, 'snap');
                    tone(1900, .05, 'square', .05);
                    await c4Wt(.5);
                    tone(1900, .05, 'square', .05);
                    await c4Wt(1.4);
                    nvPose(v, null)
                },
                [v, '…Fine.', 1.6]
        ]);
        c4To(v, cx - 14, cz - 6, 2.2);
        c4Shot([cx + 3, 2.2, cz + 2], [cx - 8, 1.6, cz - 5], 1.4);
        await c4Wt(3);
        for (const n of F)
            if (c4Live(n) && n.pup) n.pup.arms = null;
        await c4Wt(3)
    }, done,
    {
        after: () =>
        {
            const v = C4.cast['Vincent Cross'];
            if (c4Live(v)) despawn(v)
        }
    })
}
// the end of the chapter: the coalition comes down, everyone goes home, a message for Vincent, the ΑΣΡ porch
async function c7Ending(done)
{
    await c7Cine(async () =>
    {
        c4At(16.5);
        c7Gather(0);
        c4Off('c7');
        c4Off('c7esc');
        c4Off('c7gt');
        const b = B.find(b => b.id === 'kto');
        // the Delta Gamma Rho House is cleared out
        c4Group('c7box', 1, g =>
        {
            for (let i = 0; i < 9; i++)
            {
                const [x, z] = fpos(b, b.face, b.da - 4 + i, 8 + (i % 3) * 1.1), y = terrH(x, z);
                c4M(bgeo(.6, .45, .45), mt(0xb8925a, .9), x, y + .23 + (i % 2) * .45, z, g)
            }
        });
        const carry = [0, 1, 2].map(i =>
        {
            const [x, z] = c7Free(...fpos(b, b.face, b.da - 1.5 + i * 1.5, 3.4));
            const n = c6Bro(x, z, fry(b.face),
            {
                tag: 'c7end2',
                house: 'dto',
                name: pick(MN)
            });
            n.pup.st = 'carry';
            c4M(bgeo(.6, .45, .45), mt(0xb8925a, .9), 0, 1.1, .4, n.g);
            c4To(n, ...fpos(b, b.face, b.da - 3 + i * 2.5, 9), 1.6);
            return n
        });
        goOut(60, 33);
        c4DanAt(62, 30, -PI / 2);
        c4Shot([60, 2.6, 38], [48, 6, 32], 0);
        await c4Wt(1.6);
        c7SignFall('kto');
        c7S().restored = 1;
        await c4Wt(1.2);
        await c4Wt(3.4);
        c1Sub(null);
        // Derek goes home to ΔΤΩ
        const d = c5Pres('Derek Vance', ...c7Free(...fpos(b, b.face, b.da, 7)), fry(b.face) + PI,
        {
            tag: 'c7end2',
            pup: 1,
            house: 'dto'
        });
        {
            const [sx, sz] = fpos(b, b.face, b.da + 3, 11);
            c4Shot([sx, 2, sz], [d.x, 1.6, d.z], 1.2)
        }
        await c4Wt(1);
        await c7Lines([
            [d, 'Delta Tau Omega. Home sweet ballroom.', 2.6]
        ]);
        c4To(d, ...fpos(b, b.face, b.da, 2.5), 2);
        await c4Wt(2.2);
        // Grant goes back to ΑΣΡ
        await c4Fade(async () =>
        {
            c4Off('c7end2');
            c4Group('c7box', 0);
            const a = B.find(b => b.id === 'asr');
            const g = c4Dup('grant', ...c7Free(...fpos(a, a.face, a.da, 9)), fry(a.face) + PI,
            {
                tag: 'c7end3',
                pup: 1,
                int: null
            });
            C7.eg = g;
            {
                const [sx, sz] = fpos(a, a.face, a.da + 4, 14);
                c4Shot([sx, 2.2, sz], [g.x, 1.6, g.z], 0)
            }
            c4To(g, ...fpos(a, a.face, a.da, 2.6), 1.8)
        });
        await c4Wt(3);
        // the ΓΓΗ brothers
        await c4Fade(async () =>
        {
            c4Off('c7end3');
            c7Memorial(1);
            const [mx, mz] = C7GWZ();
            const ring = [];
            for (let i = 0; i < 6; i++)
            {
                const a = i / 6 * TAU,
                    [x, z] = c7Free(mx + Math.cos(a) * 2.6, mz + Math.sin(a) * 2.6);
                ring.push(c5Greek(x, z, Math.atan2(mx - x, mz - z), 'gge',
                {
                    tag: 'c7end4',
                    pup: 1,
                    armor: false,
                    name: ['Mason Pratt', 'Andre Okafor', 'Theo Banks', 'Jalen Ross', 'Marcus Lee', 'Kofi Mensah'][i]
                }))
            }
            C7.ring = ring;
            c4At(19.8);
            c4Shot([mx + 5, 2.6, mz + 5], [mx, 1, mz], 0)
        });
        await c7Lines([
            [C7.ring[0], 'So. Do we rebuild? Without him?', 2.6],
            [C7.ring[1], 'Silas would say we already started.', 2.6],
            [C7.ring[2], 'Then we start. Tomorrow. Everybody.', 2.6]
        ]);
        // Vincent, packing
        await c4Fade(async () =>
        {
            c4Off('c7end4');
            c7Memorial(0);
            goIn('asr_up', 12, 10);
            const I = INT.asr_up;
            c4Group('c7vroom', 1, g =>
            {
                for (let i = 0; i < 5; i++) c4M(bgeo(.6, .45, .45), mt(0xb8925a, .9), I.x0 + 9 + i * .7, .23 + (i % 2) * .45, I.z0 + 6 + (i % 2) * .6, g)
            });
            const v = c7Vin(I.x0 + 12, I.z0 + 8, PI,
            {
                tag: 'c7end5',
                int: 'asr_up'
            });
            v.pup.st = 'carry';
            C7.ev = v;
            c4DanAt(I.x0 + 2, I.z0 + 30, 0);
            PM.visible = false;
            c4At(23.2);
            c4Shot([I.x0 + 14.4, 1.9, I.z0 + 10.6], [I.x0 + 12, 1.4, I.z0 + 8], 0)
        });
        await c4Wt(1.2);
        await c4Wt(2.8);
        c1Sub(null);
        tone(880, .1, 'sine', .05);
        tone(1180, .12, 'sine', .05, .12);
        C7.ev.pup.st = '';
        c4Shot([C7.ev.x + .8, 1.7, C7.ev.z + 1], [C7.ev.x, 1.5, C7.ev.z], 1.4);
        await c4Wt(.6);
        await c7Still([
            [(q, w, h) =>
            {
                q.fillStyle = '#0e0e12';
                q.fillRect(0, 0, w, h);
                q.fillStyle = '#2a2a30';
                q.fillRect(16, 90, w - 32, 150);
                q.fillStyle = '#b07aff';
                q.font = '700 18px Archivo,Arial';
                q.fillText('Unknown', 30, 80);
                q.fillStyle = '#f3e6ff';
                q.font = '600 22px Archivo,Arial';
                ['You made a deal with a wizard.', 'You really thought that was', 'going to be the end of it?'].forEach((l, i) => q.fillText(l, 30, 130 + i * 34));
                q.fillStyle = '#e2b64c';
                q.font = '700 16px Archivo,Arial';
                q.fillText('Read 11:59 PM', w - 140, h - 30)
            }, 420, 320]
        ],
        {
            phone: 1,
            head: 'VINCENT CROSS · 1 NEW MESSAGE',
            ms: 5600
        });
        c4Shot([C7.ev.x + .3, 1.62, C7.ev.z + .6], [C7.ev.x, 1.6, C7.ev.z], 2);
        await c4Wt(3);
        c1Sub(null);
        // the ΑΣΡ house: the original letters back over the door
        await c4Fade(async () =>
        {
            c4Off('c7end5');
            c4Group('c7vroom', 0);
            PM.visible = true;
            goOut(84, 79);
            c4At(17.8);
            const a = B.find(b => b.id === 'asr');
            const [x, z] = fpos(a, a.face, a.da, 7);
            c4DanAt(x, z + .8, fry(a.face) + PI);
            const g = c4Dup('grant', x, z - .8, fry(a.face) + PI,
            {
                tag: 'c7end6',
                pup: 1,
                int: null
            });
            C7.eg = g;
            c4Shot([x - 4, 2.2, z], [a.ex, 7.6, a.ez], 0)
        });
        await c4Wt(2.4);
        const a = B.find(b => b.id === 'asr'),
            g = C7.eg,
            [x, z] = fpos(a, a.face, a.da, 7);
        c4Shot([x - 2.6, 1.7, z + .2], [x, 1.6, z], 1.4);
        await c4Wt(1);
        await c7Lines([
            [g, 'Well, that was one hell of a fucking semester.', 3],
            [DANNY, 'At least we\'re back where we started.', 2.8],
            [g, 'Yeah. Except now we\'re down a president, a coalition, and about three hundred brain cells.', 3.6]
        ]);
        c7Say(DANNY, 'Ha! Hahaha.', 2);
        tone(330, .2, 'sine', .05);
        tone(392, .2, 'sine', .05, .18);
        await c4Wt(1.4);
        c4To(g, a.ex, a.ez, 1.6);
        c4DanTo(a.ex, a.ez + .6, 1.6);
        let t = 0;
        c4Follow((tp, tl, dt) =>
        {
            t += dt;
            tp.set(x - 6 - t * 2.6, 2.2 + t * 1.4, z + t * .6);
            tl.set(a.ex, 4, a.ez)
        }, 0);
        await c4Wt(5);
        c4Follow(null);
        big('CHAPTER 7 · WIZARDS AND SLUTS · COMPLETE', 3200);
        await c4Wt(3.4)
    }, done,
    {
        after: () =>
        {
            c4Off('c7end6');
            c4Off('c7end2');
            c4Off('c7end3');
            c4Off('c7end4');
            c4Off('c7end5');
            c4Group('c7box', 0);
            c4Group('c7vroom', 0);
            PM.visible = true;
            c7S().restored = 1;
            c6GrantHide(0)
        }
    })
}

// ================================================================ the quests
const c7Nm = k => c7Find(k);
const C7M = [
    {
        id: 'c7price',
        ch: 7,
        main: 1,
        name: 'The Price of the Pact',
        at: [84, 79],
        steps: () => [
            {
                t: 'fx',
                f: () =>
                {
                    c4At(Math.max(10, S.gt < 8 || S.gt > 20 ? 10 : S.gt));
                    c7Signs(1)
                }
            },
            c7C('The Price of the Pact', 'Your phone', 'Grant is a frog. Derek is on a leash. Silas is gone. And somebody just sent you a photo of Grant, in a tiny shirt, in a tank, in the ΑΣΡ house.', [
                ['Find Grant', null]
            ]),
            c5InAsr('Head back inside the ΑΣΡ house'),
            c5List('Locate Grant at the ΑΣΡ house', [
            {
                k: 'q7a1',
                l: 'Check the throne room',
                at: () => c5AP(24, 7),
                act: 'Check the throne',
                run: fin =>
                {
                    card(
                    {
                        title: 'The Price of the Pact',
                        sp: '',
                        text: 'The throne is empty. Next to it, the burn mark from last week. And one single lily pad that nobody can explain.',
                        ch: [
                            ['Keep looking', null]
                        ]
                    });
                    fin()
                }
            },
            {
                k: 'q7a2',
                l: 'Check Vincent\'s old room on the second floor',
                at: () => c5AP(12, 8, 'asr_up'),
                act: 'Search the room',
                run: fin =>
                {
                    card(
                    {
                        title: 'The Price of the Pact',
                        sp: '',
                        text: 'Vincent\'s old room is stripped to the mattress. On the closet rail, one hanger. It\'s the size of your thumb.',
                        ch: [
                            ['Keep looking', null]
                        ]
                    });
                    fin()
                }
            },
            {
                k: 'q7a3',
                l: 'Check the third floor',
                at: () => C7.top || C7TOP(),
                act: 'Look in the terrarium',
                run: fin => c7FoundGrant(fin)
            }],
            {
                start: () => c7TopTerr()
            }),
            go([0, 0], 'Discover that Grant can still communicate: wait with him until dark',
            {
                press: 1,
                act: 'Wait with Grant',
                r: 3,
                goal: () => c5Goal(C7.top || C7TOP()),
                start: () =>
                {
                    const st = curStep(),
                        p = C7.top || C7TOP();
                    st.x = p.x;
                    st.z = p.z;
                    if (!c4Live(C4.cast['Grant Ashby'])) c7TopTerr()
                }
            }),
            {
                t: 'cine',
                run: c7FrogTalk
            },
            {
                t: 'fx',
                f: () =>
                {
                    c4At(11);
                    toast('Next morning. The quad.', 2600)
                }
            },
            go(C6QUAD, 'Find Derek and witness his new relationship with the wizard on the quad',
            {
                r: 6
            }),
            {
                t: 'cine',
                run: c7DerekQuad
            },
            c5List('Investigate what happened to the Gamma Gamma Eta president', [
            {
                k: 'q7a4',
                l: 'Look at the memorial on the ΓΓΗ lawn',
                at: () => C7GWZ(),
                act: 'Look at the memorial',
                run: fin =>
                {
                    card(
                    {
                        title: 'The Price of the Pact',
                        sp: '',
                        text: 'Candles. A framed photo of Silas Okoro in his ΓΓΗ jacket. A card from his brothers: "He always had our back."\n\nAnother card, unsigned, in purple ink: "Gone, but very pure."',
                        ch: [
                            ['…', null]
                        ]
                    });
                    fin()
                }
            },
            {
                k: 'q7a5',
                l: 'Look at the jar on the porch table',
                at: () => c6Lawn('gwz', 2.4, 4),
                act: 'Look at the jar',
                run: fin =>
                {
                    card(
                    {
                        title: 'The Price of the Pact',
                        sp: '',
                        text: 'A mason jar of very fine white powder. Silas\'s ΓΓΗ ring sits on the lid. Masking-tape label, in Sharpie:\n\nSILAS (PROBABLY). DO NOT TOUCH. DO NOT SNIFF. WE MEAN IT, TREVOR.',
                        ch: [
                            ['…Jesus.', null]
                        ]
                    });
                    fin()
                }
            },
            {
                k: 'q7a6',
                l: 'Check Silas\'s phone on the steps',
                at: () => c6Lawn('gwz', -2.4, 4),
                act: 'Pick up the phone',
                run: fin =>
                {
                    {
                        const [px, pz] = c6Lawn('gwz', -2.4, 4);
                        c9Work(px, pz, .8);
                        if (C7.memPhone) C7.memPhone.visible = false
                    }
                    card(
                    {
                        title: 'The Price of the Pact',
                        sp: '',
                        text: 'The last text Silas ever got, from Vincent Cross, Tuesday 11:52 PM:\n\n"Woods. Midnight. Come alone. Big things for ΓΓΗ."\n\nSilas replied with a thumbs-up.',
                        ch: [
                            ['"Vincent."', null]
                        ]
                    });
                    fin()
                }
            }],
            {
                start: () =>
                {
                    c4At(15);
                    c7Memorial(1)
                }
            }),
            c5List('Speak with the surviving ΓΓΗ members', C7GGE.map(([k, nm, t]) => (
            {
                k,
                l: 'Talk to ' + nm,
                at: () =>
                {
                    const n = c7Find(k);
                    return n ? [n.x, n.z] : C7GWZ()
                },
                act: 'Talk to ' + nm.split(' ')[0],
                run: fin => c7Talk(c7Find(k), 'The Price of the Pact', t, [
                    ['"I\'m sorry. I\'m going to make this right."', null]
                ], fin)
            })),
            {
                start: () => c7GgeCast()
            }),
            {
                t: 'fx',
                f: () =>
                {
                    c4Off('c7gge');
                    c7Memorial(0);
                    c4At(17)
                }
            },
            c5List('Find out when and where the party will take place', [
            {
                k: 'q7a7',
                l: 'Ask the ΔΓΡ brother on the old Kappa house lawn',
                at: () =>
                {
                    const n = c7Find('q7a7');
                    return n ? [n.x, n.z] : c6Lawn('kto', 2, 6)
                },
                act: 'Ask about the party',
                run: fin => c7Talk(c7Find('q7a7'), 'The Price of the Pact', '"Saturday. Right here, the whole street. Vincent\'s closing Greek Row. He rented a fog machine the size of a car."\n\n"Costumes mandatory. You\'ll want a costume, man."', [
                    ['"Thanks."', null]
                ], fin)
            },
            {
                k: 'q7a8',
                l: 'Read the flyer on the Delta Gamma Rho House door',
                at: () => C7DOOR,
                act: 'Read the flyer',
                run: fin =>
                {
                    c7Still([
                        [c7DrawFlyer, 512, 720]
                    ],
                    {
                        ms: 4200
                    }).then(() =>
                    {
                        card(
                        {
                            title: 'The Price of the Pact',
                            sp: '',
                            text: 'Someone has written across the bottom in gold pen:\n\nSAT · 10 PM · GREEK ROW (THE WHOLE STREET) · 11:11 SPECIAL GUEST.',
                            ch: [
                                ['"Saturday."', null]
                            ]
                        });
                        fin()
                    })
                }
            }],
            {
                start: () =>
                {
                    c7FlyerMesh(1);
                    c4Off('c7door');
                    const [x, z] = c7Free(...c6Lawn('kto', 2, 6));
                    const n = c6Bro(x, z, c6Face('kto', x, z) + PI,
                    {
                        tag: 'c7door',
                        name: 'Cody Vance'
                    });
                    n.c7k = 'q7a7'
                }
            })
        ],
        fin: () =>
        {
            c4Off('c7door');
            c4Group('c7tr', 0);
            c4Off('c7trf');
            c5Next('c7party')
        }
    },

    {
        id: 'c7party',
        ch: 7,
        main: 1,
        name: 'Wizards and Sluts',
        at: [C6RAM[0], C6RAM[1] + 3],
        pre: ['c7price'],
        steps: () => [
            {
                t: 'fx',
                f: () =>
                {
                    c4At(18.8)
                }
            },
            c7C('Wizards and Sluts', 'Your phone', 'ΔΓΡ MEMBERS ONLY: "Brothers. The ram. 7 PM. Big news. 💙💛 — V"', [
                ['Go', null]
            ]),
            go([C6RAM[0], C6RAM[1] + 3], 'Observe Vincent announcing the party at the ram',
            {
                press: 1,
                act: 'Blend into the crowd',
                r: 4
            }),
            {
                t: 'cine',
                run: c7AnnounceCine
            },
            c5List('Discover the wizard\'s expected arrival time', [
            {
                k: 'q7b1',
                l: 'Eavesdrop on Vincent behind the stage',
                at: () =>
                {
                    const n = c7Find('q7b1');
                    return n ? [n.x + 1.4, n.z + 1.2] : [C6RAM[0] - 3, C6RAM[1] - 5]
                },
                act: 'Listen in',
                run: fin =>
                {
                    const v = c7Find('q7b1'),
                        c = C4.cast['Cody Vance'];
                    if (c4Live(c)) c7Bub(c, 'What time does he get here?', 3);
                    c7T(() =>
                    {
                        if (c4Live(v)) c7Bub(v, '11:11 exactly. He insisted. Something about lucky numbers.', 4)
                    }, 1500);
                    c7T(() =>
                    {
                        card(
                        {
                            title: 'Wizards and Sluts',
                            sp: '',
                            text: 'Cody: "What time does he get here?"\n\nVincent: "11:11. Exactly. He insisted. And Cody? If anybody touches his staff, I don\'t know what happens. Neither does he, I think."',
                            ch: [
                                ['(11:11.)', null]
                            ]
                        });
                        fin()
                    }, 3200)
                }
            },
            {
                k: 'q7b2',
                l: C7RUN[1],
                at: C7RUN[2],
                act: 'Read the run-of-show',
                run: fin =>
                {
                    card(
                    {
                        title: 'Wizards and Sluts',
                        sp: '',
                        text: C7RUN[3],
                        ch: [
                            ['(11:40. The tent.)', null]
                        ]
                    });
                    fin()
                }
            }],
            {
                start: () =>
                {
                    c4At(19.6);
                    c7AnnCast()
                }
            }),
            {
                t: 'fx',
                f: () =>
                {
                    c4Off('c7an2');
                    c6Stage(0);
                    c4Group('c7sheet', 0);
                    c4At(13.5);
                    toast('Next afternoon. The wizard is sunning himself on the Delta Gamma Rho House porch.', 3800)
                }
            },
            c5List('Find Derek and learn more about the magical leash', [
            {
                k: 'q7b3',
                l: 'Talk to Derek',
                at: () => C7.d && c4Live(C7.d) ? [C7.d.x, C7.d.z] : c6Lawn('kto', -3.6, 7.4),
                act: 'Talk to Derek',
                run: fin => c7Talk(C7.d, 'Wizards and Sluts', '"MMMPH."\n\nHe can\'t talk through the mask. You try yes-or-no questions. Can you take it off? A shake. Does the wizard control the leash? A nod. A hard nod. Are you okay? A long, long stare.', [
                    ['"I\'m going to get you out of this."', null]
                ], fin, 'MMMPH.')
            },
            {
                k: 'q7b4',
                l: 'Touch the leash',
                at: () => C7.d && c4Live(C7.d) ? [C7.d.x + .8, C7.d.z + .6] : c6Lawn('kto', -3, 7),
                act: 'Touch the leash',
                run: fin =>
                {
                    c6Spark(P.x, 1.3, P.z, 0xc9a4ff, 16);
                    c7Hurt(4);
                    c7Bub(DANNY, 'OW. It BIT me.', 2);
                    c7T(() =>
                    {
                        card(
                        {
                            title: 'Wizards and Sluts',
                            sp: '',
                            text: 'The leash bites back. Your whole hand buzzes for a minute. It\'s warm, and it hums the same note as the wizard\'s staff.',
                            ch: [
                                ['(The staff.)', null]
                            ]
                        });
                        fin()
                    }, 900)
                }
            },
            {
                k: 'q7b5',
                l: 'Follow the leash to where it ends',
                at: () => C7.w && c4Live(C7.w) ? [C7.w.x + 1.2, C7.w.z + 1.2] : c6Lawn('kto', 2.2, 4),
                act: 'Follow the leash',
                run: fin =>
                {
                    const w = C7.w;
                    if (c4Live(w)) c6Spark(...c6Orb(w), 0xc9a4ff, 10);
                    card(
                    {
                        title: 'Wizards and Sluts',
                        sp: '',
                        text: 'The leash doesn\'t end in his hand. It runs up his sleeve and into the orb on top of his staff.\n\nDerek isn\'t tied to the wizard. He\'s tied to the STAFF.',
                        ch: [
                            ['(Noted.)', null]
                        ]
                    });
                    fin()
                }
            }],
            {
                start: () => c7LeashCast()
            }),
            c5List('Investigate the wizard\'s spellbook', [
            {
                k: 'q7b6',
                l: 'Wait for the wizard to doze off',
                at: () => C7.w && c4Live(C7.w) ? [C7.w.x + 1.6, C7.w.z + .4] : c6Lawn('kto', 2.2, 4),
                act: 'Wait quietly',
                run: fin =>
                {
                    c7SnoozeLines();
                    c7T(fin, 1200)
                }
            },
            {
                k: 'q7b7',
                l: 'Read the page he left open',
                need: () => c5S().d.q7b6,
                at: () => c6Lawn('kto', 3.4, 3.4),
                act: 'Read the open page',
                run: fin =>
                {
                    c7PageStill('bind').then(() =>
                    {
                        card(
                        {
                            title: 'Wizards and Sluts',
                            sp: '',
                            text: 'ON BINDINGS & FAMILIARS. "The familiar is bound to the binder\'s STAFF, not to his hand." Somebody underlined STAFF three times.',
                            ch: [
                                ['Turn the page', null]
                            ]
                        });
                        fin()
                    })
                }
            },
            {
                k: 'q7b8',
                l: 'Read the note tucked in the back',
                need: () => c5S().d.q7b6,
                at: () => c6Lawn('kto', 3.4, 3.4),
                act: 'Read the note',
                run: fin =>
                {
                    card(
                    {
                        title: 'Wizards and Sluts',
                        sp: '',
                        text: 'A note in Vincent\'s perfect handwriting: "Saturday. You\'ll have everything you were promised. Then we\'re square."\n\nUnder it, in a much older, shakier hand: "We shall SEE."',
                        ch: [
                            ['(Interesting.)', null]
                        ]
                    });
                    fin()
                }
            }]),
            c5List('Identify the opportunity to approach the wizard during the party', [
            {
                k: 'q7b9',
                l: 'Talk to the ΚΚΓ sister the wizard hit on',
                at: () =>
                {
                    const n = c7Find('q7b9');
                    return n ? [n.x, n.z] : [60, 40]
                },
                act: 'Talk to Madison',
                run: fin => c7Talk(c7Find('q7b9'), 'Wizards and Sluts', '"He told me he puts his staff down when he dances. Quote: \'Nobody can resist my moves, and my moves need both hands.\'"', [
                    ['"Both hands. Good to know."', null]
                ], fin)
            },
            {
                k: 'q7b10',
                l: 'Talk to the DJ setting up for Saturday',
                at: () =>
                {
                    const n = c7Find('q7b10');
                    return n ? [n.x, n.z] : [66, 20]
                },
                act: 'Talk to the DJ',
                run: fin => c7Talk(c7Find('q7b10'), 'Wizards and Sluts', '"Vincent says the old guy requested one song. \'Something with a drop.\' I said which song. He said \'all of them.\'"\n\n"Also he wants a private tent at 11:40. For \'VIP spells.\' With the ladies."', [
                    ['"A private tent. Perfect."', null]
                ], fin)
            }],
            {
                start: () =>
                {
                    c4Off('c7op');
                    const a = c6Pup_('townies', 60, 40, PI,
                    {
                        tag: 'c7op',
                        name: 'Madison (ΚΚΓ)',
                        title: 'Sophomore',
                        fem: true
                    });
                    a.c7k = 'q7b9';
                    const b = c6Pup_('athletes', 66, 20, PI,
                    {
                        tag: 'c7op',
                        name: 'DJ Sparkplug',
                        title: 'DJ · ΔΓΡ',
                        shirt: 0x1a1a1c,
                        sleeve: 0x1a1a1c
                    });
                    b.c7k = 'q7b10'
                }
            }),
            c7C('Wizards and Sluts', '', 'The plan: get into the party. Get Grant. Get close to the wizard when he dances, or in the tent at 11:40.\n\nAnd find a costume. Vincent knows your face.', [
                ['"Saturday."', null]
            ])
        ],
        fin: () =>
        {
            c4Off('c7op');
            c4Off('c7wiz');
            c4Group('c7book', 0);
            if (C6.leash)
            {
                sc.remove(C6.leash.line);
                C6.leash = null
            }
            c5Next('c7guest')
        }
    },

    {
        id: 'c7guest',
        ch: 7,
        main: 1,
        name: 'The Guest of Honor',
        at: C7GATE,
        pre: ['c7party'],
        steps: () => [
            go(C7GATE, 'Go to the Wizards and Sluts party on Greek Row',
            {
                r: 5,
                start: () =>
                {
                    c4At(21.8);
                    c7S().party = 1;
                    c7Party(1)
                }
            }),
            {
                t: 'cine',
                run: c7PartyOpen
            },
            c5List('Get a costume from the rack at the gate', [
            {
                k: 'q7c0',
                l: 'Put on a wizard costume',
                at: () => C7RACK,
                act: 'Put on the wizard costume',
                run: fin =>
                {
                    c7Costume(1);
                    c6Poof(P.x, 1.6, P.z, 0xdcdcdc);
                    toast('A blue wizard hat and a fake beard. Vincent will have to look twice.', 3200);
                    fin()
                }
            }]),
            c7SneakStep(
            {
                label: 'Attend the party without attracting Vincent\'s attention',
                from: [C7GATE[0], C7GATE[1] - 1],
                to: C7DANCE,
                r: 3.6,
                tip: 'Vincent is walking the party. Get to the dance floor without him getting a good look at you.'
            }),
            go(C7TERR, 'Locate Grant, who has been brought along as a party attraction',
            {
                r: 2.8,
                start: () => c7TerrCast(C7TERR)
            }),
            {
                t: 'cine',
                run: c7FrogShow
            },
            c7TrackStep(
            {
                label: 'Keep track of Derek and the wizard',
                secs: 20,
                r: 9,
                mk: () =>
                {
                    const r = c7WD(C7WPATH[0]);
                    return r
                },
                lines: C7FLIRT
            }),
            c5List('Observe the wizard\'s magical abilities', C7TRICK.map(([k, l, t]) => (
            {
                k,
                l,
                at: () => (
                {
                    q7c1: [C7BAR[0] + 1.6, C7BAR[1] + .8],
                    q7c2: [59, 29.6],
                    q7c3: [C7DANCE[0] + 2, C7DANCE[1] + 5.6],
                    q7c4: [62.4, 40]
                })[k],
                act: 'Watch the wizard',
                run: fin =>
                {
                    c7Trick(k);
                    c7T(() =>
                    {
                        card(
                        {
                            title: 'The Guest of Honor',
                            sp: '',
                            text: t,
                            ch: [
                                ['(Okay. He\'s the real thing.)', null]
                            ]
                        });
                        fin()
                    }, 2600)
                }
            }))),
            c5List('Find an opportunity to access the wizard\'s staff', [
            {
                k: 'q7c5',
                l: 'Wait for him to start dancing',
                at: () => [C7DANCE[0], C7DANCE[1] + 5],
                act: 'Watch the dance floor',
                run: fin =>
                {
                    const
                    {
                        w
                    } = c7WD(C7WPATH[0]);
                    c7Blink2(w, C7DANCE[0], C7DANCE[1]);
                    c7Say(w, 'DJ! Something with a DROP!', 2.4);
                    w.c7staff && (w.c7staff.visible = false);
                    if (w.c6orb) w.c6orb.visible = false;
                    c7StaffProp(1);
                    c7T(() =>
                    {
                        card(
                        {
                            title: 'The Guest of Honor',
                            sp: '',
                            text: 'He leans the staff against the DJ booth and starts a dance that hasn\'t been legal since 1640.',
                            ch: [
                                ['(Now.)', null]
                            ]
                        });
                        fin()
                    }, 1800)
                }
            },
            {
                k: 'q7c6',
                l: 'Reach for the staff at the DJ booth',
                need: () => c5S().d.q7c5,
                at: () => [C7STAGE[0] + 1.6, C7STAGE[1] + 3.4],
                act: 'Reach for the staff',
                run: fin =>
                {
                    const [sx, sz] = C7STAGE;
                    c6Beam([sx + 1.4, terrH(sx, sz) + 2.4, sz + 1.9], [P.x, 1.2, P.z], 0xc9a4ff, .6);
                    c7Hurt(6, [sx + 1.6, sz + 1.9]);
                    P.vz += 6;
                    c7Bub(DANNY, 'AAGH!', 1.6);
                    const w = C7.w;
                    if (c4Live(w)) c7Say(w, 'Ha! Nobody touches the staff, my friend. It knows its daddy.', 2.8);
                    c7T(() =>
                    {
                        c7StaffProp(0);
                        if (c4Live(w))
                        {
                            if (w.c7staff) w.c7staff.visible = true;
                            if (w.c6orb) w.c6orb.visible = true
                        }
                        card(
                        {
                            title: 'The Guest of Honor',
                            sp: '',
                            text: 'The staff zaps you halfway across the dance floor. It\'s warded. It knows you\'re not him.\n\nYou\'re going to need to know a lot more about how his magic works.',
                            ch: [
                                ['(Ow.)', null]
                            ]
                        });
                        fin()
                    }, 1600)
                }
            }]),
            c5List('Discover where the wizard keeps his spellbook', [
            {
                k: 'q7c7',
                l: 'Ask the DJ',
                at: () => [C7STAGE[0] - 1, C7STAGE[1] + 3.2],
                act: 'Ask the DJ',
                run: fin =>
                {
                    const dj = c7Find('q7dj') || c6Pup_('athletes', ...c7Free(C7STAGE[0] - 1, C7STAGE[1] + 2.6), 0,
                    {
                        tag: 'c7dj',
                        name: 'DJ Sparkplug',
                        title: 'DJ · ΔΓΡ',
                        shirt: 0x1a1a1c,
                        sleeve: 0x1a1a1c
                    });
                    dj.c7k = 'q7dj';
                    c7Talk(dj, 'The Guest of Honor', '"The old guy gave me a book and said guard it with my life. I put it in the coat check. Was that bad? That feels bad now that I say it out loud."', [
                        ['"Coat check. Thanks."', null]
                    ], fin)
                }
            },
            {
                k: 'q7c8',
                l: 'Check the VIP coat check tent',
                at: () => [C7TENT[0] + 1.9, C7TENT[1]],
                act: 'Check the coat check',
                run: fin =>
                {
                    card(
                    {
                        title: 'The Guest of Honor',
                        sp: '',
                        text: 'Coat check ticket #1:\n\nMERLIN · 1 ROBE (SPARE) · 1 HAT (SPARE) · 1 BOOK (DO NOT OPEN)\n\nThe book is on a lectern in the back of the tent, locked shut with a tiny purple padlock.',
                        ch: [
                            ['(Found it.)', null]
                        ]
                    });
                    fin()
                }
            }])
        ],
        fin: () =>
        {
            c4Off('c7dj');
            c7S().guest = 1;
            c5Next('c7frog')
        }
    },

    {
        id: 'c7frog',
        ch: 7,
        main: 1,
        name: 'A Frog Among Men',
        at: C7TERR,
        pre: ['c7guest'],
        steps: () => [
            {
                t: 'fx',
                f: () =>
                {
                    c4At(22.9);
                    c7S().party = 1;
                    c7Party(1);
                    if (!c4Live(C4.cast['Grant Ashby'])) c7TerrCast(C7TERR)
                }
            },
            {
                t: 'cine',
                run: c7FrogMock
            },
            go([C7BAR[0] + 2.6, C7BAR[1] - .4], 'Find Grant inside the party: they took him to the bar',
            {
                r: 2.8,
                start: () =>
                {
                    if (!c4Live(C4.cast['Grant Ashby'])) c7TerrCast([C7BAR[0] + 2.6, C7BAR[1] - 1.8], 'c7tr3')
                }
            }),
            c5List('Sneak him away from the brothers', [
            {
                k: 'q7d1',
                l: 'Turn the music all the way up at the DJ booth',
                at: () => [C7STAGE[0] - 1, C7STAGE[1] + 3.2],
                act: 'Turn it up',
                run: fin =>
                {
                    big('DROP!', 900);
                    c4Roar(.12, 2);
                    for (const C of C7.crowds)
                        if (!C.nx) C.data.forEach(q => q.amp = .16);
                    for (const b of C7.gaw || [])
                        if (c4Live(b))
                        {
                            c7Bub(b, 'THIS IS MY SONG!', 1.8);
                            c4To(b, C7DANCE[0] + (rnd() - .5) * 4, C7DANCE[1] + (rnd() - .5) * 4, 5)
                        } c7T(() =>
                    {
                        card(
                        {
                            title: 'A Frog Among Men',
                            sp: '',
                            text: 'You slide the master volume all the way up. Every brother within fifty feet sprints to the dance floor, including the three guarding the frog.',
                            ch: [
                                ['(Go.)', null]
                            ]
                        });
                        fin()
                    }, 1200)
                }
            },
            {
                k: 'q7d2',
                l: 'Grab Grant from the terrarium',
                need: () => c5S().d.q7d1,
                at: () => C7.terr ? [C7.terr.x, C7.terr.z + .9] : [C7BAR[0] + 2.6, C7BAR[1] - .9],
                act: 'Grab Grant',
                run: fin =>
                {
                    const fr = C4.cast['Grant Ashby'];
                    if (c4Live(fr)) despawn(fr);
                    c7FrogOnP(1);
                    c6Poof(P.x, 1.6, P.z, 0xb4e0a0);
                    c7T(() => c7GSay('Shoulder. Fine. Do NOT make it weird.', 2.8), 300);
                    c7T(() =>
                    {
                        card(
                        {
                            title: 'A Frog Among Men',
                            sp: '',
                            text: 'Grant rides on your shoulder, under the brim of your wizard hat. From a distance, it looks like part of the costume.',
                            ch: [
                                ['(Good enough.)', null]
                            ]
                        });
                        fin()
                    }, 1600)
                }
            }]),
            c5List('Locate the wizard\'s transformation spell', [
            {
                k: 'q7d3',
                l: 'Pick the tiny purple lock on the spellbook',
                at: () => [C7TENT[0] + .6, C7TENT[1] + 1.6],
                act: 'Pick the lock',
                run: fin =>
                {
                    c7GSay('Bobby pin. Left. Little more. LEFT. …There.', 2.8);
                    c7T(() =>
                    {
                        c6Spark(C7TENT[0] + .6, 1.3, C7TENT[1] + .9, 0xc9a4ff, 10);
                        noise(.08, .2, 2600);
                        card(
                        {
                            title: 'A Frog Among Men',
                            sp: '',
                            text: 'Click. The lock falls off and the book opens itself to a random page, like it\'s annoyed with you.',
                            ch: [
                                ['Find the right chapter', null]
                            ]
                        });
                        fin()
                    }, 1400)
                }
            },
            {
                k: 'q7d4',
                l: 'Find the transformation chapter',
                need: () => c5S().d.q7d3,
                at: () => [C7TENT[0] + .6, C7TENT[1] + 1.6],
                act: 'Read the chapter',
                run: fin =>
                {
                    c7PageStill('frog').then(() =>
                    {
                        c7GSay('"Delightful." He wrote DELIGHTFUL.', 2.6);
                        card(
                        {
                            title: 'A Frog Among Men',
                            sp: '',
                            text: 'TRANSFORMATIONS · AMPHIBIAN. "The subject keeps his mind but may speak only by night. (Delightful.)"',
                            ch: [
                                ['Keep reading', null]
                            ]
                        });
                        fin()
                    })
                }
            }]),
            c5List('Identify the counterspell required to restore Grant', [
            {
                k: 'q7d5',
                l: 'Read the counterspell',
                at: () => [C7TENT[0] + .6, C7TENT[1] + 1.6],
                act: 'Read the counterspell',
                run: fin =>
                {
                    c7PageStill('counter').then(() =>
                    {
                        c7GSay('Caster only. So HE has to do it. Of course he does.', 2.8);
                        card(
                        {
                            title: 'A Frog Among Men',
                            sp: '',
                            text: 'REVERSALS. "Spoken by the CASTER only, his staff in hand. Anoint the subject with a drop of the caster\'s own brew."\n\nSo: the wizard does it, with his staff, and a drop of whatever he\'s been drinking.',
                            ch: [
                                ['(His punch.)', null]
                            ]
                        });
                        fin()
                    })
                }
            }]),
            c5List('Find the magical ingredient needed for the reversal', [
            {
                k: 'q7d6',
                l: 'Fill a cup from Merlin\'s Purple Punch',
                at: () => [C7BOWL[0] + .4, C7BOWL[1] + 1.2],
                act: 'Fill a cup',
                run: fin =>
                {
                    const gd = c6Bro(...c7Free(C7BOWL[0] - 1.4, C7BOWL[1] + .8), PI / 2,
                    {
                        tag: 'c7pg',
                        name: 'Punch guard (ΔΓΡ)'
                    });
                    c7Bub(gd, 'Wizards only, man.', 2);
                    c7T(() =>
                    {
                        c7Bub(gd, '…Oh. My bad, wizard. Go ahead.', 2.4)
                    }, 1600);
                    c7T(() =>
                    {
                        c6Spark(C7BOWL[0], terrH(C7BOWL[0], C7BOWL[1]) + 1.3, C7BOWL[1], 0xb04aff, 12);
                        c7S().punch = 1;
                        card(
                        {
                            title: 'A Frog Among Men',
                            sp: '',
                            text: 'The costume works. You fill a red cup with Merlin\'s Purple Punch. It\'s warm. It fizzes. It smells like a birthday candle and a thunderstorm.',
                            ch: [
                                ['(Don\'t drink it.)', null]
                            ]
                        });
                        c4Off('c7pg');
                        fin()
                    }, 3400)
                }
            }])
        ],
        fin: () =>
        {
            c4Group('c7tr2', 0);
            c4Group('c7tr3', 0);
            c4Off('c7tr2f');
            c4Off('c7tr3f');
            c4Off('c7gaw');
            c5Next('c7leash')
        }
    },

    {
        id: 'c7leash',
        ch: 7,
        main: 1,
        name: 'The Leashed President',
        at: [70, 32],
        pre: ['c7frog'],
        steps: () => [
            {
                t: 'fx',
                f: () =>
                {
                    c4At(23.3);
                    c7S().party = 1;
                    c7Party(1);
                    if (!PM.userData.c7frog) c7FrogOnP(1);
                    if (!PM.userData.c7cos) c7Costume(1);
                    c7WD([72, 30])
                }
            },
            go([70, 32.6], 'Locate Derek at the party',
            {
                r: 3.4
            }),
            {
                t: 'cine',
                run: c7SummonCine
            },
            c5List('Find out how the magical leash works', [
            {
                k: 'q7e1',
                l: 'Ask the girl the wizard was talking to',
                at: () => C7.girl && c4Live(C7.girl) ? [C7.girl.x, C7.girl.z] : [73.6, 31.6],
                act: 'Talk to Sierra',
                run: fin => c7Talk(C7.girl, 'The Leashed President', '"He said the leash only works while the staff is in his hand. He said it like he was bragging. Then he asked if I wanted to hold it."', [
                    ['"Did you?"', null]
                ], fin)
            },
            {
                k: 'q7e2',
                l: 'Watch what happens when he puts the staff down',
                at: () => C7.w && c4Live(C7.w) ? [C7.w.x + 2, C7.w.z + 2] : [72, 32],
                act: 'Watch the leash',
                run: fin =>
                {
                    const w = C7.w;
                    if (c4Live(w))
                    {
                        c7Say(w, 'Selfie! Everybody squeeze in!', 2.4);
                        if (w.c7staff) w.c7staff.visible = false;
                        if (w.c6orb) w.c6orb.visible = false;
                        if (C6.leash) C6.leash.line.material.color.set(0x333333)
                    }
                    c7T(() =>
                    {
                        if (c4Live(w))
                        {
                            if (w.c7staff) w.c7staff.visible = true;
                            if (w.c6orb) w.c6orb.visible = true
                        }
                        if (C6.leash) C6.leash.line.material.color.set(0xc9a4ff);
                        card(
                        {
                            title: 'The Leashed President',
                            sp: '',
                            text: 'He props the staff on a chair for a selfie. The leash goes slack and dim, and Derek\'s shoulders drop an inch. Then he grabs it again and the light snaps tight.',
                            ch: [
                                ['(The staff controls it.)', null]
                            ]
                        });
                        fin()
                    }, 2600)
                }
            }]),
            c5List('Investigate the wizard\'s staff', [
            {
                k: 'q7e3',
                l: 'Look at the runes on the staff (from a safe distance)',
                at: () => C7.w && c4Live(C7.w) ? [C7.w.x - 1.6, C7.w.z + 1.6] : [70, 32],
                act: 'Look at the runes',
                run: fin =>
                {
                    card(
                    {
                        title: 'The Leashed President',
                        sp: '',
                        text: 'Nine runes carved up the shaft. The ninth one glows the exact same color as Derek\'s leash, and pulses when he moves.',
                        ch: [
                            ['(Nine.)', null]
                        ]
                    });
                    fin()
                }
            },
            {
                k: 'q7e4',
                l: 'Look into the orb',
                at: () => C7.w && c4Live(C7.w) ? [C7.w.x + 1.4, C7.w.z - 1.2] : [70, 32],
                act: 'Look into the orb',
                run: fin =>
                {
                    const w = C7.w;
                    if (c4Live(w)) c6Spark(...c6Orb(w), 0xc9a4ff, 8);
                    card(
                    {
                        title: 'The Leashed President',
                        sp: '',
                        text: 'Inside the orb, tiny and turning: a frog, a collar, and a little pile of white dust. Every spell he cast that night in the woods, kept like trophies.',
                        ch: [
                            ['(Silas.)', null]
                        ]
                    });
                    fin()
                }
            }]),
            c5List('Discover the binding spell in the wizard\'s book', [
            {
                k: 'q7e5',
                l: 'Read the binding chapter in the coat check tent',
                at: () => [C7TENT[0] + .6, C7TENT[1] + 1.6],
                act: 'Read the binding chapter',
                run: fin =>
                {
                    c7PageStill('release').then(() =>
                    {
                        card(
                        {
                            title: 'The Leashed President',
                            sp: '',
                            text: 'THE LEASH OF NINEFOLD SHAME. "The familiar is RELEASED when the binder is bested in honest combat, or forswears his familiar by name."',
                            ch: [
                                ['(Bested in honest combat.)', null]
                            ]
                        });
                        fin()
                    })
                }
            }]),
            c5List('Find out what conditions allow Derek to be released', [
            {
                k: 'q7e6',
                l: 'Work it out with Grant',
                at: () => [C7TENT[0] + 2.6, C7TENT[1] + 2.6],
                act: 'Talk it through',
                run: fin =>
                {
                    c7GSay('So you beat a four-hundred-year-old wizard. In a fair fight. Easy.', 3);
                    c7T(() => c7Bub(DANNY, 'You said EASY like it\'s a joke.', 2.4), 2800);
                    c7T(() => c7GSay('It IS a joke, Danny.', 2.2), 5000);
                    c7T(() =>
                    {
                        card(
                        {
                            title: 'The Leashed President',
                            sp: '',
                            text: 'Derek goes free if the wizard loses a fair fight, or lets him go by name. Grant comes back if the wizard casts the reversal himself, staff in hand, with a drop of his own punch.\n\nEither way, the wizard has to lose.',
                            ch: [
                                ['"Then he loses."', null]
                            ]
                        });
                        fin()
                    }, 7200)
                }
            }]),
            c5List('Arrange a private conversation with Derek', [
            {
                k: 'q7e7',
                l: 'Get the ΚΚΓ sisters to pull the wizard onto the dance floor',
                at: () => C7.girl && c4Live(C7.girl) ? [C7.girl.x, C7.girl.z] : [73.6, 31.6],
                act: 'Ask the sisters',
                run: fin =>
                {
                    c7Talk(C7.girl, 'The Leashed President', '"A spell that makes your ex text you back? Say less."\n\nThree ΚΚΓ sisters drag the wizard to the middle of the dance floor. He props his staff on a chair so he can use both hands.', [
                        ['"Thank you."', () =>
                        {
                            const w = C7.w;
                            if (c4Live(w))
                            {
                                c7Blink2(w, C7DANCE[0], C7DANCE[1]);
                                if (w.c7staff) w.c7staff.visible = false;
                                if (w.c6orb) w.c6orb.visible = false
                            }
                        }]
                    ], fin)
                }
            },
            {
                k: 'q7e8',
                l: 'Meet Derek behind the VIP tent',
                need: () => c5S().d.q7e7,
                at: () => [C7TENT[0] - 3.4 + 1.3, C7TENT[1] - 1.6 + .6],
                act: 'Talk to Derek',
                run: fin => c7DerekTalk(fin)
            }])
        ],
        fin: () =>
        {
            const w = C7.w;
            if (c4Live(w))
            {
                if (w.c7staff) w.c7staff.visible = true;
                if (w.c6orb) w.c6orb.visible = true
            }
            c4Off('c7sm');
            c5Next('c7night')
        }
    },

    {
        id: 'c7night',
        ch: 7,
        main: 1,
        name: 'The Wizard\'s Night Out',
        at: C7BAR,
        pre: ['c7leash'],
        steps: () => [
            {
                t: 'fx',
                f: () =>
                {
                    c4At(23.75);
                    c7S().party = 1;
                    c7Party(1);
                    if (!PM.userData.c7frog) c7FrogOnP(1);
                    if (!PM.userData.c7cos) c7Costume(1);
                    c7WD(C7WPATH[0]);
                    toast('The wizard is having the night of his life. Vincent is thrilled.', 3600)
                }
            },
            c5List('Observe the wizard\'s activities throughout the party', C7NIGHT.map(([k, l, t]) => (
            {
                k,
                l,
                at: () => (
                {
                    q7f1: [C7BAR[0] + .6, C7BAR[1] + 3.4],
                    q7f2: [C7DANCE[0] - 3, C7DANCE[1] + 4.4],
                    q7f3: [C7STAGE[0] - 2, C7STAGE[1] + 5]
                })[k],
                act: 'Watch',
                run: fin =>
                {
                    c7NightTrick(k);
                    c7T(() =>
                    {
                        card(
                        {
                            title: 'The Wizard\'s Night Out',
                            sp: '',
                            text: t,
                            ch: [
                                ['(Unbelievable.)', null]
                            ]
                        });
                        fin()
                    }, 4200)
                }
            }))),
            c7SneakStep(
            {
                label: 'Find an opportunity to approach him without Vincent noticing',
                from: [C7GATE[0], C7GATE[1] - 1],
                to: [C7TENT[0] + 2.6, C7TENT[1] + 1.6],
                r: 3,
                tip: 'It\'s almost 11:40. Get to the VIP tent without Vincent getting a good look at you.',
                pre: () =>
                {
                    const
                    {
                        w
                    } = c7WD(C7WPATH[0]);
                    c7Blink2(w, C7TENT[0] + 1.2, C7TENT[1] - .6)
                }
            }),
            c5List('Recover the wizard\'s misplaced staff', [
            {
                k: 'q7f4',
                l: 'Ask around about the staff',
                at: () => [C7BAR[0] - 1, C7BAR[1] + 1.2],
                act: 'Ask the bartender',
                run: fin =>
                {
                    const b = c6Bro(...c7Free(C7BAR[0] - 1, C7BAR[1] - .4), 0,
                    {
                        tag: 'c7bt',
                        name: 'Owen Park',
                        house: 'asr'
                    });
                    c7Talk(b, 'The Wizard\'s Night Out', '"The old guy? He was waving a stick around after the funnel. Then he wasn\'t. He keeps asking everybody where his \'lady stick\' went."\n\n"He was standing by the ice tub."', [
                        ['"The ice tub."', null]
                    ], fin)
                }
            },
            {
                k: 'q7f5',
                l: 'Search the ice tub next to the bar',
                need: () => c5S().d.q7f4,
                at: () => [C7BAR[0] + 2.1, C7BAR[1] + .4],
                act: 'Dig through the ice',
                run: fin =>
                {
                    c7StaffOnP(1);
                    noise(.4, .15, 900);
                    c6Spark(P.x, 1.4, P.z, 0xc9a4ff, 14);
                    c7GSay('Danny, you are holding a live weapon at a frat party.', 2.8);
                    c7T(() =>
                    {
                        card(
                        {
                            title: 'The Wizard\'s Night Out',
                            sp: '',
                            text: 'Under forty pounds of ice, two cans of seltzer and one lost shoe: the staff. It\'s freezing. It hums. It doesn\'t zap you this time. He\'s had so much purple punch that even his wards are asleep.',
                            ch: [
                                ['(Got it.)', null]
                            ]
                        });
                        c4Off('c7bt');
                        fin()
                    }, 2200)
                }
            }],
            {
                start: () => c4Group('c7tub', 1, g =>
                {
                    const x = C7BAR[0] + 2.1,
                        z = C7BAR[1],
                        y = terrH(x, z);
                    c4M(new THREE.CylinderGeometry(.5, .42, .5, 16), mt(0x9aa0a8, .3, .7), x, y + .25, z, g);
                    for (let i = 0; i < 8; i++) c4M(bgeo(.12, .1, .12), mt(0xe8f4ff, .1), x + (rnd() - .5) * .6, y + .48, z + (rnd() - .5) * .6, g)
                })
            }),
            c5List('Locate the relevant pages in his spellbook', [
            {
                k: 'q7f6',
                l: 'Tear out the reversal page',
                at: () => [C7TENT[0] + .6, C7TENT[1] + 1.6],
                act: 'Tear out the reversal page',
                run: fin =>
                {
                    noise(.15, .1, 3000);
                    c7PageStill('counter').then(() =>
                    {
                        toast('Page 1 of 3: REVERSALS', 2200);
                        fin()
                    })
                }
            },
            {
                k: 'q7f7',
                l: 'Tear out the binding release page',
                at: () => [C7TENT[0] + .6, C7TENT[1] + 1.6],
                act: 'Tear out the release page',
                run: fin =>
                {
                    noise(.15, .1, 3000);
                    c7PageStill('release').then(() =>
                    {
                        toast('Page 2 of 3: THE LEASH OF NINEFOLD SHAME', 2200);
                        fin()
                    })
                }
            },
            {
                k: 'q7f8',
                l: 'Tear out the page about interrupting a grand spell',
                at: () => [C7TENT[0] + .6, C7TENT[1] + 1.6],
                act: 'Tear out the last page',
                run: fin =>
                {
                    noise(.15, .1, 3000);
                    c7PageStill('grand').then(() =>
                    {
                        c7S().pages = 1;
                        c7GSay('Words, punch, staff. In that order. Write that on your hand.', 2.8);
                        card(
                        {
                            title: 'The Wizard\'s Night Out',
                            sp: '',
                            text: 'INTERRUPTING A GRAND SPELL. "Words from the page. The caster\'s own brew. The caster\'s own staff. In that order."\n\nYou have all three.',
                            ch: [
                                ['(Now he just has to try something big.)', null]
                            ]
                        });
                        fin()
                    })
                }
            }]),
            {
                t: 'cine',
                run: c7VortexCine
            }
        ],
        fin: () =>
        {
            c4Group('c7tub', 0);
            c5Next('c7duel')
        }
    },

    {
        id: 'c7duel',
        ch: 7,
        main: 1,
        name: 'The Wizard\'s Last Stand',
        at: C7STAGE,
        pre: ['c7night'],
        steps: () => [
            {
                t: 'fx',
                f: () =>
                {
                    c7S().partyDone = 1;
                    if (P.inside !== 'c7nexus') goIn('c7nexus', 30, 46);
                    c7NexusCrowd(1);
                    if (!PM.userData.c7frog) c7FrogOnP(1);
                    if (!PM.userData.c7staff) c7StaffOnP(1);
                    toast('Merlin the Magnificent: four phases. Punch, kick, jump the shockwaves, roll out of the lightning.', 5200)
                }
            },
            c7BossStep(),
            {
                t: 'cine',
                run: c7DuelEnd
            }
        ],
        fin: () =>
        {
            c7BossEnd();
            c4Off('c7boss');
            c5Next('c7vincent')
        }
    },

    {
        id: 'c7vincent',
        ch: 7,
        main: 1,
        name: 'The Fall of Vincent',
        at: [84, 79],
        pre: ['c7duel'],
        steps: () => [
            {
                t: 'fx',
                f: () =>
                {
                    c4At(10.5);
                    c7S().grantBack = 1;
                    if (P.inside) goOut(84, 79);
                    else
                    {
                        P.x = 84;
                        P.z = 80;
                        P.y = terrH(P.x, P.z)
                    }
                }
            },
            c7C('The Fall of Vincent', 'Grant Ashby · ΑΣΡ President', '"Danny. Vincent is on the Delta Gamma Rho House lawn right now, giving a speech about how he\'s the only leader we need. Let\'s go give him some feedback."', [
                ['"Let\'s go."', null]
            ],
            {
                fx: () =>
                {
                    c4Off('c7esc');
                    const g = c4Dup('grant', ...c7Free(P.x + 1.4, P.z + .6), 0, Object.assign(
                    {
                        tag: 'c7esc',
                        pup: 1,
                        int: null
                    },
                    {}));
                    const d = c5Pres('Derek Vance', ...c7Free(P.x - 1.4, P.z + .6), 0,
                    {
                        tag: 'c7esc',
                        pup: 1,
                        house: 'dto',
                        title: 'ΔΤΩ President'
                    });
                    C7.ef = [g, d];
                    c7Bub(g, 'Vincent is on the ΔΓΡ House lawn right now, giving a speech. Let\'s go give him some feedback.', 8)
                }
            }),
            c7EscortStep(
            {
                label: 'Return to the Delta Gamma Rho house with Grant and Derek',
                to: [59, 36.5],
                r: 4,
                mk: () =>
                {
                    let [g, d] = C7.ef || [];
                    if (!c4Live(g)) g = c4Dup('grant', ...c7Free(P.x + 1.4, P.z + .6), 0,
                    {
                        tag: 'c7esc',
                        pup: 1,
                        int: null
                    });
                    if (!c4Live(d)) d = c5Pres('Derek Vance', ...c7Free(P.x - 1.4, P.z + .6), 0,
                    {
                        tag: 'c7esc',
                        pup: 1,
                        house: 'dto',
                        title: 'ΔΤΩ President'
                    });
                    C7.ef = [g, d];
                    return [g, d]
                },
                lines: ['I can still taste flies.', 'I am never wearing leather again. Ever.', 'He\'s going to act happy to see us. Watch.', 'Fingers. I have FINGERS.']
            }),
            {
                t: 'fx',
                f: () =>
                {
                    c7Gather(1)
                }
            },
            go([57.4, 34.5], 'Interrupt Vincent\'s gathering with the brothers',
            {
                press: 1,
                act: 'Walk up to the stage',
                r: 4,
                start: () => c7Gather(1)
            }),
            {
                t: 'cine',
                run: c7Interrupt
            },
            c5List('Make the case to the brothers at the stage', C7CASE.map(([k, l]) => (
            {
                k,
                l,
                at: () => [C6RAM[0] + (C7CASE.findIndex(r => r[0] === k) - 2) * 1.2, C6RAM[1] - 1.2],
                act: l.split(' ').slice(0, 3).join(' '),
                run: fin => c7CaseScene(k, fin)
            })),
            {
                start: () => c7Gather(1)
            }),
            {
                t: 'cine',
                run: c7Confront
            },
            {
                t: 'cine',
                run: c7PersuadeCine
            },
            {
                t: 'cine',
                run: c7VincentFalls
            },
            {
                t: 'cine',
                run: c7Ending
            }
        ],
        fin: () =>
        {
            c7CleanAll();
            c7S().restored = 1;
            c6GrantHide(0);
            toast('Chapter 7 complete. Delta Gamma Rho is over. Grant has fingers again.', 5200)
        }
    }
];
// a plain puppet for a checklist (a talker)
function c6Pup_(cl, x, z, a, o)
{
    const [X, Z] = c7Free(x, z);
    return c4Pup(cl, X, Z, a, Object.assign(
    {
        lvl: 3
    }, o))
}
M.push(...C7M);
