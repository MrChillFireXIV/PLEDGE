// ================================================================ EVENTS (in-world + DOM minigames)
function startEvent(ev, cb)
{
    if (ev === 'radio') return mgRadio(cb);
    if (ev === 'pong') return mgPong(cb);
    if (ev === 'die') return mgDie(cb);
    if (ev === 'football') return startFootball(cb);
    if (ev === 'kart') return startKart(cb)
}

function endEvent(w)
{
    const e = EV;
    EV = null;
    $('evhud').hidden = true;
    NP.filter(n => n.evTemp).forEach(despawn);
    kartGates.forEach(g => g.visible = false);
    if (P.kart)
    {
        P.kart = 0;
        kartM.visible = false;
        P.x = SPOT.BOAT[0];
        P.z = SPOT.BOAT[1] - 2
    }
    big(w ? 'YOU WIN!' : 'GAME OVER', 1600);
    setTimeout(() => e.cb(w), 900)
}

function startFootball(cb)
{
    goOut(P.x, P.z);
    P.bike = 0;
    S.carry = S.carry;
    EV = {
        type: 'football',
        cb,
        downs: 3,
        t: 22,
        start: 1.6,
        tag: 0
    };
    ffReset();
    big('READY…', 1200)
}

function ffReset()
{
    NP.filter(n => n.evTemp).forEach(despawn);
    for (let i = 0; i < 5; i++)
    {
        const [lx, lz] = fromField(-STAD.hl + 11 + (i % 2) * 9 + rnd() * 4, -STAD.hw + 4 + i * (2 * STAD.hw - 8) / 4 + rnd() * 1.5);
        const n = spawn('athletes', 'ath',
        {
            x: lx,
            z: lz,
            lvl: 4 + (i % 3),
            temp: 1,
            name: ['Brock', 'Dante', 'Tyler', 'Mason', 'Cody'][i] + ' (LB)',
            a: PI
        });
        n.def = 1;
        n.evTemp = 1;
        n.mode = 'idle'
    } [P.x, P.z] = fromField(-STAD.hl + 3, 0);
    P.vx = P.vz = 0;
    P.face = Math.atan2(STAD.ux, STAD.uz);
    yaw = P.face + PI;
    EV.t = 22;
    EV.tag = 0;
    EV.start = 1.6
}

function footballTick(dt)
{
    if (EV.start > 0)
    {
        EV.start -= dt;
        if (EV.start <= 0) big('HIKE!', 700);
        P.vx = P.vz = 0
    }
    else EV.t -= dt;
    $('evhud').hidden = false;
    $('evhud').textContent = `FLAG FOOTBALL · Down ${4-EV.downs} of 3 · ${Math.max(0,EV.t).toFixed(1)}s · Run north to the end zone`;
    const [fu, fv] = toField(P.x, P.z);
    if (fu > STAD.hl - 4)
    {
        endEvent(true);
        return
    }
    const oob = Math.abs(fv) > STAD.hw || fu < -STAD.hl - 1;
    if (EV.tag || EV.t <= 0 || oob)
    {
        EV.downs--;
        big(oob ? 'OUT OF BOUNDS' : EV.tag ? 'TACKLED!' : 'TIME', 900);
        if (EV.downs <= 0)
        {
            endEvent(false);
            return
        }
        ffReset()
    }
}

function startKart(cb)
{
    goOut(P.x, P.z);
    P.bike = 0;
    P.kart = 1;
    P.x = 66;
    P.z = 572 + LZ;
    P.ka = PI / 2;
    P.kv = 0;
    yaw = P.ka + PI;
    EV = {
        type: 'kart',
        cb,
        cp: 1,
        lap: 0,
        t: 0,
        start: 3.2,
        ai: [],
        done: 0
    };
    kartGates.forEach(g => g.visible = true);
    for (let i = 0; i < 3; i++)
    {
        const g = mkKart([0x2a4a8a, 0x2a6a3a, 0xc0a030][i]);
        const d = mkPerson(
        {
            shirt: 0x1f2c52,
            pants: 0xcbb98f,
            skin: pick(SKIN),
            hair: pick(HAIR)
        });
        animP(d, 0, 0, 'sit');
        g.add(d);
        sc.add(g);
        EV.ai.push(
        {
            g,
            th: -PI / 2 - .05 * (i + 1) - .02,
            sp: 12.4 + i * .75 + S.stats.kart * .3,
            lane: (i - 1) * 1.6
        })
    }
}

function kartTick(dt)
{
    if (EV.start > 0)
    {
        const s = Math.ceil(EV.start);
        EV.start -= dt;
        if (Math.ceil(EV.start) !== s) big(EV.start > 0 ? String(Math.ceil(EV.start)) : 'GO!', 600);
        if (EV.start <= 0) tone(880, .3, 'square', .08)
    }
    else EV.t += dt;
    for (const a of EV.ai)
    {
        if (EV.start <= 0 && !a.fin)
        {
            const sp = a.sp * (1 + .04 * Math.sin(EV.t * .7 + a.lane));
            a.th += sp * dt / Math.hypot(TK.rx * Math.sin(a.th), TK.rz * Math.cos(a.th));
            if (a.th >= -PI / 2 + 2 * TAU)
            {
                a.fin = 1
            }
        }
        const r = 1 + a.lane / 40,
            [x, z] = [TK.x + TK.rx * r * Math.cos(a.th), TK.z + TK.rz * r * Math.sin(a.th)];
        a.g.position.set(x, 0, z);
        a.g.rotation.y = Math.atan2(-TK.rx * Math.sin(a.th), TK.rz * Math.cos(a.th))
    }
    const th = -PI / 2 + EV.cp * TAU / 12,
        [cx, cz] = trackPos(th);
    kartGates.forEach((g, i) =>
    {
        g.material.color.setHex(i === EV.cp ? 0x7fd8ff : 0xe2b64c);
        g.material.opacity = i === EV.cp ? .95 : .35
    });
    if (Math.hypot(P.x - cx, P.z - cz) < 6.5)
    {
        if (EV.cp === 0)
        {
            EV.lap++;
            if (EV.lap >= 2)
            {
                const ahead = EV.ai.filter(a => a.fin).length;
                endEvent(ahead === 0);
                return
            }
            big('FINAL LAP', 900)
        }
        EV.cp = (EV.cp + 1) % 12;
        tone(1200, .08, 'triangle', .08)
    }
    const pos = 1 + EV.ai.filter(a => (a.th - (-PI / 2)) / TAU * 12 > EV.lap * 12 + (EV.cp === 0 ? 12 : EV.cp) - 1).length;
    $('evhud').hidden = false;
    $('evhud').textContent = `GO-KART · Lap ${Math.min(2,EV.lap+1)}/2 · Position ${pos}/4 · ${EV.t.toFixed(1)}s`;
    if (EV.ai.every(a => a.fin))
    {
        endEvent(false)
    }
}

// ---------------- DOM minigames
let MGK = null;
/* V311 every table game and class can be left: the ✕ Leave button or Esc (asks once to confirm). quit(close) ends it the game's own way */
let MGQ = null,
    MGQUIT = 0,
    MGNEXTQ = null;
/* a game that reports win/lose through cb: leaving reports a quiet loss with MGQUIT set, so no prize and no penalty */
const mgQuitCb = cb =>
{
    MGNEXTQ = close => close(() =>
    {
        MGQUIT = 1;
        try
        {
            cb(false)
        }
        finally
        {
            MGQUIT = 0
        }
    })
};

function mgQuitAsk()
{
    if (!MGQ) return;
    const b = $('mgq');
    if (b && b.dataset.sure)
    {
        MGQ();
        return
    }
    if (b)
    {
        b.dataset.sure = 1;
        b.textContent = 'Leave? Click again (or Esc)';
        setTimeout(() =>
        {
            if (b.isConnected)
            {
                delete b.dataset.sure;
                b.textContent = '✕ Leave'
            }
        }, 3500)
    }
}

function openMG(title, sub, setup, quit)
{
    quit = quit || MGNEXTQ;
    MGNEXTQ = null;
    mode = 'mg';
    unlock();
    $('mg').hidden = false;
    $('mgt').textContent = title;
    $('mgsub').textContent = sub;
    const b = $('mgb');
    b.innerHTML = '';
    MGK = null;
    const close = after =>
    {
        $('mg').hidden = true;
        MGK = null;
        MGQ = null;
        {
            const q = $('mgq');
            if (q) q.remove()
        }
        mode = 'play';
        after && after()
    };
    {
        const old = $('mgq');
        if (old) old.remove()
    }
    MGQ = null;
    if (quit)
    {
        const q = document.createElement('button');
        q.id = 'mgq';
        q.className = 'btn ghost mgq';
        q.textContent = '✕ Leave';
        q.title = 'Leave this game (Esc)';
        q.onclick = () =>
        {
            sfx('ui');
            mgQuitAsk()
        };
        $('mg').querySelector('.board').prepend(q);
        MGQ = () =>
        {
            sfx('ui');
            quit(close)
        }
    }
    setup(b, close)
}

function attendClass(c, sl)
{
    S.att[S.day + '-' + sl] = 1;
    const g = S.grades[c] || 0,
        end = sl ? 15.5 : 11.5,
        C = CI[c],
        col = C.col;
    if (g >= 3)
    {
        S.gt = end;
        card(
        {
            title: C.n,
            sp: C.prof,
            text: 'You already aced this class. You spend the period helping a confused freshman, which feels nice.'
        });
        return
    }
    if (col && skStudy(col)) S.studied = 1; /* V308 a college's first skill: its classes count as studied */
    const fn = {
        econ: mgEcon,
        chem: mgChem,
        speech: mgSpeech,
        art: mgArt,
        phys: mgPhys
    } [c] || (C.mg && MGF[C.mg] ? (el, gg, dn) => MGF[C.mg](el, gg, dn, c) : null);
    if (!fn) return;
    MGNEXTQ = close => close(() =>
    {
        S.gt = end;
        S.studied = 0;
        toast('You slip out of ' + C.n + ' early. No grade today.', 3600)
    });
    openMG(C.n + ' · Grade ' + (g + 1) + ' of 3', C.bn + ' · ' + C.prof, (el, close) => fn(el, g, (pass, sum) => close(() =>
    {
        S.gt = end;
        S.studied = 0;
        if (pass)
        {
            S.grades[c] = (S.grades[c] || 0) + 1;
            sfx('lvl');
            if (col) skGain(col);
            const pk = C.perk && C.perk[S.grades[c] - 1],
                cn = col ? COLL[col].n : '';
            card(
            {
                title: 'Passed: ' + C.n,
                sp: 'Grade ' + S.grades[c] + ' of 3',
                text: sum + (pk ? '\n\nNew perk: ' + pk : '') + (col ? `\n\n+1 ${cn} skill point (${skFree(col)} to spend). Open the Skill Tree in your planner (Tab).` : '')
            });
            try
            {
                saveGame()
            }
            catch (e)
            {}
        }
        else
        {
            sfx('bad');
            card(
            {
                title: 'Not this time: ' + C.n,
                sp: C.prof,
                text: sum + '\n\nYou can try again the next time this class meets. Studying at the library helps.'
            })
        }
    })))
}

function mgEcon(el, g, done)
{
    const pool = [
        ['Vintage turntable', 120, 'Pawn-shop Pete'],
        ['Calculus textbook', 90, 'A senior on the quad'],
        ['Mini fridge', 150, 'A sophomore moving out'],
        ['Varsity jacket', 80, 'A townie at the Anchor'],
        ['Road bike', 200, 'Hank'],
        ['Concert tickets', 60, 'The Student Gov treasurer'],
        ['Desk lamp', 35, 'A grad student'],
        ['Used laptop', 300, 'A guy from Craigslist']
    ];
    const D = shuffle(pool).slice(0, 3).map(([it, L, who]) => (
    {
        it,
        L,
        who,
        M: Math.round(L * (.5 + rnd() * .24)),
        pat: 3,
        res: null
    }));
    let i = 0;
    el.innerHTML = `<p class="mgintro">${CI.econ.prof}: "Today you haggle. Pay as little as you can without the seller walking away. Insult them and they lose patience fast. Three deals."</p><div id="ed"></div>`;

    function show()
    {
        const d = D[i],
            v = Math.round(d.L * .7);
        $('ed').innerHTML = `<div class="deal"><div class="lbl">Deal ${i+1} of 3 · ${d.who}</div><div class="item">${d.it}</div><div>Asking price <b>$${d.L}</b> · Patience <b id="ep">${'●'.repeat(d.pat)}${'○'.repeat(3-d.pat)}</b></div><label for="eo">Your offer: <b id="evv">$${v}</b></label><input type="range" id="eo" min="${Math.round(d.L*.3)}" max="${d.L}" value="${v}"><div><button class="btn" id="eb">Make offer</button></div><div class="log" id="elg"></div></div>`;
        $('eo').oninput = () =>
        {
            $('evv').textContent = '$' + $('eo').value
        };
        $('eb').onclick = () =>
        {
            const o = +$('eo').value;
            const lg = $('elg');
            if (o >= d.M)
            {
                d.res = Math.min(1, (d.L - o) / (d.L - d.M));
                lg.textContent = `"Deal." You pay $${o} and save $${d.L-o}.`;
                sfx('coin');
                nxt()
            }
            else
            {
                const gap = (d.M - o) / d.L;
                if (gap > .18)
                {
                    d.pat -= 2;
                    lg.textContent = '"Are you serious?" They look insulted.'
                }
                else if (gap > .07)
                {
                    d.pat -= 1;
                    lg.textContent = '"Not even close, friend."'
                }
                else
                {
                    d.pat -= 1;
                    lg.textContent = '"Close. Come up a little."'
                }
                sfx('bad');
                $('ep').textContent = '●'.repeat(Math.max(0, d.pat)) + '○'.repeat(3 - Math.max(0, d.pat));
                if (d.pat <= 0)
                {
                    d.res = 0;
                    lg.textContent += ' They walk away.';
                    nxt()
                }
            }
        }
    }

    function nxt()
    {
        $('eb').disabled = true;
        setTimeout(() =>
        {
            i++;
            if (i < 3) show();
            else
            {
                const sc_ = Math.round(D.reduce((a, d) => a + d.res, 0) / 3 * 100) + (S.studied ? 10 : 0),
                    need = 40 + 12 * g;
                done(sc_ >= need, `You captured ${sc_}% of the possible savings. Passing mark: ${need}%.`)
            }
        }, 1300)
    }
    show()
}

function mgChem(el, g, done)
{
    const tol = 4 - g + (S.studied ? 1 : 0);
    let si = 0,
        pass = 0;
    const T_ = [0, 1, 2].map(() => [1 + Math.floor(rnd() * 9), 1 + Math.floor(rnd() * 9), 1 + Math.floor(rnd() * 9)]);
    const col = a => `rgb(${Math.round(255*(1-a[0]/10))},${Math.round(255*(1-a[1]/10))},${Math.round(255*(1-a[2]/10))})`;
    el.innerHTML = `<p class="mgintro">${CI.chem.prof}: "Match the sample. Cyan reagent absorbs red light, magenta absorbs green, yellow absorbs blue. Four mixes per sample. Pass two of three samples."</p><div id="cl"></div>`;

    function show()
    {
        let tries = 4;
        const v = [5, 5, 5];
        $('cl').innerHTML = `<div class="lab"><div><div class="lbl">Sample ${si+1} of 3 · target</div><div class="sw" style="background:${col(T_[si])}"></div></div><div><div class="lbl">Your last mix</div><div class="sw" id="cres" style="background:#2a3a32"></div><div class="mgstat" id="cm">Match: —</div></div><div style="display:grid;gap:10px">${['Cyan','Magenta','Yellow'].map((n,k)=>`<div class="sl"><label for="cs${k}">${n}</label><input type="range" id="cs${k}" min="0" max="10" value="5"><b id="cv${k}">5</b></div>`).join('')}<button class="btn" id="cmix">Mix (4 tries left)</button></div></div>`;
        [0, 1, 2].forEach(k =>
        {
            $('cs' + k).oninput = () =>
            {
                v[k] = +$('cs' + k).value;
                $('cv' + k).textContent = v[k]
            }
        });
        $('cmix').onclick = () =>
        {
            tries--;
            const diff = Math.abs(v[0] - T_[si][0]) + Math.abs(v[1] - T_[si][1]) + Math.abs(v[2] - T_[si][2]),
                m = Math.round(100 - diff * 100 / 30);
            $('cres').style.background = col(v);
            $('cm').textContent = 'Match: ' + m + '%';
            tone(300 + m * 6, .15, 'sine', .1);
            if (diff <= tol)
            {
                pass++;
                $('cm').textContent = 'Match: ' + m + '% · Sample passes!';
                sfx('ok');
                adv()
            }
            else if (tries <= 0)
            {
                $('cm').textContent = 'Match: ' + m + '% · Out of tries';
                sfx('bad');
                adv()
            }
            else $('cmix').textContent = `Mix (${tries} tries left)`
        }
    }

    function adv()
    {
        $('cmix').disabled = true;
        setTimeout(() =>
        {
            si++;
            if (si < 3) show();
            else done(pass >= 2, `You matched ${pass} of 3 samples within tolerance (±${tol} units).`)
        }, 1200)
    }
    show()
}

function mgSpeech(el, g, done)
{
    el.innerHTML = `<p class="mgintro">${CI.speech.prof}: "Deliver the speech on the beat. Hit each cue as it crosses the gold line." Keys: ← ↓ ↑ → or D F J K. On a touchscreen, tap the lanes.</p><div class="mgstat" id="spl" style="min-height:22px;font-family:var(--fh);font-size:18px;color:#f4f1e4"></div><canvas class="mgc" id="rc" width="360" height="420" style="width:min(360px,100%)"></canvas><div class="mgstat" id="rs"></div>`;
    const cv = $('rc'),
        q = cv.getContext('2d'),
        bpm = 96 + g * 10,
        beat = 60 / bpm,
        notes = [];
    for (let b = 4; b < 44; b++)
    {
        if (rnd() < .6 + g * .1) notes.push(
        {
            t: b * beat,
            l: Math.floor(rnd() * 4)
        });
        if (g > 0 && rnd() < .14 * g) notes.push(
        {
            t: (b + .5) * beat,
            l: Math.floor(rnd() * 4)
        })
    }
    const W = 'Ladies and gentlemen of the faculty, fellow students, and the brothers in the back row: a tradition is only worth keeping if it keeps us decent. Thank you.'.split(' ');
    let wi = 0,
        hits = 0,
        fx_ = [],
        nb = 0;
    const last = notes[notes.length - 1].t;
    const LKs = [
            ['ArrowLeft', 'KeyD'],
            ['ArrowDown', 'KeyF'],
            ['ArrowUp', 'KeyJ'],
            ['ArrowRight', 'KeyK']
        ],
        LX = [60, 140, 220, 300],
        HY = 360,
        SPD = 280,
        LC = ['#e2b64c', '#5aa7e0', '#d9607a', '#6fbf73'],
        AR = ['←', '↓', '↑', '→'];
    const now = () => AC ? AC.currentTime : NOW();
    const t0 = now() + 1.4;
    const press = l =>
    {
        const st = now() - t0;
        let best = null,
            bd = .17;
        for (const n of notes)
            if (!n.h && !n.m && n.l === l)
            {
                const d = Math.abs(n.t - st);
                if (d < bd)
                {
                    bd = d;
                    best = n
                }
            } if (best)
        {
            best.h = 1;
            hits++;
            fx_.push(
            {
                l,
                t: st,
                p: bd < .07
            });
            tone([392, 440, 523, 587][l] * (bd < .07 ? 2 : 1), .14, 'triangle', .11);
            if (wi < W.length)
            {
                wi++;
                $('spl').textContent = W.slice(Math.max(0, wi - 8), wi).join(' ')
            }
        }
        else fx_.push(
        {
            l,
            t: st,
            x: 1
        })
    };
    MGK = e =>
    {
        LKs.forEach((ks, l) =>
        {
            if (ks.includes(e.code))
            {
                e.preventDefault();
                if (!e.repeat) press(l)
            }
        })
    };
    cv.onpointerdown = e =>
    {
        const r = cv.getBoundingClientRect();
        press(clamp(Math.floor((e.clientX - r.left) / r.width * 4), 0, 3))
    };
    (function loop()
    {
        if (mode !== 'mg' || !cv.isConnected) return;
        const st = now() - t0;
        while (nb * beat < st + .1)
        {
            if (nb * beat >= st - .05) tone(nb % 4 ? 120 : 80, .07, 'sine', .22, Math.max(0, nb * beat - st));
            nb++;
            if (nb * beat > last + 2) break
        }
        q.fillStyle = '#101a16';
        q.fillRect(0, 0, 360, 420);
        for (let l = 0; l < 4; l++)
        {
            q.fillStyle = 'rgba(255,255,255,.04)';
            q.fillRect(LX[l] - 34, 0, 68, 420)
        }
        q.fillStyle = '#e2b64c';
        q.fillRect(16, HY - 2, 328, 4);
        for (let l = 0; l < 4; l++)
        {
            q.strokeStyle = LC[l];
            q.lineWidth = 3;
            q.beginPath();
            q.arc(LX[l], HY, 26, 0, TAU);
            q.stroke();
            q.fillStyle = 'rgba(255,255,255,.5)';
            q.font = '20px Graduate,Georgia';
            q.textAlign = 'center';
            q.textBaseline = 'middle';
            q.fillText(AR[l], LX[l], HY + 44)
        }
        for (const n of notes)
        {
            if (!n.h && !n.m && st > n.t + .17) n.m = 1;
            if (n.h || n.m) continue;
            const y = HY - (n.t - st) * SPD;
            if (y < -30 || y > 440) continue;
            q.fillStyle = LC[n.l];
            q.beginPath();
            q.arc(LX[n.l], y, 22, 0, TAU);
            q.fill();
            q.fillStyle = '#101a16';
            q.font = 'bold 22px Archivo,Arial';
            q.fillText(AR[n.l], LX[n.l], y + 1)
        }
        fx_ = fx_.filter(f => st - f.t < .5);
        for (const f of fx_)
        {
            q.globalAlpha = 1 - (st - f.t) / .5;
            q.fillStyle = f.x ? '#d2493a' : f.p ? '#fff' : '#e2b64c';
            q.font = 'bold 16px Archivo,Arial';
            q.fillText(f.x ? 'miss' : f.p ? 'PERFECT' : 'good', LX[f.l], HY - 44);
            q.globalAlpha = 1
        }
        $('rs').textContent = `Hits ${hits} / ${notes.length}`;
        if (st > last + 1.3)
        {
            const acc = hits / notes.length,
                need = .55 + .1 * g - (S.studied ? .06 : 0);
            done(acc >= need, `You hit ${Math.round(acc*100)}% of your cues. Passing mark: ${Math.round(need*100)}%.`);
            return
        }
        requestAnimationFrame(loop)
    })()
}
// V121 Physics (Braunstein Hall): projectile motion. Set the launch angle and speed to drop the ball in the cup; the last shot's landing stays marked.
function mgPhys(el, g, done)
{
    const tol = 1.4 - .35 * g + (S.studied ? .4 : 0),
        G_ = 9.8,
        W_ = 30;
    let si = 0,
        pass = 0;
    const T_ = [0, 1, 2].map(() => 10 + Math.round(rnd() * 15 * 2) / 2),
        wall = g >= 2;
    el.innerHTML = `<p class="mgintro">${CI.phys.prof}: "Range is v² sin 2θ over g. Land the ball within ${tol.toFixed(1)} m of the cup. Three shots per target. Hit two of three targets${wall?', and mind the wall':''}."</p><canvas class="mgc" id="pc" width="440" height="250" style="width:min(440px,100%)"></canvas><div style="display:grid;gap:8px;max-width:440px;margin:8px auto"><div class="sl"><label for="pa">Angle</label><input type="range" id="pa" min="15" max="75" value="45"><b id="pav">45°</b></div><div class="sl"><label for="pv">Speed</label><input type="range" id="pv" min="6" max="20" step=".5" value="12"><b id="pvv">12 m/s</b></div><button class="btn" id="pf">Launch (3 shots left)</button><div class="mgstat" id="pm">Target 1 of 3</div></div>`;
    const cv = $('pc'),
        q = cv.getContext('2d'),
        sx = x => 20 + x * (400 / W_),
        sy = y => 220 - y * (400 / W_);
    let shots = 3,
        last = null,
        anim = null;
    const draw = (trail) =>
    {
        const D = T_[si];
        q.fillStyle = '#14202c';
        q.fillRect(0, 0, 440, 250);
        q.strokeStyle = '#26384a';
        q.lineWidth = 1;
        for (let x = 0; x <= W_; x += 5)
        {
            q.beginPath();
            q.moveTo(sx(x), 20);
            q.lineTo(sx(x), 220);
            q.stroke();
            q.fillStyle = '#6a7f92';
            q.font = '11px sans-serif';
            q.fillText(x + ' m', sx(x) - 8, 236)
        }
        q.fillStyle = '#3a5a3a';
        q.fillRect(0, 220, 440, 4);
        q.fillStyle = 'rgba(226,182,76,.25)';
        q.fillRect(sx(D - tol), 214, sx(D + tol) - sx(D - tol), 6);
        q.fillStyle = '#e2b64c';
        q.fillRect(sx(D) - 7, 206, 14, 14);
        if (wall)
        {
            q.fillStyle = '#8a6a5a';
            q.fillRect(sx(D * .5) - 3, sy(4.5), 6, 220 - sy(4.5))
        }
        const a = +$('pa').value * PI / 180;
        q.save();
        q.translate(sx(0), sy(0));
        q.rotate(-a);
        q.fillStyle = '#b8bcc6';
        q.fillRect(0, -4, 26, 8);
        q.restore();
        if (last != null)
        {
            q.fillStyle = '#d8452e';
            q.beginPath();
            q.arc(sx(last), 218, 4, 0, TAU);
            q.fill()
        }
        if (trail)
        {
            q.strokeStyle = '#f4f1e4';
            q.setLineDash([3, 4]);
            q.beginPath();
            trail.forEach(([x, y], i) => i ? q.lineTo(sx(x), sy(y)) : q.moveTo(sx(x), sy(y)));
            q.stroke();
            q.setLineDash([]);
            const [bx, by] = trail[trail.length - 1];
            q.fillStyle = '#d8452e';
            q.beginPath();
            q.arc(sx(bx), sy(by), 5, 0, TAU);
            q.fill()
        }
    };
    $('pa').oninput = () =>
    {
        $('pav').textContent = $('pa').value + '°';
        if (!anim) draw()
    };
    $('pv').oninput = () =>
    {
        $('pvv').textContent = $('pv').value + ' m/s';
        if (!anim) draw()
    };
    $('pf').onclick = () =>
    {
        if (anim) return;
        const a = +$('pa').value * PI / 180,
            v = +$('pv').value,
            vx = v * Math.cos(a),
            vy = v * Math.sin(a),
            D = T_[si];
        let t = 0;
        const tr = [];
        sfx('whiff');
        anim = setInterval(() =>
        {
            t += .05;
            const x = vx * t,
                y = vy * t - G_ * t * t / 2;
            tr.push([x, Math.max(0, y)]);
            const hitWall = wall && Math.abs(x - D * .5) < .25 && y < 4.5;
            draw(tr);
            if (y < 0 || x > W_ || hitWall)
            {
                clearInterval(anim);
                anim = null;
                shots--;
                const land = hitWall ? D * .5 : x;
                last = land;
                const err = Math.abs(land - D);
                if (!hitWall && err <= tol)
                {
                    pass++;
                    sfx('ok');
                    $('pm').textContent = `In the cup! (off by ${err.toFixed(1)} m)`;
                    next()
                }
                else
                {
                    tone(180, .2, 'sine', .1);
                    $('pm').textContent = hitWall ? 'It hit the wall.' : `Landed at ${land.toFixed(1)} m, the cup is at ${D} m.`;
                    if (shots <= 0)
                    {
                        $('pm').textContent += ' Out of shots.';
                        next()
                    }
                    else $('pf').textContent = `Launch (${shots} shot${shots>1?'s':''} left)`
                }
            }
        }, 16)
    };

    function next()
    {
        $('pf').disabled = true;
        setTimeout(() =>
        {
            si++;
            if (si < 3)
            {
                shots = 3;
                last = null;
                $('pf').disabled = false;
                $('pf').textContent = 'Launch (3 shots left)';
                $('pm').textContent = `Target ${si+1} of 3`;
                draw()
            }
            else done(pass >= 2, `You landed ${pass} of 3 targets within ${tol.toFixed(1)} m.`)
        }, 1300)
    }
    draw()
}

function mgArt(el, g, done)
{
    const need = Math.min(5, 3 + g),
        dur = 50 + (S.studied ? 10 : 0);
    const W_ = 320,
        H_ = 230;
    const hsl = (h, s, l) => `hsl(${h},${s}%,${l}%)`,
        E = [];
    const sky = [rnd() * 40 + 190, rnd() * 20 + 20];
    E.push(
    {
        k: 'sun',
        x: 40 + rnd() * 240,
        y: 36 + rnd() * 24,
        r: 18,
        c: hsl(40 + rnd() * 15, 85, 65)
    });
    for (let i = 0; i < 3; i++) E.push(
    {
        k: 'hill',
        x: -40 + i * 130 + rnd() * 30,
        y: 130 + i * 8,
        w: 200,
        h: 50 + rnd() * 30,
        c: hsl(90 + rnd() * 50, 30, 30 + i * 6)
    });
    E.push(
    {
        k: 'lake',
        y: 175,
        c: hsl(200, 40, 40)
    });
    for (let i = 0; i < 4; i++) E.push(
    {
        k: 'tree',
        x: 20 + i * 80 + rnd() * 30,
        y: 170 + rnd() * 8,
        s: .8 + rnd() * .5,
        c: hsl(110 + rnd() * 30, 40, 28)
    });
    E.push(
    {
        k: 'house',
        x: 150 + rnd() * 60,
        y: 150,
        w: 46,
        c: hsl(rnd() * 30, 40, 60),
        roof: hsl(rnd() * 20, 50, 35),
        win: 1
    });
    for (let i = 0; i < 2; i++) E.push(
    {
        k: 'cloud',
        x: 40 + i * 150 + rnd() * 40,
        y: 30 + rnd() * 25,
        s: 1 + rnd() * .4
    });
    E.push(
    {
        k: 'boat',
        x: 60 + rnd() * 200,
        y: 198,
        c: hsl(rnd() * 360, 50, 50),
        sail: hsl(rnd() * 360, 30, 90)
    });
    for (let i = 0; i < 3; i++) E.push(
    {
        k: 'bird',
        x: 100 + rnd() * 180,
        y: 40 + rnd() * 50
    });
    const cand = E.map((e, i) => i).filter(i => E[i].k !== 'lake' && E[i].k !== 'hill');
    const F = E.map(e => Object.assign(
        {}, e)),
        diffs = [];
    shuffle(cand).slice(0, 5).forEach(i =>
    {
        const e = F[i];
        const b = bnd(E[i]);
        const opts = ['hide', 'color', 'move'].filter(o => !(o === 'color' && e.k === 'bird'));
        const o = pick(opts);
        if (o === 'hide') e.hide = 1;
        else if (o === 'color')
        {
            if (e.k === 'house')
            {
                e.roof = hsl(rnd() * 360, 60, 45);
            }
            else if (e.k === 'boat') e.sail = hsl(rnd() * 360, 70, 55);
            else e.c = hsl(rnd() * 360, 60, 50)
        }
        else
        {
            e.x += (rnd() < .5 ? -1 : 1) * 26
        }
        const b2 = bnd(e);
        diffs.push(
        {
            x: (b.x + b2.x) / 2,
            y: (b.y + b2.y) / 2,
            r: Math.max(b.r, b2.r) + Math.hypot(b.x - b2.x, b.y - b2.y) / 2 + 6,
            f: 0
        })
    });

    function bnd(e)
    {
        switch (e.k)
        {
            case 'sun':
                return {
                    x: e.x, y: e.y, r: e.r + 4
                };
            case 'tree':
                return {
                    x: e.x, y: e.y - 22 * e.s, r: 22 * e.s
                };
            case 'house':
                return {
                    x: e.x + e.w / 2, y: e.y, r: 34
                };
            case 'cloud':
                return {
                    x: e.x + 18, y: e.y, r: 28 * e.s
                };
            case 'boat':
                return {
                    x: e.x, y: e.y - 10, r: 20
                };
            case 'bird':
                return {
                    x: e.x, y: e.y, r: 12
                };
            default:
                return {
                    x: 0, y: 0, r: 0
                }
        }
    }

    function draw(q, L)
    {
        const gr = q.createLinearGradient(0, 0, 0, H_);
        gr.addColorStop(0, hsl(sky[0], 50, 55));
        gr.addColorStop(1, hsl(sky[1] + 20, 60, 85));
        q.fillStyle = gr;
        q.fillRect(0, 0, W_, H_);
        for (const e of L)
        {
            if (e.hide) continue;
            q.fillStyle = e.c;
            switch (e.k)
            {
                case 'sun':
                    q.beginPath();
                    q.arc(e.x, e.y, e.r, 0, TAU);
                    q.fill();
                    break;
                case 'cloud':
                    q.fillStyle = 'rgba(255,255,255,.9)';
                    for (const [a, b, r] of [
                            [0, 0, 14],
                            [16, -6, 18],
                            [34, 0, 14]
                        ])
                    {
                        q.beginPath();
                        q.arc(e.x + a * e.s, e.y + b * e.s, r * e.s, 0, TAU);
                        q.fill()
                    }
                    break;
                case 'hill':
                    q.beginPath();
                    q.moveTo(e.x, e.y + 60);
                    q.quadraticCurveTo(e.x + e.w / 2, e.y - e.h, e.x + e.w, e.y + 60);
                    q.fill();
                    break;
                case 'lake':
                    q.fillRect(0, e.y, W_, H_ - e.y);
                    break;
                case 'tree':
                    q.fillStyle = '#4a3020';
                    q.fillRect(e.x - 3, e.y - 14 * e.s, 6, 14 * e.s);
                    q.fillStyle = e.c;
                    q.beginPath();
                    q.moveTo(e.x - 18 * e.s, e.y - 12 * e.s);
                    q.lineTo(e.x, e.y - 50 * e.s);
                    q.lineTo(e.x + 18 * e.s, e.y - 12 * e.s);
                    q.fill();
                    break;
                case 'house':
                    q.fillRect(e.x, e.y - 14, e.w, 30);
                    q.fillStyle = e.roof;
                    q.beginPath();
                    q.moveTo(e.x - 6, e.y - 14);
                    q.lineTo(e.x + e.w / 2, e.y - 40);
                    q.lineTo(e.x + e.w + 6, e.y - 14);
                    q.fill();
                    if (e.win)
                    {
                        q.fillStyle = '#ffe08a';
                        q.fillRect(e.x + 8, e.y - 6, 10, 10);
                        q.fillRect(e.x + e.w - 18, e.y - 6, 10, 10)
                    }
                    q.fillStyle = '#3a2414';
                    q.fillRect(e.x + e.w / 2 - 5, e.y + 2, 10, 14);
                    break;
                case 'boat':
                    q.beginPath();
                    q.moveTo(e.x - 16, e.y);
                    q.lineTo(e.x + 16, e.y);
                    q.lineTo(e.x + 10, e.y + 8);
                    q.lineTo(e.x - 10, e.y + 8);
                    q.fill();
                    q.fillStyle = e.sail;
                    q.beginPath();
                    q.moveTo(e.x, e.y);
                    q.lineTo(e.x, e.y - 26);
                    q.lineTo(e.x + 14, e.y);
                    q.fill();
                    break;
                case 'bird':
                    q.strokeStyle = '#1d1d1d';
                    q.lineWidth = 2;
                    q.beginPath();
                    q.moveTo(e.x - 8, e.y - 3);
                    q.quadraticCurveTo(e.x - 4, e.y - 7, e.x, e.y);
                    q.quadraticCurveTo(e.x + 4, e.y - 7, e.x + 8, e.y - 3);
                    q.stroke();
                    break
            }
        }
        q.strokeStyle = 'rgba(60,40,20,.25)';
        q.lineWidth = 1;
        for (let i = 0; i < 40; i++)
        {
            q.beginPath();
            const x = rnd() * W_,
                y = rnd() * H_;
            q.moveTo(x, y);
            q.lineTo(x + 6, y + 2);
            q.stroke()
        }
    }
    const swap = rnd() < .5;
    el.innerHTML = `<p class="mgintro">${CI.art.prof}: "One of these is the museum's original. The other is a forgery. Find the differences." Find ${need} of 5 in ${dur} seconds. Wrong clicks cost 3 seconds.</p><div class="pair"><canvas id="pa" width="${W_}" height="${H_}"></canvas><canvas id="pb" width="${W_}" height="${H_}"></canvas></div><div class="mgstat" id="as"></div>`;
    const ca = $('pa'),
        cb = $('pb'),
        qa = ca.getContext('2d'),
        qb = cb.getContext('2d');
    const sd_ = Math.random;
    draw(qa, swap ? F : E);
    draw(qb, swap ? E : F);
    const baseA = qa.getImageData(0, 0, W_, H_),
        baseB = qb.getImageData(0, 0, W_, H_);
    let left = dur,
        found = 0,
        miss = [],
        fin = false;

    function ov()
    {
        qa.putImageData(baseA, 0, 0);
        qb.putImageData(baseB, 0, 0);
        for (const q of [qa, qb])
        {
            for (const d of diffs)
                if (d.f)
                {
                    q.strokeStyle = '#ff3a3a';
                    q.lineWidth = 3;
                    q.beginPath();
                    q.arc(d.x, d.y, d.r, 0, TAU);
                    q.stroke()
                } for (const m of miss)
            {
                q.strokeStyle = '#ffd060';
                q.lineWidth = 3;
                q.beginPath();
                q.moveTo(m.x - 8, m.y - 8);
                q.lineTo(m.x + 8, m.y + 8);
                q.moveTo(m.x + 8, m.y - 8);
                q.lineTo(m.x - 8, m.y + 8);
                q.stroke()
            }
        }
    }
    const click = (cv, e) =>
    {
        if (fin) return;
        const r = cv.getBoundingClientRect(),
            x = (e.clientX - r.left) / r.width * W_,
            y = (e.clientY - r.top) / r.height * H_;
        const d = diffs.find(d => !d.f && Math.hypot(d.x - x, d.y - y) < d.r + 6);
        if (d)
        {
            d.f = 1;
            found++;
            sfx('ok')
        }
        else
        {
            left -= 3;
            miss.push(
            {
                x,
                y,
                t: NOW()
            });
            sfx('bad')
        }
        ov();
        if (found >= need) end_()
    };
    ca.onpointerdown = e => click(ca, e);
    cb.onpointerdown = e => click(cb, e);

    function end_()
    {
        if (fin) return;
        fin = true;
        diffs.forEach(d => d.f = 1);
        ov();
        setTimeout(() => done(found >= need, `You found ${found} of 5 differences. You needed ${need}.`), 1100)
    }
    let lt = NOW();
    (function loop()
    {
        if (fin || mode !== 'mg' || !ca.isConnected) return;
        const t = NOW();
        left -= t - lt;
        lt = t;
        miss = miss.filter(m => t - m.t < .8);
        $('as').textContent = `Found ${found} / ${need} · ${Math.max(0,left).toFixed(0)}s`;
        if (left <= 0)
        {
            end_();
            return
        }
        requestAnimationFrame(loop)
    })()
}

function mgPong(cb)
{
    mgQuitCb(cb);
    openMG('Beer Pong', 'ΑΣΡ backyard · first to sink all six cups', (el, close) =>
    {
        el.innerHTML = `<p class="mgintro">Click (or press Space) once to lock your aim, again to lock your power. Marcus throws back after every shot.</p><canvas class="mgc" id="pc" width="340" height="440" style="width:min(340px,100%)"></canvas><div class="mgstat" id="ps"></div>`;
        const cv = $('pc'),
            q = cv.getContext('2d');
        const cups = [];
        [
            [0, 0],
            [-1, 1],
            [1, 1],
            [-2, 2],
            [0, 2],
            [2, 2]
        ].forEach(([a, b]) => cups.push(
        {
            x: 170 + a * 24,
            y: 70 + b * 36,
            on: 1
        }));
        let mine = 6,
            phase = 'aim',
            ax = 170,
            pw = 0,
            t = 0,
            ball = null,
            msg = 'Your throw';
        const act = () =>
        {
            if (phase === 'aim')
            {
                phase = 'power';
                t = 0
            }
            else if (phase === 'power')
            {
                phase = 'fly';
                const ty = 420 - pw * 400;
                ball = {
                    x0: 170,
                    y0: 420,
                    x1: ax,
                    y1: ty,
                    t: 0
                }
            }
        };
        MGK = e =>
        {
            if (e.code === 'Space' || e.code === 'Enter')
            {
                e.preventDefault();
                if (!e.repeat) act()
            }
        };
        cv.onpointerdown = () => act();
        let lt = NOW();
        (function loop()
        {
            if (mode !== 'mg' || !cv.isConnected) return;
            const now = NOW(),
                dt = now - lt;
            lt = now;
            t += dt;
            if (phase === 'aim') ax = 170 + Math.sin(t * 2.6) * 130;
            if (phase === 'power') pw = (Math.sin(t * 3.2 - PI / 2) + 1) / 2;
            if (phase === 'fly')
            {
                ball.t += dt * 1.6;
                if (ball.t >= 1)
                {
                    const hit = cups.find(c => c.on && Math.hypot(c.x - ball.x1, c.y - ball.y1) < 15);
                    if (hit)
                    {
                        hit.on = 0;
                        sfx('ok');
                        msg = 'SPLASH!'
                    }
                    else
                    {
                        sfx('whiff');
                        msg = 'Miss.'
                    }
                    phase = 'opp';
                    t = 0
                }
            }
            if (phase === 'opp' && t > 1.1)
            {
                if (cups.every(c => !c.on))
                {
                    phase = 'end';
                    setTimeout(() => close(() => cb(true)), 800)
                }
                else
                {
                    if (rnd() < .36)
                    {
                        mine--;
                        msg += ' Marcus sinks one of yours.';
                        sfx('bad')
                    }
                    else msg += ' Marcus misses.';
                    if (mine <= 0)
                    {
                        phase = 'end';
                        setTimeout(() => close(() => cb(false)), 800)
                    }
                    else
                    {
                        phase = 'aim';
                        t = 0
                    }
                }
            }
            q.fillStyle = '#1d3a6a';
            q.fillRect(0, 0, 340, 440);
            q.strokeStyle = '#f2efe6';
            q.lineWidth = 3;
            q.strokeRect(20, 10, 300, 420);
            q.beginPath();
            q.moveTo(20, 220);
            q.lineTo(320, 220);
            q.stroke();
            for (const c of cups)
                if (c.on)
                {
                    q.fillStyle = '#c0302a';
                    q.beginPath();
                    q.arc(c.x, c.y, 15, 0, TAU);
                    q.fill();
                    q.fillStyle = '#f2efe6';
                    q.beginPath();
                    q.arc(c.x, c.y, 11, 0, TAU);
                    q.fill();
                    q.fillStyle = '#d8a040';
                    q.beginPath();
                    q.arc(c.x, c.y, 9, 0, TAU);
                    q.fill()
                }
            for (let i = 0; i < 6; i++)
            {
                q.fillStyle = i < mine ? '#c0302a' : 'rgba(255,255,255,.15)';
                q.beginPath();
                q.arc(110 + i * 24, 400, 9, 0, TAU);
                q.fill()
            }
            if (phase === 'aim' || phase === 'power')
            {
                q.strokeStyle = '#e2b64c';
                q.setLineDash([6, 6]);
                q.beginPath();
                q.moveTo(170, 420);
                q.lineTo(ax, phase === 'power' ? 420 - pw * 400 : 120);
                q.stroke();
                q.setLineDash([])
            }
            if (phase === 'power')
            {
                q.fillStyle = '#0a1426';
                q.fillRect(326, 20, 10, 400);
                q.fillStyle = '#e2b64c';
                q.fillRect(326, 420 - pw * 400, 10, pw * 400);
                q.fillStyle = 'rgba(120,255,140,.35)';
                q.fillRect(326, 420 - .87 * 400, 10, (.87 - .65) * 400)
            }
            if (ball)
            {
                const k = Math.min(1, ball.t),
                    x = lerp(ball.x0, ball.x1, k),
                    y = lerp(ball.y0, ball.y1, k),
                    h = Math.sin(k * PI) * 60;
                q.fillStyle = 'rgba(0,0,0,.3)';
                q.beginPath();
                q.arc(x, y, 5, 0, TAU);
                q.fill();
                q.fillStyle = '#fff';
                q.beginPath();
                q.arc(x, y - h, 7 + h / 20, 0, TAU);
                q.fill();
                if (phase !== 'fly') ball = null
            }
            $('ps').textContent = `Their cups: ${cups.filter(c=>c.on).length} · Your cups: ${mine} · ${msg}`;
            requestAnimationFrame(loop)
        })()
    })
}

function mgRadio(cb)
{
    mgQuitCb(cb);
    openMG('WHRG 89.3 · The Night Shift', 'TUC basement · six callers', (el, close) =>
    {
        const REC = [
            ['Midnight on Route 9', 'The Lanterns', ['chill', 'sad']],
            ['Pregame Protocol', 'DJ Varsity', ['hype', 'party']],
            ['Thesis Weather', 'Library Cats', ['chill', 'study']],
            ['Burn the Bylaws', 'Quad Riot', ['angry', 'hype']],
            ['Letters Home', 'Ivy & Rust', ['sad', 'nostalgic']],
            ['Townie Two-Step', 'Mill Street Band', ['party', 'nostalgic']],
            ['Final Exam Funk', 'The Curve', ['study', 'party']],
            ['Ex Files', 'Sorority Row', ['angry', 'sad']]
        ];
        const CALL = [
            ['Priya, Student Gov', '"Something to study to. Midterms are killing me."', 'study'],
            ['Brock, football', '"Pump me up before practice!"', 'hype'],
            ['Kayla, Theta Zeta', '"My boyfriend dumped me by text."', 'sad'],
            ['Earl, at the Anchor', '"Play something from back when this town had jobs."', 'nostalgic'],
            ['Jules, activist', '"I need something loud and angry for the protest tomorrow."', 'angry'],
            ['A brother at ΑΣΡ', '"House party tonight. Keep it going!"', 'party'],
            ['Night owl in the library', '"Something calm. It\'s 2 AM."', 'chill']
        ];
        let r = 0,
            score = 0,
            lis = 180;
        const calls = shuffle(CALL).slice(0, 6);
        el.innerHTML = `<p class="mgintro">Callers phone in requests. Pick the record that fits before the line goes dead. Get four right and the station pays you.</p><div id="rr"></div>`;

        function show()
        {
            const c = calls[r];
            const match = REC.filter(x => x[2].includes(c[2])),
                other = shuffle(REC.filter(x => !x[2].includes(c[2]))).slice(0, 3);
            const opts = shuffle([pick(match), ...other]);
            let left = 9,
                ans = false;
            $('rr').innerHTML = `<div class="lbl">Caller ${r+1} of 6 · Listeners ${lis}</div><div class="caller"><b>${c[0]}:</b> ${c[1]}</div><div class="timer"><b id="rt" style="width:100%"></b></div><div class="recs">${opts.map((o,i)=>`<button class="rec" data-i="${i}"><b>${o[0]}</b><span>${o[1]} · ${o[2].join(', ')}</span></button>`).join('')}</div><div class="log" id="rl"></div>`;
            $('rr').querySelectorAll('.rec').forEach(b => b.onclick = () => pickR(opts[+b.dataset.i]));

            function pickR(o)
            {
                if (ans) return;
                ans = true;
                if (o && o[2].includes(c[2]))
                {
                    score++;
                    lis += 60 + Math.floor(rnd() * 60);
                    $('rl').textContent = 'The caller loves it. Lines are lighting up.';
                    sfx('ok')
                }
                else
                {
                    lis = Math.max(20, lis - 50);
                    $('rl').textContent = o ? '"...that is not what I asked for." Click.' : 'Dead air. They hung up.';
                    sfx('bad')
                }
                setTimeout(() =>
                {
                    r++;
                    if (r < 6) show();
                    else close(() => cb(score >= 4))
                }, 1200)
            }
            let lt = NOW();
            (function tick()
            {
                if (ans || mode !== 'mg' || !$('rt')) return;
                const t = NOW();
                left -= t - lt;
                lt = t;
                $('rt').style.width = Math.max(0, left / 9 * 100) + '%';
                if (left <= 0)
                {
                    pickR(null);
                    return
                }
                requestAnimationFrame(tick)
            })()
        }
        show()
    })
}

// ================================================================ MAPS
const MAPLBL = [
    ['GREEK ROW', 70, 6],
    ['CLIFTON HEIGHTS', 70, 420],
    ['BURNET WOODS', ...UCD.lbl['Burnet Woods']],
    ['CAMPUS GREEN', ...UCD.lbl['Campus Green']],
    ['ATHLETICS', UCD.stad.cx + 60, UCD.stad.cz + 40],
    ['U-SQUARE', 420, 616],
    ['LAKE DISTRICT', 70, 1190],
    ['CAMP HOLLOW', 400, 1155],
    ['Mirror Pond', 250, 1205],
    ['Clifton Ave', 150, 467],
    ['Calhoun St', 300, 582],
    ['MLK Dr', ...UCD.lbl['MLK Dr']],
    ['Jefferson Ave', ...UCD.lbl['Jefferson Ave']],
    ['Corry Blvd', ...UCD.lbl['Corry Blvd']],
    ['MainStreet', ...UCD.lbl['MainStreet']],
    ['Bearcats Commons', ...UCD.lbl['Bearcats Commons']],
    ['Sigma Sigma Commons', ...UCD.lbl['Sigma Sigma Commons']]
];
const WMK = LITE ? 1 : 2; /* V426 the world map canvas is drawn at 1 px per metre in LITE (2 otherwise) */
function prerenderMap()
{
    const c = document.createElement('canvas');
    c.width = WW * WMK;
    c.height = WD * WMK;
    const q = c.getContext('2d');
    q.scale(WMK, WMK);
    q.fillStyle = '#3f6a32';
    q.fillRect(0, 0, WW, WD);
    q.fillStyle = '#14182a';
    q.fillRect(0, OD, WW, WD - OD);
    q.fillStyle = '#365c2c';
    q.fillRect(0, 540 + LZ, 700, 310);
    q.fillStyle = '#2f5a2a';
    q.fillRect(150, 6, 250, 55);
    const pl = (p, w, c) =>
    {
        q.strokeStyle = c;
        q.lineWidth = w;
        q.lineJoin = 'round';
        q.beginPath();
        p.forEach(([x, z], i) => i ? q.lineTo(x, z) : q.moveTo(x, z));
        q.stroke()
    };
    q.fillStyle = '#b9a07e';
    PT.forEach(p =>
    {
        if (p.rings)
        {
            q.fillStyle = p.c;
            q.beginPath();
            for (const r of p.rings) r.forEach(([x, z], i) => i ? q.lineTo(x, z) : q.moveTo(x, z));
            q.fill('evenodd');
            q.fillStyle = '#b9a07e'
        }
        else if (p.poly) pl(p.poly, p.w, p.c);
        else q.fillRect(p[0], p[1], p[2] - p[0], p[3] - p[1])
    });
    RD.forEach(r =>
    {
        if (r.poly)
        {
            pl(r.poly, r.w + 4.4, '#a9a39a');
            return
        }
        const hz = r[2] - r[0] > r[3] - r[1];
        q.fillStyle = '#a9a39a';
        q.fillRect(r[0] - (hz ? 0 : 2.2), r[1] - (hz ? 2.2 : 0), r[2] - r[0] + (hz ? 0 : 4.4), r[3] - r[1] + (hz ? 4.4 : 0))
    });
    q.fillStyle = '#4f5157';
    RD.forEach(r =>
    {
        if (r.poly) pl(r.poly, r.w, '#4f5157');
        else
        {
            q.fillStyle = '#4f5157';
            q.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1])
        }
    });
    q.strokeStyle = '#4f5157';
    q.lineWidth = TK.w * 2;
    q.beginPath();
    q.ellipse(TK.x, TK.z, TK.rx, TK.rz, 0, 0, TAU);
    q.stroke();
    q.fillStyle = '#d6c49a';
    q.beginPath();
    q.ellipse(LK.x, LK.z, LK.rx + 3, LK.rz + 3, 0, 0, TAU);
    q.fill();
    q.fillStyle = '#3d7fa6';
    q.beginPath();
    q.ellipse(LK.x, LK.z, LK.rx, LK.rz, 0, 0, TAU);
    q.fill();
    q.fillStyle = '#8a6440';
    q.fillRect(68, 580 + LZ, 4, 22);
    for (const [px, pz, rx, rz] of HOLLOW_W)
    {
        q.fillStyle = '#d6c49a';
        q.beginPath();
        q.ellipse(px, pz, rx + 2.5, rz + 2.5, 0, 0, TAU);
        q.fill();
        q.fillStyle = '#3d7fa6';
        q.beginPath();
        q.ellipse(px, pz, rx, rz, 0, 0, TAU);
        q.fill()
    }
    q.fillStyle = '#b9a07e';
    for (const r of HOLLOW_T) q.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
    q.fillStyle = '#8a6440';
    for (const r of HOLLOW_D) q.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
    q.fillStyle = '#2b4f24';
    for (const [x, z, s] of TREES)
    {
        q.beginPath();
        q.arc(x, z, 1.5 * s, 0, TAU);
        q.fill()
    }
    q.fillStyle = '#c9c1ad';
    q.beginPath();
    q.arc(FOUNT[0], FOUNT[1], 5, 0, TAU);
    q.fill();
    q.fillStyle = '#3a7ea8';
    q.beginPath();
    q.arc(FOUNT[0], FOUNT[1], 4, 0, TAU);
    q.fill();
    for (const b of B)
    {
        if (b.poly)
        {
            const pp = (o) =>
            {
                q.beginPath();
                b.poly.forEach(([x, z], i) => i ? q.lineTo(x + o, z + o) : q.moveTo(x + o, z + o));
                q.closePath()
            };
            pp(.8);
            q.fillStyle = 'rgba(0,0,0,.35)';
            q.fill();
            pp(0);
            q.fillStyle = b.mc || '#8a7f70';
            q.fill();
            q.strokeStyle = '#1e1b17';
            q.lineWidth = .5;
            q.stroke();
            continue
        }
        q.fillStyle = 'rgba(0,0,0,.35)';
        q.fillRect(b.x0 + .8, b.z0 + .8, b.x1 - b.x0, b.z1 - b.z0);
        q.fillStyle = b.mc || '#8a7f70';
        q.fillRect(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0);
        q.strokeStyle = '#1e1b17';
        q.lineWidth = .5;
        q.strokeRect(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0)
    }
    q.strokeStyle = '#15171b';
    q.lineWidth = .7;
    for (const f of FENCES)
    {
        q.beginPath();
        q.moveTo(f[0], f[1]);
        q.lineTo(f[2], f[3]);
        q.stroke()
    }
    for (const id in INT)
    {
        const I = INT[id];
        q.fillStyle = '#7a6248';
        q.fillRect(I.x0, I.z0, I.w, I.d);
        q.strokeStyle = '#efe6d2';
        q.lineWidth = .7;
        for (const w of I.walls)
        {
            q.beginPath();
            q.moveTo(w[0], w[1]);
            q.lineTo(w[2], w[3]);
            q.stroke()
        }
        q.fillStyle = '#ffd060';
        q.fillRect(I.x0 + I.w / 2 - 1.5, I.z1 - 1.2, 3, 1.2)
    }
    return c
}

function starAt(q, x, y, r, blue)
{
    q.fillStyle = blue ? '#4a9cff' : '#ffc83a';
    q.strokeStyle = blue ? '#0d2c66' : '#5a3a00';
    q.lineWidth = 1.5;
    q.beginPath();
    for (let i = 0; i < 10; i++)
    {
        const rr = i % 2 ? r * .45 : r,
            a = i / 10 * TAU - PI / 2;
        q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr)
    }
    q.closePath();
    q.fill();
    q.stroke()
}
const MQ = $('mini').getContext('2d');
// building names on the minimap: the ones in view, biggest first, never on top of each other
function miniLabels(q, X, Z, cx, cy)
{
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    q.lineJoin = 'round';
    const boxes = [
            [cx - 13, cy - 13, cx + 13, cy + 13]
        ],
        fs = 10,
        lh = 11;
    q.font = '700 ' + fs + 'px Archivo,Arial';
    const short = n => n.replace(/ \(.*\)$/, '').replace(/ University Branch$/, '').replace(/ for the Performing Arts$/, '').replace(/ Athletics Performance Center$/, ' APC').replace(/ Student Life Center$/, ' Center').replace(/ University Center$/, ' Center').replace(/ Apartments( North| South)?$/, ' Apts$1');
    const split = n =>
    {
        const w = n.split(' ');
        if (w.length < 2) return [n];
        let best = null;
        for (let i = 1; i < w.length; i++)
        {
            const a = w.slice(0, i).join(' '),
                b = w.slice(i).join(' '),
                m = Math.max(a.length, b.length);
            if (!best || m < best[0]) best = [m, [a, b]]
        }
        return best[1]
    };
    const seen = new Set(),
        vis = [];
    for (const b of B)
    {
        if (!b.name || seen.has(b.name)) continue;
        if (b.x1 < P.x - 48 || b.x0 > P.x + 48 || b.z1 < P.z - 48 || b.z0 > P.z + 48) continue;
        seen.add(b.name);
        vis.push(b)
    }
    vis.sort((a, b) => (b.x1 - b.x0) * (b.z1 - b.z0) - (a.x1 - a.x0) * (a.z1 - a.z0));
    for (const b of vis)
    {
        let wx = (b.x0 + b.x1) / 2,
            wz = (b.z0 + b.z1) / 2;
        if (b.poly && !inPoly(wx, wz, b.poly))
        {
            let sx = 0,
                sz = 0;
            for (const [x, z] of b.poly)
            {
                sx += x;
                sz += z
            }
            wx = sx / b.poly.length;
            wz = sz / b.poly.length
        }
        {
            const dx = wx - P.x,
                dz = wz - P.z,
                d = Math.hypot(dx, dz),
                R = 30;
            if (d > R)
            {
                let ok = false;
                for (let t = R; t <= d; t += 2)
                {
                    const px = P.x + dx / d * t,
                        pz = P.z + dz / d * t;
                    if (!b.poly || inPoly(px, pz, b.poly))
                    {
                        wx = px;
                        wz = pz;
                        ok = true;
                        break
                    }
                }
                if (!ok) continue
            }
        } // big buildings: label the part that is in view
        const x0 = X(wx),
            y = Z(wz);
        if (Math.hypot(x0 - cx, y - cy) > 100) continue;
        const nm = short(b.name);
        let done = false;
        for (const lines of [q.measureText(nm).width <= X(b.x1) - X(b.x0) + 10 ? [nm] : split(nm), split(nm)])
        {
            const w = Math.max(...lines.map(l => q.measureText(l).width)),
                h = lh * lines.length;
            for (const dy of [0, -lh, lh])
            {
                const yy = y + dy,
                    half = Math.sqrt(Math.max(0, 110 * 110 - (Math.abs(yy - cy) + h / 2) ** 2));
                if (w / 2 > half) continue;
                const x = Math.max(cx - half + w / 2, Math.min(cx + half - w / 2, x0)),
                    kk = X(P.x + 1) - X(P.x),
                    lx = P.x + (x - cx) / kk,
                    lz = P.z + (yy - cy) / kk;
                if (b.poly ? !inPoly(lx, lz, b.poly) : (lx < b.x0 || lx > b.x1 || lz < b.z0 || lz > b.z1)) continue;
                const r = [x - w / 2 - 1, yy - h / 2 - 1, x + w / 2 + 1, yy + h / 2 + 1]; // the label's centre must stay over its buildingif(boxes.some(o=>r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1]))continue;boxes.push(r);
                lines.forEach((l, i) =>
                {
                    const ly = y + dy + (i - (lines.length - 1) / 2) * lh;
                    q.lineWidth = 3;
                    q.strokeStyle = 'rgba(20,18,14,.85)';
                    q.strokeText(l, x, ly);
                    q.fillStyle = '#fff';
                    q.fillText(l, x, ly)
                });
                done = true;
                break
            }
            if (done) break
        }
    }
}

function drawMini()
{
    const q = MQ,
        k = 2.7,
        cx = 120,
        cy = 120;
    q.save();
    q.clearRect(0, 0, 240, 240);
    q.beginPath();
    q.arc(cx, cy, 120, 0, TAU);
    q.clip();
    q.fillStyle = '#3f6a32';
    q.fillRect(0, 0, 240, 240);
    {
        const r = 50,
            sx = clamp(P.x - r, 0, WW),
            sz = clamp(P.z - r, 0, WD),
            ex = clamp(P.x + r, 0, WW),
            ez = clamp(P.z + r, 0, WD);
        if (ex > sx && ez > sz) q.drawImage(WORLDC, sx * WMK, sz * WMK, (ex - sx) * WMK, (ez - sz) * WMK, cx + (sx - P.x) * k, cy + (sz - P.z) * k, (ex - sx) * k, (ez - sz) * k)
    }
    try
    {
        terrMini(q, cx, cy, k)
    }
    catch (e)
    {}
    const X = x => cx + (x - P.x) * k,
        Z = z => cy + (z - P.z) * k;
    miniLabels(q, X, Z, cx, cy);
    mapMarkers(q, X, Z, k, false);
    /* V576 campus police on the minimap: light blue dots with a dark rim (a pulsing ring when one is chasing Danny) */
    for (const n of NP)
    {
        if (n.cl !== 'police' || n.down || n.hidden || (n.int || null) !== (P.inside || null)) continue;
        const x = X(n.x),
            y = Z(n.z);
        if (Math.hypot(x - cx, y - cy) > 116) continue;
        if (n.chase)
        {
            q.strokeStyle = 'rgba(143,216,255,' + (.5 + .5 * Math.sin(TT * 8)).toFixed(2) + ')';
            q.lineWidth = 2;
            q.beginPath();
            q.arc(x, y, 8.5, 0, TAU);
            q.stroke()
        }
        q.fillStyle = '#8fd8ff';
        q.strokeStyle = '#0c2a44';
        q.lineWidth = 1.6;
        q.beginPath();
        q.arc(x, y, 4.6, 0, TAU);
        q.fill();
        q.stroke()
    }
    const st = curStep();
    if (st && st.x != null && st.t !== 'card')
    {
        const dx = st.x - P.x,
            dz = st.z - P.z,
            d = Math.hypot(dx, dz) * k;
        if (d > 110)
        {
            q.save();
            q.translate(cx + dx / Math.hypot(dx, dz) * 106, cy + dz / Math.hypot(dx, dz) * 106);
            q.rotate(Math.atan2(dz, dx) + PI / 2);
            q.fillStyle = '#ffd060';
            q.strokeStyle = '#000';
            q.lineWidth = 1.5;
            q.beginPath();
            q.moveTo(0, -10);
            q.lineTo(8, 7);
            q.lineTo(-8, 7);
            q.closePath();
            q.fill();
            q.stroke();
            q.restore()
        }
    }
    q.restore();
    q.save();
    q.translate(cx, cy);
    q.rotate(PI - P.face);
    q.fillStyle = '#fff';
    q.strokeStyle = '#7d1f2c';
    q.lineWidth = 2.5;
    q.beginPath();
    q.moveTo(0, -11);
    q.lineTo(8, 9);
    q.lineTo(0, 4);
    q.lineTo(-8, 9);
    q.closePath();
    q.fill();
    q.stroke();
    q.restore();
    q.fillStyle = '#e2b64c';
    q.font = 'bold 15px Graduate,Georgia';
    q.textAlign = 'center';
    q.fillText('N', cx, 18)
}
// map labels: districts first, then buildings largest-first; each label tries a few spots and sizes and is left off rather than drawn over another
function mapLabels(q, X, Z, k, pre)
{
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    const boxes = [],
        pad = 2,
        hit = (r) => boxes.some(o => r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1]);
    const AF = Math.max(12, Math.min(18, c_k(k) * 17)),
        BF = Math.max(9, Math.min(12, c_k(k) * 11));

    function c_k(k)
    {
        return k / 1.17
    }
    const put = (lines, x, y, fs, font) =>
    {
        q.font = font(fs);
        const w = Math.max(...lines.map(l => q.measureText(l).width)),
            h = fs * 1.12 * lines.length;
        const r = [x - w / 2 - pad, y - h / 2 - pad, x + w / 2 + pad, y + h / 2 + pad];
        if (hit(r)) return false;
        boxes.push(r);
        return [r, lines, fs]
    };
    const drawL = (res, font, fill, halo) =>
    {
        const [r, lines, fs] = res;
        q.font = font(fs);
        const cy = (r[1] + r[3]) / 2,
            lh = fs * 1.12;
        q.lineJoin = 'round';
        lines.forEach((l, i) =>
        {
            const y = cy + (i - (lines.length - 1) / 2) * lh;
            q.lineWidth = 3.2;
            q.strokeStyle = halo;
            q.strokeText(l, (r[0] + r[2]) / 2, y);
            q.fillStyle = fill;
            q.fillText(l, (r[0] + r[2]) / 2, y)
        })
    };
    const AFont = f => f + 'px Graduate,Georgia',
        BFont = f => '600 ' + f + 'px Archivo,Arial';
    for (const [t, x, z] of MAPLBL)
    {
        const res = put([t], X(x), Z(z), AF, AFont) || put([t], X(x), Z(z), AF * .8, AFont);
        if (res) drawL(res, AFont, '#ffe8a8', 'rgba(20,16,10,.75)')
    }
    if (pre)
        for (const r of pre) boxes.push(r);
    const split = n =>
    {
        const w = n.split(' ');
        if (w.length < 2) return null;
        let best = null;
        for (let i = 1; i < w.length; i++)
        {
            const a = w.slice(0, i).join(' '),
                b = w.slice(i).join(' '),
                m = Math.max(a.length, b.length);
            if (!best || m < best[0]) best = [m, [a, b]]
        }
        return best[1]
    };
    const short = n => n.replace(/ \(.*\)$/, '').replace(/ University Branch$/, '').replace(/ for the Performing Arts$/, '').replace(/Performance Center$/, 'Perf. Ctr').replace(/ Student Life Center$/, ' Center').replace(/ Apartments( North| South)?$/, ' Apts$1');
    const seen = new Set(),
        L = B.filter(b => b.name && !seen.has(b.name) && seen.add(b.name)).sort((a, b) => (b.x1 - b.x0) * (b.z1 - b.z0) - (a.x1 - a.x0) * (a.z1 - a.z0));
    for (const b of L)
    {
        let cx = (b.x0 + b.x1) / 2,
            cz = (b.z0 + b.z1) / 2;
        if (b.poly && !inPoly(cx, cz, b.poly))
        {
            let sx = 0,
                sz = 0;
            for (const [x, z] of b.poly)
            {
                sx += x;
                sz += z
            }
            cx = sx / b.poly.length;
            cz = sz / b.poly.length
        }
        const nm = short(b.name),
            two = split(nm),
            bw = X(b.x1 - b.x0),
            x = X(cx),
            y = Z(cz);
        let res = null;
        const cands = [];
        for (const fs of [BF, BF * .85])
        {
            const one = [nm];
            q.font = BFont(fs);
            const fits = q.measureText(nm).width <= bw * 1.15;
            if (fits || !two) cands.push([one, fs]);
            if (two) cands.push([two, fs]);
            if (!fits && two) null;
            cands.push([one, fs])
        }
        for (const [lines, fs] of cands)
        {
            for (const [dx, dy] of [
                    [0, 0],
                    [0, -fs * 1.2],
                    [0, fs * 1.2],
                    [0, -fs * 2.2],
                    [0, fs * 2.2]
                ])
            {
                res = put(lines, x + dx, y + dy, fs, BFont);
                if (res) break
            }
            if (res) break
        }
        if (res) drawL(res, BFont, '#ffffff', 'rgba(25,22,18,.8)')
    }
}
let MAPTAB = 'campus';
