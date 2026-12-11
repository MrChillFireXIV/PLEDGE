/* ================================================================ V519 CHARACTER CREATOR (a new save starts here; a chapter jump or an old save without one keeps Danny's original look)
   S.look holds everything: types and Skyrim-style sliders (-1..1) for the head, eyes, nose, mouth and ears, hair and facial hair, colours, starter clothes,
   tattoos, piercings and the voice pitch. Height and muscle are never here: they come from his level (pmBody).
   lookDerive turns sliders into the numbers the head sculpt reads (LKC, file 12); lookApply rebuilds Danny's body and palette; lookOpen is the creator screen.
   Testing: tools/lv eval "lookOpen()" opens it on the live test server; window.__nolook skips it on a new game. */
const LOOK0 = {
    v: 1,
    skin: 0xf1c9a5,
    hair: 0x4a3020,
    hs: 'short',
    fh: 0,
    iris: 0x4a2e1a,
    cl: 'tee',
    shirt: 0x7d1f2c,
    pants: 0x34486e,
    shoe: 0x2c3a5a,
    vp: 1,
    head:
    {
        t: 'oval',
        w: 0,
        h: 0,
        jaw: 0,
        chinL: 0,
        chin: 0,
        cheek: 0,
        brow: 0
    },
    eye:
    {
        t: 'almond',
        sz: 0,
        wd: 0,
        ht: 0,
        y: 0,
        sp: 0,
        tilt: 0,
        bh: 0
    },
    nose:
    {
        t: 'straight',
        sz: 0,
        wd: 0,
        len: 0,
        br: 0,
        tip: 0,
        y: 0
    },
    lips:
    {
        t: 'average',
        wd: 0,
        up: 0,
        lo: 0,
        y: 0
    },
    ear:
    {
        t: 'average',
        sz: 0,
        out: 0,
        y: 0,
        pt: 0
    },
    tat:
    {
        la: 0,
        ra: 0,
        ua: 0
    },
    pier:
    {
        ear: 0,
        nose: 0,
        brow: 0,
        lip: 0,
        metal: 'silver'
    }
};
const LKPRE = {
    head: [
        ['oval', 'Oval',
        {}],
        ['round', 'Round',
        {
            w: .5,
            h: -.4,
            jaw: .3,
            chinL: -.4
        }],
        ['square', 'Square',
        {
            jaw: .9,
            chin: .5,
            w: .2
        }],
        ['long', 'Long',
        {
            h: .7,
            chinL: .5,
            w: -.3
        }],
        ['heart', 'Heart',
        {
            jaw: -.7,
            chinL: .2,
            cheek: .5,
            w: .2
        }],
        ['diamond', 'Diamond',
        {
            cheek: .9,
            jaw: -.4,
            brow: .3
        }],
        ['triangle', 'Triangle',
        {
            jaw: .8,
            chinL: -.2,
            w: .1,
            cheek: -.4
        }],
        ['oblong', 'Oblong',
        {
            h: 1,
            w: -.5
        }],
        ['broad', 'Broad',
        {
            w: .9,
            jaw: .5
        }],
        ['narrow', 'Narrow',
        {
            w: -.85,
            cheek: -.2
        }],
        ['pear', 'Pear',
        {
            jaw: 1,
            w: -.2,
            brow: -.3,
            chinL: -.2
        }],
        ['chiseled', 'Chiseled',
        {
            jaw: .6,
            chin: .9,
            cheek: .6,
            brow: .6
        }]
    ],
    eye: [
        ['almond', 'Almond',
        {}],
        ['round', 'Round',
        {
            sz: .1,
            wd: -.15,
            ht: .6
        }],
        ['narrow', 'Narrow',
        {
            wd: .25,
            ht: -.55
        }],
        ['upturned', 'Upturned',
        {
            tilt: .7,
            ht: -.1
        }],
        ['downturned', 'Downturned',
        {
            tilt: -.6
        }],
        ['hooded', 'Hooded',
        {
            ht: -.35,
            bh: -.6
        }],
        ['wide', 'Wide-set',
        {
            sp: .7
        }],
        ['close', 'Close-set',
        {
            sp: -.6
        }],
        ['big', 'Big',
        {
            sz: .8
        }],
        ['small', 'Small',
        {
            sz: -.6
        }],
        ['deep', 'Deep-set',
        {
            bh: -.45,
            sz: -.2,
            ht: -.2
        }],
        ['cat', 'Cat',
        {
            tilt: .9,
            wd: .4,
            ht: -.4
        }],
        ['sleepy', 'Sleepy',
        {
            ht: -.75
        }],
        ['alert', 'Alert',
        {
            ht: .8,
            sz: .2
        }],
        ['high', 'High',
        {
            y: .7
        }],
        ['droopy', 'Droopy',
        {
            tilt: -.9,
            ht: -.3
        }]
    ],
    nose: [
        ['straight', 'Straight',
        {}],
        ['button', 'Button',
        {
            sz: -.3,
            len: -.35,
            tip: .6,
            br: -.4
        }],
        ['roman', 'Roman',
        {
            br: .9,
            len: .3,
            tip: -.2
        }],
        ['wide', 'Wide',
        {
            wd: .75,
            tip: .2
        }],
        ['narrow', 'Narrow',
        {
            wd: -.55,
            br: .3
        }],
        ['upturned', 'Upturned',
        {
            len: -.25,
            tip: .45,
            y: .25
        }],
        ['large', 'Large',
        {
            sz: .6,
            br: .3
        }],
        ['snub', 'Snub',
        {
            len: -.6,
            tip: .3,
            br: -.6
        }],
        ['hooked', 'Hooked',
        {
            br: .9,
            tip: -.6,
            len: .4
        }],
        ['flat', 'Flat',
        {
            br: -.9,
            wd: .6
        }],
        ['pointed', 'Pointed',
        {
            tip: -.5,
            wd: -.4,
            len: .3
        }],
        ['bulbous', 'Bulbous',
        {
            tip: 1,
            wd: .3
        }],
        ['thin', 'Thin',
        {
            wd: -.9,
            sz: -.1
        }],
        ['broad', 'Broad',
        {
            wd: 1,
            sz: .3
        }]
    ],
    lips: [
        ['average', 'Average',
        {}],
        ['thin', 'Thin',
        {
            up: -.65,
            lo: -.6
        }],
        ['full', 'Full',
        {
            up: .7,
            lo: .75
        }],
        ['wide', 'Wide',
        {
            wd: .6
        }],
        ['small', 'Small',
        {
            wd: -.5,
            up: .2
        }],
        ['pouty', 'Pouty',
        {
            lo: .9,
            up: .3
        }],
        ['heart', 'Heart',
        {
            up: .85,
            lo: .2,
            wd: -.15
        }],
        ['bow', 'Bow',
        {
            up: .9,
            lo: .3,
            wd: -.3
        }],
        ['broad', 'Broad',
        {
            wd: 1
        }],
        ['tiny', 'Tiny',
        {
            wd: -.8,
            up: -.2,
            lo: -.2
        }],
        ['plumplo', 'Plump lower',
        {
            lo: 1,
            up: -.2
        }],
        ['plumpup', 'Plump upper',
        {
            up: 1,
            lo: -.2
        }],
        ['low', 'Low',
        {
            y: -.8
        }],
        ['high', 'High',
        {
            y: .7
        }]
    ],
    ear: [
        ['average', 'Average',
        {}],
        ['small', 'Small',
        {
            sz: -.55
        }],
        ['large', 'Large',
        {
            sz: .6
        }],
        ['out', 'Sticking out',
        {
            out: .85
        }],
        ['flat', 'Flat',
        {
            out: -.7
        }],
        ['pointed', 'Pointed',
        {
            pt: .9,
            sz: .1
        }],
        ['low', 'Low',
        {
            y: -.7
        }],
        ['tall', 'Tall',
        {
            sz: .3,
            y: .4
        }],
        ['tiny', 'Tiny',
        {
            sz: -.9
        }],
        ['wing', 'Wingnut',
        {
            out: 1,
            sz: .5
        }],
        ['high', 'High',
        {
            y: .7
        }],
        ['elf', 'Elf',
        {
            pt: 1,
            sz: .4,
            out: .3
        }],
        ['tucked', 'Tucked',
        {
            out: -1,
            sz: -.3
        }],
        ['round', 'Round',
        {
            sz: .2,
            out: .2
        }]
    ]
};
const LKSL = {
    head: [
        ['w', 'Width'],
        ['h', 'Length'],
        ['jaw', 'Jaw width'],
        ['chinL', 'Chin length'],
        ['chin', 'Chin depth'],
        ['cheek', 'Cheekbones'],
        ['brow', 'Brow ridge']
    ],
    eye: [
        ['sz', 'Size'],
        ['wd', 'Width'],
        ['ht', 'Openness'],
        ['y', 'Height'],
        ['sp', 'Spacing'],
        ['tilt', 'Tilt'],
        ['bh', 'Brow height']
    ],
    nose: [
        ['sz', 'Size'],
        ['wd', 'Width'],
        ['len', 'Length'],
        ['br', 'Bridge'],
        ['tip', 'Tip'],
        ['y', 'Height']
    ],
    lips: [
        ['wd', 'Width'],
        ['up', 'Upper lip'],
        ['lo', 'Lower lip'],
        ['y', 'Height']
    ],
    ear: [
        ['sz', 'Size'],
        ['out', 'Stick out'],
        ['y', 'Height'],
        ['pt', 'Point']
    ]
};
const LKHAIR = [
    ['bald', 'Bald'],
    ['buzz', 'Buzz cut'],
    ['short', 'Short'],
    ['swept', 'Swept'],
    ['fade', 'Fade'],
    ['spiky', 'Spiky'],
    ['mohawk', 'Mohawk'],
    ['curly', 'Curly'],
    ['afro', 'Afro'],
    ['long', 'Long'],
    ['pony', 'Ponytail'],
    ['bun', 'Man bun'],
    ['crew', 'Crew cut'],
    ['undercut', 'Undercut'],
    ['sidepart', 'Side part'],
    ['quiff', 'Quiff'],
    ['messy', 'Messy'],
    ['curtains', 'Curtains'],
    ['shaggy', 'Shaggy'],
    ['dreads', 'Dreads'],
    ['cornrows', 'Cornrows'],
    ['topknot', 'Top knot'],
    ['hightop', 'High top'],
    ['receding', 'Receding']
];
const LKFH = [
    [0, 'Clean'],
    ['stubble', 'Stubble'],
    ['stache', 'Mustache'],
    ['goatee', 'Goatee'],
    ['beard', 'Beard'],
    ['shortbeard', 'Short beard'],
    ['chinstrap', 'Chinstrap'],
    ['soul', 'Soul patch'],
    ['handlebar', 'Handlebar'],
    ['chops', 'Mutton chops']
];
const LKSKIN = [0xfbe3d0, 0xf6d7bf, 0xf3cfb0, 0xf1c9a5, 0xeabd94, 0xe6b48c, 0xdfab80, 0xd9a374, 0xcf9768, 0xc68b5c, 0xb87e50, 0xa9714a, 0x9a6640, 0x8d5a38, 0x7d4f31, 0x6e4329, 0x613b24, 0x55321e, 0x4a2c1b, 0x3f2516];
const LKHC = [0x0d0b0a, 0x15110e, 0x221810, 0x2b1d14, 0x3a2618, 0x4a3020, 0x5a3a24, 0x6a4428, 0x7a4e2c, 0x8a5a2e, 0x9c6a36, 0xb07a3e, 0xc4904c, 0xd6b06a, 0xe0c48a, 0xe8d3a0, 0x6e2a18, 0x8a2a1c, 0xa8441e, 0x6c6c70, 0x9a9a9c, 0xd8d8d4, 0x2f5fbf, 0x2f8a4a, 0xd04a8a, 0x6a3aa8, 0x2aa8a8, 0xd8d82a];
const LKIRIS = [
    [0x4a2e1a, 'Brown'],
    [0x2e1d12, 'Dark brown'],
    [0x6b4a2a, 'Hazel'],
    [0x7a6a3a, 'Amber'],
    [0x4f7a4a, 'Green'],
    [0x3f6a8a, 'Blue'],
    [0x5d7f9c, 'Grey blue'],
    [0x707478, 'Grey'],
    [0x1e140c, 'Almost black'],
    [0x8a5a2e, 'Light brown'],
    [0x6e7a3a, 'Olive'],
    [0x3a7a5a, 'Emerald'],
    [0x2e4f8a, 'Deep blue'],
    [0x8aaccc, 'Ice blue'],
    [0x9a8a6a, 'Grey green'],
    [0x6a5a8a, 'Violet']
];
const LKCL = [
    ['tee', 'T-shirt'],
    ['tank', 'Tank top'],
    ['hoodie', 'Hoodie'],
    ['flannel', 'Flannel'],
    ['polo', 'Polo'],
    ['longsleeve', 'Long sleeve'],
    ['raglan', 'Raglan tee'],
    ['baseball', 'Baseball tee']
];
const LKSHIRT = [0x7d1f2c, 0xf2f0ea, 0x2a2a2e, 0x3d4f6e, 0x6b7a5a, 0x8a8f96, 0xb3412e, 0x2f6a8f, 0xd9b45a, 0x5a3f6e, 0x1f2c52, 0xc7b9a0, 0x4a6a3a, 0x8a3a5a, 0xd87a3a, 0x3a8a8a, 0xa82a2a, 0x2a4a2a, 0xb8b06a, 0x6a4a3a];
const LKPANTS = [
    [0x34486e, 'Jeans'],
    [0x232c40, 'Dark jeans'],
    [0x8fa4c4, 'Light jeans'],
    [0xb39a72, 'Khaki'],
    [0x1e1e22, 'Black'],
    [0x6e7278, 'Grey sweats'],
    [0x55603f, 'Olive'],
    [0x101216, 'Washed black'],
    [0x5a6a8a, 'Faded jeans'],
    [0x8a6a4a, 'Brown cords'],
    [0x3a3e46, 'Charcoal'],
    [0x2a3a2a, 'Dark green'],
    [0xc8bfa8, 'Stone'],
    [0x6a2a2a, 'Maroon sweats']
];
const LKSHOE = [
    [0x2c3a5a, 'Navy'],
    [0xeae8e2, 'White'],
    [0x23242a, 'Black'],
    [0x8a2a2a, 'Red'],
    [0x5a3a26, 'Brown'],
    [0x3a6a3a, 'Green'],
    [0x8a8a90, 'Grey'],
    [0xd8b04a, 'Yellow'],
    [0x3a6aa8, 'Blue'],
    [0xe8d8b8, 'Cream']
];
const LKTAT = [
        [0, 'None'],
        ['band', 'Band'],
        ['tribal', 'Tribal'],
        ['stars', 'Stars'],
        ['script', 'Script'],
        ['chain', 'Chain'],
        ['waves', 'Waves'],
        ['dots', 'Dots'],
        ['diamonds', 'Diamonds'],
        ['bars', 'Barcode']
    ],
    LKUA = [
        [0, 'None'],
        ['band', 'Band'],
        ['tribal', 'Tribal'],
        ['stars', 'Stars'],
        ['script', 'Script'],
        ['chain', 'Chain'],
        ['waves', 'Waves'],
        ['diamonds', 'Diamonds']
    ];
const LKPIER = {
    ear: [
        [0, 'None'],
        ['studs', 'Studs'],
        ['hoops', 'Hoops'],
        ['one', 'One stud'],
        ['gauges', 'Gauges'],
        ['industrial', 'Industrial'],
        ['cuff', 'Cuffs'],
        ['stack', 'Stacked studs']
    ],
    nose: [
        [0, 'None'],
        ['stud', 'Stud'],
        ['ring', 'Septum ring'],
        ['nring', 'Nostril ring'],
        ['bridge', 'Bridge'],
        ['double', 'Double stud']
    ],
    brow: [
        [0, 'None'],
        ['bar', 'Bar'],
        ['bring', 'Ring'],
        ['double', 'Two bars']
    ],
    lip: [
        [0, 'None'],
        ['ring', 'Ring'],
        ['labret', 'Stud'],
        ['snake', 'Snake bites'],
        ['medusa', 'Medusa'],
        ['spider', 'Spider bites']
    ]
};
const LKMETAL = {
    silver: 0xc9ccd2,
    gold: 0xd4b25a,
    black: 0x2a2a2e,
    copper: 0xc07a4a,
    rose: 0xd8a090,
    gun: 0x5a5e66
};
let LOOKA = null,
    LKD = {},
    LKU = null,
    LKSTU = null;

function lookClone(L)
{
    return JSON.parse(JSON.stringify(L || LOOK0))
}

function lookKey(L)
{
    const s = JSON.stringify([L.head, L.eye, L.nose, L.lips, L.ear, L.tat, L.pier.ear, L.pier.nose, L.pier.brow, L.pier.lip]);
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return 'L' + h.toString(36)
}
/* sliders -> sculpt numbers (cached per look key) */
function lookDerive(L)
{
    const k = lookKey(L);
    if (LKD[k]) return LKD[k];
    const H = L.head,
        E = L.eye,
        N = L.nose,
        M = L.lips,
        A = L.ear,
        F = [],
        es = (1 + .25 * E.sz);
    for (const s of [-1, 1])
    {
        F.push(
        {
            c: [s * EYEX, EYEY],
            r: [.27, .15],
            d: [s * E.sp * .06, E.y * .06],
            s: [es * (1 + .22 * E.wd), es * (1 + .35 * E.ht)],
            t: s * E.tilt * .22
        });
        F.push(
        {
            c: [s * .37, .31],
            r: [.3, .09],
            d: [s * E.sp * .06, E.y * .06 + E.bh * .045],
            s: [1, 1],
            t: s * E.tilt * .08
        })
    }
    const ns = 1 + .3 * N.sz;
    F.push(
    {
        c: [0, -.2],
        r: [.17, .2],
        d: [0, N.y * .05],
        s: [ns, ns * (1 + .3 * N.len)],
        t: 0
    });
    F.push(
    {
        c: [0, -.46],
        r: [.33, .13],
        d: [0, M.y * .05],
        s: [1 + .25 * M.wd, 1 + .2 * (M.up + M.lo) / 2],
        t: 0
    });
    const D = {
        F,
        hw: 1 + .06 * H.w,
        hh: 1 + .06 * H.h,
        jaw: H.jaw,
        chinL: H.chinL,
        chin: 1 + .8 * H.chin,
        cheek: 1 + 1.2 * H.cheek,
        brow: 1 + 1.2 * H.brow,
        nb: 1 + .7 * N.br,
        nw: 1 + .35 * N.wd,
        ntip: N.tip,
        lu: 1 + .8 * M.up,
        ll: 1 + .8 * M.lo,
        eyeR: Math.max(es * (1 + .22 * E.wd), es * (1 + .35 * E.ht)),
        ear:
        {
            s: 1 + .35 * A.sz,
            t: 1 + .08 * A.sz,
            o: A.out * .35,
            y: A.y * .08,
            p: Math.max(0, A.pt)
        },
        tat: L.tat,
        pier: L.pier
    };
    const n = Object.keys(LKD);
    if (n.length > 90) delete LKD[n[0]];
    return LKD[k] = D
}
/* V521 NPC faces: NPCFN fixed builds from the creator's own shape presets and sliders (seeded, so a face is the same every load).
   pickStyle gives everyone one (o.fl, part of the style key); with the 48-style cap that keeps the number of different bodies bounded. */
const NPCFN = 24,
    NPCF = {};

function npcFace(i, fem)
{
    const k = (fem ? 'f' : 'm') + i;
    if (NPCF[k]) return NPCF[k];
    const R = mulberry(9001 + i * 131 + (fem ? 7 : 0)),
        pk = a => a[Math.floor(R() * a.length)],
        L = {
            head:
            {},
            eye:
            {},
            nose:
            {},
            lips:
            {},
            ear:
            {},
            tat:
            {
                la: 0,
                ra: 0,
                ua: 0
            },
            pier:
            {
                ear: fem && R() < .6 ? pk(['studs', 'studs', 'hoops', 'stack']) : !fem && R() < .12 ? 'one' : 0,
                nose: fem && R() < .1 ? 'stud' : 0,
                brow: 0,
                lip: 0,
                metal: 'silver'
            }
        };
    const FEMP = {
        head: ['oval', 'round', 'heart', 'long', 'diamond', 'narrow', 'oval'],
        eye: ['almond', 'round', 'cat', 'upturned', 'almond', 'wide', 'downturned', 'hooded'],
        nose: ['button', 'straight', 'narrow', 'upturned', 'snub', 'thin', 'straight'],
        lips: ['full', 'bow', 'heart', 'pouty', 'plumpup', 'average', 'plumplo', 'full'],
        ear: ['small', 'average', 'tucked', 'round', 'tiny', 'average']
    };
    for (const sec of ['head', 'eye', 'nose', 'lips', 'ear'])
    {
        const p = fem ? LKPRE[sec].find(x => x[0] === pk(FEMP[sec])) || LKPRE[sec][0] : pk(LKPRE[sec]);
        L[sec].t = p[0];
        for (const [k2] of LKSL[sec])
        {
            let v = (p[2][k2] || 0) * .8 + (R() * 2 - 1) * .32;
            if (fem && sec === 'head' && (k2 === 'jaw' || k2 === 'brow' || k2 === 'chin')) v = Math.min(v, .2);
            if (fem && sec === 'eye' && (k2 === 'sz' || k2 === 'ht')) v = Math.min(v, .15);
            L[sec][k2] = Math.round(clamp(v, -1, 1) * 100) / 100
        }
    }
    return NPCF[k] = L
}
/* ---------------- tattoos and piercings (called from buildBody while LKC is set) */
function lookShell(G, ringAt, y0, y1, ac, mask, wf, off)
{
    const ny = Math.max(4, Math.ceil((y1 - y0) / .0025)),
        seg = 120,
        pos = [],
        ix = [],
        ok = [],
        e = 2.1;
    for (let j = 0; j <= ny; j++)
    {
        const y = y0 + (y1 - y0) * j / ny,
            r = ringAt(y);
        for (let k = 0; k < seg; k++)
        {
            const a = k / seg * TAU,
                c = Math.cos(a),
                sn = Math.sin(a),
                sx = Math.sign(c) * Math.pow(Math.abs(c), 2 / e),
                sz = Math.sign(sn) * Math.pow(Math.abs(sn), 2 / e);
            pos.push(r.cx + sx * (r.rx + off), y, r.cz + sz * ((sn > 0 ? r.rf : r.rb) + off));
            let d = a - ac;
            while (d > PI) d -= TAU;
            while (d < -PI) d += TAU;
            ok.push([(y - y0) / (y1 - y0), d])
        }
    }
    for (let j = 0; j < ny; j++)
        for (let k = 0; k < seg; k++)
        {
            const a = j * seg + k,
                a1 = j * seg + (k + 1) % seg,
                b = a + seg,
                b1 = a1 + seg;
            for (const t of [
                    [a, b, a1],
                    [a1, b, b1]
                ])
            {
                const m = [0, 0];
                for (const v of t)
                {
                    m[0] += ok[v][0] / 3;
                    m[1] += ok[v][1] / 3
                }
                if (mask(m[0], m[1])) ix.push(...t)
            }
        }
    if (!ix.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    gAdd(G, g, PS.dark, wf, () => 1)
}

function lookStar(u, v, R)
{
    const r = Math.hypot(u, v),
        th = Math.atan2(v, u) - PI / 2;
    return r < R * (.42 + .58 * Math.pow(Math.abs(Math.cos(2.5 * th)), 3))
}

function lookTatMask(k, arc)
{
    if (k === 'band') return (t, a) => (t > .38 && t < .54) || (t > .6 && t < .65);
    if (k === 'tribal') return (t, a) =>
    {
        const A = Math.abs(a);
        if (A > 1.5) return false;
        const i = Math.round(a / .36),
            x = Math.abs(a - i * .36) / .18,
            up = (i & 1) ? .3 : .22,
            dn = (i & 1) ? .12 : .2;
        return (t > .42 && t < .54) || (t >= .54 && t < .54 + up * (1 - x)) || (t <= .42 && t > .42 - dn * (1 - x))
    };
    if (k === 'stars') return (t, a) => [
        [0, .32, .024],
        [.62, .68, .018],
        [-.55, .62, .015],
        [.15, .85, .012]
    ].some(([ac, tc, R]) => lookStar((a - ac) * arc, (t - tc) * .16, R));
    if (k === 'script') return (t, a) =>
    {
        const row = Math.floor(t * 2.4),
            f = t * 2.4 - row;
        return row < 2 && Math.abs(a) < 1.2 - row * .25 && f > .3 && f < .7 && (Math.sin(a * 13 + row * 2.1) > -.25 || Math.abs(f - .5) < .07) && Math.sin(a * 3.1 + row * 1.7) > -.8
    };
    if (k === 'chain') return (t, a) =>
    {
        const u = a * arc / .022,
            i = Math.round(u),
            f = u - i,
            v = (t - .5) * .16 / .011;
        const e = Math.hypot(f / (i % 2 ? .62 : .6), v / (i % 2 ? .55 : .9));
        return Math.abs(t - .5) < .2 && e > .62 && e < 1
    };
    if (k === 'waves') return (t, a) => [.35, .55, .75].some(c => Math.abs(t - c - .06 * Math.sin(a * 6)) < .035);
    if (k === 'dots') return (t, a) =>
    {
        const u = a * arc / .018,
            v = t * .16 / .018,
            iu = Math.round(u),
            iv = Math.round(v + (iu % 2 ? .5 : 0)) - (iu % 2 ? .5 : 0);
        return Math.abs(a) < 1.4 && Math.hypot(u - iu, v - iv) < .28
    };
    if (k === 'diamonds') return (t, a) =>
    {
        const u = a * arc / .026,
            i = Math.round(u);
        return Math.abs(a) < 1.5 && Math.abs(u - i) / .5 + Math.abs(t - .5) / .17 < 1 && Math.abs(u - i) / .5 + Math.abs(t - .5) / .17 > .45
    };
    if (k === 'bars') return (t, a) => Math.abs(a) < .75 && t > .3 && t < .7 && Math.sin(a * 31 + Math.sin(a * 7) * 3) > .1;
    if (k === 'star') return (t, a) => lookStar(a * arc, (t - .5) * .1, .022);
    return null
}

function lookTatArm(G, AR, s, aw)
{
    const R0 = AR.slice().sort((a, b) => a.y - b.y);
    const ringOf = R => y =>
    {
        let i = 0;
        while (i < R.length - 2 && R[i + 1].y < y) i++;
        const a = R[i],
            b = R[i + 1],
            f = clamp((y - a.y) / (b.y - a.y), 0, 1),
            L = (p) => a[p] + (b[p] - a[p]) * f;
        return {
            cx: L('cx'),
            cz: L('cz'),
            rx: L('rx'),
            rf: L('rf'),
            rb: L('rb')
        }
    };
    /* upper arm (right): shows with a tank top or shirtless */
    const u = s > 0 && LKC.tat.ua,
        mu = u && lookTatMask(u, .085);
    if (mu) lookShell(G, ringOf(R0.filter(r => r.y > 1.2 && r.y < 1.5)), 1.29, 1.43, PI / 2.6, mu, aw, .0016);
    const k = s < 0 ? LKC.tat.la : LKC.tat.ra,
        m = k && lookTatMask(k, .055);
    if (!m) return;
    const R = R0.filter(r => r.y > .97 && r.y < 1.2);
    lookShell(G, ringOf(R), 1.0, 1.16, s > 0 ? PI / 4 : 3 * PI / 4, m, aw, .0016)
}

function lookFaceMetal(G, fem, fv, HW, MU)
{
    const L = LKC,
        P_ = L.pier,
        ball = (p, r) =>
        {
            const g = new THREE.SphereGeometry(r, 10, 8);
            at(g, ...p);
            gAdd(G, g, PS.metal, HW, () => 1)
        },
        ring = (p, r, ry, rx) =>
        {
            const g = new THREE.TorusGeometry(r * 1.2, .0028, 6, 18);
            if (rx) g.rotateX(rx);
            if (ry) g.rotateY(ry);
            at(g, ...p);
            gAdd(G, g, PS.metal, HW, () => 1)
        };
    const sp = (cx, cy, off) =>
    {
        const a = lookFwd(cx, cy);
        return surfP(a[0], a[1], Math.sqrt(Math.max(0, 1 - a[0] * a[0] - a[1] * a[1])), fem, fv, off, [cx, cy])
    };
    if (P_.nose === "stud") ball(sp(-.1, -.245, .002), .0075);
    if (P_.nose === "ring")
    {
        const p = sp(0, -.3, .002);
        ring([p[0], p[1] - .011, p[2] + .004], .0105, 0, 0)
    }
    if (P_.brow === 'bar' || P_.brow === 'double')
    {
        ball(sp(.5, .37, .003), .0065);
        ball(sp(.52, .27, .003), .0065)
    }
    if (P_.brow === 'double')
    {
        ball(sp(.4, .39, .003), .0065);
        ball(sp(.42, .29, .003), .0065)
    }
    if (P_.brow === 'bring') ring(sp(.53, .33, .0), .0105, PI / 2, 0);
    if (P_.nose === 'nring') ring(sp(-.11, -.255, -.002), .0095, PI / 2.4, 0);
    if (P_.nose === 'bridge')
    {
        ball(sp(-.07, .12, .004), .0065);
        ball(sp(.07, .12, .004), .0065)
    }
    if (P_.nose === 'double')
    {
        ball(sp(-.1, -.245, .002), .0068);
        ball(sp(-.12, -.21, .002), .006)
    }
    if (P_.lip === 'snake')
        for (const s of [-1, 1]) ring(sp(s * .16, -.53, -.006), .0095, PI / 2, 0);
    if (P_.lip === 'medusa') ball(sp(0, -.33, .003), .0068);
    if (P_.lip === 'spider')
    {
        ring(sp(.2, -.53, -.006), .0085, PI / 2, 0);
        ring(sp(.26, -.52, -.006), .0085, PI / 2, 0)
    }
    if (P_.lip === 'ring')
    {
        const p = sp(.12, -.53, -.006);
        ring(p, .0105, PI / 2, 0)
    }
    if (P_.lip === 'labret') ball(sp(0, -.64, .002), .0072);
}

function lookEarMetal(G, s, ex, EA, HW)
{
    const k = LKC.pier.ear;
    if (!k || (k === 'one' && s > 0)) return;
    const p = [ex[0] + s * (.012 + EA.o * .02), ex[1] - .04 * EA.s * EA.t, ex[2] + .006],
        up = [ex[0] + s * (.014 + EA.o * .02), ex[1] + .035 * EA.s * EA.t, ex[2] - .002],
        b = (q, r) =>
        {
            const g = new THREE.SphereGeometry(r, 10, 8);
            at(g, ...q);
            gAdd(G, g, PS.metal, HW, () => 1)
        };
    if (k === 'gauges')
    {
        const g = new THREE.TorusGeometry(.009, .0045, 8, 16);
        g.rotateY(PI / 2);
        at(g, p[0] + s * .004, p[1] - .004, p[2]);
        gAdd(G, g, PS.dark, HW, () => 1);
        return
    }
    if (k === 'industrial')
    {
        b(up, .006);
        b([up[0] - s * .002, up[1] - .012, up[2] - .022], .006);
        const t = new THREE.CylinderGeometry(.0018, .0018, .03, 6);
        t.rotateX(PI / 2.6);
        at(t, up[0], up[1] - .006, up[2] - .011);
        gAdd(G, t, PS.metal, HW, () => 1);
        return
    }
    if (k === 'cuff')
    {
        const g = new THREE.TorusGeometry(.011, .0028, 6, 16);
        g.rotateY(PI / 2);
        at(g, up[0] + s * .002, up[1] + .004, up[2] - .01);
        gAdd(G, g, PS.metal, HW, () => 1);
        return
    }
    if (k === 'stack')
    {
        b([p[0] + s * .006, p[1], p[2] + .004], .0062);
        b([p[0] + s * .007, p[1] + .016, p[2] + .003], .0055);
        b([p[0] + s * .008, p[1] + .031, p[2] + .001], .005);
        return
    }
    if (k === 'hoops')
    {
        const g = new THREE.TorusGeometry(.014, .0028, 6, 18);
        g.rotateY(PI / 2);
        at(g, p[0] + s * .003, p[1] - .01, p[2]);
        gAdd(G, g, PS.metal, HW, () => 1)
    }
    else
    {
        const g = new THREE.SphereGeometry(.0075, 10, 8);
        at(g, p[0] + s * .006, p[1], p[2] + .004);
        gAdd(G, g, PS.metal, HW, () => 1)
    }
}
/* a separate copy of Danny with his look (the truck passenger in the intro) */
function lookPerson()
{
    const o = {
        shadow: 1,
        shirt: 0x7d1f2c,
        sleeve: 0x7d1f2c,
        pants: 0x34486e,
        skin: 0xf1c9a5,
        hair: 0x4a3020,
        pin: 1
    };
    if (S && S.look)
    {
        lookSet(o, S.look);
        o.look = S.look
    }
    const m = mkPerson(o);
    if (m.CS) m.CS.forEach(c => c.visible = false);
    if (S && S.look && m.P && m.P.pal)
    {
        const mc = new THREE.Color(LKMETAL[S.look.pier.metal] || LKMETAL.silver);
        m.P.pal[PS.metal].set(mc.r, mc.g, mc.b, .25)
    }
    return m
}
/* ---------------- put a look on Danny */
function lookSet(o, L)
{
    const ct = L.shirt === 0xf2f0ea || L.shirt === 0xc7b9a0 ? 0x2a2a2e : 0xf2f0ea;
    Object.assign(o,
    {
        hs2: L.hs,
        fh: L.fh || 0,
        iris: L.iris,
        skin: L.skin,
        hair: L.hair,
        cl2:
        {
            longsleeve: 'flannel',
            baseball: 'flannel',
            raglan: 'tee'
        } [L.cl] || L.cl,
        shirt: L.shirt,
        sleeve: L.cl === 'raglan' || L.cl === 'baseball' ? ct : L.shirt,
        pants: L.pants,
        plaid: L.cl === 'flannel' ? 1 : 0,
        shoe: L.shoe,
        sole: L.shoe === 0x23242a ? 0xeceae4 : 0xf2f0ea,
        sacc: L.shoe === 0xeae8e2 ? L.shirt : 0xeae8e2,
        fv: 1
    })
}

function lookPal(o, L)
{
    const pal = PM && PM.P && PM.P.pal;
    if (!pal) return;
    const np = palFor(o);
    const bak = PM.userData.palBak;
    for (let i = 0; i < np.length; i++)
    {
        if (!np[i] || !pal[i]) continue;
        const b = bak && bak.find(e => e[0] === i);
        if (b) b[1].copy(np[i]);
        else pal[i].copy(np[i])
    }
    const mc = new THREE.Color(LKMETAL[L.pier.metal] || LKMETAL.silver);
    pal[PS.metal].set(mc.r, mc.g, mc.b, .25)
}

function lookApply(L, geo = true)
{
    if (!PM || !PM.P || !PM.P._o) return;
    const o = PM.P._o,
        look = L || LOOK0;
    LOOKA = L || null;
    lookSet(o, look);
    if (L) o.look = L;
    else delete o.look;
    if (geo)
    {
        const keep = new Set();
        try
        {
            pmBody(true)
        }
        catch (e)
        {
            console.warn('look body', e)
        }
        for (const g of [PM.P.geoHair, PM.P.geoHat, PM.P.torso && PM.P.torso.geometry, PM.P.lo && PM.P.lo.geometry])
            if (g) keep.add(g);
        const cur = L ? lookKey(L) : null;
        for (const k in BODYG)
        {
            const m = k.match(/\|(L[0-9a-z]+)$/);
            if (m && m[1] !== cur && !keep.has(BODYG[k]))
            {
                try
                {
                    BODYG[k].dispose()
                }
                catch (e)
                {}
                delete BODYG[k]
            }
        }
    }
    lookPal(o, look)
}
/* every frame: a loaded save, a new game or a chapter jump brings its own look (or none: the original Danny) */
function lookSync()
{
    if (!PM || !S || mode === 'look') return;
    const L = S.look || null;
    if (L !== LOOKA) lookApply(L)
}
/* ---------------- the creator screen */
const LKTABS = [
    ['head', 'Head'],
    ['eye', 'Eyes'],
    ['nose', 'Nose'],
    ['lips', 'Mouth'],
    ['ear', 'Ears'],
    ['hair', 'Hair'],
    ['cl', 'Clothes'],
    ['ink', 'Ink & piercings'],
    ['voice', 'Voice']
];

function lookStudio(on)
{
    if (on)
    {
        let g = LKSTU;
        if (!g)
        {
            g = new THREE.Group();
            const c = document.createElement('canvas');
            c.width = 4;
            c.height = 256;
            const q = c.getContext('2d'),
                gr = q.createLinearGradient(0, 0, 0, 256);
            gr.addColorStop(0, '#0d1322');
            gr.addColorStop(.55, '#24314f');
            gr.addColorStop(1, '#3a4566');
            q.fillStyle = gr;
            q.fillRect(0, 0, 4, 256);
            const t = new THREE.CanvasTexture(c),
                wall = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 9, 48, 1, true), new THREE.MeshBasicMaterial(
                {
                    map: t,
                    side: THREE.BackSide,
                    fog: false
                }));
            wall.position.y = 4.2;
            g.add(wall);
            const fl = new THREE.Mesh(new THREE.CircleGeometry(7, 48), SM(
            {
                color: 0x2c3550,
                roughness: .9
            }));
            fl.rotation.x = -PI / 2;
            fl.receiveShadow = true;
            g.add(fl);
            const ring = new THREE.Mesh(new THREE.RingGeometry(.62, .66, 48), new THREE.MeshBasicMaterial(
            {
                color: 0xe2b64c,
                transparent: true,
                opacity: .55,
                fog: false
            }));
            ring.rotation.x = -PI / 2;
            ring.position.y = .01;
            g.add(ring);
            for (const m of g.children) m.userData.noMerge = 1;
            LKSTU = g
        }
        g.position.set(LKU.at[0], LKU.at[1], LKU.at[2]);
        sc.add(g);
        g.visible = true
    }
    else if (LKSTU) sc.remove(LKSTU)
}

function lookCam(dt)
{
    if (!LKU) return;
    const W = innerWidth,
        Hh = innerHeight,
        side = W >= 760,
        pw = side ? Math.min(460, W * .46) : 0,
        ph = side ? 0 : Hh * .52,
        face = LKU.face,
        ty = (face ? 1.7 : 1.02) * PHS,
        d = (face ? 1.2 : 2.8) * (side ? 1 : 1.25) * LKU.zoom;
    LKU.rot += (LKU.rotT - LKU.rot) * Math.min(1, dt * 10);
    PM.rotation.y = LKU.rot;
    PM.position.set(LKU.at[0], LKU.at[1], LKU.at[2]);
    try
    {
        animP(PM, 0, TT, '')
    }
    catch (e)
    {}
    const asp = W / Hh,
        vh = d * Math.tan(cam.fov * PI / 360),
        hw = vh * asp,
        ox = side ? (.5 - ((W - pw) / 2) / W) * 2 * hw : 0,
        oy = side ? 0 : -(.5 - ((Hh - ph) / 2) / Hh) * 2 * vh;
    LKU.cy += (ty - LKU.cy) * Math.min(1, dt * 6);
    LKU.cd += (d - LKU.cd) * Math.min(1, dt * 6);
    const k = LKU.cd / d,
        ox2 = ox * k,
        oy2 = oy * k;
    cam.position.set(LKU.at[0] + ox2, LKU.at[1] + LKU.cy + oy2 + (face ? .02 : .25), LKU.at[2] + LKU.cd);
    cam.lookAt(LKU.at[0] + ox2, LKU.at[1] + LKU.cy + oy2, LKU.at[2])
}
/* V520 inside the intro: right after the camera flies through the PLEDGE pennant (white flash) the creator fades in; when he's done the shot comes out of the cloud over Greek Row */
function lookIntro()
{
    if (!S || !S.lookNew) return Promise.resolve();
    S.lookNew = 0;
    return new Promise(res =>
    {
        const wh = TC.wh,
            sk = $('cineskip');
        if (sk) sk.hidden = true;
        document.body.classList.remove('cine');
        lookOpen(() =>
        {
            if (wh)
            {
                wh.style.transition = 'none';
                wh.style.opacity = 1
            }
            if (sk) sk.hidden = false;
            document.body.classList.add('cine');
            res()
        });
        if (wh)
        {
            wh.style.transition = 'opacity .7s';
            requestAnimationFrame(() =>
            {
                wh.style.opacity = 0
            });
            setTimeout(() =>
            {
                wh.style.opacity = 0
            }, 40)
        }
    })
}

function lookOpen(done)
{
    if (!PM) return;
    const old = $('lookui');
    if (old) old.remove();
    const L = lookClone(S && S.look);
    if (S) S.look = L;
    LKU = {
        L,
        done,
        vis: PM.visible,
        hud: $('hud').hidden,
        touch: $('touch').hidden,
        rot: .35,
        rotT: .35,
        zoom: 1,
        face: 0,
        cy: 1,
        cd: 3.3,
        tab: 'head',
        mode0: mode,
        px: P.x,
        pz: P.z,
        py: P.y,
        hat: !!(PM.P.prop && PM.P.prop.visible),
        at: [P.x, (P.y || 0) + 160, P.z],
        t: 0
    };
    mode = 'look';
    try
    {
        setHat(0)
    }
    catch (e)
    {}
    lookApply(L);
    try
    {
        $('fps').style.visibility = 'hidden'
    }
    catch (e)
    {}
    lookStudio(1);
    P.x = LKU.at[0];
    P.z = LKU.at[2];
    PM.visible = true;
    $('hud').hidden = true;
    $('touch').hidden = true;
    const el = document.createElement('div');
    el.id = 'lookui';
    el.innerHTML = `<div class="lkpanel" role="dialog" aria-label="Create your character"><div class="lkhd"><b>Create Danny</b><span>Height and muscle come later, as he levels up.</span></div><div class="lktabs" role="tablist">${LKTABS.map(([k,n])=>`<button type="button" role="tab" data-t="${k}">${n}</button>`).join('')}</div><div class="lkbody"></div>
    <div class="lkft"><button type="button" class="lkb" data-a="rnd">Randomize</button><button type="button" class="lkb" data-a="reset">Reset</button><button type="button" class="lkb lkok" data-a="done">Start college</button></div></div>
    <div class="lkview"><button type="button" data-v="body">Body</button><button type="button" data-v="face">Face</button><button type="button" data-v="hat">Try the hat</button><span>Drag to turn him · scroll to zoom</span></div>`;
    document.body.appendChild(el);
    LKU.el = el;
    const kd = e =>
    {
        if (e.code !== 'F12') e.stopPropagation()
    };
    addEventListener('keydown', kd, true);
    addEventListener('keyup', kd, true);
    LKU.kd = kd;
    el.querySelectorAll('.lktabs button').forEach(b => b.onclick = () => lookTab(b.dataset.t));
    el.querySelector('[data-a=rnd]').onclick = () =>
    {
        lookRandom(LKU.L);
        lookTab(LKU.tab);
        lookDirty(1)
    };
    el.querySelector('[data-a=reset]').onclick = () =>
    {
        const n = lookClone(LOOK0);
        for (const k in n) LKU.L[k] = n[k];
        lookTab(LKU.tab);
        lookDirty(1)
    };
    el.querySelector('[data-a=done]').onclick = () => lookClose();
    el.querySelectorAll('.lkview button').forEach(b => b.onclick = () =>
    {
        const v = b.dataset.v;
        if (v === 'hat')
        {
            LKU.hat = !LKU.hat;
            try
            {
                setHat(LKU.hat)
            }
            catch (e)
            {}
            b.classList.toggle('on', LKU.hat)
        }
        else
        {
            LKU.face = v === 'face' ? 1 : 0;
            LKU.zoom = 1;
            lookViewBtns()
        }
    });
    let drag = null;
    const cv = R.domElement;
    LKU.pd = e =>
    {
        if (e.target !== cv) return;
        drag = [e.clientX, LKU.rotT];
    };
    LKU.pm = e =>
    {
        if (drag) LKU.rotT = drag[1] + (e.clientX - drag[0]) * .012
    };
    LKU.pu = () =>
    {
        drag = null
    };
    LKU.wh = e =>
    {
        if (e.target !== cv) return;
        LKU.zoom = clamp(LKU.zoom * (e.deltaY > 0 ? 1.1 : .9), .55, 1.6)
    };
    addEventListener('pointerdown', LKU.pd);
    addEventListener('pointermove', LKU.pm);
    addEventListener('pointerup', LKU.pu);
    addEventListener('wheel', LKU.wh,
    {
        passive: true
    });
    lookTab('head')
}

function lookViewBtns()
{
    if (!LKU) return;
    LKU.el.querySelectorAll('.lkview button').forEach(b =>
    {
        const v = b.dataset.v;
        if (v !== 'hat') b.classList.toggle('on', (v === 'face') === !!LKU.face)
    })
}

function lookClose()
{
    if (!LKU) return;
    const d = LKU.done;
    removeEventListener('keydown', LKU.kd, true);
    removeEventListener('keyup', LKU.kd, true);
    removeEventListener('pointerdown', LKU.pd);
    removeEventListener('pointermove', LKU.pm);
    removeEventListener('pointerup', LKU.pu);
    removeEventListener('wheel', LKU.wh);
    if (LKU.tm)
    {
        clearTimeout(LKU.tm);
        LKU.tm = 0
    }
    lookApply(LKU.L);
    lookStudio(0);
    LKU.el.remove();
    try
    {
        setHat(0)
    }
    catch (e)
    {}
    P.x = LKU.px;
    P.z = LKU.pz;
    P.y = LKU.py;
    PM.position.set(P.x, P.y || 0, P.z);
    PM.rotation.y = P.face || 0;
    const m0 = LKU.mode0,
        inCine = m0 === 'cine';
    mode = inCine ? 'cine' : 'play';
    PM.visible = inCine ? LKU.vis : true;
    $('hud').hidden = inCine ? LKU.hud : false;
    try
    {
        $('fps').style.visibility = ''
    }
    catch (e)
    {}
    if (matchMedia('(pointer:coarse)').matches) $('touch').hidden = inCine ? LKU.touch : false;
    if (S) S.look = LKU.L;
    LOOKA = LKU.L;
    LKU = null;
    sfx('lvl');
    if (!inCine) try
    {
        saveGame()
    }
    catch (e)
    {}
    if (d) d()
}
/* changes: colours and voice repaint at once, shape changes rebuild the body after a short pause (so a slider drag stays smooth) */
function lookDirty(geo)
{
    if (!LKU) return;
    const o = PM.P._o;
    lookSet(o, LKU.L);
    lookPal(o, LKU.L);
    if (!geo) return;
    if (LKU.tm) clearTimeout(LKU.tm);
    LKU.tm = setTimeout(() =>
    {
        LKU && (LKU.tm = 0, lookApply(LKU.L))
    }, 110)
}

function lookRandom(L)
{
    const pk = a => a[Math.floor(rnd() * a.length)],
        r = (m = .6) => Math.round((rnd() * 2 - 1) * m * 100) / 100;
    for (const sec of ['head', 'eye', 'nose', 'lips', 'ear'])
    {
        const p = pk(LKPRE[sec]);
        L[sec].t = p[0];
        for (const [k] of LKSL[sec]) L[sec][k] = clamp((p[2][k] || 0) + r(.35), -1, 1)
    }
    L.skin = pk(LKSKIN);
    L.hs = pk(LKHAIR)[0];
    L.hair = rnd() < .85 ? pk(LKHC.slice(0, 9)) : pk(LKHC);
    L.fh = pk(LKFH)[0];
    L.iris = pk(LKIRIS)[0];
    L.cl = pk(LKCL)[0];
    L.shirt = pk(LKSHIRT);
    L.pants = pk(LKPANTS)[0];
    L.shoe = pk(LKSHOE)[0];
    L.vp = Math.round((.85 + rnd() * .3) * 100) / 100;
    L.tat = {
        la: rnd() < .25 ? pk(LKTAT.slice(1))[0] : 0,
        ra: rnd() < .2 ? pk(LKTAT.slice(1))[0] : 0,
        ua: rnd() < .15 ? pk(LKUA.slice(1))[0] : 0
    };
    L.pier = {
        ear: rnd() < .3 ? pk(LKPIER.ear.slice(1))[0] : 0,
        nose: rnd() < .12 ? pk(LKPIER.nose.slice(1))[0] : 0,
        brow: rnd() < .08 ? 'bar' : 0,
        lip: rnd() < .08 ? pk(LKPIER.lip.slice(1))[0] : 0,
        metal: pk(['silver', 'silver', 'gold', 'black'])
    }
}
const lkHex = c => '#' + c.toString(16).padStart(6, '0');

function lookTab(t)
{
    if (!LKU) return;
    LKU.tab = t;
    const L = LKU.L,
        el = LKU.el,
        body = el.querySelector('.lkbody');
    el.querySelectorAll('.lktabs button').forEach(b =>
    {
        const on = b.dataset.t === t;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on)
    });
    const keep = LKU.tab0 === t ? body.scrollTop : 0;
    LKU.tab0 = t;
    if (!keep)
    {
        LKU.face = ['head', 'eye', 'nose', 'lips', 'ear', 'hair'].includes(t) ? 1 : 0;
        LKU.zoom = 1;
        lookViewBtns()
    }
    const chips = (title, list, cur, attr, ik) => `<div class="lkgrp"><div class="lklbl">${title}</div><div class="lkchips${ik?' lkic':''}">${list.map(([v,n,p])=>`<button type="button" class="lkchip${String(v)===String(cur)?' on':''}" data-${attr}="${v}" title="${n}">${ik?lkIcon(ik,v,p,L):''}<span>${n}</span></button>`).join('')}</div></div>`;
    const sw = (title, list, cur, attr) => `<div class="lkgrp"><div class="lklbl">${title}</div><div class="lksw">${list.map(c=>{const v=Array.isArray(c)?c[0]:c,n=Array.isArray(c)?c[1]:lkHex(v);return`<button type="button" class="lkdot${v===cur?' on':''}" data-${attr}="${v}" style="--c:${lkHex(v)}" title="${n}" aria-label="${n}"></button>`}).join('')}</div></div>`;
    const sl = sec => `<div class="lkgrp"><div class="lklbl">Fine tune</div>${LKSL[sec].map(([k,n])=>`<label class="lksl"><span>${n}</span><input type="range" min="-100" max="100" step="1" value="${Math.round(L[sec][k]*100)}" data-sec="${sec}" data-k="${k}"><output>${Math.round(L[sec][k]*50+50)}</output></label>`).join('')}</div>`;
    let h = '';
    if (t === 'head') h = chips('Head shape', LKPRE.head, L.head.t, 'pre', 'head') + sl('head') + sw('Skin tone', LKSKIN, L.skin, 'skin');
    else if (t === 'eye') h = chips('Eye shape', LKPRE.eye, L.eye.t, 'pre', 'eye') + sw('Eye colour', LKIRIS, L.iris, 'iris') + sl('eye');
    else if (t === 'nose' || t === 'lips' || t === 'ear') h = chips(t === 'nose' ? 'Nose type' : t === 'lips' ? 'Lips' : 'Ears', LKPRE[t], L[t].t, 'pre', t) + sl(t);
    else if (t === 'hair') h = chips('Hairstyle', LKHAIR, L.hs, 'hs', 'hs') + sw('Hair colour', LKHC, L.hair, 'hair') + chips('Facial hair', LKFH, L.fh, 'fh', 'fh');
    else if (t === 'cl') h = chips('Top', LKCL, L.cl, 'cl', 'cl') + sw('Top colour', LKSHIRT, L.shirt, 'shirt') + sw('Pants', LKPANTS, L.pants, 'pants') + sw('Sneakers', LKSHOE, L.shoe, 'shoe') + '<p class="lknote">Thrift-store basics. The house will hand him letters soon enough.</p>';
    else if (t === 'ink') h = chips('Left forearm', LKTAT, L.tat.la, 'la', 'tat') + chips('Right forearm', LKTAT, L.tat.ra, 'ra', 'tat') + chips('Right upper arm', LKUA, L.tat.ua, 'ua', 'tat') + chips('Ears', LKPIER.ear, L.pier.ear, 'pear') + chips('Nose', LKPIER.nose, L.pier.nose, 'pnose') + chips('Eyebrow', LKPIER.brow, L.pier.brow, 'pbrow') + chips('Lip', LKPIER.lip, L.pier.lip, 'plip') + chips('Metal', [
        ['silver', 'Silver'],
        ['gold', 'Gold'],
        ['black', 'Black'],
        ['copper', 'Copper'],
        ['rose', 'Rose gold'],
        ['gun', 'Gunmetal']
    ], L.pier.metal, 'metal');
    else if (t === 'voice') h = `<div class="lkgrp"><div class="lklbl">Voice pitch</div><label class="lksl"><span>Deep · High</span><input type="range" min="75" max="135" step="1" value="${Math.round(L.vp*100)}" data-vp="1"><output>${Math.round(L.vp*100)}%</output></label><button type="button" class="lkb" data-a="hear">Hear him</button><p class="lknote">This is the mumble you hear when Danny talks.</p></div>`;
    body.innerHTML = h;
    body.scrollTop = keep;
    const re = () => lookTab(t),
        on = (sel, f) => body.querySelectorAll(sel).forEach(b => b.onclick = () =>
        {
            f(b);
            re()
        });
    const sec = t;
    on('[data-pre]', b =>
    {
        const p = LKPRE[sec].find(x => x[0] === b.dataset.pre);
        L[sec].t = p[0];
        for (const [k] of LKSL[sec]) L[sec][k] = p[2][k] || 0;
        lookDirty(1)
    });
    const num = (a, f, geo) => on('[data-' + a + ']', b =>
    {
        f(+b.dataset[a]);
        lookDirty(geo)
    });
    num('skin', v => L.skin = v);
    num('iris', v => L.iris = v);
    num('hair', v => L.hair = v);
    num('shirt', v => L.shirt = v);
    num('pants', v => L.pants = v);
    num('shoe', v => L.shoe = v);
    const str = (a, f) => on('[data-' + a + ']', b =>
    {
        const v = b.dataset[a];
        f(v === '0' ? 0 : v);
        lookDirty(1)
    });
    str('hs', v => L.hs = v);
    str('fh', v => L.fh = v);
    str('cl', v => L.cl = v);
    str('la', v => L.tat.la = v);
    str('ra', v => L.tat.ra = v);
    str('ua', v => L.tat.ua = v);
    str('pear', v => L.pier.ear = v);
    str('pnose', v => L.pier.nose = v);
    str('pbrow', v => L.pier.brow = v);
    str('plip', v => L.pier.lip = v);
    on('[data-metal]', b =>
    {
        L.pier.metal = b.dataset.metal;
        lookDirty(0)
    });
    body.querySelectorAll('input[data-sec]').forEach(i => i.oninput = () =>
    {
        const v = +i.value / 100;
        L[i.dataset.sec][i.dataset.k] = v;
        i.nextElementSibling.textContent = Math.round(v * 50 + 50);
        lookDirty(1)
    });
    const vp = body.querySelector('[data-vp]');
    if (vp)
    {
        const hear = () =>
        {
            try
            {
                audioInit()
            }
            catch (e)
            {}
            try
            {
                babble(DANNY, '"Hey. I\'m Danny. Is this the Alpha Sigma Rho house?"', 0, .06)
            }
            catch (e)
            {}
        };
        vp.oninput = () =>
        {
            L.vp = +vp.value / 100;
            vp.nextElementSibling.textContent = vp.value + '%'
        };
        vp.onchange = hear;
        body.querySelector('[data-a=hear]').onclick = hear
    }
}
/* ---------------- V520 picture tiles (Mii style): every shape option is drawn from its own numbers as a small SVG, in Danny's current skin / hair / shirt colours */
const LKI_INK = '#26221c';

function lkSvg(inner)
{
    return `<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">${inner}</svg>`
}

function lkHeadPath(p, cx = 32, cy = 31, R = 17)
{
    const w = p.w || 0,
        h = p.h || 0,
        jaw = p.jaw || 0,
        chinL = p.chinL || 0,
        cheek = p.cheek || 0,
        pts = [];
    for (let i = 0; i < 72; i++)
    {
        const a = i / 72 * TAU,
            sx = Math.sin(a),
            cy0 = -Math.cos(a);
        let x = sx,
            y = cy0;
        if (y > 0)
        {
            const e = 2 + 1.6 * Math.max(0, jaw) + .6 * Math.max(0, p.chin || 0),
                c = Math.abs(Math.cos(a)),
                s = Math.abs(Math.sin(a));
            const k = 1 / Math.pow(Math.pow(c, e) + Math.pow(s, e), 1 / e);
            x = sx * k;
            y = cy0 * k;
            x *= 1 - (.3 - .2 * jaw) * Math.pow(y, 1.8);
            y *= 1 + .18 * chinL * y * y
        }
        x *= 1 + .1 * cheek * Math.exp(-Math.pow((y - .05) / .3, 2));
        pts.push([cx + x * R * .86 * (1 + .12 * w), cy + y * R * 1.08 * (1 + .1 * h)])
    }
    return 'M' + pts.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'
}

function lkFaceBits(cy = 29)
{
    return `<circle cx="25.5" cy="${cy}" r="1.6" fill="${LKI_INK}" opacity=".55"/><circle cx="38.5" cy="${cy}" r="1.6" fill="${LKI_INK}" opacity=".55"/><path d="M27 ${cy+10} Q32 ${cy+12} 37 ${cy+10}" stroke="${LKI_INK}" stroke-width="1.4" fill="none" opacity=".5" stroke-linecap="round"/>`
}

function lkEye(cx, cy, p, s)
{
    const k = 1 + .25 * (p.sz || 0),
        W = 11.5 * k * (1 + .22 * (p.wd || 0)),
        H = 6.2 * k * (1 + .38 * (p.ht || 0)),
        t = s * (p.tilt || 0) * 14;
    return `<g transform="translate(${cx} ${cy}) rotate(${-t})"><path d="M${-W/2} 0 Q${-W*.1} ${-H*1.15} ${W/2} ${-H*.12} Q${W*.1} ${H*.85} ${-W/2} 0Z" fill="#fff" stroke="${LKI_INK}" stroke-width="1.5"/><circle cx="${W*.04}" cy="${-H*.1}" r="${Math.min(W,H)*.42}" fill="var(--iris)"/><circle cx="${W*.04}" cy="${-H*.1}" r="${Math.min(W,H)*.18}" fill="${LKI_INK}"/></g>`
}

function lkIcon(kind, v, p0, L)
{
    const p = {};
    for (const k in p0 ||
        {}) p[k] = typeof p0[k] === 'number' ? clamp(p0[k] * 1.6, -1.3, 1.3) : p0[k]; /* drawn a bit stronger than the real change, so the tiles read at a glance */
    const sk = lkHex(L.skin),
        hc = lkHex(L.hair),
        face = (d = '') => `<path d="${lkHeadPath(L.head)}" fill="${sk}" stroke="${LKI_INK}" stroke-width="2"/>${d}`;
    if (kind === 'head') return lkSvg(`<path d="${lkHeadPath(p,32,32,23)}" fill="${sk}" stroke="${LKI_INK}" stroke-width="2.4"/>` + lkFaceBits(30));
    if (kind === 'eye')
    {
        const sp = (p.sp || 0) * 3.5,
            y = 34 - (p.y || 0) * 3,
            bh = y - 11 + (p.bh || 0) * -3.5;
        return lkSvg(`<rect x="1" y="12" width="62" height="42" rx="20" fill="${sk}"/>` + [-1, 1].map(s => `<path d="M${32+s*(8+sp)} ${bh+1} Q${32+s*(15+sp)} ${bh-2} ${32+s*(23+sp)} ${bh+1+(p.tilt||0)*-1.5}" stroke="${hc}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` + lkEye(32 + s * (15 + sp), y, p, s)).join(''))
    }
    if (kind === 'nose')
    {
        const s = 1 + .3 * (p.sz || 0),
            L_ = 1 + .3 * (p.len || 0),
            tx = 27 + 11 * s,
            ty = 14 + 20 * s * L_ - (p.tip || 0) * 3 + -(p.y || 0) * 3,
            br = (p.br || 0),
            w = 3 + 2.4 * (p.wd || 0) + 2 * (p.tip > 0 ? p.tip : 0);
        return lkSvg(`<path d="M14 2 L14 62 L22 62 Q24 ${ty+14} 26 ${ty+9} L${27} ${ty+5} Q${tx-w} ${ty+5} ${tx} ${ty} Q${tx+1+w*.3} ${ty-4} ${tx-2} ${ty-7} Q${27+6*s+br*5} ${(14+ty)/2-br*2} 25 10 Q22 4 22 2Z" fill="${sk}" stroke="${LKI_INK}" stroke-width="2" stroke-linejoin="round"/><circle cx="17" cy="9" r="1.6" fill="${LKI_INK}" opacity=".5"/>`)
    }
    if (kind === 'lips')
    {
        const W = 24 * (1 + .25 * (p.wd || 0)),
            u = 3.6 * (1 + .85 * (p.up || 0)),
            l = 4.6 * (1 + .85 * (p.lo || 0)),
            y = 33 - (p.y || 0) * 3;
        return lkSvg(`<rect x="4" y="10" width="56" height="44" rx="20" fill="${sk}"/><path d="M${32-W/2} ${y} C${32-W/3} ${y-u*.9} ${32-3} ${y-u*1.15} 32 ${y-u*.55} C${32+3} ${y-u*1.15} ${32+W/3} ${y-u*.9} ${32+W/2} ${y} Z" fill="#b8575a" stroke="${LKI_INK}" stroke-width="1.4"/><path d="M${32-W/2} ${y} C${32-W/4} ${y+l*1.35} ${32+W/4} ${y+l*1.35} ${32+W/2} ${y}Z" fill="#c96a6c" stroke="${LKI_INK}" stroke-width="1.4"/><path d="M${32-W/2} ${y} Q32 ${y+1} ${32+W/2} ${y}" stroke="${LKI_INK}" stroke-width="1.4" fill="none"/>`)
    }
    if (kind === 'ear')
    {
        const s = 1 + .35 * (p.sz || 0),
            o = (p.out || 0) * 22,
            y = 34 - (p.y || 0) * 5,
            pt = Math.max(0, p.pt || 0),
            H = 11 * s,
            W = 6 * s;
        return lkSvg(`<path d="M6 4 Q30 2 34 18 Q38 34 32 50 Q26 62 6 62Z" fill="${sk}" stroke="${LKI_INK}" stroke-width="2"/><g transform="translate(35 ${y}) rotate(${o})"><path d="M0 ${-H*.7} Q${W*1.3} ${-H*(1+pt*.9)} ${W*1.25} ${-H*.1-pt*H*.6} Q${W*1.1} ${H*.75} ${W*.3} ${H} Q${-W*.2} ${H*.5} 0 ${H*.2}Z" fill="${sk}" stroke="${LKI_INK}" stroke-width="2" stroke-linejoin="round"/><path d="M${W*.45} ${-H*.35} Q${W*.95} ${-H*.3} ${W*.7} ${H*.35}" stroke="${LKI_INK}" stroke-width="1.3" fill="none" opacity=".55"/></g>`)
    }
    if (kind === 'hs')
    {
        const back = {
            afro: `<circle cx="32" cy="25" r="24" fill="${hc}"/>`,
            long: `<path d="M12 22 Q10 50 14 60 L50 60 Q54 50 52 22Z" fill="${hc}"/>`,
            pony: `<path d="M46 20 Q60 26 56 50 Q52 40 46 34Z" fill="${hc}"/>`,
            bun: `<circle cx="32" cy="8" r="7" fill="${hc}"/>`,
            topknot: `<circle cx="32" cy="6" r="6" fill="${hc}"/>`,
            hightop: `<rect x="15" y="1" width="34" height="24" rx="5" fill="${hc}"/>`,
            shaggy: `<path d="M13 22 Q11 40 15 46 L49 46 Q53 40 51 22Z" fill="${hc}"/>`,
            dreads: [14, 19, 24, 40, 45, 50].map(x => `<path d="M${x} 22 L${x+(x<32?-2:2)} 58" stroke="${hc}" stroke-width="4.5" stroke-linecap="round"/>`).join('')
        } [v] || '';
        const cap = `M14 27 Q14 9 32 9 Q50 9 50 27 Q44 17 32 17 Q20 17 14 27Z`,
            top = {
                bald: '',
                buzz: `<path d="M15 25 Q15 11 32 11 Q49 11 49 25 Q44 19 32 19 Q20 19 15 25Z" fill="${hc}" opacity=".55"/>`,
                short: `<path d="${cap}" fill="${hc}"/><path d="M20 18 L24 23 L27 18 L31 23 L34 18 L38 23 L41 18 Z" fill="${hc}"/>`,
                swept: `<path d="${cap}" fill="${hc}"/><path d="M16 22 Q30 10 50 21 Q36 18 24 26Z" fill="${hc}"/>`,
                fade: `<path d="M17 20 Q18 9 32 9 Q46 9 47 20 Q40 16 32 16 Q24 16 17 20Z" fill="${hc}"/><path d="M14 27 Q14 21 17 19 L17 24Z M50 27 Q50 21 47 19 L47 24Z" fill="${hc}" opacity=".45"/>`,
                spiky: `<path d="M14 27 L13 14 L19 18 L20 6 L26 14 L32 3 L37 13 L44 6 L45 17 L51 14 L50 27 Q44 17 32 17 Q20 17 14 27Z" fill="${hc}"/>`,
                mohawk: `<path d="M15 25 Q15 11 32 11 Q49 11 49 25 Q44 19 32 19 Q20 19 15 25Z" fill="${hc}" opacity=".4"/><path d="M27 18 L26 1 Q32 -2 38 1 L37 18Z" fill="${hc}"/>`,
                curly: [
                    [17, 20],
                    [22, 13],
                    [29, 10],
                    [36, 10],
                    [43, 13],
                    [48, 20],
                    [26, 17],
                    [38, 17]
                ].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${hc}" stroke="${LKI_INK}" stroke-opacity=".25"/>`).join(''),
                afro: '',
                long: `<path d="${cap}" fill="${hc}"/><path d="M14 27 L13 46 L18 46 L19 26Z M50 27 L51 46 L46 46 L45 26Z" fill="${hc}"/>`,
                pony: `<path d="${cap}" fill="${hc}"/>`,
                bun: `<path d="${cap}" fill="${hc}"/>`,
                crew: `<path d="M16 23 Q16 10 32 10 Q48 10 48 23 Q43 17 32 17 Q21 17 16 23Z" fill="${hc}"/><path d="M14 27 Q14 21 16 20 L16 25Z M50 27 Q50 21 48 20 L48 25Z" fill="${hc}" opacity=".45"/>`,
                undercut: `<path d="M17 19 Q18 6 34 6 Q50 7 49 20 Q40 12 30 16 Q22 17 17 19Z" fill="${hc}"/><path d="M14 27 Q14 21 17 19 L17 25Z M50 27 Q50 21 48 20 L48 25Z" fill="${hc}" opacity=".4"/>`,
                sidepart: `<path d="${cap}" fill="${hc}"/><path d="M38 10 Q22 11 15 24 Q24 15 39 15Z" fill="${hc}"/><path d="M38 10 L37 16" stroke="${LKI_INK}" stroke-width="1" opacity=".4"/>`,
                quiff: `<path d="${cap}" fill="${hc}"/><path d="M18 20 Q16 2 34 2 Q46 3 44 12 Q36 8 30 14 Q24 17 18 20Z" fill="${hc}"/>`,
                messy: `<path d="M14 27 L12 17 L17 19 L16 9 L23 14 L25 5 L30 12 L35 4 L38 12 L45 7 L44 15 L52 15 L50 27 Q44 17 32 17 Q20 17 14 27Z" fill="${hc}"/>`,
                curtains: `<path d="${cap}" fill="${hc}"/><path d="M31 10 Q22 14 18 28 L22 28 Q24 19 31 15Z M33 10 Q42 14 46 28 L42 28 Q40 19 33 15Z" fill="${hc}"/>`,
                shaggy: `<path d="M13 30 L13 16 Q18 8 32 8 Q46 8 51 16 L51 30 L47 22 L44 27 L40 19 L35 25 L32 18 L28 25 L24 19 L20 27 L17 22Z" fill="${hc}"/>`,
                dreads: `<path d="${cap}" fill="${hc}"/>`,
                cornrows: `<path d="M15 25 Q15 11 32 11 Q49 11 49 25 Q44 19 32 19 Q20 19 15 25Z" fill="${hc}" opacity=".35"/>` + [20, 26, 32, 38, 44].map(x => `<path d="M${x} 21 Q${x+(x-32)*.15} 12 ${32+(x-32)*.6} 9" stroke="${hc}" stroke-width="3" stroke-dasharray="2.4 1.2" fill="none"/>`).join(''),
                topknot: `<path d="M15 25 Q15 11 32 11 Q49 11 49 25 Q44 19 32 19 Q20 19 15 25Z" fill="${hc}" opacity=".45"/><path d="M22 16 Q32 8 42 16 Q32 12 22 16Z" fill="${hc}"/><rect x="28" y="10" width="8" height="3" fill="${LKI_INK}"/>`,
                hightop: `<path d="M15 27 Q15 20 17 20 L47 20 Q49 20 49 27 Q44 21 32 21 Q20 21 15 27Z" fill="${hc}"/>`,
                receding: `<path d="M14 30 Q12 16 20 12 Q20 20 24 22 Q18 22 14 30Z M50 30 Q52 16 44 12 Q44 20 40 22 Q46 22 50 30Z" fill="${hc}"/><path d="M24 10 Q32 8 40 10 Q32 13 24 10Z" fill="${hc}" opacity=".6"/>`
            } [v] || '';
        return lkSvg(back + `<path d="${lkHeadPath(LOOK0.head,32,34,16)}" fill="${sk}" stroke="${LKI_INK}" stroke-width="2"/>` + lkFaceBits(32) + top)
    }
    if (kind === 'fh')
    {
        const m = {
            stubble: [...Array(26)].map((_, i) => `<circle cx="${20+((i*37)%25)}" cy="${40+((i*11)%10)+(Math.abs(((i*37)%25)-12)<5?3:0)}" r=".9" fill="${hc}"/>`).join(''),
            stache: `<path d="M24 41 Q32 36 40 41 Q36 43 32 41 Q28 43 24 41Z" fill="${hc}"/>`,
            goatee: `<path d="M25 41 Q32 37 39 41 Q35 42 32 41 Q29 42 25 41Z M28 46 Q32 45 36 46 L35 53 Q32 56 29 53Z" fill="${hc}"/>`,
            beard: `<path d="M15 33 Q16 52 32 57 Q48 52 49 33 Q46 44 40 44 Q32 40 24 44 Q18 44 15 33Z M25 41 Q32 37 39 41 Q32 41 25 41Z" fill="${hc}"/>`,
            shortbeard: `<path d="M16 35 Q17 50 32 53 Q47 50 48 35 Q45 44 40 44 Q32 40 24 44 Q19 44 16 35Z M25 41 Q32 38 39 41 Q32 41 25 41Z" fill="${hc}" opacity=".8"/>`,
            chinstrap: `<path d="M15 33 Q16 52 32 57 Q48 52 49 33 L47 34 Q45 49 32 53 Q19 49 17 34Z" fill="${hc}"/>`,
            soul: `<path d="M30 47 L34 47 L32 51Z" fill="${hc}"/>`,
            handlebar: `<path d="M21 37 Q24 43 28 40 Q32 37 36 40 Q40 43 43 37 Q43 42 38 43 Q32 39 26 43 Q21 42 21 37Z" fill="${hc}"/>`,
            chops: `<path d="M14 26 L18 26 Q19 38 25 44 Q19 46 15 40Z M50 26 L46 26 Q45 38 39 44 Q45 46 49 40Z" fill="${hc}"/>`
        } [v] || '';
        return lkSvg(`<path d="${lkHeadPath(LOOK0.head,32,32,18)}" fill="${sk}" stroke="${LKI_INK}" stroke-width="2"/><circle cx="25" cy="30" r="1.6" fill="${LKI_INK}" opacity=".55"/><circle cx="39" cy="30" r="1.6" fill="${LKI_INK}" opacity=".55"/><path d="M28 44 Q32 46 36 44" stroke="${LKI_INK}" stroke-width="1.3" fill="none" opacity=".6"/>` + m)
    }
    if (kind === 'cl')
    {
        const c = lkHex(L.shirt),
            body = {
                tee: `M18 10 L26 7 Q32 12 38 7 L46 10 L56 22 L49 28 L45 23 L45 56 L19 56 L19 23 L15 28 L8 22Z`,
                tank: `M23 7 L27 7 Q32 18 37 7 L41 7 L43 20 L45 56 L19 56 L21 20Z`,
                hoodie: `M18 11 L25 7 Q32 15 39 7 L46 11 L58 46 L50 49 L45 28 L45 56 L19 56 L19 28 L14 49 L6 46Z`,
                flannel: `M18 10 L26 7 L32 14 L38 7 L46 10 L58 46 L50 49 L45 28 L45 56 L19 56 L19 28 L14 49 L6 46Z`,
                polo: `M18 10 L26 7 L32 14 L38 7 L46 10 L56 22 L49 28 L45 23 L45 56 L19 56 L19 23 L15 28 L8 22Z`,
                longsleeve: `M18 10 L26 7 Q32 12 38 7 L46 10 L58 46 L50 49 L45 28 L45 56 L19 56 L19 28 L14 49 L6 46Z`,
                raglan: `M18 10 L26 7 Q32 12 38 7 L46 10 L56 22 L49 28 L45 23 L45 56 L19 56 L19 23 L15 28 L8 22Z`,
                baseball: `M18 10 L26 7 Q32 12 38 7 L46 10 L58 46 L50 49 L45 28 L45 56 L19 56 L19 28 L14 49 L6 46Z`
            } [v] || '';
        const extra = v === 'flannel' ? [24, 30, 36, 42].map(x => `<line x1="${x}" y1="9" x2="${x}" y2="56" stroke="${LKI_INK}" stroke-opacity=".28" stroke-width="1.6"/>`).join('') + [20, 30, 40, 50].map(y => `<line x1="10" y1="${y}" x2="54" y2="${y}" stroke="${LKI_INK}" stroke-opacity=".22" stroke-width="1.6"/>`).join('') + `<line x1="32" y1="14" x2="32" y2="56" stroke="${LKI_INK}" stroke-width="1.2" opacity=".6"/>` :
            v === 'polo' ? `<path d="M26 7 L32 14 L38 7 L35 18 L29 18Z" fill="#fff" opacity=".25"/><circle cx="32" cy="17" r="1" fill="${LKI_INK}"/><circle cx="32" cy="21" r="1" fill="${LKI_INK}"/>` : v === 'raglan' || v === 'baseball' ? `<path d="M26 7 L19 23 L19 30 L8 22 L18 10Z M38 7 L45 23 L45 30 L56 22 L46 10Z${v==='baseball'?' M19 28 L6 46 L14 49 L19 34Z M45 28 L58 46 L50 49 L45 34Z':''}" fill="${lkHex(c==='#f2f0ea'?0x2a2a2e:0xf2f0ea)}"/>` : v === 'hoodie' ? `<path d="M25 7 Q32 22 39 7" stroke="${LKI_INK}" stroke-width="1.4" fill="none" opacity=".5"/><rect x="24" y="40" width="16" height="9" rx="2" fill="none" stroke="${LKI_INK}" stroke-opacity=".35"/>` : '';
        return lkSvg(`<clipPath id="lkc${v}"><path d="${body}"/></clipPath><path d="${body}" fill="${c}"/><g clip-path="url(#lkc${v})">${extra}</g><path d="${body}" fill="none" stroke="${LKI_INK}" stroke-width="1.8" stroke-linejoin="round"/>`)
    }
    if (kind === 'tat')
    {
        if (!v || v === '0') return lkSvg(`<rect x="22" y="4" width="20" height="56" rx="9" fill="${sk}" stroke="${LKI_INK}" stroke-width="2"/>`);
        const ink = LKI_INK,
            arm = `<rect x="22" y="4" width="20" height="56" rx="9" fill="${sk}" stroke="${ink}" stroke-width="2"/>`;
        const d = {
            band: `<rect x="22" y="27" width="20" height="5" fill="${ink}"/><rect x="22" y="35" width="20" height="2" fill="${ink}"/>`,
            tribal: `<path d="M22 30 L25 22 L28 30 L31 19 L34 30 L37 22 L40 30 L42 30 L42 35 L39 35 L36 41 L33 35 L30 41 L27 35 L24 41 L22 35Z" fill="${ink}"/>`,
            stars: [
                [32, 22, 4.5],
                [27, 36, 3.2],
                [37, 44, 2.6]
            ].map(([x, y, r]) => `<path d="${[...Array(10)].map((_,i)=>{const a=i*PI/5-PI/2,q=i%2?r*.45:r;return(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}).join('')}Z" fill="${ink}"/>`).join(''),
            script: `<path d="M25 26 q3 -4 5 0 t5 0 t5 0 M25 36 q2 -4 4 0 t4 0 t5 0" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
            chain: [20, 27, 34, 41].map((y, i) => `<ellipse cx="32" cy="${y}" rx="${i%2?3:4.5}" ry="${i%2?4:3}" fill="none" stroke="${ink}" stroke-width="2"/>`).join(''),
            waves: [24, 32, 40].map(y => `<path d="M23 ${y} q2.5 -3 5 0 t5 0 t5 0 t4 0" stroke="${ink}" stroke-width="2" fill="none"/>`).join(''),
            dots: [
                [27, 22],
                [37, 22],
                [32, 28],
                [27, 34],
                [37, 34],
                [32, 40],
                [27, 46],
                [37, 46]
            ].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${ink}"/>`).join(''),
            diamonds: [24, 34, 44].map(y => `<path d="M32 ${y-5} L37 ${y} L32 ${y+5} L27 ${y}Z" fill="none" stroke="${ink}" stroke-width="2"/>`).join(''),
            bars: [25, 26.5, 28.5, 30, 33, 34.5, 36, 38.5, 40].map((x, i) => `<rect x="${x}" y="26" width="${i%3?1:1.8}" height="14" fill="${ink}"/>`).join('')
        } [v] || '';
        return lkSvg(arm + d)
    }
    return ''
}
