/* V576 anyone can be punched at any time. Punching someone who is part of the task being played (a story character: a cutscene actor, a
   puppet, someone the task spawned) makes their whole group come for Danny, the way the Chapter 4 All-Stars do: they take no damage, rush him,
   tackle him one after another, the one he hit tells him off, and the task starts over from its beginning.
   Their group: the people of the same house (or the same title, like 'Delta Tau Omega', or else the same clique) from the same task, within 20 m, up to four. */
const SBR = {
    on: null
};

function sbMine(t)
{
    if (!AM || !t || t.c5hd || t.dummy || t.kid || t.mute || t.ally || t.follow || t.c4star || t.foe || t.boss || t.aggro || t.down || t.isP) return false;
    const st = curStep();
    if (st && st.t === 'fight') return false;
    return !!(t.actor || t.pup || AM.temps.includes(t))
}

function sbGroup(t)
{
    const gk = n => n.house || n.title || n.cl,
        same = n => gk(n) === gk(t),
        d = n => Math.hypot(n.x - t.x, n.z - t.z);
    return [t].concat(NP.filter(n => n !== t && sbMine(n) && !n.hidden && n.g && n.g.visible && (n.int || null) === (P.inside || null) && d(n) < 20 && same(n)).sort((a, b) => d(a) - d(b)).slice(0, 3))
}

/* a real NPC driven like a cutscene puppet for the brawl (the pattern the sensei scenes use); put back afterwards */
function sbPup(n)
{
    const k = {
        n,
        x: n.x,
        z: n.z,
        a: n.a,
        had: !!n.pup,
        actor: n.actor,
        grab: n.grab,
        noTalk: n.noTalk,
        pv: n.pup ? Object.assign(
        {}, n.pup) : null
    };
    if (!n.pup)
    {
        n.actor = 1;
        n.grab = 1;
        n.noTalk = 1;
        n.pup = {
            tx: n.x,
            tz: n.z,
            v: 6.6,
            st: '',
            t: rnd() * 9,
            face: n.a,
            lean: 0,
            lie: 0
        };
        if (n.g)
        {
            if (n.g.userData.lazy) bodyBuild(n.g);
            n.g.rotation.order = 'YXZ'
        }
        C4.pups.push(n)
    }
    else
    {
        n.pup.v = 6.6;
        n.pup.st = ''
    }
    return k
}

function sbUnpup(k)
{
    const n = k.n;
    if (!n) return;
    if (!k.had)
    {
        delete n.pup;
        n.actor = k.actor;
        n.grab = k.grab;
        n.noTalk = k.noTalk;
        C4.pups = C4.pups.filter(q => q !== n);
        if (n.g) n.g.rotation.set(0, n.a, 0)
    }
    else if (n.pup && k.pv)
    {
        Object.assign(n.pup, k.pv,
        {
            lie: 0,
            lean: 0
        });
        n.x = k.x;
        n.z = k.z;
        n.pup.tx = k.x;
        n.pup.tz = k.z
    }
}

function sbHit(t, dmg)
{
    if (SBR.on && SBR.on.g.some(k => k.n === t))
    {
        dmgNum(t.x, 2.4, t.z, '-' + Math.max(1, Math.round(dmg || 1)), '#ffffff');
        flinch(t.g, t.x - P.x, t.z - P.z);
        sfx('hit');
        return true
    }
    if (SBR.on || !sbMine(t)) return false;
    const G = sbGroup(t);
    SBR.on = {
        t: 0,
        go: 0,
        lead: t,
        m: AM.m,
        g: G.map(sbPup)
    };
    big('YOU SWUNG AT ' + String(t.name || 'THEM').toUpperCase(), 1800);
    sfx('whistle');
    const L = ['Oh, it\'s like THAT?', 'GET HIM!', 'You picked the wrong one.', 'Bro. BRO.'];
    G.forEach((n, i) => bubble(n, L[i % L.length], 2));
    dmgNum(t.x, 2.4, t.z, '-' + Math.max(1, Math.round(dmg || 1)), '#ffffff');
    flinch(t.g, t.x - P.x, t.z - P.z);
    sfx('hit');
    return true
}

function sbTick(dt)
{
    const B = SBR.on;
    if (!B || B.go || mode !== 'play') return;
    B.t += dt;
    let first = null;
    for (const k of B.g)
    {
        const n = k.n;
        if (!NP.includes(n) || !n.pup) continue;
        const dx = P.x - n.x,
            dz = P.z - n.z,
            d = Math.hypot(dx, dz);
        c4To(n, P.x - dx / (d || 1) * .55, P.z - dz / (d || 1) * .55);
        n.pup.look = [P.x, P.z];
        if (d < 1.05 && B.t > 1.2 && !first) first = n
    }
    if (first || B.t > 8)
    {
        B.go = 1;
        sbCine(first || B.lead)
    }
}

async function sbCine(first)
{
    const B = SBR.on,
        live = B.g.map(k => k.n).filter(n => NP.includes(n) && n.pup),
        order = [first].concat(live.filter(n => n !== first)),
        lead = NP.includes(B.lead) ? B.lead : order[0];
    c6Cine(async () =>
    {
        c4DanAt(P.x, P.z, P.face);
        const D = C4.dan,
            y0 = PM.position.y,
            shot = (a, r, h, k) => c4Shot([P.x + Math.sin(a) * r, y0 + h, P.z + Math.cos(a) * r], [P.x, y0 + .6, P.z], k);
        for (let k = 0; k < order.length; k++)
        {
            const n = order[k],
                ang = Math.atan2(n.x - P.x, n.z - P.z) + [0, .77, -.77, 1.5][k % 4];
            if (k === 0) shot(ang + 1.6, 4.6, 3.3, 0);
            else
            {
                const sx = P.x + Math.sin(ang) * 4.2,
                    sz = P.z + Math.cos(ang) * 4.2;
                n.x = sx;
                n.z = sz;
                c4To(n, sx, sz);
                shot(ang + 1.4, 4.8, 3.4, 1.2);
                bubble(n, ['', 'My turn.', 'Hold still!', 'And one more.'][k % 4], 1.4);
                await c4Wt(.55)
            }
            n.pup.v = 9;
            n.pup.look = null;
            c4To(n, P.x + Math.sin(ang) * .35, P.z + Math.cos(ang) * .35);
            await c4Wt(k === 0 ? .15 : .4);
            D.face = Math.atan2(n.x - P.x, n.z - P.z);
            P.face = D.face;
            D.lean = -1.45;
            D.dy = .18;
            n.pup.lie = .85;
            sfx('hit');
            noise(.14, .18, 260);
            try
            {
                feelHit('down')
            }
            catch (e)
            {}
            big(['TACKLED', 'TACKLED AGAIN', 'AND AGAIN', 'AND AGAIN'][k % 4], 900);
            await c4Wt(1.1);
            n.pup.lie = 0;
            c4To(n, P.x + Math.sin(ang) * 1.6, P.z + Math.cos(ang) * 1.6, 3);
            if (k < order.length - 1)
            {
                D.lean = -.6;
                D.dy = .06;
                c4DanSay(['Okay. Okay, I\'m fine.', 'Wait, wait, wait—', 'Come on—'][k % 3], 1);
                await c4Wt(.8)
            }
        }
        await c4Wt(.6);
        /* the one he hit stands over him */
        D.lean = -1.5;
        D.dy = .18;
        c4To(lead, P.x + 1.1, P.z + .6, 3);
        await c4Wt(.9);
        c4Look(lead, P.x, P.z);
        shot(Math.atan2(lead.x - P.x, lead.z - P.z) + 2.4, 3.2, 2.6, .8);
        await c4Wt(.5);
        await c1Line(lead, pick(['Stay down. And next time, keep your hands to yourself.', 'You done? Good. Get up. We\'re doing this again from the top, and you keep it together this time.', 'That\'s what happens when you swing at one of us. Now we start over.']), 'Okay. Okay. Starting over.')
    }, () => sbEnd(),
    {
        noskip: 1
    })
}

/* everyone back as they were, Danny up, and the task from its beginning */
function sbEnd()
{
    const B = SBR.on;
    SBR.on = null;
    if (!B) return;
    if (C4.dan)
    {
        C4.dan.lean = 0;
        C4.dan.dy = 0
    }
    try
    {
        c4DanFree()
    }
    catch (e)
    {}
    PM.rotation.set(0, P.face, 0);
    for (const k of B.g) sbUnpup(k);
    const m = B.m;
    if (!AM || AM.m !== m) return;
    try
    {
        AM.temps.forEach(despawn);
        AM = null;
        if (m.reset) m.reset()
    }
    catch (e)
    {
        console.warn('sbEnd reset', e);
        AM = null
    }
    setGoal(null);
    startMission(m);
    toast('Keep your hands to yourself: "' + m.name + '" starts over.', 3200);
    updObj()
}
