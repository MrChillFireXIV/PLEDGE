/* V587 every pledge-job "special case" is acted out, not just a line of text. Pressing E at a special-case spot now plays a short scene:
   the camera frames Danny with the landmark behind him, he does the thing the task names in his job's way (sings with the mic, tallies
   on the clipboard, kicks the board up, crouches and peers, holds the fruit up, swings the club, shouts through the cone, dives flat…),
   the job's marks float up off him (notes, numbers, raindrops, "UGH!"), he says his line in the conversation box, and the people nearby turn
   and react. Jobs that serve someone (pouch, snack) or lead someone (captain, hype, mascot) bring a person in to receive it or join in.
   Each job's act is one entry in PQSPA:
     pose: arm pose while acting (see pqSpPose), lean/dy: body lean and height (a dive lies flat), hop: little jumps,
     fx: what floats up, col: its colour, snd: [freq, wave], who: a clique that walks in (serve/lead), give: what is handed over,
     react: lines the onlookers say. */
const PQSPA = {
    popstar:
    {
        pose: 'mic',
        fx: ['♪', '♫', '♪', '♬'],
        col: '#ffd84a',
        snd: [523, 'triangle'],
        react: ['Encore!', 'Is he… good?', 'Sing it, pledge!', 'Someone film this.']
    },
    stats:
    {
        pose: 'write',
        fx: ['1', '2', '3', '…', '412', '413'],
        col: '#e8f0ff',
        snd: [880, 'square'],
        react: ['Is he counting us?', 'What is he writing?', 'Nerd.', 'Get my good side.']
    },
    skate:
    {
        pose: 'skate',
        hop: 3,
        fx: ['!', 'OLLIE', '★'],
        col: '#9af7ff',
        snd: [300, 'sawtooth'],
        react: ['Sick!', 'Do it again!', 'Not on the stairs, man.', 'Whoa.']
    },
    burglar:
    {
        pose: 'sneak',
        lean: .35,
        dy: -.18,
        fx: ['…', '?', '👀'],
        col: '#c8c8d8',
        snd: [220, 'sine'],
        react: ['Is that guy… lurking?', 'Hey. What are you doing?', 'Weird.', 'Keep walking.']
    },
    fruit:
    {
        pose: 'present',
        fx: ['✦', '♥', '✦'],
        col: '#ffb070',
        snd: [660, 'triangle'],
        react: ['Is he talking to a fruit?', 'That fruit has seen things.', 'Respect the fruit.', 'Huh.']
    },
    ouija:
    {
        pose: 'present',
        fx: ['👻', '?', 'oooOOO'],
        col: '#cfe8ff',
        snd: [180, 'sine'],
        react: ['Did it just get cold?', 'Stop. That\'s not funny.', 'I felt that.', 'Nope. Leaving.']
    },
    caveman:
    {
        pose: 'club',
        hop: 1,
        fx: ['UGH!', 'OOGA!', '!'],
        col: '#ffb24a',
        snd: [110, 'sawtooth'],
        react: ['Easy, buddy.', 'Is that a club?', 'Primal.', 'Okay, caveman.']
    },
    cone:
    {
        pose: 'shout',
        fx: ['HEY!', 'STOP!', '📣'],
        col: '#ff9a3a',
        snd: [440, 'square'],
        react: ['Why is he yelling through a cone?', 'We can hear you!', 'Okay, okay.', 'Ow, my ears.']
    },
    weather:
    {
        pose: 'point',
        fx: ['☀', '☁', '🌧', '⚡'],
        col: '#bfe4ff',
        snd: [600, 'triangle'],
        react: ['Is it going to rain?', 'He\'s usually right.', 'Thanks, weather guy.', 'Should I get an umbrella?']
    },
    basketball:
    {
        pose: 'dribble',
        hop: 2,
        fx: ['🏀', 'swish', '!'],
        col: '#ff9a4a',
        snd: [200, 'square'],
        react: ['Nice handles.', 'Is that the same ball?', 'Pass it!', 'Ball is life, I guess.']
    },
    pouch:
    {
        pose: 'give',
        who: 'brothers',
        give: 1,
        fx: ['✓', '👝'],
        col: '#9cf0a0',
        snd: [700, 'triangle'],
        react: ['About time, pledge.', 'Good pledge.', 'Took you long enough.', 'Thanks, pledge.']
    },
    grenade:
    {
        pose: 'dive',
        lean: -1.45,
        dy: .18,
        fx: ['GRENADE!', '💥', '!'],
        col: '#ffd060',
        snd: [140, 'sawtooth'],
        react: ['What is he doing?!', 'It\'s a FRISBEE, man.', 'Hero.', 'Get up, dude.']
    },
    morning:
    {
        pose: 'shout',
        fx: ['BRRRAP!', '♪', '📯'],
        col: '#ffe070',
        snd: [392, 'square'],
        react: ['It\'s SIX A.M.!', 'Shut UP!', 'I was asleep!', 'Every. Day.']
    },
    delinquent:
    {
        pose: 'reach',
        fx: ['hehe', '✦', '!'],
        col: '#b6ff6a',
        snd: [520, 'square'],
        react: ['He did NOT just do that.', 'Ha! Classic.', 'Somebody\'s getting expelled.', 'I didn\'t see anything.']
    },
    captain:
    {
        pose: 'salute',
        who: 'pledges',
        fx: ['ΑΣΡ', '★', '!'],
        col: '#ffd84a',
        snd: [494, 'triangle'],
        react: ['Yes, captain.', 'Look at him go.', 'Pledges, eyes front.', 'Fall in!']
    },
    hype:
    {
        pose: 'hype',
        hop: 3,
        who: 'students',
        fx: ['🔊', 'LET\'S GO!', '♪', '♫'],
        col: '#ff7ae0',
        snd: [330, 'sawtooth'],
        react: ['AYYY!', 'Turn it up!', 'This is my song!', 'Okay, I\'m dancing.']
    },
    snack:
    {
        pose: 'give',
        who: 'students',
        give: 1,
        fx: ['🍪', 'yum', '✓'],
        col: '#ffd0a0',
        snd: [700, 'triangle'],
        react: ['Free food?', 'Oh, these are good.', 'Can I take two?', 'Bless you, pledge.']
    },
    scribe:
    {
        pose: 'write',
        fx: ['✎', '"', '…'],
        col: '#f4f0e0',
        snd: [990, 'sine'],
        react: ['Did you write that down?', 'Don\'t quote me.', 'Is that a toga?', 'Off the record.']
    },
    mascot:
    {
        pose: 'hype',
        hop: 2,
        who: 'students',
        fx: ['GO CATS!', '★', '!'],
        col: '#ffd84a',
        snd: [523, 'square'],
        react: ['GO CATS!', 'Photo! Photo!', 'Who\'s in there?', 'Ram, ram, ram!']
    }
};

/* tasks whose action isn't the job's usual one (key: job + task index) */
const PQSPO = {
    grenade3:
    {
        pose: 'salute',
        lean: 0,
        dy: 0,
        fx: ['SIR!', '★'],
        react: ['At ease, pledge.', 'Nice salute.', 'Stand up straight!']
    },
    caveman0:
    {
        pose: 'bow',
        hop: 0,
        fx: ['ooh', '✦'],
        react: ['Is he… praying to the rock?', 'Respect the Rock, I guess.']
    },
    caveman1:
    {
        pose: 'shout',
        hop: 0
    },
    caveman4:
    {
        pose: 'give',
        hop: 0,
        who: 'townies',
        give: 1,
        fx: ['✦', '?'],
        react: ['What am I supposed to do with a rock?', 'Fine. One banana.']
    },
    cone3:
    {
        fx: ['SHHH!', 'shh', '🤫'],
        react: ['YOU shush!', 'Ironic.', 'We\'re studying!']
    },
    cone4:
    {
        pose: 'give',
        fx: ['🚧', '…'],
        react: ['Did he just take it back?', 'Uh. Thanks?']
    },
    basketball0:
    {
        pose: 'bow',
        hop: 0,
        fx: ['🏀', '✦'],
        react: ['The Big O deserves it.', 'Respect.']
    },
    weather4:
    {
        pose: 'mic',
        fx: ['☎', '☀', '☁'],
        react: ['Who is he calling?', 'The Herald prints that?']
    },
    ouija4:
    {
        pose: 'reach',
        fx: ['knock', 'knock', 'KNOCK'],
        react: ['Did something knock back?', 'Nope. Nope.']
    },
    mascot0:
    {
        pose: 'bow',
        hop: 0,
        who: null,
        fx: ['🐏', '✦'],
        react: ['He\'s bowing to the ram.', 'Ram, ram, ram!']
    },
    captain2:
    {
        pose: 'present'
    },
    captain3:
    {
        pose: 'point',
        who: null
    },
    captain4:
    {
        pose: 'reach',
        who: null
    },
    burglar2:
    {
        pose: 'reach',
        lean: .15,
        dy: 0
    }
};

/* arm poses for the act, written each frame after the walk/idle animation (t = seconds into the act) */
function pqSpPose(pm, pose, t)
{
    const p = pm.P;
    if (!p) return;
    const w = Math.sin(t * 7),
        R = (b, x, y, z) => b && b.rotation.set(x, y, z);
    switch (pose)
    {
        case 'mic':
            R(p.aR, -1.15, 0, .2);
            R(p.eR, -1.6, 0, 0);
            R(p.aL, -.2 - .5 * Math.max(0, w), 0, -.5 - .3 * Math.max(0, w));
            break;
        case 'write':
            R(p.aL, -.8, 0, .25);
            R(p.eL, -1.3, 0, 0);
            R(p.aR, -.7, 0, -.15);
            R(p.eR, -1.3 + .12 * w, 0, 0);
            if (p.head) p.head.rotation.x = .35;
            break;
        case 'skate':
        case 'hype':
            R(p.aR, -2.6 + .3 * w, 0, .3);
            R(p.aL, -2.6 - .3 * w, 0, -.3);
            R(p.eR, -.4, 0, 0);
            R(p.eL, -.4, 0, 0);
            break;
        case 'sneak':
            R(p.aR, -.6, 0, .1);
            R(p.eR, -1.2, 0, 0);
            R(p.aL, -.6, 0, -.1);
            R(p.eL, -1.2, 0, 0);
            if (p.head) p.head.rotation.y = .5 * Math.sin(t * 2.2);
            break;
        case 'present':
            R(p.aR, -1.9, 0, .1);
            R(p.eR, -.3, 0, 0);
            R(p.aL, -1.9, 0, -.1);
            R(p.eL, -.3, 0, 0);
            break;
        case 'club':
        {
            const k = (t * 1.6) % 1,
                up = k < .6 ? k / .6 : 1 - (k - .6) / .4 * 1.6;
            R(p.aR, -2.9 * Math.max(-.2, up), 0, .2);
            R(p.eR, -.3, 0, 0);
            break
        }
        case 'shout':
            R(p.aR, -1.45, 0, .05);
            R(p.eR, -1.2, 0, 0);
            R(p.aL, -1.4, 0, -.05);
            R(p.eL, -1.25, 0, 0);
            if (p.head) p.head.rotation.x = -.15;
            break;
        case 'point':
            R(p.aR, -2.4, 0, .35 + .1 * w);
            R(p.eR, -.1, 0, 0);
            if (p.head) p.head.rotation.x = -.35;
            break;
        case 'dribble':
            R(p.aR, -.5 + .35 * Math.abs(w), 0, .15);
            R(p.eR, -.8, 0, 0);
            break;
        case 'give':
        case 'reach':
            R(p.aR, -1.4, 0, .05);
            R(p.eR, -.25, 0, 0);
            break;
        case 'bow':
            R(p.aR, .25, 0, .1);
            R(p.aL, .25, 0, -.1);
            break;
        case 'salute':
            R(p.aR, -2.2, 0, -.55);
            R(p.eR, -2.3, 0, 0);
            break;
        case 'dive':
            R(p.aR, -2.9, 0, .4);
            R(p.aL, -2.9, 0, -.4);
            break
    }
}

/* the spot's landmark, or the most open direction, for Danny to face and the camera to look past */
function pqSpFace(id)
{
    try
    {
        const p = pqPlace(id);
        if (p && p[2] != null && Math.hypot(p[2] - P.x, p[3] - P.z) > 1) return Math.atan2(p[2] - P.x, p[3] - P.z)
    }
    catch (e)
    {}
    return P.face
}

/* returns false when the scene can't play here (then the old toast-and-line version runs) */
function pqSpScene(k, i, line, done)
{
    const A = PQSPA[k] && Object.assign(
    {}, PQSPA[k], PQSPO[k + i] ||
    {});
    if (A && A.pose === 'bow' && A.lean == null) A.lean = .6;
    if (!A || P.inside || CINE || mode !== 'play' || typeof c6Cine !== 'function') return false;
    const D = PQ[k],
        id = D.sp[i][0],
        lmF = pqSpFace(id);
    c6Cine(async () =>
    {
        /* Danny turns from the landmark toward the camera side, so the landmark is behind him in the shot */
        const face = lmF + PI,
            x = P.x,
            z = P.z,
            y0 = PM ? PM.position.y : terrH(x, z),
            fy = y0 - terrH(x, z); /* dmgNum adds terrH: lift the marks from Danny's real ground (pavement, slopes) */
        c4DanAt(x, z, face);
        const Dn = C4.dan;
        Dn.look = null;
        /* the camera's side: the first angle whose line to Danny is open ground (statue bases, planters and walls sit right by these landmarks) */
        let camA = face + .55;
        for (const o of [.55, -.55, .9, -.9, .25, -.25, 1.3, -1.3, 1.7, -1.7])
        {
            const a = face + o;
            let ok = 1;
            for (let d = .9; d <= 4.6 && ok; d += .45)
                if (!freeAt(x + Math.sin(a) * d, z + Math.cos(a) * d, .25) || camTop(x + Math.sin(a) * d, z + Math.cos(a) * d) > y0 + 1.2) ok = 0;
            if (ok)
            {
                camA = a;
                break
            }
        }
        const shot = (r, h, k2) => c4Shot([x + Math.sin(camA) * r, y0 + h, z + Math.cos(camA) * r], [x - Math.sin(face) * 2.2, y0 + 1.25, z - Math.cos(face) * 2.2], k2);
        shot(4.4, 1.9, 0);
        await c4Wt(.35);
        /* someone comes to receive it, or to join in */
        let guest = [];
        if (A.who)
        {
            const n = A.who === 'pledges' ? 2 : A.give ? 1 : 3;
            for (let j = 0; j < n; j++)
            {
                /* beside him and behind him (the landmark side), never between him and the camera: one who takes something stands at his side */
                const side = camA - face > 0 ? -1 : 1,
                    ga = A.give ? face + side * 1.45 : face + PI + (j - (n - 1) / 2) * .95,
                    gr = A.give ? 1.2 : 1.9,
                    gx = x + Math.sin(ga) * gr,
                    gz = z + Math.cos(ga) * gr,
                    [sx, sz] = c3Free(x + Math.sin(ga) * 6, z + Math.cos(ga) * 6);
                try
                {
                    const g = c4Pup(A.who === 'students' ? pick(['athletes', 'studentgov', 'sororities', 'activists']) : 'brothers', sx, sz, ga + PI,
                    {
                        tag: 'pqsp',
                        lvl: 3
                    });
                    c4To(g, gx, gz, 3);
                    g.pup.look = [x, z];
                    guest.push(g)
                }
                catch (e)
                {}
            }
            await c4Wt(1.6)
        }
        /* the act */
        const t0 = TT;
        Dn.post = pm => pqSpPose(pm, A.pose, TT - t0);
        if (A.lean != null) Dn.lean = A.lean;
        if (A.dy != null) Dn.dy = A.dy;
        if (A.pose === 'dive') sfx('hit');
        let hopT = 0,
            fxT = 0;
        const actFor = async s =>
        {
            const end = TT + s;
            while (TT < end)
            {
                const dt = 1 / 30;
                await c4Wt(dt);
                if ((fxT -= dt) <= 0)
                {
                    fxT = .38;
                    dmgNum(x + (rnd() - .5) * .8, fy + 2.1 + rnd() * .4, z + (rnd() - .5) * .8, pick(A.fx), A.col);
                    tone(A.snd[0] * (1 + (rnd() < .5 ? 0 : .25)), .09, A.snd[1], .04)
                }
                if (A.hop && (hopT -= dt) <= 0)
                {
                    hopT = 1.1 / A.hop;
                    Dn.dy = .35
                }
                if (A.hop && Dn.dy > 0) Dn.dy = Math.max(0, Dn.dy - dt * 1.4);
                if (A.who === 'students' && !A.give)
                    for (const g of guest)
                        if (c4Live(g)) g.pup.st = Math.sin(TT * 6 + g.uid) > 0 ? 'wave' : ''
            }
        };
        await actFor(1.4);
        /* what is handed over goes from Danny to the guest */
        if (A.give && guest[0] && c4Live(guest[0]))
        {
            const g = guest[0];
            g.pup.st = 'carry';
            dmgNum(g.x, fy + 2.1, g.z, A.fx[0], A.col);
            sfx('ok');
            setTimeout(() =>
            {
                if (g.pup) g.pup.st = ''
            }, 1200)
        }
        if (A.who === 'pledges')
            for (const g of guest)
                if (c4Live(g)) g.pup.st = 'wave';
        shot(3.4, 1.7, 1.2);
        await c8Lines([
            [DANNY, line]
        ]);
        await actFor(.6);
        /* onlookers react: guests first, then a couple of passers-by who stop and turn */
        const on = guest.filter(c4Live).concat((() =>
        {
            try
            {
                return NP.filter(m => !m.auth && !m.temp && !m.actor && !m.foe && !m.down && !m.hidden && !m.int && Math.hypot(m.x - x, m.z - z) < 14).slice(0, 2)
            }
            catch (e)
            {
                return []
            }
        })());
        on.slice(0, 3).forEach((n, j) => setTimeout(() =>
        {
            try
            {
                bubble(n, A.react[(j + i) % A.react.length], 2.2)
            }
            catch (e)
            {}
        }, j * 350));
        await c4Wt(1.4);
        Dn.post = null;
        Dn.lean = 0;
        Dn.dy = 0;
        for (const g of guest)
            if (c4Live(g))
            {
                const a = Math.atan2(g.x - x, g.z - z);
                c4To(g, x + Math.sin(a) * 9, z + Math.cos(a) * 9, 2.6)
            }
        setTimeout(() => c4Off('pqsp'), 3500)
    }, () =>
    {
        if (C4.dan)
        {
            C4.dan.post = null;
            C4.dan.lean = 0;
            C4.dan.dy = 0;
            c4DanFree()
        }
        done && done()
    });
    return true
}
