// ================================================================ MISSIONS ENGINE
function setBB(k)
{
    S.bb = k;
    if (k === 'reese') money(40);
    toast(BBN[k][0] + ' is your Big Brother.')
}
const mDone = id => !!S.done[id];
// V176 flag football can't be failed for good: a loss offers a rematch on the spot, or Danny walks away and lines up again later
function evRun(st)
{
    startEvent(st.ev, w =>
    {
        if (w)
        {
            const r = st.ok && st.ok();
            if (AM) nextStep(r);
            return
        }
        if (st.ev !== 'football')
        {
            failMission(MGQUIT ? 'You walked away from the game.' : (st.lose || 'You lost.'));
            return
        }
        const bb = S.bb && NN[S.bb] ? NN[S.bb] : null,
            sp = bb ? bb.name + ' · Big Brother' : 'Flag Football';
        card(
        {
            title: 'Flag Football',
            sp,
            text: bb ? '"That\'s three downs. Shake it off, pledge. Line up and run it again."' : 'Three downs, no touchdown. The other team is already lining up again.',
            ch: [
                ['Run it back', () =>
                {
                    if (AM && curStep() === st) evRun(st)
                }],
                ['Walk away for now (line up again later)', () =>
                {
                    toast('Line up at the south end of the stadium field whenever you\'re ready.', 3200)
                }]
            ]
        })
    })
}

function mWho(m)
{
    return m.whoF ? m.whoF() : m.who
}

function mAt(m)
{
    const w = mWho(m);
    if (w && NN[w]) return npcSpot(w);
    return typeof m.at === 'function' ? m.at() : m.at
}

function availM()
{
    if (AM) return [];
    return M.filter(m => !m.auto && !S.done[m.id] && (m.side ? S.ch >= m.ch : m.ch === S.ch) && (!m.pre || m.pre.every(mDone)) && (mWho(m) || m.at))
}

function startMission(m)
{
    try
    {
        chapUnlock(m.id)
    }
    catch (e)
    {} /* V230 starting a quest unlocks it on the Chapters screen */
    AM = {
        m,
        steps: m.steps().map(s => Object.assign(
        {}, s)),
        i: 0,
        temps: []
    };
    sfx('ok');
    runStep()
}

function curStep()
{
    return AM && AM.steps[AM.i]
}

function runStep()
{
    const st = curStep();
    if (!st) return finishMission();
    st.t0 = TT;
    if (st.t === 'card')
    {
        if (st.fx) st.fx();
        card(
        {
            title: st.title,
            sp: st.sp,
            text: st.tx,
            alert: st.alert,
            focus: st.alert ? null : sceneActor(st.sp),
            ch: (st.ch || [
                ['Continue', null]
            ]).map(([l, f, d, c, tn]) => [l, () =>
            {
                const s0 = S.standing,
                    r = f && f();
                TONED = S.standing - s0;
                if (THM && (THM.state === 'cine' || THM.state === 'spin' || THM.state === 'retract'))
                {
                    const w = setInterval(() =>
                    {
                        if (THM.state === 'done' || !THM.state)
                        {
                            clearInterval(w);
                            if (AM) nextStep(r)
                        }
                    }, 150)
                }
                else if (AM) nextStep(r)
            }, d, c, tn])
        });
        return
    }
    if (st.t === 'fx')
    {
        const r = st.f();
        if (THM && (THM.state === 'cine' || THM.state === 'spin' || THM.state === 'retract'))
        {
            const w = setInterval(() =>
            {
                if (THM.state === 'done' || !THM.state)
                {
                    clearInterval(w);
                    if (AM) nextStep(r)
                }
            }, 150)
        }
        else if (AM) nextStep(r);
        return
    }
    if (st.t === 'cine')
    {
        (st.run || introCine)(() =>
        {
            if (AM && curStep() === st) nextStep()
        });
        return
    }
    clearActors();
    if (st.start) st.start();
    if (st.guards) st.guards.forEach(([cl, lvl, x1, z1, x2, z2]) =>
    {
        const n = spawn(cl, 'lake',
        {
            x: x1,
            z: z1,
            lvl,
            temp: 1,
            mode: 'guard',
            patrol: [
                [x1, z1],
                [x2, z2]
            ],
            name: cl === 'oldguard' ? 'Old Guard Watchman' : undefined
        });
        n.stepTemp = st;
        AM.temps.push(n)
    });
    if (st.t === 'fight')
    {
        st.foes_ = st.foes.map(([cl, lvl, name], i) =>
        {
            const a = i / st.foes.length * TAU,
                n = spawn(cl, 'quad', Object.assign(
                {
                    x: st.x + Math.cos(a) * 2.2,
                    z: st.z + Math.sin(a) * 2.2,
                    lvl,
                    temp: 1,
                    mode: 'idle',
                    name: name || undefined
                }, st.fo ||
                {}));
            n.foe = 1;
            AM.temps.push(n);
            if (st.mk) st.mk(n, i);
            return n
        }); /* V422 st.fo: extra spawn options for every foe, st.mk(n,i): dress each one up (the hooded figures in Disappearance) */
        if (st.ally && !NP.some(q => q.ally && q.temp && AM.temps.includes(q))) spawnAlly(st.ally)
    }
    if (st.chasers)
    {
        st.chasers.forEach(([cl, lvl], i) =>
        {
            const n = spawn(cl, 'lake',
            {
                x: P.x - 3 + i * 1.5,
                z: P.z - 5,
                lvl,
                temp: 1,
                name: 'Old Guard'
            });
            n.foe = 1;
            n.aggro = 1;
            n.tgt = 'P';
            AM.temps.push(n)
        })
    }
    refreshGoal(1);
    updObj()
}

function nextStep(ins)
{
    const st = curStep();
    if (st)
    {
        AM.temps.filter(n => n.stepTemp === st).forEach(n =>
        {
            despawn(n)
        });
        AM.temps = AM.temps.filter(n => n.stepTemp !== st)
    }
    if (ins && ins.length) AM.steps.splice(AM.i + 1, 0, ...ins.map(s => Object.assign(
    {}, s)));
    AM.i++;
    runStep()
}

function spawnAlly(who)
{
    let k = who === 'bb' ? S.bb : who;
    if (!k || (who === 'bb' && k === 'reese')) return;
    const src = NN[k];
    const n = spawn('brothers', 'greek',
    {
        x: P.x + 1.5,
        z: P.z + 1.5,
        lvl: src ? src.lvl : 6,
        lvAbs: 1,
        temp: 1,
        ally: 1,
        name: src ? src.name : 'Brother',
        shirt: k === 'tank' ? 0x7d1f2c : 0x3f5a3a,
        sleeve: k === 'tank' ? 0xeae4d4 : 0x3f5a3a,
        scale: k === 'tank' ? 1.12 : 1,
        hair: 0x151515,
        skin: k === 'tank' ? 0x9b6640 : 0xe0ac80,
        mode: 'idle'
    });
    n.hp = n.mhp = 140;
    AM.temps.push(n);
    bubble(n, "I've got your back.")
}
/* V222: level pacing. One level per chapter: the cap for chapter N is level N+1, and each chapter pays out about the same XP, so the level-up lands partway through the chapter. OLDCAP is the pre-V222 cap, used to shift scripted enemy levels down by the same amount (see lvShift). XPM is no longer used but later chapter files still write to it. */
const LVCAP = [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10],
    OLDCAP = [0, 3, 6, 9, 10, 10, 10, 10, 10, 10, 10],
    XPC = 180,
    XPM = {};
const xpT = l => (l - 1) * XPC,
    lvCap = () => LVCAP[Math.min(S.ch, 10)] || 10,
    lvShift = () => Math.max(0, (OLDCAP[Math.min(S.ch, 10)] || 10) - lvCap());
const xpFor = m =>
{
    if (m.side || m.auto) return 20;
    const n = M.filter(q => q.ch === m.ch && q.main).length || 6;
    return Math.max(15, Math.round(300 / n))
};

function gainXP(g, why)
{
    if (g > 0) g = Math.round(g * (1 + skv('xp')));
    S.xp = (S.xp || 0) + g;
    if (g > 0)
    {
        dmgNum(P.x, 3.1, P.z, '+' + g + ' XP', '#f2d06a')
    }
    const cap = lvCap();
    let up = 0;
    while (S.lvl < 10 && S.lvl < cap && S.xp >= xpT(S.lvl + 1))
    {
        S.lvl++;
        S.mhp += 10;
        up++
    }
    if (up)
    {
        S.hp = S.mhp;
        sfx('lvl');
        big('LEVEL ' + S.lvl, 1500);
        try
        {
            pmBody()
        }
        catch (e)
        {}
        toast(`Level up! You are now Lv ${S.lvl}. Max health ${S.mhp}.`, 3500)
    }
    else if (g > 0 && S.lvl < 10 && S.lvl >= cap && S.xp >= xpT(S.lvl + 1) && why) toast('Level cap for this chapter. You will grow again in the next one.', 3000);
    if (S.lvl >= cap && cap < 10) S.xp = Math.min(S.xp, xpT(cap + 1) - Math.round(XPC * .8))
}

function finishMission()
{
    const m = AM.m;
    AM.temps.forEach(despawn);
    AM = null;
    if (m.fin) m.fin();
    S.done[m.id] = 1;
    gainXP(xpFor(m), m.name);
    if (S.pledged && m.main) classSpirit(4, null);
    setGoal(null);
    updObj();
    if (!m.auto)
    {
        big('TASK COMPLETE', 1600);
        sfx('lvl');
        toast('★ ' + m.name)
    }
    saveGame();
    checkChapter()
}

function failMission(msg)
{
    if (!AM) return;
    const m = AM.m;
    AM.temps.forEach(despawn);
    AM = null;
    if (S.carry === 'ram') resetRam();
    S.carry = null;
    if (m.reset) m.reset();
    setGoal(null);
    updObj();
    sfx('bad');
    // auto missions (the Grant pledge intro) have no giver to restart them from, so put the player straight back on the step before the cutscene
    if (m.auto && !S.done[m.id])
    {
        AM = {
            m,
            steps: m.steps().filter(s => s.t !== 'cine').map(s => Object.assign(
            {}, s)),
            i: 0,
            temps: []
        };
        runStep();
        card(
        {
            title: 'Task failed',
            sp: m.name,
            text: msg + '\n\nGrant is still waiting for you in the throne room.'
        });
        return
    }
    card(
    {
        title: 'Task failed',
        sp: m.name,
        text: msg + '\n\n' + (m.retry || 'The task is still on your list. Start it again from the same spot.')
    })
}

function checkChapter()
{
    if (S.ch > 10) return;
    const ms = M.filter(m => m.ch === S.ch && m.main);
    if (ms.length && ms.every(m => S.done[m.id]))
    {
        if (S.ch === 8 && pqGate()) return; /* V318 Hell Week waits for the pledge quota */
        S.ch++;
        if (S.ch === 3) unlockLake();
        setTimeout(() => gainXP(0), 50);
        refreshNamed();
        big('CHAPTER ' + S.ch, 2200);
        chapterIntro(S.ch);
        saveGame()
    }
}
const CHSCENE = {}; // V162 chapters can register a cutscene here; without one the chapter card is shown as before
function chapterIntro(n)
{
    const plain = () => card(
    {
        title: 'Chapter ' + n + ': ' + CHN[n],
        sp: '',
        text: CHT[n]
    });
    if (!CHSCENE[n])
    {
        plain();
        return
    }
    let tries = 0;
    const go = () =>
    {
        if (S.ch !== n) return;
        if ((mode !== 'play' || AM || P.dead) && tries++ < 50)
        {
            setTimeout(go, 500);
            return
        }
        if (mode !== 'play' || AM)
        {
            plain();
            return
        }
        Promise.resolve().then(() => CHSCENE[n]()).catch(e =>
        {
            console.error(e);
            try
            {
                c1CineOff()
            }
            catch (_)
            {}
            if (mode === 'cine') mode = 'play';
            plain()
        })
    };
    setTimeout(go, 2300)
}

function tryStart(m)
{
    if (AM || S.done[m.id]) return; /* V172: a stale menu entry can't restart a finished or running quest */
    if (m.when && !inWin(S.gt, m.when))
    {
        toast(`Come back between ${fmtH(m.when[0])} and ${fmtH(m.when[1])}.`);
        sfx('bad');
        return
    }
    startMission(m)
}

function completeGo(st)
{
    if (st.when && !inWin(S.gt, st.when))
    {
        toast(`Come back between ${fmtH(st.when[0])} and ${fmtH(st.when[1])}.`);
        sfx('bad');
        return
    }
    if (st.need && !st.need.every(has))
    {
        toast('You still need: ' + st.need.filter(k => !has(k)).map(k => QI[k]).join(', ') + '.');
        sfx('bad');
        return
    }
    if (st.need$ && S.money < st.need$)
    {
        toast(`You need $${st.need$}.`);
        sfx('bad');
        return
    }
    if (st.carry && S.carry !== st.carry)
    {
        toast('You need to be carrying the ram.');
        return
    }
    if (st.chasers && AM.temps.some(n => n.foe && !n.down && Math.hypot(n.x - P.x, n.z - P.z) < 4))
    {
        toast('Lose them first!');
        return
    }
    const r = st.done && st.done();
    if (AM && curStep() === st) nextStep(r)
}

function stepTick(dt)
{
    const st = curStep();
    if (!st || mode !== 'play') return;
    if (st.tick)
    {
        st.tick(dt);
        if (curStep() !== st || mode !== 'play') return
    }
    if (st.t === 'cond' && st.ok && st.ok())
    {
        const r = st.done && st.done();
        if (AM && curStep() === st) nextStep(r);
        return
    } // V139 generic condition steps (chapter 1)
    if (st.t === 'items' && st.need.every(has))
    {
        nextStep();
        return
    }
    if (st.t === 'fight' && st.foes_)
    {
        if (!st.woke && Math.hypot(st.x - P.x, st.z - P.z) < 15)
        {
            st.woke = 1;
            st.foes_.forEach(n =>
            {
                n.aggro = 1;
                n.tgt = 'P';
                n.mode = 'wander';
                bubble(n, pick(n.taunt || CL[n.cl].taunt || ['Get him!']), 2)
            });
            sfx('whistle')
        }
        if (st.foes_.every(n => n.down > 0))
        {
            const r = st.done && st.done();
            if (AM && curStep() === st) nextStep(r);
            return
        }
    }
    if (st.stealth && !st.spotted)
    {
        let mx = 0;
        for (const n of NP)
        {
            if (n.down || n.blind || n.hidden || n.temp && !n.stepTemp) continue;
            const w = st.watch.includes(n.cl) || (n.auth && st.watch.includes('auth'));
            if (!w || n.dp > 16) continue;
            const sees = canSee(n, 10.5);
            n.sus = clamp(n.sus + (sees ? dt * 1.7 : -dt * .6), 0, 1.2);
            if (n.sus > .25 && sees && (!n.bub || !n.bub.visible)) bubble(n, '?', 1);
            mx = Math.max(mx, n.sus);
            if (n.sus >= 1)
            {
                st.spotted = 1;
                bubble(n, '!', 2);
                sfx('whistle');
                if (st.spot === 'fail')
                {
                    failMission('You were spotted.');
                    return
                }
                if (st.spot === 'back')
                {
                    NP.forEach(m => m.sus = 0);
                    st.spotted = 0;
                    try
                    {
                        st.back && st.back(n)
                    }
                    catch (e)
                    {}
                    break
                }
                if (st.spot === 'fight')
                {
                    NP.forEach(m =>
                    {
                        if ((st.watch.includes(m.cl)) && m.dp < 18 && !m.down)
                        {
                            m.aggro = 1;
                            m.tgt = 'P'
                        }
                    });
                    trouble(25);
                    toast('Spotted! Fight your way out, or run.')
                }
                else
                {
                    trouble(45);
                    toast('Spotted! Campus police are on their way.')
                }
                break
            }
        }
        try
        {
            stealthVis(st, mx)
        }
        catch (e)
        {}
        $('evhud').hidden = !(mx > 0.05);
        if (mx > .05) $('evhud').textContent = mx >= 1 ? 'SPOTTED' : 'Suspicion ' + '▮'.repeat(Math.ceil(mx * 5)) + '▯'.repeat(5 - Math.ceil(mx * 5))
    }
    else if (!EV) $('evhud').hidden = true
}

function updObj()
{
    const st = curStep();
    const o = $('obj');
    if (!AM || !st || st.t === 'card')
    {
        o.hidden = !AM;
        if (AM)
        {
            $('mname').textContent = '★ ' + AM.m.name;
            $('otext').textContent = '…'
        }
        return
    }
    o.hidden = false;
    $('mname').textContent = '★ ' + AM.m.name;
    let t = st.lab ? st.lab() : st.label || '';
    if (st.t === 'fight') t = st.label;
    if (st.t === 'items')
    {
        t += ' — ' + st.need.map(k => (has(k) ? '✓ ' : '') + QI[k]).join(', ');
        if (S.budget) t += ` (budget left: ${money$(S.budget)})`
    }
    if (P.inside && st.x != null && st.z < INTZ) t = 'Leave the building, then: ' + t;
    $('otext').textContent = t
}

// ram helpers
function pickupRam()
{
    S.carry = 'ram';
    ram.visible = false;
    toast('You have the ram. It is very heavy.')
}

function resetRam()
{
    S.carry = null;
    ram.visible = true;
    ram.position.set(ramHome[0], 1.2, ramHome[1]);
    ram.rotation.y = 0
}

function placeRam()
{
    ram.visible = true;
    ram.position.set(126, 0, 84);
    ram.rotation.y = -PI / 2
}

function unlockLake()
{
    if (gateMesh)
    {
        gateMesh.rotation.y = 0;
        gateMesh.position.x = 0;
        sc.remove(gateMesh);
        gateMesh = null
    }
    cells(63.8, 689.6, 76.2, 690.4, k =>
    {
        grSet(WG, k, 0);
        grSet(HG, k, 0)
    });
    buildPW()
}

function refreshNamed()
{
    for (const n of NP)
        if (n.lv0 != null && !n.temp && !n.ally)
        {
            n.lvl = clamp(n.lv0 - lvShift(), 1, 12);
            n.mhp = 20 + n.lvl * 12;
            n.hp = n.mhp
        } for (const id in NN)
    {
        const n = NN[id];
        const vis = S.ch >= (n.minCh || 1);
        n.hidden = !vis;
        n.g.visible = vis
    }
}

// ================================================================ ENDINGS
function ending(kind)
{
    S.ending = kind;
    const E = {
        legacy: ['Legacy', "You set the lantern down. You say the oath. Grant pins the letters on your chest, and fourteen brothers cheer like you've done something brave.\n\nYour dad cries on the phone. Next fall, a scholarship kid knocks on the door of Alpha Sigma Rho, and you hand him a crumpled twenty-dollar bill.\n\nThe Lantern Walk goes on."],
        reform: ['Reform', "When it's over, Grant is sitting on the dock with his head in his hands, and half the chapter is standing behind you.\n\nThe vote is 31 to 9. Grant is expelled from the house. The Lantern Walk ends. Alpha Sigma Rho goes on two years of probation, and Dean Halvorsen makes you write the new pledge program.\n\nLena calls in December. The Reyes family got a real apology. It isn't enough. It's a start."],
        ritual: ['Ritual', "Danny Kowalski is a brother of Alpha Sigma Rho.\n\nHe told the truth on the one night it would have been easiest not to. It didn't bring Andre back, and it didn't bring the house down. Grant is still president. Carter Vaughn still runs the pledge program, and Logan Pierce still stands at his right hand.\n\nThe Haze Room is still down there under the old Kappa house. Nobody has bricked it up.\n\nThe house hasn't changed. Danny has."],
        burn: ['Burn It Down', "Lena reads the logbook in the Herald's back office without saying a word. Then she starts typing.\n\nThe story runs Monday. The national office pulls Alpha Sigma Rho's charter by Friday. The Old Guard's lawyers call your dad. Your dad calls you, and for once, he listens.\n\nYou never get your letters. You walk across the quad anyway, and people you've never met nod at you."]
    } [kind];
    if (AM)
    {
        AM.temps.forEach(despawn);
        AM = null;
        setGoal(null);
        updObj()
    }
    S.done.final = 1;
    S.ch = 11;
    saveGame();
    const r = CLQ.map(c => CL[c].n + ' ' + (S.rep[c] > 0 ? '+' : '') + S.rep[c]).join(' · ');
    card(
    {
        title: 'Ending: ' + E[0],
        sp: 'PLEDGE · Fall Semester',
        text: E[1] + `\n\nDays on campus: ${S.day}. Classes passed: ${Object.values(S.grades).reduce((a,b)=>a+b,0)} of ${CLS.length*3}. Yearbook photos: ${Object.keys(S.photos).length} of ${PHOTOS.length}. Fights won: ${S.stats.kos}. Times busted: ${S.stats.busts}.\n${r}`,
        ch: [
            ['Keep exploring campus', () => toast('Free roam. Side activities and classes are still open.')],
            ['Start a new semester', () =>
            {
                try
                {
                    localStorage.removeItem(SAVEK)
                }
                catch (e)
                {}
                location.reload()
            }]
        ]
    })
}

// ================================================================ PHOTOS
const PHOTOS = [
    ['clock', 'The TUC clock tower', 0, 0],
    ['fount', 'Campus Green fountain', 0, 0],
    ['statue', 'Herman Schneider statue', 0, 0],
    ['goal', 'Nippert Stadium goalposts', 0, 0],
    ['gym', 'Campus Rec Center', 0, 0],
    ['ram', 'The bronze ram', 62, 24],
    ['asr', 'Home: ΑΣΡ house', 86, 76],
    ['anchor', 'Rusty Anchor sign', 273, 597],
    ['diner', "Ruby's Diner neon", 160, 597],
    ['dock', 'The lake dock', 70, 588 + LZ],
    ['lodge', 'The Lodge', 112, 572 + LZ],
    ['lib', 'Langsam Library steps', 0, 0],
    ['lions', "Mick and Mack, the stone lions", 208.1, 321.0],
    ['mcmick', "McMicken Hall clock tower", 201.3, 321.0],
    ['bigo', "Big O statue at Fifth Third Arena", 576.5, 366.5],
    ['taft', "Chief Justice Taft statue", 531.1, 64.8],
    ['devil', "Forest Devil sculpture", 345.1, 154.8],
    ['figura', "Figura-Prima at Mary Emery Hall", 316.5, 388.2],
    ['rock', "Rock of Truth, Sigma Sigma Commons", 519.4, 225.0],
    ['tol', "Tower of Light", 570.0, 176.8],
    ['bear', "Bearcat roundabout", 606.0, 198.6],
    ['uplaza', "University Plaza fountain", 232.8, 381.6],
    ['clara', "Clara Baur Memorial Fountain", 318.0, 495.8],
    ['daap', "Aronoff Center, DAAP", 205.0, 151.9],
    ['corbett', "Corbett Center for the Performing Arts", 319.1, 502.4],
    ['westpav', "Nippert West Pavilion", 365.4, 301.3],
    ['lindner', "Lindner Hall", 482.7, 181.1],
    ['rieveschl', "Rieveschl Hall", 341.2, 171.8],
    ['oldchem', "Old Chemistry", 298.7, 243.1],
    ['memorial', "Memorial Hall", 349.7, 512.5],
    ['steger', "Steger Student Life Center", 416.2, 268.5],
    ['armory', "Armory Fieldhouse", 541.5, 257.6],
    ['blegen', "Blegen Library", 220.8, 468.5],
    ['teachers', "Teachers College", 262.8, 467.2],
    ['french', "French Hall", 605.4, 265.0],
    ['edwards', "Edwards Center", 650.1, 532.3],
    ['spencer', "Marian Spencer Hall", 629.3, 122.4],
    ['sheakley', "Sheakley Athletics Center", 666.6, 481.1],
    ['gatehouse', "Clifton Avenue gatehouse", 167.1, 475.9],
    ['victory', "Victory Plaza", 468.2, 409.7],
    ['mew', "Mew Gardens", 382.2, 262.8],
    ['slawn', "Sheakley Lawn", 493.3, 427.9],
    ['classen', "Classen Park", 682.7, 538.2],
    ['budig', "Budig Commons", 570.2, 145.0],
    ['bcomm', "Bearcats Commons", 264.4, 316.7],
    ['cgreen', "Campus Green", 575.9, 112.0],
    ['pawn', "Lucky Pawn sign", 187, 597],
    ['police', "Harrowgate Police Station", 227, 597],
    ['hank', "Hank's Market", 310, 597],
    ['herald', "The Harrowgate Herald", 172, 606],
    ['kto', "Kappa Theta Omega columns", 52, 38],
    ['dlp', "Delta Lambda Phi house", 52, 82],
    ['tz', "Theta Zeta house", 52, 126],
    ['opd', "Omega Psi Delta house", 88, 38],
    ['kan', "Kappa Alpha Nu house", 88, 126],
    ['lxa', "Lambda Chi Alpha house", 52, 170],
    ['gwz', "Gamma Omega Zeta house", 88, 170],
    ['asrback', "ΑΣΡ backyard string lights", 128, 70]
];

function snapPhoto()
{
    try
    {
        PM.rotation.set(0, Math.atan2(cam.position.x - P.x, cam.position.z - P.z), 0);
        renderFrame();
        const src = R.domElement,
            c = document.createElement('canvas');
        c.width = 320;
        c.height = 240;
        const q = c.getContext('2d');
        const sw = src.width,
            sh = src.height,
            ar = 4 / 3;
        let w = sw,
            h = sw / ar;
        if (h > sh)
        {
            h = sh;
            w = sh * ar
        }
        q.drawImage(src, (sw - w) / 2, (sh - h) / 2, w, h, 0, 0, 320, 240);
        return c.toDataURL('image/jpeg', .72)
    }
    catch (e)
    {
        return ''
    }
}

function showPolaroid(url, cap)
{
    const el = $('pola');
    $('polaimg').src = url;
    $('polacap').textContent = cap;
    el.hidden = false;
    el.classList.remove('on');
    clearTimeout(showPolaroid.h);
    clearTimeout(showPolaroid.h2);
    setTimeout(() => el.classList.add('on'), 30);
    showPolaroid.h = setTimeout(() =>
    {
        el.classList.remove('on');
        showPolaroid.h2 = setTimeout(() => el.hidden = true, 350)
    }, 1500)
}
const PHOTOCATS = [
    ['Greek Row', '🏛️', ['asr', 'asrback', 'kto', 'dlp', 'tz', 'opd', 'kan', 'lxa', 'gwz']],
    ['Academics & Libraries', '📚', ['mcmick', 'daap', 'lindner', 'rieveschl', 'oldchem', 'memorial', 'french', 'teachers', 'lib', 'blegen']],
    ['Statues, Art & Landmarks', '🗿', ['ram', 'statue', 'lions', 'bigo', 'taft', 'devil', 'figura', 'rock', 'tol', 'bear', 'corbett']],
    ['Plazas, Fountains & Greens', '⛲', ['fount', 'uplaza', 'clara', 'victory', 'mew', 'slawn', 'classen', 'budig', 'bcomm', 'cgreen']],
    ['Athletics', '🏈', ['goal', 'gym', 'westpav', 'armory', 'sheakley', 'edwards']],
    ['Student Life', '🎓', ['clock', 'steger', 'spencer', 'gatehouse']],
    ['Downtown', '🏙️', ['anchor', 'diner', 'pawn', 'police', 'hank', 'herald']],
    ['Lake District', '🏕️', ['dock', 'lodge']]
];

function takePhoto(p)
{
    if (P.pose > 0) return;
    S.photos[p[0]] = 1;
    P.bike = 0;
    P.pose = 1.9;
    PM.P.smile.visible = PM.P.teeth.visible = true;
    PM.P.mouth.visible = false;
    toast('Say cheese!', 900);
    setTimeout(() =>
    {
        const hid = [];
        const hide = o =>
        {
            if (o && o.visible)
            {
                o.visible = false;
                hid.push(o)
            }
        };
        camPool.forEach(hide);
        starPool.forEach(hide);
        sidePool.forEach(hide);
        hide(beam);
        hide(chev);
        hide(trailIM);
        NP.forEach(n => hide(n.tag));
        const pr = $('prompt');
        pr.hidden = true;
        const url = snapPhoto();
        hid.forEach(o => o.visible = true);
        if (url)
        {
            S.pimg = S.pimg ||
            {};
            S.pimg[p[0]] = url
        }
        sfx('cam');
        $('flash').style.opacity = .85;
        setTimeout(() => $('flash').style.opacity = 0, 80);
        setTimeout(() => showPolaroid(url, p[1]), 260);
        const n = Object.keys(S.photos).length;
        let t = `Yearbook photo: ${p[1]} (${n}/${PHOTOS.length})`;
        if (skv('ybPay') >= 1)
        {
            money(5);
            t += ' · +$5'
        }
        if (n === Math.floor(PHOTOS.length / 2))
        {
            money(25);
            t += ' · Halfway bonus $25'
        }
        else if (n % 10 === 0 && n !== PHOTOS.length)
        {
            money(10);
            t += ` · ${n} photos bonus $10`
        }
        if (n === PHOTOS.length)
        {
            money(skv('ybCov') >= 1 ? 150 : 100);
            rep('studentgov', 10);
            t += ' · Yearbook complete!'
        }
        toast(t)
    }, 650)
}

// ================================================================ SHOPS & BUILDINGS
const SHOP = {
    anchor: [
        ['rootbeer', 'Root beer (drink it now)', 3, 0, 1]
    ],
    hank: [
        ['c2champ', 'Champagne (house account)', 0, 1],
        ['chips', 'Bag of chips', 5, 1],
        ['soda', 'Case of Genesee', 8, 1],
        ['deco', 'Party decorations', 7, 1],
        ['drink', 'Energy drink', 5],
        ['bandage', 'Bandage', 7]
    ],
    pawn: [
        ['tux', 'Formal tux', 75, 1],
        ['stink', 'Stink bomb', 10],
        ['bandage', 'Bandage', 8],
        ['fakephone', 'Knockoff phone', 12, 1]
    ],
    diner: [
        ['burger', 'Burger to go', 6],
        ['shake', 'Milkshake (drink it now)', 4, 0, 1]
    ],
    union: [
        ['sandwich', 'Sandwich (eat it now)', 3, 0, 1]
    ]
};
/* V370 item slots: three, or six for the Burglar Pledge (he carries a backpack). S.inv grows to six and never shrinks, so nothing is lost; slots past invSize() are hidden. */
function invSize()
{
    return S.pledged && S.prole === 'burglar' ? 6 : 3
}

function invFit()
{
    while (S.inv.length < invSize()) S.inv.push(null)
}

function invFree()
{
    invFit();
    const n = invSize();
    for (let i = 0; i < n; i++)
        if (!S.inv[i]) return i;
    return -1
}

function invAdd(k)
{
    const i = invFree();
    if (i < 0)
    {
        toast(`Your pockets are full (${invSize()} items).`);
        return false
    }
    S.inv[i] = k;
    renderInv();
    return true
}

function invHas(k)
{
    return S.inv.includes(k)
}

function buy(id, o)
{
    const [k, n, p, quest, now] = o;
    if (k === 'tux')
    {
        c2BuyTux();
        return
    }
    if (k === 'c2champ')
    {
        c2BuyChamp();
        return
    }
    let price = priceOf(p);
    if (id === 'hank' && quest && S.hankDeal) price = Math.round(price * .9 * 100) / 100;
    if (quest)
    {
        if (has(k))
        {
            toast('You already have that.');
            return
        }
        if (S.budget)
        {
            if (price > S.budget + 1e-6)
            {
                toast(`Over budget. You have ${money$(S.budget)} of Grant's money left.`);
                sfx('bad');
                return
            }
            S.budget = Math.round((S.budget - price) * 100) / 100
        }
        else
        {
            if (S.money < price)
            {
                toast('Not enough money.');
                sfx('bad');
                return
            }
            money(-price)
        }
        give(k);
        sfx('coin');
        toast('Bought: ' + n);
        updObj();
        return
    }
    if (S.money < price)
    {
        toast('Not enough money.');
        sfx('bad');
        return
    }
    if (now)
    {
        money(-price);
        if (k === 'shake')
        {
            S.sta = staMax();
            S.hp = Math.min(S.mhp, S.hp + 15)
        }
        else S.hp = Math.min(S.mhp, S.hp + 25);
        toast(n.split(' (')[0] + ': refreshed.');
        return
    }
    if (invAdd(k))
    {
        money(-price);
        toast('Bought: ' + n)
    }
}

function classWindow()
{
    const g = S.gt;
    if (!clsDay(S.day)) return null;
    if (g >= 8.5 && g < 9.5) return 0;
    if (g >= 12.5 && g < 13.5) return 1;
    return null
}
const clsOf = (day, sl) => classesAt(day, sl)[0] || CLS[0]; /* V308 legacy: the first of the four classes in that slot */
function classOpt(cid)
{
    const sl = classWindow();
    if (sl === null) return null;
    const c = cid;
    if (!classesAt(S.day, sl).includes(c)) return null;
    if (S.att[S.day + '-' + sl]) return ['You already went to this class today.', null, 'Done'];
    return [`Attend ${CI[c].n} (Grade ${Math.min(3,S.grades[c]+1)} of 3)`, () => attendClass(c, sl)]
}

function bbTip()
{
    const t = {
        tank:
        {
            1: "\"Keep your hands up, keep your feet moving. Q to roll out of a punch. Nobody can hit what isn't there.\"",
            2: "\"The townies aren't all bad. They just hate us. Can't blame 'em.\"",
            3: "\"Grant's been weird since that alumni thing. If you need me, I'm there.\"",
            4: "\"Whatever you're gonna do at the lake, I'm with you.\""
        },
        reese:
        {
            1: "\"Classes are a waste of time. But the econ discount at the shops is real money.\"",
            2: "\"My father knows Grant's father. Everyone who matters knows everyone who matters.\"",
            3: "\"Stop asking about 2019, Danny. I mean it as a friend.\"",
            4: "\"Just take the letters. It's easier for everyone.\""
        },
        owen:
        {
            1: "\"Campus police can't chase what they can't see. Crouch with C, stay behind buildings.\"",
            2: "\"The radio station has thirty years of tapes. Nobody ever listens to them.\"",
            3: "\"Evidence wins. Opinions don't. Get the documents.\"",
            4: "\"If you stand up on that dock, I'll stand up with you.\""
        }
    };
    return (t[S.bb] && t[S.bb][Math.min(4, S.ch)]) || '"Keep your head down, pledge."'
}

function board()
{
    return ["RUSH WEEK: Pledges must attend all classes. — Office of the Dean", "LOST: Bronze ram, sentimental value. — Kappa Theta Omega", "ALUMNI WEEKEND: The Lodge is open to members and guests.", "LANTERN WALK: Midnight, as always. Pledges report to the house at 9 PM.", "The semester is over. Have a safe winter break."][Math.min(4, S.ch - 1)]
}

function paper()
{
    return ["MILL TOWN, COLLEGE TOWN: Townies say the university forgot them decades ago.", "FRATERNITY PRANKS ESCALATE ON GREEK ROW: Kappa Theta Omega reports a missing statue.", "QUESTIONS LINGER: A reader asks why the Herald never followed up on a 2019 injury at the lake.", "LANTERN WALK TONIGHT: The oldest tradition at Harrowgate, and the least discussed.", "SPECIAL REPORT: Read it everywhere this week."][Math.min(4, S.ch - 1)]
}

function sideResult(k, w)
{
    if (MGQUIT)
    {
        toast('You walk away from the table.', 3000);
        return
    }
    const R_ = {
        die: [() =>
        {
            money(15);
            stand(4);
            S.stats.die = (S.stats.die || 0) + 1
        }, 'Game! +$15. The brothers make you sign the die.', 'Chase and Colton take it. You kill your beer like a gentleman.'],
        pong: [() =>
        {
            money(12);
            stand(4);
            S.stats.pong++
        }, 'You win $12 and the brothers\' grudging respect.', 'Marcus sinks the last cup on you. The brothers chant your name anyway, sarcastically.'],
        football: [() =>
        {
            money(20);
            rep('athletes', 6);
            S.stats.ff++
        }, 'Touchdown! +$20. Athletes +6.', 'Three downs, zero points. The linebackers help you up, laughing.'],
        kart: [() =>
        {
            money(40);
            rep('legacies', 5);
            S.stats.kart++
        }, 'First place! +$40. Legacies +5.', 'You finish behind the trust-fund kids. Their karts cost more than your car.'],
        radio: [() =>
        {
            money(15);
            rep('studentgov', 3);
            rep('activists', 3);
            S.stats.radio++
        }, 'Great show. +$15 from WHRG. Student Gov +3, Activists +3.', 'The phone lines go quiet. You got paid in pizza.']
    } [k];
    if (w)
    {
        R_[0]();
        sfx('lvl')
    }
    card(
    {
        title: w ? 'You won' : 'Not this time',
        text: w ? R_[1] : R_[2]
    })
}

// ================================================================ TIME, SLEEP, BUSTS, KO
function advance(h)
{
    S.gt += h;
    while (S.gt >= 24)
    {
        S.gt -= 24;
        S.day++;
        newDay()
    }
}

function newDay()
{
    prNewDay();
    {
        const pay = skv('pay');
        if (pay && (S.day - 1) % 7 === 1) setTimeout(() =>
        {
            money(pay);
            toast(`Monday: your skills paid $${pay}.`, 3600)
        }, 1800)
    }
    if (skv('stkD') >= 1 && !invHas('stink')) invAdd('stink')
}

function sleep()
{
    const night = S.gt >= 19 || S.gt < 6;
    if (night)
    {
        if (S.gt >= 19)
        {
            S.gt = 8;
            S.day++;
            newDay()
        }
        else S.gt = 8;
        S.hp = S.mhp;
        S.sta = staMax();
        S.trouble = 0;
        toast(`${DAYN[(S.day-1)%7]} morning. Health restored.`)
    }
    else
    {
        advance(2);
        S.hp = Math.min(S.mhp, S.hp + 40);
        toast('You nap for two hours.')
    }
    NP.forEach(n =>
    {
        n.chase = 0;
        if (!n.temp) n.aggro = 0
    });
    saveGame();
    toast('Game saved.', 2000)
}

function busted()
{
    if (mode !== 'play') return;
    sfx('bust');
    S.stats.busts++;
    if (S.pledged) setTimeout(() => classSpirit(-5, 'Grant makes the whole pledge class do push-ups because you got busted. Class Spirit −5.'), 1500);
    const pips = Math.ceil(S.trouble / 25),
        fine = Math.min(S.money, 5 * pips),
        cur = (S.gt >= 23 || S.gt < 6);
    const go_ = () =>
    {
        money(-fine);
        S.trouble = 0;
        NP.forEach(n =>
        {
            n.chase = 0
        });
        if (cur)
        {
            goOut(SPOT.ASR[0] - 1, SPOT.ASR[1]);
            advance(.5)
        }
        else
        {
            goOut(SPOT.MAIN[0], SPOT.MAIN[1] + 1.5);
            advance(1.5)
        }
        P.bike = 0;
        if (AM && curStep() && (curStep().stealth || curStep().carry || curStep().chasers)) failMission('You got busted.')
    };
    const talk = Math.min(.95, skv('bust'));
    card(
    {
        title: 'BUSTED',
        sp: cur ? 'Campus police · curfew violation' : 'Campus police',
        text: cur ? `An officer walks you back to Greek Row and writes you up. Fine: ${money$(fine)}.` : `You're marched into Van Wormer Hall to sit outside the Dean's office for an hour and a half. Fine: ${money$(fine)}.`,
        ch: [talk ? [`Talk your way out (Public Speaking, ${Math.round(talk*100)}%)`, () =>
        {
            if (rnd() < talk)
            {
                S.trouble = 0;
                NP.forEach(n => n.chase = 0);
                toast('"...and that, officer, is why I was jogging at 3 AM." He lets you go.')
            }
            else
            {
                toast('He doesn\'t buy it.');
                go_()
            }
        }] : null, ['Go quietly', go_]].filter(Boolean)
    })
}
// V177 fast travel home: once pledged, the map can send Danny straight to the ΑΣΡ living-room couch (where he wakes up)
function fastHomeWhy()
{
    if (!S.pledged) return 'Only pledges get a couch at the house.';
    if (EV) return 'Finish the game you\'re in first.';
    if (CINE) return 'Not right now.';
    if (P.kart) return 'Not while you\'re racing.';
    if (NP.some(n => !n.down && (n.chase || (n.aggro && n.tgt === 'P') || n.foe && n.dp < 25))) return 'You can\'t fast travel while someone is after you.';
    if (S.trouble >= 25) return 'Campus police are looking for you. Lose them first.';
    const st = AM && curStep();
    if (st && st.noTravel) return 'You can\'t leave in the middle of this.';
    return null
}

function fastHome()
{
    fastTo(
    {
        home: 1
    })
}
// V185 more fast travel points (pledges only): Daniels Hall, Hughes, and every turf ΑΣΡ holds (where the brothers' group stands)
function fastSpots()
{
    const L = [
    {
        id: 'daniels',
        b: 'uc49',
        name: 'Daniels Hall',
        x: 651.4,
        z: 292.6,
        face: PI / 2,
        msg: 'Outside Daniels Hall.'
    },
    {
        id: 'hughes',
        b: 'hughes',
        name: 'Hughes',
        x: 64.7,
        z: 643.4,
        face: -PI / 2,
        msg: 'Out front of Hughes.'
    }];
    return L
}

function fastTo(t)
{
    const why = fastHomeWhy();
    if (why)
    {
        toast(why, 2800);
        return
    }
    if (mode === 'planner') closePlanner();
    if (mode !== 'play') return;
    sfx('ui');
    $('fade').style.opacity = 1;
    setTimeout(() =>
    {
        P.bike = 0;
        P.vx = P.vz = 0;
        if (t.home)
        {
            goIn('asr', 10.6, 27);
            P.face = 0
        }
        else
        {
            const [x, z] = nearFree(t.x, t.z, .4);
            if (P.inside) goOut(x, z);
            P.x = x;
            P.z = z;
            P.face = t.face || 0
        }
        yaw = P.face + PI;
        pitch = .3;
        camT = 3;
        try
        {
            bringFollowers()
        }
        catch (e)
        {}
        try
        {
            refreshGoal(true)
        }
        catch (e)
        {}
        $('fade').style.opacity = 0;
        toast(t.home ? 'Back on the ΑΣΡ living-room couch.' : (t.msg || ('Fast travelled to ' + t.name + '.')), 2400)
    }, 420)
}

function knockout()
{
    if (P.med) toggleMed();
    if (mode !== 'play') return;
    sfx('bad');
    try
    {
        feelHit('down')
    }
    catch (e)
    {}
    const lost = Math.floor(S.money / 2);
    /* V321: before Danny has ever been inside ΑΣΡ (chapter 1, before meeting Grant) nobody there knows him, so he wakes where he fell */
    /* V459 the first mission (Arrive on Campus) never fails: Danny wakes exactly where he fell, indoors or out, and keeps looking */
    const first = !!(AM && AM.m.id === 'c1arrive'),
        fresh = first || (!S.done.c1meet && !P.inside),
        wk = fresh && !P.inside ? nearFree(P.x, P.z, .6) : null;
    card(
    {
        title: 'Lights Out',
        sp: '',
        text: fresh ? `You wake up face-down in the grass. A campus security guard is nudging you with his shoe. "Rough first day, huh? Go find wherever you're supposed to be." Someone went through your pockets: ${money$(lost)} gone.` : `You wake up on the couch at the ΑΣΡ house with a bag of frozen peas on your face. Someone went through your pockets: ${money$(lost)} gone.`,
        ch: [
            ['Get up', () =>
            {
                money(-lost);
                S.hp = Math.round(S.mhp * .6);
                S.trouble = 0;
                P.bike = 0; /* V474 knocked out in one of The Open Hand's fights: wake on the summit and the same fight starts over */
                const dojoF = !first && AM && ((AM.m.id === 'dojo' && curStep() && curStep().t === 'fight') || (AM.m.id === 'dojo2' && curStep() && curStep().cenF));
                if (dojoF)
                {}
                else if (fresh && wk) goOut(wk[0], wk[1]);
                else if (!fresh) goIn('asr', 10.6, 27);
                P.vx = P.vz = 0;
                advance(3);
                NP.forEach(n =>
                {
                    n.chase = 0;
                    if (!n.temp)
                    {
                        n.aggro = 0;
                        n.tgt = null
                    }
                });
                if (dojoF && AM.m.id === 'dojo2')
                {
                    try
                    {
                        el2KO()
                    }
                    catch (e)
                    {}
                }
                else if (dojoF)
                {
                    const st = curStep();
                    for (const n of st.foes_ || [])
                    {
                        despawn(n);
                        const i = AM.temps.indexOf(n);
                        if (i >= 0) AM.temps.splice(i, 1)
                    }
                    st.foes_ = null;
                    const [x, z] = dojoAt();
                    mtnGroup(1);
                    dojoYard(1);
                    goOut(x + .6, z + 1.6);
                    S.hp = S.mhp;
                    runStep();
                    toast('Back on your feet. The fight starts over.', 2600)
                }
                else if (AM && !first) failMission('You got knocked out.');
                else if (first)
                {
                    try
                    {
                        refreshGoal(true);
                        updObj()
                    }
                    catch (e)
                    {}
                }
            }]
        ]
    })
}

function passOut()
{
    if (P.med) toggleMed();
    const lost = Math.floor(S.money / 2);
    card(
    {
        title: '2:00 AM',
        sp: '',
        text: `You pass out on a bench. You wake up on the ΑΣΡ porch at 8 AM, with no memory of walking there and ${money$(lost)} less in your wallet.`,
        ch: [
            ['Ugh', () =>
            {
                money(-lost);
                S.gt = 8;
                S.hp = S.mhp;
                S.trouble = 0;
                P.bike = 0;
                goOut(SPOT.ASR[0] - 1, SPOT.ASR[1]);
                NP.forEach(n =>
                {
                    n.chase = 0;
                    n.aggro = 0
                });
                if (AM) failMission('You passed out.');
                newDay()
            }]
        ]
    })
}

// ================================================================ INVENTORY USE
function renderInv()
{
    invFit();
    const N_ = invSize();
    for (let i = 0; i < 6; i++)
    {
        const e = $('s' + i);
        if (e) e.hidden = i >= N_
    }
    let V = [];
    try
    {
        V = kitOverlay()
    }
    catch (e)
    {}
    S.inv.forEach((k, i) =>
    {
        const e = $('s' + i),
            v = V[i];
        if (!e || i >= N_) return;
        {
            const sp = e.querySelector('span');
            if (v && v.img) sp.innerHTML = '<img class="kimg" alt="" src="' + v.img + '">' + (v.q ? '<b class="kq">\u00D7' + v.q + '</b>' : '');
            else sp.textContent = v ? v.ic + (v.q ? '\u00D7' + v.q : '') : k ? ITM[k].ic : ''
        }
        {
            const nm = v && (v.s || v.n);
            e.querySelector('small').textContent = v ? (nm.length > 12 ? nm.slice(0, 11) + '…' : nm) : k ? ITM[k].n : ''
        }
    })
}

function useSlot(i)
{
    if (i >= invSize()) return;
    let V = [];
    try
    {
        V = kitOverlay()
    }
    catch (e)
    {}
    if (V[i])
    {
        sfx('ui');
        toast(V[i].ic + ' ' + V[i].n + (V[i].q ? ' x' + V[i].q : ''), 2000);
        return
    }
    const k = S.inv[i];
    if (!k) return;
    useInv(k)
}

function useInv(k, silent)
{
    const i = S.inv.indexOf(k);
    if (i < 0) return;
    S.inv[i] = null;
    renderInv();
    if (silent) return;
    if (itemEffect(k)) return;
    if (k === 'bandage')
    {
        S.hp = Math.min(S.mhp, S.hp + 40);
        toast('Bandage: +40 health')
    }
    else if (k === 'burger')
    {
        S.hp = Math.min(S.mhp, S.hp + 60);
        toast('Burger: +60 health')
    }
    else if (k === 'drink')
    {
        S.sta = staMax();
        P.drinkT = 12;
        toast('Energy drink: unlimited sprint for 12 seconds')
    }
    else if (k === 'stink')
    {
        stinkT = 1;
        const fx_ = P.x + Math.sin(P.face) * 3,
            fz = P.z + Math.cos(P.face) * 3;
        let c = 0;
        NP.forEach(n =>
        {
            if (!n.named && Math.hypot(n.x - fx_, n.z - fz) < 7 && !n.down)
            {
                n.stun = skv('stkK') >= 1 ? 10 : 5;
                n.aggro = 0;
                n.tgt = null;
                n.chase = 0;
                n.flee = 6;
                bubble(n, 'Ugh! What IS that?', 2);
                c++
            }
        });
        sfx('whiff');
        toast(c ? `Stink bomb! ${c} people are gagging.` : 'Stink bomb! The smell drifts off.');
        puff(fx_, fz);
        if (NP.some(n => n.auth && n.dp < 18 && canSee(n, 18))) trouble(20)
    }
}
let puffs = [];

function puff(x, z)
{
    const g = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial(
    {
        color: 0x9ab84a,
        transparent: true,
        opacity: .5,
        depthWrite: false
    }));
    g.position.set(x, 1 + terrH(x, z), z);
    sc.add(g);
    puffs.push([g, 0])
}
const staMax = () => 100 * (S.bb === 'tank' ? 1.1 : 1);

// ================================================================ PATHFINDING TRAIL
const PW = new Uint8Array(WW * WD),
    DIST = grNew(WW, WD, 4, LITE ? Int16Array : Int32Array, -1) /* V442 LITE: route distances fit in 16 bits (longest ~8,000; capped at 32,000) */ ,
    /* V437 QB (another 10 MB) was never used */
    WT = new Uint8Array(WW * WD).fill(2);
let goal = null,
    trailPts = [],
    trT = 0,
    lastTr = [-99, -99];

function buildPW()
{
    for (let z = 0; z < WD; z++)
        for (let x = 0; x < WW; x++)
        {
            const i = x * 2,
                j = z * 2;
            PW[z * WW + x] = (grGet(WG, j * GW + i) | grGet(WG, j * GW + i + 1) | grGet(WG, (j + 1) * GW + i) | grGet(WG, (j + 1) * GW + i + 1)) ? 0 : 1;
            WT[z * WW + x] = grGet(RG, (j + 1) * GW + i + 1) === 1 ? 1 : 2
        }
    for (const r of STAIRR)
        for (let z = Math.floor(r[1]); z <= Math.ceil(r[3]); z++)
            for (let x = Math.floor(r[0]); x <= Math.ceil(r[2]); x++) PW[z * WW + x] = 0;
    if (goal) setGoal(goal[0], goal[1])
}
let GREAL = null;

function setGoal(x, z)
{
    if (x == null)
    {
        GREAL = null;
        goal = null;
        trailPts = [];
        return
    }
    GREAL = [x, z];
    try
    {
        if (!P.inside)
        {
            const pb = P.z > OD && P.z < INTZ,
                tb = z > OD && z < INTZ;
            if (!pb && tb)
            {
                x = 70;
                z = 699
            }
            else if (pb && !tb)
            {
                x = 70;
                z = LZ + 549
            } /* V458 the mountain is its own area: point at its way in or out */
            try
            {
                const mn = mtnNear(),
                    tm = Math.abs(x - MTN.x) < 420 && Math.abs(z - MTN.z) < 420;
                if (mn && !tm)
                {
                    x = MTN.x;
                    z = MTN.z + MTN.R - 1
                }
                else if (!mn && tm)
                {
                    x = DOJO_AT[0];
                    z = DOJO_AT[1] - 1
                }
            }
            catch (e)
            {}
        }
    }
    catch (e)
    {}
    goal = [x, z];
    grFill(DIST, -1);
    let gx = Math.floor(x),
        gz = Math.floor(z),
        found = false;
    for (let r = 0; r < 6 && !found; r++)
        for (let a = -r; a <= r && !found; a++)
            for (let b = -r; b <= r; b++)
            {
                const xx = gx + a,
                    zz = gz + b;
                if (xx >= 0 && zz >= 0 && xx < WW && zz < WD && PW[zz * WW + xx])
                {
                    gx = xx;
                    gz = zz;
                    found = true;
                    break
                }
            }
    if (!found) return;
    const s = gz * WW + gx;
    grSet(DIST, s, 0);
    const bk = [
        [s],
        [],
        []
    ];
    let d = 0,
        left = 1;
    while (left > 0)
    {
        const q = bk[d % 3];
        for (let qi = 0; qi < q.length; qi++)
        {
            const c = q[qi];
            if (grGet(DIST, c) !== d) continue;
            const nd = d + WT[c],
                cx = c % WW,
                cz = (c / WW) | 0;
            if (nd > 32000) continue;
            for (let k = 0; k < 4; k++)
            {
                let n;
                if (k === 0)
                {
                    if (cx <= 0) continue;
                    n = c - 1
                }
                else if (k === 1)
                {
                    if (cx >= WW - 1) continue;
                    n = c + 1
                }
                else if (k === 2)
                {
                    if (cz <= 0) continue;
                    n = c - WW
                }
                else
                {
                    if (cz >= WD - 1) continue;
                    n = c + WW
                }
                if (PW[n] && (grGet(DIST, n) < 0 || nd < grGet(DIST, n)))
                {
                    grSet(DIST, n, nd);
                    bk[nd % 3].push(n);
                    left++
                }
            }
        }
        left -= q.length;
        q.length = 0;
        d++
    }
    lastTr = [-99, -99]
}

function losPW(a, b)
{
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let t = 0; t < d; t += .4)
    {
        const x = a[0] + (b[0] - a[0]) * t / d,
            z = a[1] + (b[1] - a[1]) * t / d;
        if (!PW[Math.floor(z) * WW + Math.floor(x)]) return false
    }
    return true
}
let trailIM, TRGOLD = false;
const TRN = 20;
const _tp = new THREE.Vector3(),
    _tq = new THREE.Quaternion(),
    _ts = new THREE.Vector3(),
    _tn = new THREE.Vector3(),
    _tu = new THREE.Vector3(0, 1, 0),
    _qt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);

function mkStudGeo()
{ // round 1x1 LEGO plate: wide flange with a ridge, a stud on top, hollow underneath; axis = Y
    const pr = [
        [0, .08],
        [.29, .08],
        [.29, 0],
        [.37, 0],
        [.37, .13],
        [.47, .13],
        [.47, .22],
        [.44, .26],
        [.28, .26],
        [.28, .37],
        [.25, .4],
        [0, .4]
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const g = new THREE.LatheGeometry(pr, 24);
    g.translate(0, -.2, 0);
    g.scale(.6, .6, .6);
    g.computeVertexNormals();
    return g
}

function trailUpd(dt)
{
    if (!trailIM)
    {
        trailIM = new THREE.InstancedMesh(mkStudGeo(), new THREE.MeshStandardMaterial(
        {
            color: 0x2556d6,
            emissive: 0x0c2a82,
            emissiveIntensity: .55,
            roughness: .18,
            metalness: .05,
            transparent: true,
            opacity: .68,
            depthWrite: false,
            side: THREE.DoubleSide
        }), TRN);
        trailIM.frustumCulled = false;
        sc.add(trailIM)
    }
    /* V167 main-quest trail studs are gold; blue is for map pins and side quests */
    {
        const g = !MAPROUTE && (AM ? !AM.m.side : true);
        if (g !== TRGOLD)
        {
            TRGOLD = g;
            const M_ = trailIM.material;
            M_.color.setHex(g ? 0xe2b64c : 0x2556d6);
            M_.emissive.setHex(g ? 0x8a5c06 : 0x0c2a82)
        }
    }
    trT += dt;
    if (goal && trT > .25 && Math.hypot(P.x - lastTr[0], P.z - lastTr[1]) > .5)
    {
        trT = 0;
        lastTr = [P.x, P.z];
        trailPts = [];
        let cx = Math.floor(P.x),
            cz = Math.floor(P.z),
            best = -1,
            bd = 1e9;
        for (let a = -2; a <= 2; a++)
            for (let b = -2; b <= 2; b++)
            {
                const xx = cx + a,
                    zz = cz + b;
                if (xx < 0 || zz < 0 || xx >= WW || zz >= WD) continue;
                const d = grGet(DIST, zz * WW + xx);
                if (d >= 0 && d < bd)
                {
                    bd = d;
                    best = zz * WW + xx
                }
            }
        if (best >= 0)
        {
            const pts = [
                [P.x, P.z]
            ];
            let c = best;
            for (let i = 0; i < 3000; i++)
            {
                const d = grGet(DIST, c);
                if (d <= 0) break;
                let nx = -1;
                for (const n of [c - 1, c + 1, c - WW, c + WW])
                {
                    if (n < 0 || n >= WW * WD) continue;
                    if (grGet(DIST, n) >= 0 && grGet(DIST, n) + WT[n] === d)
                    {
                        nx = n;
                        break
                    }
                }
                if (nx < 0) break;
                c = nx;
                pts.push([(c % WW) + .5, ((c / WW) | 0) + .5])
            }
            // walk the route from the GOAL back toward the player, in fixed-size chunks, so everything except the last stretch is identical from one update to the next
            const rp = pts.reverse(),
                n = rp.length,
                W = [rp[0]],
                MS = 12,
                pc = [0];
            for (let k = 1; k < n; k++) pc.push(pc[k - 1] + WT[Math.floor(rp[k][1]) * WW + Math.floor(rp[k][0])]);
            const losW = (i, j) =>
            {
                const a = rp[i],
                    b = rp[j];
                if (!losPW(a, b)) return false;
                const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6;
                let sc = 0;
                for (let t = 0; t < d; t += .4) sc += WT[Math.floor(a[1] + (b[1] - a[1]) * t / d) * WW + Math.floor(a[0] + (b[0] - a[0]) * t / d)] * .4;
                return sc <= (pc[j] - pc[i]) * 1.05 + .3
            };
            let i = 0;
            while (i + MS <= n - 1)
            {
                let j = i + MS;
                while (j > i + 1 && !losW(i, j)) j--;
                W.push(rp[j]);
                i = j
            }
            while (i < n - 1)
            {
                let j = n - 1;
                while (j > i + 1 && !losW(i, j)) j--;
                W.push(rp[j]);
                i = j
            }
            // studs sit at fixed distances measured from the goal, so a stud keeps its spot (and its index) while you walk
            const all = [];
            let acc = 2.4,
                L = 0;
            for (let k = 0; k < W.length - 1; k++)
            {
                const a = W[k],
                    b = W[k + 1],
                    d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6;
                while (acc <= L + d)
                {
                    const t = (acc - L) / d;
                    all.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, all.length]);
                    acc += 3.2
                }
                L += d
            }
            trailPts = all.filter(p => Math.hypot(p[0] - P.x, p[1] - P.z) > 1.3 && Math.hypot(p[0] - goal[0], p[1] - goal[1]) > 2.2).slice(-TRN)
        }
    }
    const m = new THREE.Matrix4();
    for (let i = 0; i < TRN; i++)
    {
        const p = trailPts[i];
        if (!p || !goal || EV)
        {
            m.makeScale(0, 0, 0);
            trailIM.setMatrixAt(i, m);
            continue
        }
        const s = 1 + .2 * Math.max(0, Math.sin(TT * 5 + p[2] * 1.2)),
            x = p[0],
            z = p[1],
            h = onDock(x, z) ? .52 : P.inside ? (intStair(x, z) || 0) : terrH(x, z);
        _tq.setFromAxisAngle(_tu, TT * 2.4 + p[2] * .8).multiply(_qt);
        _tp.set(x, h + 1.15 + Math.sin(TT * 2 + p[2] * .5) * .06, z);
        _ts.set(s, s, s);
        m.compose(_tp, _tq, _ts);
        trailIM.setMatrixAt(i, m)
    }
    trailIM.instanceMatrix.needsUpdate = true
}

// ================================================================ MARKERS
let SBM, SGM, beam, chev, starPool = [],
    sidePool = [],
    camPool = [];

function mkMarkers()
{
    beam = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 40, 16, 1, true), new THREE.MeshBasicMaterial(
    {
        color: 0xffd060,
        transparent: true,
        opacity: .18,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide
    }));
    sc.add(beam);
    chev = new THREE.Mesh(new THREE.ConeGeometry(.55, 1, 4), new THREE.MeshBasicMaterial(
    {
        color: 0xffd060
    }));
    chev.rotation.x = PI;
    sc.add(chev);
    const sh = new THREE.Shape();
    for (let i = 0; i < 10; i++)
    {
        const r = i % 2 ? .32 : .75,
            a = i / 10 * TAU - PI / 2;
        const x = Math.cos(a) * r,
            y = Math.sin(a) * r;
        i ? sh.lineTo(x, y) : sh.moveTo(x, y)
    }
    sh.closePath();
    const sg = new THREE.ExtrudeGeometry(sh,
    {
        depth: .16,
        bevelEnabled: true,
        bevelSize: .05,
        bevelThickness: .05,
        bevelSegments: 1
    });
    sg.center();
    const smat = SM(
    {
        color: 0xffc83a,
        emissive: 0x8a5a00,
        metalness: .6,
        roughness: .3
    });
    SBM = SM(
    {
        color: 0x4a9cff,
        emissive: 0x0f3c8a,
        metalness: .6,
        roughness: .3
    });
    SGM = smat;
    for (let i = 0; i < 8; i++)
    {
        const m = new THREE.Mesh(sg, smat);
        m.visible = false;
        sc.add(m);
        starPool.push(m)
    }
    const og = new THREE.OctahedronGeometry(.45),
        omat = SM(
        {
            color: 0x5aa7e0,
            emissive: 0x1a4a7a,
            roughness: .3
        });
    for (let i = 0; i < 6; i++)
    {
        const m = new THREE.Mesh(og, omat);
        m.visible = false;
        sc.add(m);
        sidePool.push(m)
    }
    const cc = document.createElement('canvas');
    cc.width = cc.height = 64;
    const q = cc.getContext('2d');
    q.fillStyle = '#14203a';
    q.beginPath();
    q.arc(32, 32, 30, 0, TAU);
    q.fill();
    q.strokeStyle = '#e2b64c';
    q.lineWidth = 3;
    q.stroke();
    q.fillStyle = '#e2b64c';
    q.fillRect(16, 24, 32, 22);
    q.fillRect(26, 19, 12, 6);
    q.fillStyle = '#14203a';
    q.beginPath();
    q.arc(32, 35, 7, 0, TAU);
    q.fill();
    const ct = new THREE.CanvasTexture(cc);
    for (let i = 0; i < 4; i++)
    {
        const s = new THREE.Sprite(new THREE.SpriteMaterial(
        {
            map: ct,
            transparent: true,
            depthWrite: false
        }));
        s.scale.set(1.1, 1.1, 1);
        s.visible = false;
        sc.add(s);
        camPool.push(s)
    }
}
const SIDES = () => [
    [SPOT.BACK[0] + 1, SPOT.BACK[1] - 4, 'Beer Pong'], ...(S.uDie || S.pledged || S.ch >= 2 ? [
        [YARDS.asr ? YARDS.asr.dtx : 127, YARDS.asr ? YARDS.asr.dtz : 74.6, 'Beer Die']
    ] : []), [SPOT.GYM[0], SPOT.GYM[1], 'Flag Football'],
    [SPOT.UNION[0], SPOT.UNION[1], 'WHRG Radio'], ...(S.ch >= 3 ? [
        [SPOT.BOAT[0], SPOT.BOAT[1], 'Go-Karts']
    ] : [])
];

function markersUpd()
{
    coneMarkers();
    rcPerim();
    const talk = mode === 'wheel' || mode === 'card' || mode === 'cine' || !!CINE,
        cs = AM && curStep();
    let tgt = !EV && goal && !talk && !(cs && cs.t !== 'go' && cs.t !== 'cond') ? goal : null;
    if (tgt && P.inside && intStair(tgt[0], tgt[1]) != null) tgt = null; /* V198 a stair waypoint: just the trail, no marker; V294 was a // comment that hid the rest of this line, so the marker never moved or hid */
    beam.visible = chev.visible = !!tgt;
    if (tgt)
    {
        const bo = P.inside ? .055 : .18;
        if (beam.material.opacity !== bo)
        {
            beam.material.opacity = bo;
            const bs = P.inside ? .55 : 1;
            beam.scale.set(bs, 1, bs)
        }
        const bc = MAPROUTE || (AM && AM.m.side) ? 0x4a9cff : 0xffd060; /* V298 blue for side quests and for your own map pin, gold for the story */
        if (beam.material.color.getHex() !== bc)
        {
            beam.material.color.setHex(bc);
            chev.material.color.setHex(bc)
        }
        {
            const gy = terrH(tgt[0], tgt[1]);
            beam.position.set(tgt[0], 20 + gy, tgt[1]);
            chev.position.set(tgt[0], 2.9 + gy + Math.sin(TT * 3) * .2 + (onDock(tgt[0], tgt[1]) ? .4 : 0), tgt[1])
        }
        chev.rotation.y = TT * 2
    }
    const av = EV || talk ? [] : availM().filter(m => !C1PEND.has(m.id));
    starPool.forEach((m, i) =>
    {
        const a = av[i];
        m.visible = !!a;
        if (a)
        {
            m.material = a.side ? SBM : SGM;
            const [x, z] = mAt(a);
            m.position.set(x, 3.1 + terrH(x, z) + Math.sin(TT * 2 + i) * .15, z);
            m.rotation.y = TT * 1.5
        }
    });
    const sd = EV || talk ? [] : SIDES();
    sidePool.forEach((m, i) =>
    {
        const a = sd[i];
        m.visible = !!a && Math.hypot(a[0] - P.x, a[1] - P.z) < 60;
        if (a)
        {
            m.position.set(a[0], 2.4 + terrH(a[0], a[1]) + Math.sin(TT * 2.4 + i) * .12, a[1]);
            m.rotation.y = TT
        }
    });
    /* V461 no camera icons over the landmarks until the yearbook side story has unlocked photos */
    const ph = EV || !ybOn() ? [] : PHOTOS.filter(p => !S.photos[p[0]] && (p[0] !== 'dock' && p[0] !== 'lodge' || S.ch >= 3)).map(p => [p, Math.hypot(p[2] - P.x, p[3] - P.z)]).filter(a => a[1] < (skv('ybMap') >= 1 || (S.tips && S.tips[a[0][0]]) ? 40 : 14)).sort((a, b) => a[1] - b[1]);
    camPool.forEach((s, i) =>
    {
        const a = talk ? null : ph[i];
        s.visible = !!a;
        if (a) s.position.set(a[0][2], 2.2 + terrH(a[0][2], a[0][3]) + Math.sin(TT * 2 + i) * .1, a[0][3])
    })
}

// ================================================================ INTERACTIONS
function nearest()
{
    let best = null,
        bd = 1e9;
    const add = (x, z, r, label, f, pri = 1) =>
    {
        const d = Math.hypot(x - P.x, z - P.z);
        if (d < r && d + pri * .01 < bd)
        {
            bd = d + pri * .01;
            best = {
                label,
                f
            }
        }
    };
    const av = availM();
    const st = curStep();
    if (st && st.x != null && (st.z >= INTZ) === !!P.inside && (st.t === 'go' || st.t === 'event') && st.press !== 0) add(st.x, st.z, st.r || 2.4, st.act || st.label, () =>
    {
        if (st.t === 'go')
        {
            if (st.onPress) st.onPress();
            else completeGo(st)
        }
        else evRun(st)
    }, 0);
    if (!P.inside)
        for (const m of av)
        {
            if (C1PEND.has(m.id)) continue;
            const w = mWho(m);
            if (w && NN[w]) continue;
            const [x, z] = mAt(m);
            add(x, z, 2.6, 'Start task: ' + m.name, () => tryStart(m), 0)
        }
    if (EV) return best;
    try
    {
        lootPrompts(add)
    }
    catch (e)
    {}
    try
    {
        koPrompts(add)
    }
    catch (e)
    {}
    for (const n of NP)
    {
        if (n.down || n.hidden || n.aggro || n.chase || n.def || n.foe || n.actor || n.mute || n.ally || n.dp > 4) continue;
        if (!n.g.visible) continue;
        const giver = av.some(m =>
        {
            const w = mWho(m);
            return w && NN[w] === n
        });
        add(n.x, n.z, (n.shop || n.role) ? 4 : 2.3, 'Talk to ' + n.name + (giver ? '  ★' : ''), () => talkTo(n), giver ? -100 : 2)
    } /* V417 a task giver in reach wins over a bystander who happens to stand closer */
    try
    {
        pqPrompts(add)
    }
    catch (e)
    {}
    try
    {
        dojoPrompts(add)
    }
    catch (e)
    {}
    try
    {
        c2Prompts(add)
    }
    catch (e)
    {}
    try
    {
        c3Prompts(add)
    }
    catch (e)
    {}
    try
    {
        c4Prompts(add)
    }
    catch (e)
    {}
    try
    {
        c5Prompts(add)
    }
    catch (e)
    {}
    try
    {
        c6Prompts(add)
    }
    catch (e)
    {}
    try
    {
        c7Prompts(add)
    }
    catch (e)
    {}
    try
    {
        c8Prompts(add)
    }
    catch (e)
    {}
    try
    {
        c9Prompts(add)
    }
    catch (e)
    {}
    try
    {
        c10Prompts(add)
    }
    catch (e)
    {}
    if (P.inside)
    {
        const I = INT[P.inside];
        if (I)
            for (const o of I.objs) add(o.x, o.z, o.r, o.label, o.f, 1);
        return best
    }
    if (!P.inside)
    {
        if (S.ch >= 3 && P.z < OD) add(70, 699, 3.2, 'Enter the Lake District', () => lakeGo(1), 2);
        else if (P.z > OD && P.z < INTZ) add(70, LZ + 546.5, 3.2, 'Leave the Lake District', () => lakeGo(0), 2)
    }
    if (isR('cone'))
        for (const c of CONES)
            if (c.gD !== S.day) add(c.x, c.z, 2.4, 'Grab the traffic cone', () => coneGrab(c), 2);
    if (ybOn())
        for (const p of PHOTOS)
            if (!S.photos[p[0]] && (p[0] !== 'dock' && p[0] !== 'lodge' || S.ch >= 3)) add(p[2], p[3], 3, 'Take a yearbook photo: ' + p[1], () => takePhoto(p), 2);
    try
    {
        cchUpDoor(add)
    }
    catch (e)
    {}
    for (const b of B)
        if (b.ex != null && INT[b.id] && !(b.id === 'cch' && P.dk != null) && !(st && st.t === 'go' && st.x != null && st.z < INTZ && Math.hypot(st.x - b.ex, st.z - b.ez) < 4)) add(b.ex, b.ez, 2.6, 'Enter ' + b.name, () => enterBld(b), 3);
    if (S.uDie || S.pledged || S.ch >= 2) add(YARDS.asr ? YARDS.asr.dtx - 1.9 : 124.5, YARDS.asr ? YARDS.asr.dtz : 74.6, 2.2, 'Play beer die', () => startEvent('die', w => sideResult('die', w)), 3); // V139: unlocked at the rush party
    try
    {
        for (const id in YARDS)
        {
            const bp = backPt(id);
            if (bp && Math.abs(bp.x - P.x) < 6 && Math.abs(bp.z - P.z) < 6) add(bp.x, bp.z, 2.4, 'Go in the back door', () => backIn(id), 3)
        }
    }
    catch (e)
    {}
    return best
}
