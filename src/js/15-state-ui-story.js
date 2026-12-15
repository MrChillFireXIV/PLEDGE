// ================================================================ GAME STATE
/* V308 colleges: every passed class gives a skill point of its college, spent in the Skill Tree tab */
const COLL = {
    design:
    {
        n: 'DAAP',
        full: 'Design, Architecture, Art & Planning',
        ic: '✏️',
        c: '#9a4ac0'
    },
    as:
    {
        n: 'Arts & Sciences',
        full: 'College of Arts & Sciences',
        ic: '🔬',
        c: '#2f78c8'
    },
    eng:
    {
        n: 'Engineering',
        full: 'College of Engineering & Applied Science',
        ic: '⚙️',
        c: '#c87a1a'
    },
    bus:
    {
        n: 'Business',
        full: 'Lindner College of Business',
        ic: '💼',
        c: '#1f9a5e'
    },
    ccm:
    {
        n: 'CCM',
        full: 'College-Conservatory of Music',
        ic: '🎭',
        c: '#c83a5e'
    },
    law:
    {
        n: 'Law & Justice',
        full: 'College of Law · Criminal Justice',
        ic: '⚖️',
        c: '#8a6a2a'
    },
    health:
    {
        n: 'Health',
        full: 'Health & Human Services',
        ic: '🩺',
        c: '#1fa0a0'
    },
    edu:
    {
        n: 'Education',
        full: 'School of Education',
        ic: '📚',
        c: '#7a8f1f'
    }
};
const CLS = ['econ', 'chem', 'speech', 'art', 'phys', 'arch', 'indd', 'geol', 'fchem', 'calc', 'write', 'mech', 'robo', 'cs', 'mkt', 'music', 'trial', 'cj', 'smed', 'psych', 'gfx', 'fash', 'hist', 'acct', 'fin', 'entr', 'act', 'film', 'dance', 'conlaw', 'contract', 'invest', 'nutr', 'anat', 'aid', 'teach', 'child', 'edpsy', 'clsm', 'coach'];
const CI = {
    econ:
    {
        n: 'Economics',
        col: 'bus',
        b: 'econ',
        bn: 'McMicken Hall',
        prof: 'Prof. Lindqvist',
        perk: ['Shops give you 7% off.', '14% off everywhere, and Hank will haggle with you.', '21% off everywhere. You think in margins now.']
    },
    chem:
    {
        n: 'Chemistry',
        col: 'as',
        b: 'chem',
        bn: 'Rieveschl Hall',
        prof: 'Dr. Abernathy',
        perk: ['You can mix stink bombs in the Rieveschl lab for $2.', 'You wake up each morning with a stink bomb.', 'Your stink bombs knock people out of a fight twice as long.']
    },
    speech:
    {
        n: 'Public Speaking',
        col: 'ccm',
        b: 'speech',
        bn: 'CCM',
        prof: 'Prof. Okafor',
        perk: ['New dialogue options open up in tasks.', '60% chance to talk your way out of getting busted.', '90% chance to talk your way out of getting busted.']
    },
    phys:
    {
        n: 'Physics',
        col: 'eng',
        b: 'phys',
        bn: 'Braunstein Hall',
        prof: 'Prof. Halvorsen',
        perk: ['You jump 12% higher.', 'Your kicks hit 15% harder.', 'Dodge rolls cost half the stamina.']
    },
    art:
    {
        n: 'Art History',
        col: 'design',
        b: 'art',
        bn: 'DAAP',
        prof: 'Prof. Delacroix-Hale',
        perk: ['Yearbook photo spots appear on your map.', 'Yearbook photos pay $5 each.', 'Your yearbook spread makes the cover: $40 bonus.']
    }
};
/* V308 the fifteen new classes: building id (its classroom is INT[id]), minigame type, chalkboard */
[
    ['arch', 'Architecture Studio', 'design', 'uc34', 'DAAP Addition', 'Prof. Renwick', 'meter', 'ARCH 201 · LOADS FOLLOW THE PATH OF LEAST RESISTANCE'],
    ['indd', 'Industrial Design', 'design', 'uc45', 'Wolfson Center', 'Prof. Saarinen-Moss', 'quiz', 'DSGN 150 · FORM FOLLOWS FUNCTION'],
    ['geol', 'Geology', 'as', 'uc38', 'Geology-Physics Building', 'Dr. Okonkwo', 'sort', 'GEOL 101 · THE ROCK CYCLE'],
    ['fchem', 'Forensic Chemistry', 'as', 'uc20', 'Old Chemistry', 'Dr. Varga', 'quiz', 'CHEM 240 · EVERY CONTACT LEAVES A TRACE'],
    ['calc', 'Calculus', 'eng', 'uc26', 'Zimmer Hall', 'Prof. Mbeki', 'math', 'MATH 1061 · d/dx xⁿ = n·xⁿ⁻¹'],
    ['write', 'Creative Writing', 'as', 'uc50', 'Swift Hall', 'Prof. Ellison-Park', 'quiz', 'ENGL 210 · SHOW, DON\'T TELL'],
    ['mech', 'Mechanical Engineering', 'eng', 'uc18', 'Rhodes Hall', 'Dr. Strand', 'math', 'MECH 2010 · OUTPUT RPM = INPUT × DRIVER ÷ DRIVEN'],
    ['robo', 'Robotics', 'eng', 'uc41', 'Baldwin Hall', 'Dr. Iyer', 'grid', 'EECE 3093 · TELL THE ROBOT EXACTLY WHAT TO DO'],
    ['cs', 'Computer Science', 'eng', 'uc33', 'Mantei Center', 'Prof. Novak', 'math', 'CS 1021 · THERE ARE 10 KINDS OF PEOPLE'],
    ['mkt', 'Marketing', 'bus', 'uc13', 'Carl H. Lindner Hall', 'Prof. Castellanos', 'quiz', 'MKTG 3080 · PRODUCT, PRICE, PLACE, PROMOTION'],
    ['music', 'Music Performance', 'ccm', 'uc19', 'Mary Emery Hall', 'Maestro Albrecht', 'rhythm', 'MUS 101 · ONE, TWO, THREE, FOUR'],
    ['trial', 'Mock Trial', 'law', 'uc25', 'College of Law', 'Prof. Whitcomb', 'quiz', 'LAW 7001 · OBJECTION, YOUR HONOR'],
    ['cj', 'Criminal Justice', 'law', 'uc27', 'Teachers College', 'Prof. Dawes', 'sort', 'CJ 1001 · INNOCENT UNTIL PROVEN GUILTY'],
    ['smed', 'Sports Medicine', 'health', 'uc21', 'Edwards Center', 'Dr. Haddad', 'rhythm', 'ATHL 2010 · PUSH HARD, PUSH FAST: 100 TO 120 A MINUTE'],
    ['psych', 'Psychology', 'health', 'uc23', 'Clifton Court Hall', 'Prof. Ferreira', 'memory', 'PSYC 1001 · SEVEN, PLUS OR MINUS TWO'],
    /* V350 fifteen more classes (five per college). Each shares the classroom of an existing class of its college: host = that class */
    ['gfx', 'Graphic Design', 'design', 'uc34', 'DAAP Addition', 'Prof. Okabe', 'sort', 'DSGN 210 · WARM ADVANCES, COOL RECEDES', 'arch'],
    ['fash', 'Fashion Design', 'design', 'uc45', 'Wolfson Center', 'Prof. Marchetti', 'meter', 'FASH 101 · MEASURE TWICE, CUT ONCE', 'indd'],
    ['hist', 'History', 'as', 'uc50', 'Swift Hall', 'Prof. Brannigan', 'quiz', 'HIST 1001 · WHO WROTE IT, WHEN, AND WHY', 'write'],
    ['acct', 'Accounting', 'bus', 'uc13', 'Carl H. Lindner Hall', 'Prof. Whitlow', 'sort', 'ACCT 2081 · ASSETS = LIABILITIES + EQUITY', 'mkt'],
    ['fin', 'Finance', 'bus', 'uc13', 'Carl H. Lindner Hall', 'Prof. Adeyemi', 'math', 'FIN 3080 · A DOLLAR TODAY BEATS A DOLLAR TOMORROW', 'mkt'],
    ['entr', 'Entrepreneurship', 'bus', 'uc13', 'Carl H. Lindner Hall', 'Prof. Greer', 'quiz', 'ENTR 2020 · FIND THE PROBLEM FIRST', 'mkt'],
    ['act', 'Acting', 'ccm', 'uc19', 'Mary Emery Hall', 'Prof. Sinclair', 'memory', 'DRAM 1010 · KNOW YOUR BLOCKING', 'music'],
    ['film', 'Film & E-Media', 'ccm', 'uc19', 'Mary Emery Hall', 'Prof. Tanaka', 'quiz', 'EMED 1015 · EVERY CUT IS A CHOICE', 'music'],
    ['dance', 'Dance', 'ccm', 'uc19', 'Mary Emery Hall', 'Madame Volkova', 'rhythm', 'DNCE 1001 · FIVE, SIX, SEVEN, EIGHT', 'music'],
    ['conlaw', 'Constitutional Law', 'law', 'uc25', 'College of Law', 'Prof. Abernethy', 'sort', 'LAW 7021 · THREE BRANCHES, ONE GOVERNMENT', 'trial'],
    ['contract', 'Contracts', 'law', 'uc25', 'College of Law', 'Prof. Nakamura', 'quiz', 'LAW 7011 · OFFER, ACCEPTANCE, CONSIDERATION', 'trial'],
    ['invest', 'Criminal Investigation', 'law', 'uc27', 'Teachers College', 'Det. Ruiz (ret.)', 'memory', 'CJ 2040 · NOTICE EVERYTHING', 'cj'],
    ['nutr', 'Nutrition', 'health', 'uc21', 'Edwards Center', 'Dr. Lindgren', 'sort', 'NUTR 1030 · PROTEIN, CARBS, FAT', 'smed'],
    ['aid', 'First Aid', 'health', 'uc21', 'Edwards Center', 'Nurse Castillo', 'meter', 'HLTH 1050 · DIRECT PRESSURE STOPS BLEEDING', 'smed'],
    ['anat', 'Anatomy', 'health', 'uc23', 'Clifton Court Hall', 'Dr. Osei', 'quiz', 'BIOL 2001 · 206 BONES, GIVE OR TAKE', 'psych'],
    /* V352 School of Education, in Dyer Hall (its own classroom; the other four share it) */
    ['teach', 'Intro to Teaching', 'edu', 'uc54', 'Dyer Hall', 'Prof. Hargrove', 'quiz', 'EDST 1001 · ASK, DON\'T TELL'],
    ['child', 'Child Development', 'edu', 'uc54', 'Dyer Hall', 'Prof. Mendes', 'sort', 'EDST 1010 · EVERY CHILD, IN THEIR OWN TIME', 'teach'],
    ['edpsy', 'Educational Psychology', 'edu', 'uc54', 'Dyer Hall', 'Prof. Achebe', 'memory', 'EDST 2010 · REPETITION BUILDS MEMORY', 'teach'],
    ['clsm', 'Classroom Management', 'edu', 'uc54', 'Dyer Hall', 'Prof. Dunleavy', 'meter', 'EDST 2050 · WAIT FOR QUIET', 'teach'],
    ['coach', 'Coaching', 'edu', 'uc54', 'Dyer Hall', 'Coach Brannock', 'rhythm', 'EDST 2100 · ON MY WHISTLE', 'teach']
].forEach(([k, n, col, bid, bn, prof, mg, board, host]) =>
{
    CI[k] = {
        n,
        col,
        b: bid,
        bid,
        bn,
        prof,
        mg,
        board,
        perk: []
    };
    if (host) CI[k].host = host
});
/* V355: classes only give skill points. What the five original classes used to unlock by grade now lives on skill-tree nodes (SKPERK in 22c). */
for (const c of CLS) CI[c].perk = [];
/* the five classes of each college, in schedule order */
const COLK = Object.keys(COLL),
    COLCLS = {
        design: ['art', 'arch', 'indd', 'gfx', 'fash'],
        as: ['chem', 'geol', 'fchem', 'write', 'hist'],
        eng: ['phys', 'calc', 'mech', 'robo', 'cs'],
        bus: ['econ', 'mkt', 'acct', 'fin', 'entr'],
        ccm: ['speech', 'music', 'act', 'film', 'dance'],
        law: ['trial', 'cj', 'conlaw', 'contract', 'invest'],
        health: ['smed', 'psych', 'nutr', 'anat', 'aid'],
        edu: ['teach', 'child', 'edpsy', 'clsm', 'coach']
    };
const DAYN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const CHN = ['', 'Rush Week', 'Rivalries', 'The Old Guard', 'The Lantern Walk', 'Epilogue'];
const S0 = () => (
{
    day: 1,
    gt: 15,
    ch: 1,
    hp: 100,
    mhp: 100,
    sta: 100,
    lvl: 1,
    xp: 0,
    money: 5,
    pledged: 0,
    spirit: 50,
    pimg:
    {},
    trouble: 0,
    standing: 0,
    ev: 0,
    clue: 0,
    ally: 0,
    bb: null,
    deanDeal: 0,
    radioKey: 0,
    lena: 0,
    trust: 0,
    budget: 0,
    studied: 0,
    grades: Object.fromEntries(CLS.map(c => [c, 0])),
    sp:
    {},
    sk:
    {},
    spMig: 0,
    att:
    {},
    rep:
    {
        legacies: -10,
        athletes: 0,
        studentgov: 0,
        activists: 0,
        townies: -10,
        sororities: 0
    },
    done:
    {},
    photos:
    {},
    inv: [null, null, null],
    items:
    {},
    carry: null,
    ending: null,
    stats:
    {
        kos: 0,
        pong: 0,
        ff: 0,
        kart: 0,
        radio: 0,
        busts: 0
    },
    daily:
    {}
});
let S = S0();
const ITM = {
    bandage:
    {
        ic: '🩹',
        n: 'Bandage'
    },
    drink:
    {
        ic: '⚡',
        n: 'Energy Drink'
    },
    burger:
    {
        ic: '🍔',
        n: 'Burger'
    },
    stink:
    {
        ic: '💨',
        n: 'Stink Bomb'
    }
};
const QI = {
    chips: 'Bag of chips',
    soda: 'Case of Genesee',
    deco: 'Party decorations',
    fakephone: 'Knockoff phone',
    phone: "Brett's phone",
    envelope: 'Sealed envelope',
    tape: 'WHRG tape, 11/01/19',
    clip: 'Herald clipping, 11/02/19',
    log: 'Lantern Walk logbook'
};
const P = {
    x: 73,
    z: 100,
    y: 0,
    vx: 0,
    vz: 0,
    face: PI / 2,
    bike: 0,
    kart: 0,
    ka: 0,
    kv: 0,
    jy: 0,
    jv: 0,
    roll: 0,
    rdx: 0,
    rdz: 0,
    bob: 0,
    punch: 0,
    pcd: 0,
    combo: 0,
    comboT: 0,
    hurt: 0,
    exh: 0,
    drinkT: 0,
    pt: 0
};
let mode = 'loading',
    yaw = -PI / 2,
    pitch = .32,
    camD = 7,
    camT = 7,
    camTarget = 7,
    K = {},
    ePress = 0,
    fPress = 0,
    EV = null,
    AM = null,
    TT = 0,
    hudT = 0,
    mapN = 0,
    WORLDC = null,
    joy = {
        x: 0,
        y: 0,
        on: 0
    },
    toggles = {},
    stinkT = 0;
const TS = 1 / 60; // game hours per real second
const rep = (c, d) =>
{
    if (!S.rep.hasOwnProperty(c)) return;
    if (d > 0) d = Math.round(d * (1 + skv('rep')));
    S.rep[c] = clamp(S.rep[c] + d, -100, 100)
};
const stand = d =>
{
    if (d > 0) d = Math.round(d * (1 + skv('stand')));
    S.standing = clamp(S.standing + d, -100, 100)
};
const money = d =>
{
    const b = S.money;
    S.money = Math.max(0, Math.round((S.money + d) * 100) / 100);
    const c = Math.round((S.money - b) * 100) / 100;
    if (c > 0) sfx('coin');
    if (c && typeof dmgNum === 'function' && PM) dmgNum(P.x, 2.7, P.z, (c > 0 ? '+' : '-') + money$(Math.abs(c)), c > 0 ? '#a6e597' : '#ffcf6a');
    const e = $('cash');
    e.textContent = 'Cash ' + money$(S.money);
    e.animate && e.animate([
    {
        transform: 'scale(1.18)'
    },
    {
        transform: 'scale(1)'
    }],
    {
        duration: 260
    })
};
const has = k => !!S.items[k];
const give = k =>
{
    S.items[k] = 1
};
const take = k =>
{
    delete S.items[k]
};
const trouble = d =>
{
    if (d > 0) d *= 1 - Math.min(.9, skv('heat'));
    S.trouble = clamp(S.trouble + d, 0, 100)
};
const disc = () => (S.bb === 'reese' ? .15 : 0) + skv('disc');
const priceOf = p => Math.round(p * (1 - disc()) * 100) / 100;
const money$ = v => '$' + (Math.round(v * 100) % 100 ? v.toFixed(2) : Math.round(v));

// ================================================================ UI: toast, big, card
function toast(t, ms = 3800)
{
    const e = $('toast');
    e.textContent = t;
    clearTimeout(toast.h);
    toast.h = setTimeout(() => e.textContent = '', ms)
}
let BIGQ = [],
    BIGT = 0;

function big(t, ms = 1400, now)
{
    if (!now)
    {
        if (!BIGQ.some(b => b[0] === t)) BIGQ.push([t, ms]);
        return
    }
    const e = $('big');
    e.textContent = t;
    e.style.opacity = 1;
    clearTimeout(big.h);
    big.h = setTimeout(() => e.style.opacity = 0, ms)
}

function unlock()
{
    try
    {
        if (document.exitPointerLock && document.pointerLockElement)
        {
            MLK.script = 1;
            document.exitPointerLock()
        }
    }
    catch (e)
    {}
    K = {};
    joy.x = joy.y = 0;
    MLK.want = 1
}
/* V173 auto mouse-look: MLK.want = capture the mouse again as soon as play resumes (menu, conversation, cutscene closed). Esc (browser release) clears it until the next click. */
const MLK = {
    want: 0,
    script: 0,
    prev: '',
    t: 0,
    fail: 0,
    free: 0,
    mx: -1,
    my: -1
};

function lockMouse()
{
    if (matchMedia('(pointer:coarse)').matches) return; /* V442 console (LITE): no mouse lock, the controller turns the camera. Locked in the Xbox-sized test, the browser sent ~180,000 fake mouse moves a second and filled memory with them */
    if (LITE) return;
    try
    {
        const p = R.domElement.requestPointerLock();
        p && p.catch && p.catch(() =>
        {
            MLK.fail = 1
        })
    }
    catch (e)
    {}
}
let cardQ = [];
// ---- narration beats: stage directions and info lines leave the dialogue boxes and play as on-screen visuals over the speaker
const BEATK = [
    [/twenty|cash|money|bills?\b|dollars?|\$\d|wallet|\bpays?\b|\btips?\b|receipt/i, 'give'],
    [/punch|slug|swings?\b|fist|slams?|smacks?/i, 'punch'],
    [/shoves?/i, 'shove'],
    [/glare|scowl|frown/i, 'glare'],
    [/laughs?|chuckles?|snickers?/i, 'laugh'],
    [/grins?|smirks?/i, 'grin'],
    [/sighs?\b|groans?/i, 'sigh'],
    [/\bsongs?\b|sings?\b|music|hums?\b/i, 'sing'],
    [/\bbeer\b|chugs?|\bsips?\b/i, 'drink'],
    [/\bphone\b|buzzes/i, 'phone'],
    [/yawns?|falls asleep/i, 'yawn'],
    [/siren|\bcops?\b|police/i, 'turn'],
    [/claps?|cheers?|applau/i, 'clap'],
    [/smiles?\b|beams?\b/i, 'smile'],
    [/shrugs?/i, 'shrug'],
    [/nods?\b/i, 'nod'],
    [/winks?/i, 'wink'],
    [/rolls? (his|her|their) eyes/i, 'eyeroll'],
    [/cringes?|winces?|flinch/i, 'cringe'],
    [/blush|embarrass/i, 'blush'],
    [/points?\b|gestures?/i, 'point'],
    [/\bface\b|stares?|\beyes?\b|looks? (at|you|over|up|down)|sees /i, 'look']
];
const BEAT = {
    el: null,
    seq: [],
    i: 0,
    h: null,
    on: 0,
    n: null
};

function beatIcon(t)
{
    for (const [r, e] of BEATK)
        if (r.test(t)) return e;
    return ''
}

function beatEnsure()
{
    if (BEAT.el) return;
    const st = document.createElement('style');
    st.textContent = '#beat{position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-100%);text-align:center;width:96px;opacity:0;transition:opacity .25s}#beat.on{opacity:1}#beat .bi{font-size:58px;line-height:1;filter:drop-shadow(0 4px 6px rgba(0,0,0,.5));animation:beatpop .5s cubic-bezier(.2,1.6,.4,1)}#beat .bt{display:inline-block;margin-top:6px;padding:4px 10px;border-radius:12px;background:rgba(15,18,32,.78);color:#f3e7c0;font:italic 13px/1.3 system-ui,sans-serif}#beat .bi.fly{transition:transform .9s cubic-bezier(.5,0,.8,.4),opacity .9s;opacity:0}@keyframes beatpop{0%{transform:scale(.2) translateY(20px);opacity:0}100%{transform:scale(1) translateY(0);opacity:1}}';
    document.head.appendChild(st);
    const e = document.createElement('div');
    e.id = 'beat';
    document.body.appendChild(e);
    BEAT.el = e
}

function beatHide()
{
    BEAT.on = 0;
    clearTimeout(BEAT.h);
    BEAT.seq = [];
    if (BEAT.el) BEAT.el.classList.remove('on')
}

function beatStep()
{
    if (!BEAT.on) return;
    const b = BEAT.seq[BEAT.i];
    if (!b) return;
    if (b.gk)
    {
        const nn = BEAT.n,
            g = (nn && !nn.isP && nn.g && !/^You\b/.test(b.t || '')) ? nn.g : (typeof PM !== 'undefined' ? PM : null);
        try
        {
            gesture(g, b.gk)
        }
        catch (e)
        {}
        if (BEAT.i < BEAT.seq.length - 1)
        {
            BEAT.i++;
            BEAT.h = setTimeout(beatStep, 2200)
        }
        return
    }
    const e = BEAT.el;
    e.innerHTML = '';
    const ic = document.createElement('div');
    ic.className = 'bi';
    ic.textContent = b.icon;
    e.appendChild(ic);
    e.classList.add('on');
    if (b.icon === '💵')
    {
        const c = $('cash');
        if (c)
        {
            setTimeout(() =>
            {
                if (!BEAT.on) return;
                const r = c.getBoundingClientRect(),
                    q = ic.getBoundingClientRect();
                ic.style.transform = 'translate(' + (r.left + r.width / 2 - q.left - q.width / 2) + 'px,' + (r.top + r.height / 2 - q.top - q.height / 2) + 'px) scale(.3)';
                ic.classList.add('fly')
            }, 1300)
        }
    }
    if (BEAT.i < BEAT.seq.length - 1)
    {
        BEAT.i++;
        BEAT.h = setTimeout(beatStep, 2200)
    }
}

function beatLoop()
{
    if (!BEAT.on || (mode !== 'card' && mode !== 'wheel'))
    {
        beatHide();
        return
    }
    const n = BEAT.n,
        pp = !n || n.isP;
    let x = pp ? P.x : n.x,
        z = pp ? P.z : n.z,
        y = (pp ? P.y + (P.jy || 0) : (n.g && n.g.position ? n.g.position.y : P.y)) + 2.5;
    const v = new THREE.Vector3(x, y, z).project(cam);
    if (v.z < 1)
    {
        BEAT.el.style.left = Math.max(120, Math.min(innerWidth - 120, (v.x * .5 + .5) * innerWidth)) + 'px';
        const dq = mode === 'wheel' ? $('wline') : document.querySelector('#card .paper');
        let lo = innerHeight * .28;
        if (dq)
        {
            const r = dq.getBoundingClientRect();
            if (r.bottom > 0 && r.bottom < innerHeight * .7) lo = Math.max(lo, r.bottom + 66)
        }
        BEAT.el.style.top = Math.max(lo, Math.min(innerHeight * .66, (-v.y * .5 + .5) * innerHeight)) + 'px'
    }
    requestAnimationFrame(beatLoop)
}

function beatShow(items, n)
{
    beatEnsure();
    beatHide();
    BEAT.seq = items;
    BEAT.i = 0;
    BEAT.n = n;
    BEAT.on = 1;
    beatStep();
    requestAnimationFrame(beatLoop)
}

function beatSplit(o)
{
    if (!o || o.alert || !o.sp || /^You have/.test(o.sp) || typeof o.text !== 'string' || !o.text) return o;
    const ps = o.text.split(/\n\s*\n/),
        dlg = [],
        items = [];
    let cut = 0;
    const add = (t, ic) =>
    {
        cut = 1;
        if (ic) items.push(ic === '⭐' ?
        {
            t,
            icon: ic
        } :
        {
            t,
            gk: ic
        })
    };
    /* narration between/after quoted speech ("..." He grins. "Okay.") becomes a beat visual; only the spoken words stay in the box */
    const inl = p =>
    {
        if (/♪/.test(p)) return p;
        const sg = p.split(/([“"][^”"]*[”"])/);
        if (sg.length < 3 || sg.some((x, k) => k % 2 === 0 && /[“”"]/.test(x))) return p;
        const out = [];
        sg.forEach((x, k) =>
        {
            if (k % 2)
            {
                out.push(x.trim());
                return
            }
            const t = x.trim();
            if (!/[A-Za-z]/.test(t)) return;
            const ic = beatIcon(t) || (/\b(said|says|asks?|asked|repl(?:y|ies|ied)|adds?|added|whispers?|mutters?|shouts?|yells?|answers?|continues?)\b/i.test(t) ? '' : 'think');
            add(t, ic)
        });
        return out.join(' ')
    };
    for (let p of ps)
    {
        p = p.trim();
        if (!p) continue;
        if (/^(Perk|Reward|Tip|Note|Objective|Cost|Effect|Rule)s?\s*:/i.test(p))
        {
            add(p, '⭐');
            continue
        }
        if (!/["“”♪]/.test(p))
        {
            add(p, beatIcon(p));
            continue
        }
        const m = p.match(/^([^"“♪]{1,140}?[.!?])\s+(["“♪][\s\S]*)$/);
        if (m)
        {
            add(m[1], beatIcon(m[1]));
            dlg.push(inl(m[2]))
        }
        else dlg.push(inl(p))
    }
    if (!cut) return o;
    if (items.length) beatShow(items, o.focus || null);
    return Object.assign(
    {}, o,
    {
        text: dlg.join('\n\n')
    })
}

function card(o)
{
    if (mode === 'card' || mode === 'wheel' || mode === 'slots')
    {
        cardQ.push(o);
        return
    }
    o = beatSplit(o);
    o = toneWrap(o);
    if (o.wheel) return openWheel(o);
    {
        const nch = (o.ch && o.ch.length) || 1;
        if (o.focus && (NP.includes(o.focus) || o.focus === DANNY))
        {
            /* V455 Danny's own lines use the same conversation box as everyone else's (they fell back to the old notebook card) */
            const ch = (o.ch && o.ch.length ? o.ch : [
                ['Continue', null]
            ]).map(c => /^Continue/.test(c[0]) && o.focus !== DANNY ? [pick(ACKS), ...c.slice(1)] : c);
            return openWheel(Object.assign(
            {}, o,
            {
                story: 1,
                ch
            }))
        }
        if (nch >= 2) return openWheel(Object.assign(
        {}, o,
        {
            story: 1,
            focus: DANNY
        }))
    }
    mode = 'card';
    unlock();
    if (!(SCENE && o.focus && SCENE.n === o.focus)) SCENE = o.focus ?
    {
        n: o.focus
    } : null;
    $('card').classList.toggle('scene', !!o.focus);
    $('card').classList.toggle('alert', !!o.alert);
    document.body.classList.toggle('cine', !!o.focus);
    $('ct').textContent = o.title || '';
    $('csp').textContent = o.sp || '';
    try
    {
        if (o.alert)
        {
            typeStop(true);
            $('cx').textContent = o.text || ''
        }
        else typeOut($('cx'), o.text || '', (o.focus || o.sp) ? (o.focus ||
        {
            name: o.sp
        }) : null, 1, $('card'))
    }
    catch (e)
    {
        $('cx').textContent = o.text || ''
    }
    const cb = $('cb');
    cb.innerHTML = '';
    const ch = o.ch && o.ch.length ? o.ch : [
        ['Continue', null]
    ];
    ch.forEach(c =>
    {
        const [l, f, dis, cls] = c;
        const why = typeof dis === 'function' ? dis() : dis;
        const b = document.createElement('button');
        b.innerHTML = '';
        const s = document.createElement('span');
        s.textContent = prLine(l);
        b.appendChild(s);
        if (why && why !== true)
        {
            const sm = document.createElement('small');
            sm.textContent = why;
            b.appendChild(sm)
        }
        b.disabled = !!why;
        if (cls) b.className = cls;
        b.onclick = () =>
        {
            sfx('ui');
            prSpoke(l);
            $('card').hidden = true;
            mode = 'play';
            f && f();
            if (mode === 'play' && cardQ.length)
            {
                card(cardQ.shift())
            }
            if (mode === 'play') endScene()
        };
        cb.appendChild(b)
    });
    $('card').hidden = false;
    setTimeout(() =>
    {
        const b = cb.querySelector('button:not(:disabled)');
        b && b.focus()
    }, 30)
}

// ================================================================ STORY TEXT
const BBP = {
    tank: ['\"You want me looking out for you? Fine. Keep your hands up and your mouth shut and nobody on this campus touches you.\"', 'Perk: your punches hit 20% harder, you take 15% less damage, and you get 10% more stamina. Tank also backs you up in the fight at the Rusty Anchor.'],
    reese: ['\"Smart move. Stick with me and you will never pay full price for anything in this town.\"', 'Perk: 15% off at every shop, plus $40 right now. Reese sends you on the garden party and Lodge favor errands.'],
    owen: ['\"Huh. Most guys pick the loud ones. Good. I like people who watch before they talk.\"', 'Perk: police and hostile cliques show up on your minimap. Owen sends you on the archive and WHRG radio errands.']
};
const BBN = {
    tank: ['Tucker "Tank" Hale', 'Linebacker. Loud, loyal, protective. Perk: hit harder, take less damage.'],
    reese: ['Reese Whitford', 'Legacy. Smooth and connected. Perk: 15% off at every shop, plus $40 now.'],
    owen: ['Owen Park', 'Chapter historian. Quiet and watchful. Perk: police and hostile cliques show on your map.']
};
const T = {
    intro: "Harrowgate University, Massachusetts. Founded 1791. Ivy on the walls, old money in the endowment.\n\nYou're Danny Kowalski, a scholarship freshman with one duffel bag and a dad, Big Ed Kowalski, class of '94, who hasn't stopped talking about Alpha Sigma Rho since the day you were born.\n\nThe house isn't what he remembers. The brothers don't care whose kid you are, and the Dean is looking for any excuse to shut them down.",
    grant: "Grant Ashby looks you over from the foot of the staircase. His family's name is carved over the boathouse door.\n\n\"Kowalski. Big Ed's kid. Your old man was a legend. You're a pledge. Pledges run errands, show up to class, and keep their mouths shut about house business. Understood?\"",
    bb: "Every pledge gets a Big Brother to look out for him. Three brothers are leaning on the porch rail, and each of them seems to have already decided something about you.",
    orient: "Classes run every weekday from Monday. Morning class at 9:00 AM, afternoon class at 1:00 PM.\n\nCurfew is 11:00 PM. After that most people head inside, and anyone still out off Greek Row is an easy mark for muggers. If you're still awake at 2 AM you'll pass out wherever you're standing.\n\nEvery pledge also picks a Big Brother. When you're ready, talk to one of the brothers on the porch (not a pledge) and ask. Each one offers a different perk.\n\nGold stars are tasks. Your Planner (Tab) now has your pledge class roster, class schedule, cliques and campus map. Sleep in the house to save your game.\n\nGrant has your first task.",
    party: "By ten the house is packed. The decorations are crooked, the soda is warm, and nobody cares. Grant studies the receipt, or notices there isn't one, and gives you a look you can't read.\n\n\"Not bad, Kowalski. Keep it up.\"",
    dean: "Dean Margaret Halvorsen doesn't offer you a seat.\n\n\"Alpha Sigma Rho is on its final warning, Mr. Kowalski. One more incident and the charter is gone. Something happened in that house a few years ago that nobody will talk to me about. You seem like a decent kid. If you ever see something I should know, my door is open.\"",
    ch2: "Grant gathers the pledge class in the living room.\n\n\"Rush is over. Now you earn it. Kappa Theta Omega thinks we're a joke, the football team thinks we're soft, and I've got brothers with problems that need fixing. Fix them.\"\n\nMarcus leans over: \"Does anyone else feel like they're being tested for something specific?\"",
    ch3: "Grant taps a glass. \"Alumni weekend starts now. The Lodge is open, so the lake district is open. In one week, the Lantern Walk. You walk to the lake at midnight like every class since 1952. Then you're brothers.\"\n\nMarcus whispers, \"What happens at the lake?\" Nobody answers him.\n\nThe gate to the lake district is open.",
    ch4: "Grant corners you on the porch after dark.\n\n\"I know you've been digging. Here's what happens. Tomorrow night you walk the lantern down to the dock with everyone else. Whatever you think you found ends at the lake. Your dad would want it that way.\"\n\nThe Lantern Walk is ready to start from the house after 9 PM."
};

// mission step builders
const go = (xz, label, o = {}) => Object.assign(
{
    t: 'go',
    x: xz[0],
    z: xz[1],
    label,
    r: 2.4
}, o);
const C_ = (title, sp, tx, ch, o = {}) => Object.assign(
{
    t: 'card',
    title,
    sp,
    tx,
    ch
}, o);
/* V463 story choices move the relationship with whoever Danny is talking to: a good answer +10, a bad one -10. A choice can say so itself (5th element: 1 or -1,
   0 for neutral); otherwise it is read from what it does to house standing (a choice that raises standing is a good answer, one that lowers it a bad one) */
let TONED = null;

function toneWho(o)
{
    /* the named character himself (a scene can stand a stand-in puppet in for him) */
    const f = o.focus && o.focus !== DANNY && !o.focus.isP ? o.focus : null,
        nm = ((o.sp || '').split(' · ')[0] || (f && f.name) || '').trim();
    if (nm === 'Danny Kowalski') return null;
    const id = nm && typeof SPK !== 'undefined' ? SPK[nm] : null;
    if (id && NN[id]) return NN[id];
    if (f && f.g) return f;
    return nm ? NP.find(n => n.named && n.name === nm) || null : null
}

function toneWrap(o)
{
    if (!o || !o.ch || o.ch.length < 2 || o.toned) return o;
    const who = toneWho(o);
    if (!who) return o;
    o = Object.assign(
    {}, o,
    {
        toned: 1
    });
    o.ch = o.ch.map(c =>
    {
        const f = c[1],
            tn = c[4];
        return [c[0], () =>
        {
            const s0 = S.standing;
            TONED = null;
            const r = f ? f() : undefined;
            const d = TONED != null ? TONED : S.standing - s0;
            TONED = null;
            const t = tn != null ? tn : (d > 0 ? 1 : d < 0 ? -1 : 0);
            if (t)
            {
                try
                {
                    relAdd(who, 10 * Math.sign(t));
                    toast((who.name || '').split(' ')[0] + (t > 0 ? ' liked that. +10' : ' didn\'t like that. -10'), 1800)
                }
                catch (e)
                {}
            }
            return r
        }, c[2], c[3]]
    });
    return o
}
/* V257 CR_: like C_ but each choice is [label, npcReply, flagKey?]. Picking it inserts the speaker's own reply card (same title and speaker, so it plays in the conversation box) before the quest moves on; the choice's return value is the step list nextStep splices in. flagKey stores the pick in S.dlg for later scenes. */
const CR_ = (title, sp, tx, ch, o = {}) => C_(title, sp, tx, ch.map(([l, r, k, tn]) => [l, () =>
{
    if (k)
    {
        S.dlg = S.dlg ||
        {};
        S.dlg[k] = l
    }
    return r ? [C_(title, sp, r, [
        ['▸ Continue', null]
    ])] : undefined
}, undefined, undefined, tn]), o);
const fight = (xz, label, foes, o = {}) => Object.assign(
{
    t: 'fight',
    x: xz[0],
    z: xz[1],
    label,
    foes
}, o);
const items = (xz, label, need) => (
{
    t: 'items',
    x: xz[0],
    z: xz[1],
    label,
    need
});
const evt = (xz, label, ev, o = {}) => Object.assign(
{
    t: 'event',
    x: xz[0],
    z: xz[1],
    label,
    ev
}, o);
const fx = f => (
{
    t: 'fx',
    f
});
const SPOT = {
    ASR: [91, 76],
    BACK: [124, 74],
    RAM: [59.5, 26.6],
    KTO: [49.2, 32],
    DLP: [49.2, 76],
    TZ: [49.2, 120],
    TZWIN: [20.3, 120],
    MAIN: [205, 36.3],
    LIB: [172.3, 138],
    UNION: [206, 123.7],
    DOCK: [220, 154.4],
    GYM: [310, 130.3],
    FIELD: [318, 88.5],
    DINER: [165, 594.3],
    PAWN: [191, 594.3],
    POLICE: [220, 594.3],
    ANCHOR: [273, 594.3],
    HANK: [304, 594.3],
    HERALD: [166, 607.7],
    LODGE: [117, 568.3 + LZ],
    GATE: [70, 686.5],
    LAKEIN: [70, 550 + LZ],
    BOAT: [70, 574.7 + LZ],
    DOCKEND: [70, 600.5 + LZ]
};
const npcSpot = id =>
{
    const n = NN[id];
    return [n.hx + 1.6 * Math.sin(n.ha), n.hz + 1.6 * Math.cos(n.ha)]
};
const BBM = {
    1:
    {
        tank: () => [C_('Two-a-Days', 'Tank Hale', "\"The football team keeps saying ΑΣΡ pledges are soft. Intramural flag football, stadium field, right now. Score one touchdown and they shut up for a week.\""), evt(SPOT.FIELD, 'Line up at the south end of the stadium field', 'football',
        {
            act: 'Line up',
            ok: () =>
            {
                rep('athletes', 15);
                stand(5)
            }
        })],
        reese: () => [C_('Garden Party', 'Reese Whitford', "\"Kappa Theta Omega is throwing a garden party on their lawn. Half the guests sit on the board of trustees. Come make an impression. Mention your dad.\"\n\n\"And relax. Kappa Theta won't start anything in front of the trustees. Keep your hands in your pockets and smile at Vanderhall.\""), go(SPOT.KTO, 'Join the garden party on the Kappa Theta Omega lawn (4 PM to 10 PM)',
        {
            press: 1,
            act: 'Join the party',
            when: [16, 22]
        }), C_('Garden Party', 'A trustee in a seersucker jacket', "\"Kowalski? Where does your family summer?\"", [
            ['Name-drop Big Ed Kowalski and the old ΑΣΡ days', () =>
            {
                rep('legacies', 15);
                return [C_('Garden Party', 'Reese Whitford', "The trustee laughs. \"Big Ed! The fountain! Good Lord.\" He shakes your hand twice.\n\nReese leans in. \"Good. People like us look out for each other.\"")]
            }],
            ['Tell him you\'re on scholarship and work summers at a car wash', () =>
            {
                rep('legacies', -5);
                rep('activists', 5);
                rep('townies', 5);
                return [C_('Garden Party', 'Reese Whitford', "The trustee says \"How… honest,\" and drifts toward the shrimp.\n\nReese sighs. \"Next time, lead with your dad.\"")]
            }]
        ]), C_('Garden Party', 'Reese Whitford', "Reese spends the rest of the party texting someone. You catch the name on his screen: C. ASHBY.")],
        owen: () => [C_('The Missing Year', 'Owen Park', "\"Every pledge class since 1952 has a composite photo in the library archive. Every one except 2019. Help me find out why.\""), go(bbArchiveSpot(), 'Search the pledge-class composites in the library archive (the reading room\'s west wall)',
        {
            press: 1,
            act: 'Search the archive',
            when: [8, 23]
        }), C_('The Missing Year', 'Library archive', "The 2019 frame is there, but the photo is gone. Only the brass nameplate is left: ΑΣΡ PLEDGE CLASS · FALL 2019.\n\nThe archivist's log shows it was checked out by \"G. Ashby\" and never returned.", null,
        {
            fx: () =>
            {
                S.clue++;
                rep('studentgov', 5)
            }
        })]
    },
    2:
    {
        tank: () => [C_('Bad Blood', 'Tank Hale', "Tank has a fresh black eye.\n\n\"Townies jumped me behind the Rusty Anchor. Four of them. I'm going back, and I'd rather not go alone.\""), fight([273, 600], 'Back up Tank outside the Rusty Anchor', [
            ['townies', 3],
            ['townies', 4],
            ['townies', 4],
            ['townies', 3]
        ],
        {
            ally: 'tank',
            done: () =>
            {
                rep('townies', -15);
                S.trust = 1
            }
        }), C_('Bad Blood', 'Tank Hale', "Tank wipes his lip and grins. \"You didn't run. Most pledges run. I won't forget that.\"")],
        reese: () => [C_('Favors', 'Reese Whitford', "Reese hands you a thick envelope with a wax seal.\n\n\"Take this to the Lodge gatehouse by the lake, after 8 PM. Leave it in the mailbox. Don't open it.\"", null,
        {
            fx: () => give('envelope')
        }), go(bbMailSpot(), 'Deliver the envelope to the mailbox by the lake district gate after 8 PM',
        {
            press: 1,
            act: 'Deliver the envelope',
            when: [20, 3],
            done: () => bbMailDrop()
        }), C_('Favors', '', "The envelope is heavy. The seal would be easy to lift and press back down.", [
            ['Open it', () =>
            {
                S.clue++;
                take('envelope');
                return [C_('Favors', 'Inside the envelope', "A cashier's check for $25,000 from the ΑΣΡ Alumni Trust to the Reyes family's attorney. The memo line: \"Final installment. Continued discretion re: 10/31/19.\"\n\nYou reseal it and drop it in the mailbox.")]
            }],
            ['Deliver it sealed', () =>
            {
                take('envelope');
                rep('legacies', 10)
            }]
        ])],
        owen: () => [C_('Off the Record', 'Owen Park', "\"WHRG has tapes going back thirty years in a closet behind the studio. I need someone to cover the evening DJ shift so I can get in there. Can you run a radio show?\""), evt(SPOT.UNION, 'Cover the WHRG radio shift at Tangeman University Center', 'radio',
        {
            act: 'Take the mic',
            ok: () =>
            {
                S.radioKey = 1;
                rep('studentgov', 5)
            }
        }), C_('Off the Record', 'Owen Park', "Owen slips out of the closet with a ring of keys. \"Got a copy of the archive key. Keep it. You might need it more than me.\"")]
    }
};
const M = [
{
    id: 'arrive',
    ch: 1,
    auto: 1,
    name: 'Welcome to Harrowgate',
    steps: () => [
    {
        t: 'cine'
    }, go(npcSpot('grant'), 'Go inside the Alpha Sigma Rho house and find Grant Ashby on his throne in the throne room',
    {
        press: 1,
        act: 'Talk to Grant Ashby',
        r: 4.6
    }), C_('Alpha Sigma Rho', 'Grant Ashby · Chapter president', T.grant, [
        ['"Yes, sir."', () => stand(3)],
        ['"I\'m not my dad."', () =>
        {
            stand(-2);
            rep('activists', 3)
        }]
    ]),
    {
        t: 'fx',
        f: () =>
        {
            S.pledged = 1;
            setHat(1);
            sfx('lvl')
        }
    }, C_('Pledge Orientation', 'Notice from Grant Ashby', T.orient, [
        ['Got it', null]
    ],
    {
        alert: 1
    }),
    {
        t: 'fx',
        f: () =>
        {
            throneMachine()
        }
    }]
},
{
    id: 'cater',
    ch: 1,
    main: 1,
    name: 'Twenty Bucks',
    who: 'grant',
    steps: () => [C_('Twenty Bucks', 'Grant Ashby', "Grant presses a crumpled twenty into your hand.\n\n\"Rush party. Chips, a case of soda, decorations. Twenty bucks, not a cent of your own money, and I'll be checking the receipt.\"", [
            ["Shop at Hank's Market downtown and make the money stretch", () =>
            {
                S.budget = 20;
                return [items(SPOT.HANK, "Buy chips, soda and decorations at Hank's Market. Budget: $20", ['chips', 'soda', 'deco'])]
            }],
            ['"Borrow" supplies from the Tangeman Center loading dock after 9 PM', () => [go(SPOT.DOCK, 'Raid the Tangeman University Center loading dock after 9 PM. Avoid campus police.',
            {
                press: 1,
                act: 'Load up the supplies',
                when: [21, 4],
                stealth: 1,
                watch: ['auth', 'studentgov'],
                spot: 'trouble',
                done: () =>
                {
                    give('chips');
                    give('soda');
                    give('deco');
                    rep('studentgov', -10);
                    toast('Supplies acquired. Student Government is going to notice.')
                }
            })]],
            ['Ask the sisters of Delta Lambda Phi for help', () => [go(SPOT.DLP, 'Knock at Delta Lambda Phi',
            {
                press: 1,
                act: 'Knock'
            }), C_('Delta Lambda Phi', 'Madison · Chapter president', "\"We have leftover snacks and decorations from our gala. But first, a favor. A group of townies outside Ruby's Diner has been harassing our members every night. Run them off.\""), fight([165, 599], "Run off the townies outside Ruby's Diner", [
                ['townies', 1],
                ['townies', 2],
                ['townies', 1]
            ],
            {
                done: () => rep('townies', -10)
            }), go(SPOT.DLP, 'Collect the supplies at Delta Lambda Phi',
            {
                press: 1,
                act: 'Collect supplies',
                done: () =>
                {
                    give('chips');
                    give('soda');
                    give('deco');
                    rep('sororities', 15)
                }
            })]]
        ]),
        go(SPOT.ASR, 'Bring the party supplies back to the house',
        {
            press: 1,
            act: 'Drop off supplies',
            need: ['chips', 'soda', 'deco']
        }), C_('Rush Party', '', T.party)
    ],
    fin: () =>
    {
        ['chips', 'soda', 'deco'].forEach(take);
        S.budget = 0;
        stand(10);
        money(10)
    },
    reset: () =>
    {
        S.budget = 0
    }
},
{
    id: 'dean',
    ch: 1,
    main: 1,
    name: 'Probation',
    who: 'dean',
    when: [9, 17],
    steps: () => [C_('Probation', 'Dean Margaret Halvorsen', T.dean, [
        ['Agree to keep her informed', () =>
        {
            S.deanDeal = 1;
            rep('studentgov', 10)
        }, undefined, undefined, 1],
        ['Say you have nothing to tell her', () => stand(5), undefined, undefined, -1]
    ])]
},
{
    id: 'bb1',
    ch: 1,
    main: 1,
    bbm: 1,
    name: 'Big Brother',
    whoF: () => S.bb,
    steps: () => BBM[1][S.bb]()
},
{
    id: 'ram',
    ch: 2,
    main: 1,
    name: 'The Ram',
    who: 'grant',
    steps: () => [C_('The Ram', 'Grant Ashby', "Grant points across the street at the bronze ram on Kappa Theta Omega's lawn.\n\n\"They stole our bell in 1987. Tradition says we take their ram. Bring it to our backyard. How is your problem.\"", [
            ['Sneak over after 10 PM and take it quietly', () => [go(SPOT.RAM, 'Steal the ram after 10 PM. Stay out of sight (C to sneak).',
            {
                press: 1,
                act: 'Pry the ram off its base',
                when: [22, 4],
                stealth: 1,
                watch: ['legacies', 'auth'],
                spot: 'fight',
                guards: [
                    ['legacies', 4, 52, 20, 64, 30],
                    ['legacies', 4, 58, 36, 64, 20]
                ],
                done: () => pickupRam()
            })]],
            ['Pay the townies at the Rusty Anchor $15 to cause a distraction', () => [go(SPOT.ANCHOR, 'Pay the townies at the Rusty Anchor',
            {
                press: 1,
                act: 'Pay $15',
                need$: 15,
                done: () =>
                {
                    money(-15);
                    rep('townies', 10);
                    rep('legacies', -5)
                }
            }), C_('The Rusty Anchor', 'Earl, at the pool table', "Earl pockets your cash. \"Kappa Theta Omega? Those boys owe me for a busted windshield. Give us ten minutes. You'll hear it.\""), go(SPOT.RAM, 'Grab the ram while Kappa Theta Omega is distracted',
            {
                press: 1,
                act: 'Grab the ram',
                done: () => pickupRam()
            })], () => S.money < 15 ? 'You need $15.' : S.rep.townies < -30 ? 'The townies won\'t deal with you.' : ''],
            ['Walk over and take it. Let them try to stop you.', () => [fight([60, 30], 'Take on the Kappa Theta Omega brothers guarding the ram', [
                ['legacies', 3],
                ['legacies', 3],
                ['legacies', 4],
                ['legacies', 4]
            ],
            {
                start: () => trouble(30),
                done: () => rep('legacies', -10)
            }), go(SPOT.RAM, 'Grab the ram',
            {
                press: 1,
                act: 'Grab the ram',
                done: () => pickupRam()
            })]]
        ]),
        go(SPOT.BACK, 'Carry the ram to the ΑΣΡ backyard (no bike, no sprinting)',
        {
            press: 1,
            act: 'Set the ram down',
            carry: 'ram'
        }), C_('The Ram', '', "The brothers pour out of the house when they see it. Somebody puts a party hat on the ram. Grant nods once, which you're learning counts as high praise.")
    ],
    fin: () =>
    {
        S.carry = null;
        placeRam();
        stand(15);
        rep('legacies', -15)
    },
    reset: () =>
    {
        resetRam()
    }
},
{
    id: 'phone',
    ch: 2,
    main: 1,
    name: 'Phone Home',
    who: 'brett',
    steps: () => [C_('Phone Home', 'Brett Calloway', "Brett looks pale.\n\n\"My ex has my phone. Kayla, at Theta Zeta. She won't give it back, and I need it before... I just need it. Please.\"", [
            ['Talk her into giving it back', () => [go(SPOT.TZ, 'Ask for the phone at Theta Zeta',
            {
                press: 1,
                act: 'Knock'
            }), C_('Theta Zeta', 'Kayla', "Kayla crosses her arms, then sighs and hands it over. \"Tell Brett he's a coward. He'll know why.\"", null,
            {
                fx: () =>
                {
                    give('phone');
                    rep('sororities', 5)
                }
            })], () => (S.rep.sororities >= 15 || skv('spk') >= 1) ? '' : 'Needs Sororities rep 15 or the Stage Presence skill (CCM skill tree).'],
            ['Buy a knockoff phone at Lucky Pawn ($12) and swap it', () => [items(SPOT.PAWN, 'Buy a knockoff phone at Lucky Pawn', ['fakephone']), go(SPOT.TZ, 'Swap the phones at Theta Zeta',
            {
                press: 1,
                act: 'Swap the phones',
                done: () =>
                {
                    take('fakephone');
                    give('phone')
                }
            })]],
            ['Climb in through the back window after 9 PM', () => [go(SPOT.TZWIN, 'Climb in the back window of Theta Zeta after 9 PM. Stay quiet.',
            {
                press: 1,
                act: 'Climb in',
                when: [21, 4],
                stealth: 1,
                watch: ['sororities', 'auth'],
                spot: 'trouble',
                done: () =>
                {
                    give('phone');
                    rep('sororities', -5)
                }
            })]]
        ]),
        go(SPOT.ASR, 'Give Brett his phone',
        {
            press: 1,
            act: 'Hand over the phone',
            need: ['phone']
        }), C_('Phone Home', '', "On the walk back, the phone lights up in your hand. A group chat called LANTERN '19:\n\n\"Statute of limitations isn't up. Delete everything. — G.\"\n\nBrett snatches it away. \"You didn't see that.\"", null,
        {
            fx: () =>
            {
                take('phone');
                S.clue++
            }
        })
    ],
    fin: () => stand(5),
    reset: () =>
    {
        take('phone');
        take('fakephone')
    }
},
{
    id: 'football',
    ch: 2,
    main: 1,
    name: 'Gridiron Grudge',
    at: SPOT.GYM,
    when: [8, 21],
    steps: () => [C_('Gridiron Grudge', '', "Someone spray-painted ΑΣΡ = SOFT across the Rec Center wall. The football team is laughing about it by the door.", [
        ['Challenge them to flag football', () => [evt(SPOT.FIELD, 'Line up at the south end of the stadium field', 'football',
        {
            act: 'Line up',
            ok: () => rep('athletes', 10)
        })]],
        ['Slip a stink bomb into their locker room', () =>
        {
            useInv('stink', true);
            rep('athletes', -20);
            trouble(20);
            return [C_('Gridiron Grudge', '', "The locker room clears in eleven seconds. Practice is cancelled. Coach is furious, and nobody can prove a thing.")]
        }, () => invHas('stink') ? '' : 'Needs a stink bomb (Lucky Pawn, or the Rieveschl lab).'],
        ['Settle it with fists', () => [fight(SPOT.GYM, 'Fight the football players outside the Rec Center', [
            ['athletes', 3],
            ['athletes', 4],
            ['athletes', 4]
        ],
        {
            done: () => rep('athletes', -10)
        })]]
    ])],
    fin: () => stand(10)
},
{
    id: 'bb2',
    ch: 2,
    main: 1,
    bbm: 1,
    name: 'Big Brother',
    whoF: () => S.bb,
    steps: () => BBM[2][S.bb](),
    reset: () =>
    {
        take('envelope');
        S.bbMail = 0
    }
},
{
    id: 'lodge',
    ch: 3,
    main: 1,
    name: 'Alumni Weekend',
    at: SPOT.LAKEIN,
    when: [17, 23],
    steps: () => [go(SPOT.LODGE, 'Go to the alumni reception at the Lodge',
    {
        press: 1,
        act: 'Go inside'
    }), C_('Alumni Weekend', '', "Through a half-open study door, you hear Charles Ashby, Grant's father:\n\n\"The Reyes boy can barely read now. The family signed. If one of these pledges starts digging, we bury it the same way.\"\n\nGrant: \"Nobody's digging, Dad.\"", [
        ['Walk in and ask about Michael Reyes', () =>
        {
            stand(-10);
            rep('legacies', -10);
            S.clue++;
            S.confronted = 1
        }],
        ['Slip away before anyone sees you', () =>
        {
            S.clue++
        }]
    ])]
},
{
    id: 'archive',
    ch: 3,
    main: 1,
    name: 'Morgue Files',
    at: SPOT.LIB,
    when: [8, 23],
    pre: ['lodge'],
    steps: () => [go(SPOT.LIB, 'Search the Herald microfilm in the library basement',
    {
        press: 1,
        act: 'Load the microfilm'
    }), C_('Morgue Files', 'Harrowgate Herald, November 2, 2019', "PLEDGE CRITICALLY INJURED IN FALL AT LAKE; FRATERNITY CLEARED\n\nMichael Reyes, 18, was found at the bottom of the boathouse steps after midnight. Fourteen members of Alpha Sigma Rho said he slipped. No charges were filed.", null,
    {
        fx: () =>
        {
            give('clip');
            S.ev++;
            if (S.bb === 'owen')
            {
                S.ev++;
                toast('Owen finds the campus police report too. Evidence +2.')
            }
            else toast('Evidence +1.')
        }
    })]
},
{
    id: 'tape',
    ch: 3,
    main: 1,
    name: 'Dead Air',
    at: SPOT.UNION,
    pre: ['lodge'],
    steps: () => [C_('Dead Air', '', "The WHRG tape archive is in a locked closet behind the studio.", [
            ["Use your copy of the archive key", () => [go(SPOT.UNION, 'Let yourself into the WHRG archive',
            {
                press: 1,
                act: 'Unlock the archive'
            })], () => S.radioKey ? '' : 'You don\'t have a key.'],
            ['Ask Student Government for the key', () => [go(SPOT.UNION, 'Pick up the key from the Student Government office',
            {
                press: 1,
                act: 'Get the key'
            })], () => S.rep.studentgov >= 20 ? '' : 'Needs Student Gov rep 20.'],
            ['Sneak in through the loading dock after 9 PM', () => [go(SPOT.DOCK, 'Sneak into TUC through the loading dock after 9 PM',
            {
                press: 1,
                act: 'Slip inside',
                when: [21, 4],
                stealth: 1,
                watch: ['auth'],
                spot: 'trouble'
            })]]
        ]),
        C_('Dead Air', 'WHRG call-in tape, November 1, 2019', "A shaking voice, recorded at 2 AM:\n\n\"They made him carry the lantern down the boathouse steps blindfolded. He said he wanted to stop. Somebody pushed him. Everybody saw. Everybody.\"", null,
        {
            fx: () =>
            {
                give('tape');
                S.ev++;
                toast('Evidence +1.')
            }
        })
    ]
},
{
    id: 'boat',
    ch: 3,
    main: 1,
    name: 'The Boathouse',
    at: [64, 572 + LZ],
    when: [21, 4],
    pre: ['archive', 'tape'],
    steps: () => [go(SPOT.BOAT, 'Search the boathouse after dark. Old Guard watchmen are patrolling.',
        {
            press: 1,
            act: 'Search the boathouse',
            stealth: 1,
            watch: ['oldguard', 'legacies'],
            spot: 'fight',
            guards: [
                ['oldguard', 6, 56, 572 + LZ, 84, 572 + LZ]
            ]
        }), C_('The Boathouse', 'Lantern Walk logbook', "October 31, 2019. In Grant's handwriting:\n\n\"Reyes refused the walk. Corrected.\"\n\nEvery brother present signed the page.", null,
        {
            fx: () =>
            {
                give('log');
                S.ev++;
                toast('Evidence +1.')
            }
        }),
        C_('Ambush', '', "Flashlights. Three Old Guard alumni block the doorway, and behind them stands Reese Whitford.\n\n\"Sorry, Danny. My dad's on the trust too.\"", null,
        {
            fx: () =>
            {
                if (S.bb !== 'reese') S.ally = 1
            }
        }),
        fight([70, 571 + LZ], 'Fight your way out of the boathouse', [
            ['oldguard', 6, 'Old Guard'],
            ['oldguard', 6, 'Old Guard'],
            ['oldguard', 7, 'Old Guard'],
            ['brothers', 7, 'Reese Whitford']
        ],
        {
            ally: 'bb'
        }),
        C_('The Boathouse', '', "Reese runs for the Lodge. Whatever happens next, Grant knows what you have.", null,
        {
            fx: () =>
            {
                if (S.bb !== 'reese') toast(BBN[S.bb][0] + ' stood with you. You have an ally in the house.')
            }
        })
    ]
},
{
    id: 'lena',
    ch: 3,
    main: 1,
    name: 'Justice for Michael',
    who: 'lena',
    when: [8, 21],
    pre: ['lodge'],
    steps: () => [C_('Justice for Michael', 'Lena Reyes', "\"I'm Lena. Michael's my brother. He survived, mostly. My parents signed an NDA because it was the only way to pay for his rehab. I can't say a word. But you never signed anything.\"", [
        ['"I\'ll bring you what I find."', () =>
        {
            S.lena = 1;
            rep('activists', 20)
        }, undefined, undefined, 1],
        ['"I need to think about it."', () =>
        {}]
    ])]
},
{
    id: 'final',
    ch: 4,
    main: 1,
    name: 'The Lantern Walk',
    who: 'grant',
    when: [21, 4],
    steps: () => [C_('The Lantern Walk', '', "Midnight. Grant hands each pledge a lantern. Fourteen brothers walk you down Lake Road in silence. Marcus's lantern is shaking.", [
            ['Take the lantern', null]
        ]), go(SPOT.DOCKEND, 'Walk the lantern to the end of the dock',
        {
            press: 1,
            act: 'Step onto the dock',
            lantern: 1
        }),
        C_('The End of the Dock', 'Grant Ashby', "\"Every class since 1952 has stood right here. Set the lantern down, say the oath, and you're one of us. Forever.\"\n\nThe brothers wait. The lake is black and very still.", [
            ['Set the lantern down and take your letters', () => [fx(() => ending('legacy'))]],
            ['Hold up the logbook and tell the chapter the truth', () => [C_('The Truth', '', "You hold up the logbook and read the page aloud. Fourteen names. Some of the brothers on the dock were there.\n\nGrant's face goes white. \"Get it from him.\""), fight([70, 596 + LZ], 'Stand your ground on the dock', [
                ['brothers', 10, 'Grant Ashby'],
                ['oldguard', 7, 'Old Guard'],
                ['oldguard', 7, 'Old Guard']
            ],
            {
                ally: 'bb',
                done: () => ending('reform')
            })], () =>
            {
                const r = [];
                if (S.ev < 2) r.push('needs 2 evidence');
                if (!S.ally && S.standing < 40) r.push('needs an ally or house standing 40');
                return r.length ? 'Locked: ' + r.join(', ') + '.' : ''
            }],
            ['Run the evidence to Lena at the Herald', () => [C_('Run', '', "You drop the lantern and bolt down the dock. Behind you, Grant is yelling into his phone. Headlights swing onto Lake Road."), go(SPOT.HERALD, 'Get the evidence to Lena at the Harrowgate Herald',
            {
                press: 1,
                act: 'Hand over the evidence',
                chasers: [
                    ['oldguard', 7],
                    ['oldguard', 7],
                    ['oldguard', 6],
                    ['oldguard', 6]
                ],
                done: () => ending('burn')
            })], () =>
            {
                const r = [];
                if (S.ev < 3) r.push('needs 3 evidence');
                if (!S.lena && !S.deanDeal && S.rep.activists < 10) r.push('needs Lena\'s trust or the Dean\'s deal');
                return r.length ? 'Locked: ' + r.join(', ') + '.' : ''
            }]
        ])
    ]
}];
M.push(
{
    id: 'yearbook',
    ch: 2,
    side: 1,
    name: 'Side: Say Cheese',
    who: 'tess',
    pre: ['c1meet'],
    /* V461 offered once chapter 1 is over (it used to come up during Rush Week) */
    steps: () =>
    {
        const p = PHOTOS.find(x => x[0] === 'fount') || PHOTOS[0];
        return [
            C_('Say Cheese', 'Tess Okafor · Yearbook Editor', "\"Hey. You. You've got a face that says 'has free time.' I'm Tess, I run the yearbook, and my entire photo staff just quit to start a podcast.\"\n\nShe pushes a beat-up film camera into your hands. \"Every landmark on campus needs a shot before the book goes to print. I'll pay. Start with the fountain on Campus Green, it's the easy one.\"", [
                ['"Fine. One photo."', null]
            ],
            {
                fx: () =>
                {
                    S.uYearbook = 1
                }
            }),
            go([p[2], p[3]], 'Take a yearbook photo of ' + p[1] + ' (press E there)',
            {
                press: 1,
                act: 'Take the photo'
            }),
            C_('Say Cheese', '', "You line up the shot, count to three, and the shutter clicks. Somewhere behind you a tour guide is explaining the fountain's history to nobody.", [
                ['Take it back to Tess', null]
            ],
            {
                fx: () =>
                {
                    if (!S.photos[p[0]]) takePhoto(p)
                }
            }),
            go(npcSpot('tess'), 'Show Tess the photo outside the TUC',
            {
                press: 1,
                act: 'Show Tess the photo'
            }),
            C_('Say Cheese', 'Tess Okafor · Yearbook Editor', "\"Okay, that's actually good. Don't let it go to your head.\"\n\nShe flips open a notebook full of landmark names. \"There are " + PHOTOS.length + " shots I still need. Find them, press E, and I'll pay a bonus every ten. Your Planner has a Yearbook page now so you can keep track.\"", [
                ['"Deal."', null]
            ])
        ]
    },
    fin: () =>
    {
        money(15);
        rep('studentgov', 3);
        sfx('lvl');
        big('YEARBOOK UNLOCKED', 2000);
        toast('Tab › Yearbook tracks every photo spot. Look for 📷 landmarks around campus.', 4200)
    }
},
{
    id: 'keys',
    ch: 1,
    side: 1,
    name: 'Side: Lost Keys',
    who: 'gus',
    steps: () => [C_('Lost Keys', 'Gus Pappas · Groundskeeper', "\"Thirty-one years I've kept this campus, and today I lose the master key ring. I was fixing the west stadium bleachers this morning. Find 'em and I'll make it worth your while.\""), go(stadWest(), "Search under the west stands at Nippert Stadium for Gus's keys",
    {
        press: 1,
        act: 'Search under the bleachers'
    }), C_('Lost Keys', '', "Under the bleachers: a ring of forty-one keys, two gum wrappers, and a tarnished Alpha Sigma Rho pin. Someone scratched a date on the back: 10/31/19.", null,
    {
        fx: () =>
        {
            S.clue++
        }
    }), go(npcSpot('gus'), 'Bring the keys back to Gus on the quad',
    {
        press: 1,
        act: 'Hand over the keys'
    }), C_('Lost Keys', 'Gus Pappas · Groundskeeper', "\"You're a lifesaver, kid. Here's twenty. And this one's a spare for the TUC basement. If anybody asks, you didn't get it from me.\"")],
    fin: () =>
    {
        money(20);
        rep('studentgov', 5);
        S.radioKey = 1;
        big('SIDE QUEST COMPLETE', 1600);
        toast('Lost Keys: +$20 and a TUC basement key.')
    }
},
{
    id: 'tipjar',
    ch: 1,
    side: 1,
    name: 'Side: The Tip Jar',
    who: 'marisol',
    steps: () => [C_('The Tip Jar', "Marisol Vega · Waitress at Ruby's", "\"Some rich kid in a sailing jacket grabbed my tip jar off the counter and ran. Two weeks of tips. He's out behind the Rusty Anchor bragging about it right now.\""), fight([273, 552], 'Get the tip jar back from Chip Worthington behind the Rusty Anchor', [
        ['legacies', 2, 'Chip Worthington'],
        ['legacies', 1, "Chip's buddy"]
    ],
    {
        done: () => rep('legacies', -5)
    }), go(npcSpot('marisol'), "Return the tip jar to Marisol outside Ruby's",
    {
        press: 1,
        act: 'Give back the tip jar'
    }), C_('The Tip Jar', "Marisol Vega · Waitress at Ruby's", "\"Every last dollar. You're all right, college boy. Take a burger, and don't let Lou tell you otherwise.\"")],
    fin: () =>
    {
        money(10);
        rep('townies', 15);
        invAdd('burger');
        big('SIDE QUEST COMPLETE', 1600);
        toast('The Tip Jar: +$10, a burger, Townies +15.')
    }
},
{
    id: 'flyers',
    ch: 1,
    side: 1,
    name: 'Side: Get Out the Vote',
    who: 'priya',
    when: [8, 22],
    steps: () => [C_('Get Out the Vote', 'Priya Nair · Student Gov Treasurer', "\"The dining hall vote is Thursday and nobody knows. Can you post flyers at the Herald, the Rec Center and Ruby's Diner? I have four committee meetings today.\""), go(SPOT.HERALD, 'Post a flyer at the Harrowgate Herald (1 of 3)',
    {
        press: 1,
        act: 'Post a flyer'
    }), go(SPOT.GYM, 'Post a flyer at the Campus Rec Center (2 of 3)',
    {
        press: 1,
        act: 'Post a flyer'
    }), go(SPOT.DINER, "Post a flyer at Ruby's Diner (3 of 3)",
    {
        press: 1,
        act: 'Post a flyer'
    }), go(npcSpot('priya'), 'Report back to Priya on the quad',
    {
        press: 1,
        act: 'Report back'
    }), C_('Get Out the Vote', 'Priya Nair · Student Gov Treasurer', "\"All three? You might be the most useful person on this campus. Here are my econ notes. They're color-coded.\"")],
    fin: () =>
    {
        money(12);
        rep('studentgov', 15);
        S.studied = 1;
        big('SIDE QUEST COMPLETE', 1600);
        toast('Get Out the Vote: +$12, Student Gov +15, notes for your next class.')
    }
});
const CHT = {
    2: T.ch2,
    3: T.ch3,
    4: T.ch4
};
