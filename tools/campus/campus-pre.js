/* UC Tour: the bits of state the world files read while they build and draw the campus.
   (In the game these live in 15-state-ui-story.js and later files, which this build leaves out.) */
const CAMPUS = 1;
/* the tour's changes to the world (applied by export.py where the world files call these):
   houses with Greek letters become plain houses (no letters, columns or house names) */
function tourBld(id, o)
{
    if (!o || !o.letters) return o;
    const r = Object.assign(
    {}, o);
    delete r.letters;
    delete r.lb;
    delete r.portico;
    delete r.menu;
    delete r.mc;
    r.name = '';
    return r
}
/* WebGL unless the address asks for ?webgpu (the game's own renderer setting lives on the same site and is not followed here) */
try
{
    const gi = Storage.prototype.getItem;
    Storage.prototype.getItem = function(k)
    {
        return k === 'pledge.renderer' ? null : gi.call(this, k)
    }
}
catch (e)
{}
let S = {
    gt: 13.5,
    day: 1,
    ch: 1,
    done: [],
    flags:
    {},
    inv: [],
    rep:
    {},
    hp: 100,
    sta: 100,
    cash: 0,
    look: null
};
const P = {
    x: 73,
    z: 100,
    y: 0,
    vx: 0,
    vz: 0,
    face: Math.PI / 2,
    bike: 0,
    kart: 0,
    jy: 0,
    jv: 0,
    sup: 0,
    inside: null
};
let mode = 'loading',
    yaw = -Math.PI / 2,
    pitch = 0,
    camD = 0,
    camT = 0,
    K = {},
    EV = null,
    AM = null,
    TT = 0,
    NP = [];
/* Story, people and interiors are left out: these stand in for the names the world files mention (mostly in code that only runs during play). */
let NIGHT = 0,
    WORLDC = null,
    CINE = null,
    PM = null;
const ASRX = {
        on: false,
        g: null,
        roof: null,
        ch: [],
        H0: 8,
        H1: 12
    },
    C4 = {},
    INT = {},
    NAMED = [],
    PHOTOS = [],
    RC_BOX = [0, 0, 0, 0],
    NPCFN = {},
    SPOT = new Proxy(
    {},
    {
        get: (o, k) => typeof k === 'string' ? (o[k] || (o[k] = [0, 0])) : o[k]
    });
const CAMPUS_NOP = () => {};

function buildInteriors()
{}

function buildPW()
{}

function prerenderMap()
{
    return null
}

function rcDay()
{
    return false
}

function isR()
{
    return false
}

function canSee()
{
    return false
}

function prApply()
{}

function seatAdd()
{}

function advance()
{}

function bubble()
{}

function card()
{}

function toast()
{}

function money()
{}

function money$(v)
{
    return '$' + v
}

function gainXP()
{}

function trouble()
{}

function toggleMed()
{}

function spawn()
{
    return null
}

function despawn()
{}

function goIn()
{}

function goOut()
{}

function enterBld()
{}

function mkInt()
{
    return null
}

function iobj()
{}

function stand()
{}

function feelCamOn()
{}

function feelCamOff()
{}
