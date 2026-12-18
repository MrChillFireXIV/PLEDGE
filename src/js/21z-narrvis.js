// ================================================================ V591 NARRATION AS PICTURES
// User rule: no narration text. What a narration line used to say is shown: a pose, a prop, a camera move, the lights going out.
// A jump in time or place is a time-lapse (the sun or moon crossing the sky while a clock spins) and then a small sign with the time and place.
// Danny's inner thoughts were cut (user choice), not turned into text.

// ---------------------------------------------------------------- poses (for a puppet, or Danny in a cutscene)
function nvPoseApply(g, pose, t)
{
    const p = g && g.P;
    if (!p) return;
    const R = (b, x, y, z) => b && b.rotation.set(x, y, z),
        w = Math.sin(t * 7);
    switch (pose)
    {
        case 'down':
            /* eyes on the floor */
            R(p.neck, .35, 0, 0);
            R(p.head, .45, 0, 0);
            R(p.aL, .05, 0, .06);
            R(p.aR, .05, 0, -.06);
            break;
        case 'pockets':
            /* hands in his pockets */
            R(p.aL, .32, 0, .16);
            R(p.aR, .32, 0, -.16);
            R(p.eL, -.55, 0, 0);
            R(p.eR, -.55, 0, 0);
            R(p.neck, .12, 0, 0);
            break;
        case 'shrug':
            R(p.aL, -.15, 0, .5 + .1 * w);
            R(p.aR, -.15, 0, -.5 - .1 * w);
            R(p.eL, -1.3, 0, 0);
            R(p.eR, -1.3, 0, 0);
            break;
        case 'cough': /* doubled over, shoulders jerking */
        {
            const j = Math.max(0, Math.sin(t * 9)) ** 3;
            R(p.spine, .35 + .25 * j, 0, 0);
            R(p.head, .2 + .2 * j, 0, 0);
            R(p.aR, -1.2, 0, .1);
            R(p.eR, -1.7, 0, 0);
            break
        }
        case 'cover':
            /* hands over his face */
            R(p.aL, -1.25, 0, -.35);
            R(p.aR, -1.25, 0, .35);
            R(p.eL, -2.1, 0, 0);
            R(p.eR, -2.1, 0, 0);
            R(p.head, .3, 0, 0);
            break;
        case 'cheer':
            R(p.aL, -2.8 - .2 * w, 0, -.35);
            R(p.aR, -2.8 + .2 * w, 0, .35);
            R(p.eL, -.3, 0, 0);
            R(p.eR, -.3, 0, 0);
            break;
        case 'crouch':
            /* low behind cover */
            R(p.spine, .55, 0, 0);
            R(p.aL, -.9, 0, .1);
            R(p.aR, -.9, 0, -.1);
            R(p.eL, -1.2, 0, 0);
            R(p.eR, -1.2, 0, 0);
            break;
        case 'hold':
            /* holding something in front of him (a glass, a phone) */
            R(p.aR, -.9, 0, .1);
            R(p.eR, -1.5, 0, 0);
            break;
        case 'phone':
            /* phone at his ear */
            R(p.aR, -.5, 0, -.35);
            R(p.eR, -2.4, 0, 0);
            R(p.head, .05, 0, -.12);
            break;
        case 'tie':
            /* hands at his waist, pulling a knot tight */
            R(p.aL, -.55, 0, -.35 - .15 * Math.max(0, w));
            R(p.aR, -.55, 0, .35 + .15 * Math.max(0, w));
            R(p.eL, -1.5, 0, 0);
            R(p.eR, -1.5, 0, 0);
            R(p.head, .35, 0, 0);
            break;
        case 'hand':
            /* a handshake: right hand out */
            R(p.aR, -1.05, 0, .12);
            R(p.eR, -.35 - .12 * Math.max(0, w), 0, 0);
            break;
        case 'snap':
            /* fingers up beside the face */
            R(p.aR, -1.4, 0, -.5);
            R(p.eR, -1.8 - .2 * Math.max(0, Math.sin(t * 5)), 0, 0);
            break;
        case 'slump':
            R(p.spine, .3, 0, 0);
            R(p.neck, .3, 0, 0);
            R(p.head, .3, 0, 0);
            R(p.aL, .1, 0, .04);
            R(p.aR, .1, 0, -.04);
            break;
        case 'listen':
            /* head cocked, still */
            R(p.head, -.05, 0, .32);
            break;
        default:
            if (typeof pqSpPose === 'function') pqSpPose(g, pose, t)
    }
}

function nvPose(n, pose)
{
    const D = n === DANNY || n === PM;
    if (D && !C4.dan) c4DanAt(P.x, P.z, P.face);
    const tg = D ? C4.dan : n && n.pup;
    if (!tg) return;
    tg.post = pose ? (g => nvPoseApply(g, pose, TT)) : null;
    if (pose === 'crouch') tg.dy = -.25;
    else if (tg.dy === -.25) tg.dy = 0
}

// ---------------------------------------------------------------- lights going out (k = darkness 0..1)
function nvDark(k, secs = .6)
{
    let e = $('nvdark');
    if (!e)
    {
        e = document.createElement('div');
        e.id = 'nvdark';
        document.body.appendChild(e)
    }
    e.style.transition = 'opacity ' + secs + 's';
    e.style.opacity = k
}

// ---------------------------------------------------------------- time and place jumps
/* nvJump({h, sky, sign, place, during}) shows a time-lapse over a dark screen: the sun or moon crosses an arc while a clock's hands spin
   round to the hour h (0-24, decimals allowed). during() runs while the screen is dark (move people, set the next shot). Then a small
   sign slides in at the bottom left with the time (sign, e.g. '3:12 AM', or made from h) and the place, and stays for a few seconds. */
const nvHM = h =>
{
    const hh = Math.floor(h) % 24,
        mm = Math.round((h - Math.floor(h)) * 60);
    return ((hh + 11) % 12 + 1) + ':' + String(mm).padStart(2, '0') + (hh < 12 ? ' AM' : ' PM')
};
async function nvJump(o = {})
{
    if (cineSkipped())
    {
        if (o.during) await o.during();
        return
    }
    let e = $('nvjump');
    if (!e)
    {
        e = document.createElement('div');
        e.id = 'nvjump';
        e.innerHTML = '<canvas width="520" height="300"></canvas>';
        document.body.appendChild(e)
    }
    const cv = e.querySelector('canvas'),
        q = cv.getContext('2d'),
        h1 = o.h != null ? o.h : 8,
        days = o.days || 0,
        h0 = o.from != null ? o.from : (S.gt != null ? S.gt : h1 - 6),
        span = days * 24 + ((h1 - h0 + 24) % 24 || (days ? 0 : 12));
    e.style.opacity = 0;
    e.hidden = false;
    await c4Sl(16);
    e.style.opacity = 1;
    const dur = Math.min(2.6, 1.4 + span / 24 * .6),
        t0 = TT,
        r0 = performance.now();
    let mid = 0,
        dp = null;
    /* driven by the game clock (TT), with a real-time cap so a paused clock can't hold the scene forever */
    for (;;)
    {
        const k = Math.min(1, Math.max((TT - t0) / dur, (performance.now() - r0) / 1000 / (dur * 3))),
            ke = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        nvJumpDraw(q, h0 + span * ke, o.inside);
        if (!mid && k > .35 && o.during)
        {
            mid = 1;
            dp = Promise.resolve().then(o.during).catch(err => console.warn('nvJump', err))
        }
        if (k >= 1) break;
        await new Promise(r => setTimeout(r, 16))
    }
    if (dp) await dp;
    else if (o.during) await o.during();
    await c4Sl(220);
    e.style.opacity = 0;
    await c4Sl(420);
    e.hidden = true;
    nvSign(o.sign || (o.h != null ? nvHM(h1) : ''), o.place || '', o.secs || 3.4)
}

function nvJumpDraw(q, hr, inside)
{
    const W = 520,
        H = 300,
        h = ((hr % 24) + 24) % 24,
        day = h >= 6 && h < 19,
        u = day ? (h - 6) / 13 : ((h + 24 - 19) % 24) / 11;
    const dk = day ? Math.sin(u * PI) : 0,
        top = day ? 'rgb(' + (40 + 60 * dk | 0) + ',' + (70 + 90 * dk | 0) + ',' + (120 + 100 * dk | 0) + ')' : '#0b1026',
        bot = day ? (u < .15 || u > .85 ? '#e9905a' : '#9fc6e6') : '#1c2348';
    q.clearRect(0, 0, W, H);
    const gr = q.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, top);
    gr.addColorStop(1, bot);
    q.fillStyle = gr;
    q.beginPath();
    q.roundRect(0, 0, W, H, 22);
    q.fill();
    if (!day)
    {
        q.fillStyle = 'rgba(255,255,255,.8)';
        for (let i = 0; i < 40; i++)
        {
            const x = (i * 97 % 500) + 10,
                y = (i * 53 % 170) + 8;
            q.fillRect(x, y, 1.6, 1.6)
        }
    }
    // the sun or the moon on its arc
    const ax = 60 + u * 400,
        ay = 230 - Math.sin(u * PI) * 170;
    q.fillStyle = day ? '#ffd65a' : '#f2f0e6';
    q.shadowColor = day ? '#ffcf4a' : '#c8d0ff';
    q.shadowBlur = 26;
    q.beginPath();
    q.arc(ax, ay, day ? 22 : 17, 0, PI * 2);
    q.fill();
    q.shadowBlur = 0;
    if (!day)
    {
        q.fillStyle = top;
        q.beginPath();
        q.arc(ax + 8, ay - 5, 15, 0, PI * 2);
        q.fill()
    }
    // ground (rooftops, or a window sill if inside)
    q.fillStyle = inside ? '#3a2a22' : '#14161c';
    q.beginPath();
    q.moveTo(0, H);
    if (inside) q.rect(0, 240, W, 60);
    else
        for (let x = 0; x <= W; x += 40) q.lineTo(x, 236 - ((x * 7) % 5) * 9 - (x % 120 === 40 ? 22 : 0));
    q.lineTo(W, H);
    q.fill();
    // the clock, hands spinning
    const cx = W - 84,
        cy = H - 84,
        r = 54;
    q.fillStyle = '#fbf7ec';
    q.strokeStyle = '#7a1f2b';
    q.lineWidth = 6;
    q.beginPath();
    q.arc(cx, cy, r, 0, PI * 2);
    q.fill();
    q.stroke();
    q.fillStyle = '#1d1a16';
    for (let i = 0; i < 12; i++)
    {
        const a = i / 12 * PI * 2;
        q.fillRect(cx + Math.sin(a) * (r - 11) - 2, cy - Math.cos(a) * (r - 11) - 2, 4, 4)
    }
    const hand = (a, l, wd) =>
    {
        q.lineWidth = wd;
        q.lineCap = 'round';
        q.beginPath();
        q.moveTo(cx, cy);
        q.lineTo(cx + Math.sin(a) * l, cy - Math.cos(a) * l);
        q.stroke()
    };
    q.strokeStyle = '#1d1a16';
    hand((h % 12) / 12 * PI * 2, r * .5, 6);
    hand((h % 1) * PI * 2, r * .78, 4);
    q.fillStyle = '#7a1f2b';
    q.beginPath();
    q.arc(cx, cy, 5, 0, PI * 2);
    q.fill()
}

function nvSign(time, place, secs = 3.4)
{
    if (!time && !place) return;
    let e = $('nvsign');
    if (!e)
    {
        e = document.createElement('div');
        e.id = 'nvsign';
        e.innerHTML = '<div class="nvt"></div><div class="nvp"></div>';
        document.body.appendChild(e)
    }
    e.querySelector('.nvt').textContent = time;
    e.querySelector('.nvp').textContent = place;
    e.querySelector('.nvt').hidden = !time;
    e.querySelector('.nvp').hidden = !place;
    e.classList.remove('on');
    void e.offsetWidth;
    e.classList.add('on');
    clearTimeout(e._t);
    e._t = setTimeout(() => e.classList.remove('on'), secs * 1000)
}

// ---------------------------------------------------------------- small things held in the right hand (a glass of water, a phone, a whistle)
function nvHold(n, kind)
{
    const g = n === DANNY ? PM : n && n.g;
    if (!g || !g.P || !g.P.hR) return null;
    nvDrop(n);
    const o = new THREE.Group();
    if (kind === 'glass')
    {
        const gl = new THREE.Mesh(GC.nvGlass || (GC.nvGlass = new THREE.CylinderGeometry(.045, .038, .13, 12, 1, true)), new THREE.MeshStandardMaterial(
        {
            color: 0xdfefff,
            transparent: true,
            opacity: .45,
            roughness: .1,
            side: THREE.DoubleSide
        }));
        const wt = new THREE.Mesh(GC.nvWater || (GC.nvWater = new THREE.CylinderGeometry(.04, .036, .08, 12)), mt(0x9cc8ff, .2));
        wt.position.y = -.02;
        o.add(gl, wt)
    }
    else if (kind === 'phone')
    {
        o.add(new THREE.Mesh(GC.nvPhone || (GC.nvPhone = new THREE.BoxGeometry(.07, .14, .012)), mt(0x15161a, .4)))
    }
    else if (kind === 'whistle')
    {
        const w = new THREE.Mesh(GC.nvWhistle || (GC.nvWhistle = new THREE.CylinderGeometry(.02, .02, .07, 10)), mt(0xc0c4cc, .3));
        w.rotation.z = PI / 2;
        o.add(w)
    }
    else if (kind === 'belt')
    {
        o.add(new THREE.Mesh(GC.nvBelt || (GC.nvBelt = new THREE.TorusGeometry(.12, .018, 6, 18)), mt(0x111111, .8)))
    }
    o.position.set(0, -.09, .05);
    o.userData.noMerge = 1;
    g.P.hR.add(o);
    g.userData.nvHeld = o;
    return o
}

function nvDrop(n)
{
    const g = n === DANNY ? PM : n && n.g;
    const o = g && g.userData.nvHeld;
    if (o && o.parent) o.parent.remove(o);
    if (g) g.userData.nvHeld = null
}

// ---------------------------------------------------------------- a phone call that nobody answers: phone at Danny's ear, ringing, the call screen going to voicemail
async function nvCall(name, answered)
{
    nvHold(DANNY, 'phone');
    nvPose(DANNY, 'phone');
    const e = document.createElement('div');
    e.className = 'nvcall';
    e.innerHTML = '<div class="nvci">📞</div><div><b></b><div class="nvcs">Calling…</div></div>';
    e.querySelector('b').textContent = name;
    document.body.appendChild(e);
    requestAnimationFrame(() => e.classList.add('on'));
    for (let i = 0; i < 2; i++)
    {
        try
        {
            tone(440, .4, 'sine', .04);
            tone(480, .4, 'sine', .04)
        }
        catch (err)
        {}
        await c4Wt(.9)
    }
    e.querySelector('.nvcs').textContent = answered ? 'Connected' : 'Voicemail';
    e.classList.add(answered ? 'ok' : 'vm');
    try
    {
        tone(answered ? 660 : 320, .25, 'sine', .05)
    }
    catch (err)
    {}
    await c4Wt(1.1);
    e.classList.remove('on');
    setTimeout(() => e.remove(), 600);
    nvPose(DANNY, null);
    nvDrop(DANNY)
}

// ---------------------------------------------------------------- the frog (Grant) blinks: side -1 / 1 for one eye, 0 for both; slow = a long tired blink
async function nvFrogBlink(n, side = 0, slow)
{
    const g = n && n.g;
    if (!g) return;
    const eyes = [];
    g.traverse(o =>
    {
        if (o.isMesh && Math.abs(Math.abs(o.position.x) - .06) < .001 && o.position.y > .24 && o.position.y < .27 && (!side || Math.sign(o.position.x) === side)) eyes.push([o, o.scale.y])
    });
    const T = slow ? .9 : .25;
    for (const [o, sy] of eyes) o.scale.y = sy * .08;
    await c4Wt(T);
    for (const [o, sy] of eyes) o.scale.y = sy
}

// ---------------------------------------------------------------- sleep: little Z's float up from someone asleep
async function nvZzz(x, y, z, secs = 2.4)
{
    if (!GC.nvZtex)
    {
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const q = c.getContext('2d');
        q.font = '800 52px Archivo,Arial';
        q.textAlign = 'center';
        q.textBaseline = 'middle';
        q.lineWidth = 6;
        q.strokeStyle = '#1d2a4a';
        q.strokeText('Z', 32, 34);
        q.fillStyle = '#eaf0ff';
        q.fillText('Z', 32, 34);
        GC.nvZtex = new THREE.CanvasTexture(c)
    }
    const S_ = [];
    for (let i = 0; i < 3; i++)
    {
        const s = new THREE.Sprite(new THREE.SpriteMaterial(
        {
            map: GC.nvZtex,
            transparent: true,
            depthWrite: false
        }));
        s.visible = false;
        sc.add(s);
        S_.push(s)
    }
    const t0 = TT;
    while (TT - t0 < secs && !cineSkipped())
    {
        const t = TT - t0;
        S_.forEach((s, i) =>
        {
            const k = ((t / 1.6 + i / 3) % 1);
            s.visible = true;
            s.position.set(x + Math.sin(k * 5 + i) * .12 + k * .25, y + k * .9, z);
            s.scale.setScalar(.14 + k * .2);
            s.material.opacity = Math.sin(k * PI)
        });
        await c4Wt(.03)
    }
    for (const s of S_)
    {
        sc.remove(s);
        s.material.dispose()
    }
}

// ---------------------------------------------------------------- blacking out and waking up somewhere else (replaces the "Lights Out" / "2:00 AM" / "Mugged" / "Morning After" text cards)
/* o: {h: hour he wakes, from, place, move(): put Danny where he wakes (runs while the screen is dark),
       lost: money gone (shown as a red -$ over him), fall: 1 to show him going down first, by: () => someone standing over him,
       after: () => extra beats once he is up (async)}; then() runs after the scene, with the game's usual effects */
function nvWakeScene(o, then)
{
    const fin = () =>
    {
        try
        {
            if (then) then()
        }
        catch (e)
        {
            console.warn('nvWake', e)
        }
    };
    if (typeof c6Cine !== 'function')
    {
        fin();
        return
    }
    c6Cine(async () =>
    {
        c4DanAt(P.x, P.z, P.face);
        if (o.fall !== 0)
        {
            c4Shot([P.x + 2.4, P.y + 1.6, P.z + 2], [P.x, P.y + .8, P.z], 0);
            for (let k = 0; k <= 1.001; k += .08)
            {
                C4.dan.lean = PI / 2 * k * k;
                C4.dan.dy = .2 * k;
                await c4Wt(.03)
            }
            noise(.25, .1, 260);
            await c4Wt(.5)
        }
        await nvJump(
        {
            h: o.h,
            from: o.from,
            inside: o.inside,
            place: o.place,
            during: async () =>
            {
                if (o.move) o.move();
                c4DanAt(P.x, P.z, P.face);
                C4.dan.lean = PI / 2;
                C4.dan.dy = o.dy != null ? o.dy : .2;
                c4Shot([P.x + 2, P.y + 1.3, P.z + 1.7], [P.x, P.y + .3, P.z], 0)
            }
        });
        let by = null;
        if (o.by) by = o.by();
        await c4Wt(.8);
        if (o.lost > 0)
        {
            try
            {
                dmgNum(P.x, P.y + 1, P.z, '-' + money$(o.lost), '#e05050')
            }
            catch (e)
            {}
            sfx('bad');
            await c4Wt(.9)
        }
        if (o.wake) await o.wake(by);
        for (let k = 1; k >= -.001; k -= .07)
        {
            C4.dan.lean = PI / 2 * k * k;
            C4.dan.dy = (o.dy != null ? o.dy : .2) * k;
            await c4Wt(.03)
        }
        C4.dan.lean = 0;
        C4.dan.dy = 0;
        c4Shot([P.x + 1.6, P.y + 1.7, P.z + 1.4], [P.x, P.y + 1.4, P.z], .8);
        nvPose(DANNY, 'cover');
        await c4Wt(1.1);
        nvPose(DANNY, null);
        if (o.after) await o.after(by);
        await c4Wt(.3)
    }, () =>
    {
        c4Off('nvwake');
        fin()
    })
}
