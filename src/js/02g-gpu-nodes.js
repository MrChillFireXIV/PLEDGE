/* V540 WebGPU versions of the game's custom shader work, in three's node language (TSL).
   On WebGPU three can't run GLSL (ShaderMaterial / onBeforeCompile), so each place that tweaks a shader also calls one of these when GPU is on.
   They set node properties (colorNode, emissiveNode, outputNode, normalNode, vertexNode...) on the ordinary material: three copies every property
   across when it turns a classic material into its node version, so the material objects the game passes around stay the same.
   Each port mirrors its GLSL original line for line where it can; the comments say what each part is for. */

/* a uniform node that follows one of the game's {value:x} uniform objects (numbers are read each frame; colours/vectors are the same object) */
function gpuU(o)
{
    const v = o.value;
    if (typeof v === 'number') return TSL.uniform(v).onRenderUpdate(() => o.value);
    return TSL.uniform(v)
}
/* material.clone() doesn't know about node properties: carry them across (statues clone the character material) */
/* V541 a classic material's shader cache key ignores its node props, so two MeshLambertMaterials, one with a positionNode and one without, shared
   whichever shader was built first (the crowd shader showed up on the wrong meshes, or not at all). The key now includes the nodes. */
if (GPU)
{
    try
    {
        const MP = THREE.Material.prototype,
            ck = MP.customProgramCacheKey;
        MP.customProgramCacheKey = function()
        {
            let k = ck.call(this);
            if (!this.isNodeMaterial)
                for (const p in this)
                    if (p.length > 4 && p.endsWith('Node') && this[p] && this[p].isNode) k += '|' + p + ':' + this[p].getCacheKey(true);
            return k
        }
    }
    catch (e)
    {}
}
if (GPU)
{
    try
    {
        const MP = THREE.Material.prototype,
            cl = MP.clone;
        MP.clone = function()
        {
            const c = cl.call(this);
            for (const k in this)
                if (/Node$/.test(k) && this[k] && !c[k]) c[k] = this[k];
            if (this.chrPal && !c.chrPal) gpuChrRefs(c, this.chrPal);
            return c
        }
    }
    catch (e)
    {}
}
const GCZ4 = new THREE.Vector4();

function gpuChrPal0()
{
    const a = [];
    for (let i = 0; i < NPAL; i++) a.push(new THREE.Vector4());
    return a
}

function gpuChrRefs(m, pal)
{
    /* dense, fixed length (NPAL), same Vector4 objects so palette edits still show */
    const d = new Array(NPAL);
    for (let i = 0; i < NPAL; i++) d[i] = (pal && pal[i] && pal[i].isVector4) ? pal[i] : GCZ4;
    m.chrPal = d; /* dust is read live through chrDustRef, the same object as userData.dust (three copies a classic material's properties into its node twin once) */
    if (!m.userData.dust || typeof m.userData.dust.value !== 'number') m.userData.dust = {
        value: 0
    };
    m.chrDustRef = m.userData.dust
}

// ---- sky dome and the environment-light sky (were ShaderMaterials)
function gpuSkyMat(u)
{
    const
    {
        uniform,
        vec3,
        mix,
        pow,
        clamp,
        normalize,
        positionLocal
    } = TSL;
    const m = new THREE.MeshBasicNodeMaterial(
    {
        side: THREE.BackSide,
        depthWrite: false,
        fog: false
    });
    const d = normalize(positionLocal),
        h = d.y,
        t = clamp(h.mul(1.7).add(.12), 0, 1);
    const base = mix(uniform(u.bot.value), uniform(u.top.value), pow(t, .75));
    /* V565 sun halo and horizon band, same as the WebGL sky */
    if (u.sunDir)
    {
        const
        {
            dot,
            max,
            exp,
            abs
        } = TSL;
        const s = max(dot(d, uniform(u.sunDir.value)), 0),
            band = exp(abs(h.sub(.02)).mul(-7)).mul(pow(s, 2).mul(.65).add(.35));
        m.colorNode = base.add(uniform(u.glow.value).mul(uniform(u.glowK)).mul(band.mul(.75).add(pow(s, 10).mul(.55)).add(pow(s, 90).mul(.9))))
    }
    else m.colorNode = base;
    return m
}

function gpuEnvSkyMat(u)
{
    const
    {
        uniform,
        mix,
        pow,
        clamp,
        normalize,
        positionLocal,
        select
    } = TSL;
    const m = new THREE.MeshBasicNodeMaterial(
    {
        side: THREE.BackSide,
        fog: false
    });
    const h = normalize(positionLocal).y,
        top = uniform(u.top.value),
        bot = uniform(u.bot.value),
        gnd = uniform(u.gnd.value);
    m.colorNode = select(h.greaterThan(0), mix(bot, top, pow(clamp(h.mul(1.6), 0, 1), .7)), mix(bot.mul(.8), gnd, clamp(h.negate().mul(4), 0, 1)));
    return m
}

// ---- characters: palette colours per body part, painted face (eyes, brows, lips, stubble), hair cap with strands, dust, rim/bounce light, toon steps
function gpuChr(m, pal, F)
{
    gpuChrRefs(m, pal); /* V551 the palette and dust are read per drawn object from its material (onObjectUpdate), so every character can share one built shader state ('chr70') and still get its own colours. V548 gave each character its own state instead, which rebuilt the whole character shader for every new person on screen: multi-second freezes in crowds */
    const T = TSL,
        {
            Fn,
            If,
            uniformArray,
            attribute,
            positionGeometry,
            normalView,
            positionViewDirection,
            cameraViewMatrix,
            vec2,
            vec3,
            vec4,
            float,
            int,
            mix,
            smoothstep,
            clamp,
            pow,
            abs,
            normalize,
            dot,
            fract,
            floor,
            length,
            step,
            max,
            min,
            atan,
            texture,
            select,
            output
        } = T;
    const P = uniformArray(gpuChrPal0(), 'vec4').onObjectUpdate(function(
        {
            material
        })
        {
            const a = material && material.chrPal;
            if (a && a.length === NPAL) this.array = a
        }),
        uRim = gpuU(CHR_RIM),
        uRimS = gpuU(CHR_RIMS),
        uRimC = gpuU(CHR_RIMC),
        uBnc = gpuU(CHR_BNC),
        uSky = gpuU(CHR_SKY),
        uDust = T.uniform(0).onObjectUpdate((
        {
            material
        }) =>
        {
            const d = material && material.chrDustRef;
            return d && typeof d.value === 'number' ? d.value : 0
        });
    const pidA = attribute('pid', 'float'),
        hdA = attribute('hd', 'vec3'),
        colA = attribute('color', 'vec3');
    const S3 = (a, b, x) => smoothstep(a, b, x);
    const h31 = Fn(([p0]) =>
    {
        const p = fract(p0.mul(.1031)).toVar();
        p.addAssign(dot(p, p.zyx.add(31.32)));
        return fract(p.x.add(p.y).mul(p.z))
    });
    const vn3 = Fn(([p]) =>
    {
        const i = floor(p),
            f0 = fract(p),
            f = f0.mul(f0).mul(f0.mul(-2).add(3));
        const a = mix(mix(h31(i), h31(i.add(vec3(1, 0, 0))), f.x), mix(h31(i.add(vec3(0, 1, 0))), h31(i.add(vec3(1, 1, 0))), f.x), f.y),
            b = mix(mix(h31(i.add(vec3(0, 0, 1))), h31(i.add(vec3(1, 0, 1))), f.x), mix(h31(i.add(vec3(0, 1, 1))), h31(i.add(vec3(1, 1, 1))), f.x), f.y);
        return mix(a, b, f.z)
    });
    const hairY = Fn(([a, H]) =>
    {
        const t = H.x.sub(H.y),
            r = float(0).toVar();
        If(a.lessThan(.5), () =>
            {
                r.assign(H.x.sub(H.y.mul(a.div(.5)).mul(a.div(.5))))
            }).ElseIf(a.lessThan(.95), () =>
            {
                r.assign(t.sub(a.sub(.5).div(.45).mul(.06)))
            })
            .ElseIf(a.lessThan(1.15), () =>
            {
                r.assign(mix(t.sub(.06), H.z, a.sub(.95).div(.2)))
            }).ElseIf(a.lessThan(1.36), () =>
            {
                r.assign(H.z)
            })
            .ElseIf(a.lessThan(1.52), () =>
            {
                r.assign(mix(H.z, .24, a.sub(1.36).div(.16)))
            }).ElseIf(a.lessThan(1.85), () =>
            {
                r.assign(.24)
            })
            .ElseIf(a.lessThan(2.3), () =>
            {
                r.assign(mix(.24, H.w.add(.1), a.sub(1.85).div(.45)))
            }).Else(() =>
            {
                r.assign(mix(H.w.add(.1), H.w, a.sub(2.3).div(.84)))
            });
        return r
    });
    /* everything the GLSL computed into diffuseColor / roughness / cSkin, returned as one vec4 (rgb, rough) plus skin factor through a second call */
    const core = Fn(([want]) =>
    {
        const cid = int(pidA.add(.5)),
            pc = P.element(cid),
            vShade = colA.x,
            col = colA.mul(pc.xyz).toVar(),
            cRough = pc.w.toVar();
        const PA = P.element(24),
            PB = P.element(25),
            PH = P.element(26),
            PF = P.element(27);
        const cSkin = select(cid.equal(0).or(cid.equal(10)), 1, 0).mul(PF.w.oneMinus()).toVar();
        If(cid.equal(0).and(dot(hdA, hdA).greaterThan(.25)), () =>
        {
            const dH = hdA.div(max(length(hdA), 1e-4)),
                fu = vec2(dH.x.add(.8).div(1.6), dH.y.add(.95).div(1.6)),
                rel = fu.sub(vec2(.3125, .19375)).div(vec2(.375, .25));
            const inM = step(.5, PA.y).mul(step(0, rel.x)).mul(step(rel.x, 1)).mul(step(0, rel.y)).mul(step(rel.y, 1));
            const auF = vec2(fu.x.mul(.5).add(PF.y.mul(.5)), fu.y.mul(.5).add(.5)),
                auM = vec2(PF.y.mul(512).add(step(1.5, PA.y).mul(192)).add(clamp(rel.x, 0, 1).mul(192)).div(1024), float(1).sub(float(512).add(clamp(rel.y, 0, 1).oneMinus().mul(128)).div(1024)));
            const au = mix(auF, auM, inM),
                t1 = texture(F[0], au).xyz,
                t2 = texture(F[1], au).xyz;
            const lipM = float(0).toVar(),
                dkp = float(1).toVar();
            const inF = step(0, dH.z).mul(step(0, fu.x)).mul(step(fu.x, 1)).mul(step(0, fu.y)).mul(step(fu.y, 1));
            If(inF.greaterThan(.5), () =>
            {
                const ink = t1.x,
                    wh = t1.y,
                    brow = t2.x,
                    shd = t2.y,
                    bl = t2.z;
                lipM.assign(t1.z);
                col.mulAssign(shd.mul(-.38).add(1));
                col.assign(mix(col, col.mul(vec3(1.08, .78, .74)), bl.mul(PB.y).mul(.8)));
                const sbr = float(-.27).add(S3(.3, .85, abs(dH.x)).mul(.3)).add(clamp(PB.x.sub(1), 0, 1).mul(.05));
                const stub = PB.x.mul(S3(sbr.add(.03), sbr.sub(.04), dH.y)).mul(S3(-.35, -.05, dH.z)).mul(lipM.oneMinus());
                col.assign(mix(col, P.element(1).xyz.mul(mix(.55, .88, clamp(PB.x.sub(1), 0, 1))), min(1, stub).mul(clamp(vn3(positionGeometry.mul(900)).mul(.36).add(.32).add(PB.x.sub(1).mul(.7)), 0, 1))));
                col.assign(mix(col, P.element(10).xyz.mul(shd.mul(-.3).add(1)), lipM));
                col.assign(mix(col, P.element(19).xyz, brow.mul(.6)));
                const blink = PA.x,
                    eo = wh.mul(select(fu.y.greaterThan(.56), blink.oneMinus(), 1));
                const ec = vec2(select(dH.x.lessThan(0), .275, .725), .64875).add(PA.zw.mul(vec2(.03, .014))),
                    er = length(fu.sub(ec)),
                    ri = .05,
                    rp = .021;
                const scl = P.element(7).xyz.mul(shd.mul(-.35).add(1));
                const ic = P.element(8).xyz.mul(S3(ri * 1.05, ri * .2, er).mul(S3(ec.y.add(.03), ec.y.sub(.03), fu.y)).mul(.9).add(.5)).mul(shd.mul(-.35).add(1)).toVar();
                ic.assign(mix(ic, ic.mul(.3), S3(ri * .72, ri, er)));
                const ey = mix(scl, ic, S3(ri, ri - .0035, er)).toVar();
                ey.assign(mix(ey, P.element(9).xyz, S3(rp, rp - .003, er)));
                const hl = S3(.0115, .0075, length(fu.sub(ec).sub(vec2(.016, .018)))).add(S3(.006, .0035, length(fu.sub(ec).add(vec2(.015, .012)))).mul(.6)).mul(PF.w.oneMinus());
                ey.assign(mix(ey, vec3(1), hl));
                col.assign(mix(col, col.mul(.32), eo.mul(.65)));
                col.assign(mix(col, P.element(9).xyz, ink));
                cRough.assign(mix(cRough, .32, lipM));
                dkp.assign(float(1).sub(max(ink, max(lipM.mul(.6), brow.mul(.5))).mul(.6)).mul(wh.mul(-.85).add(1)))
            });
            const az = atan(dH.x, dH.z),
                hy = hairY(abs(az), PH);
            const cov = S3(hy.sub(.01), hy.add(.035), dH.y).mul(PF.x).toVar();
            cov.mulAssign(mix(1, S3(-.05, .4, dH.y).mul(.65).add(.35), PF.z));
            If(cov.greaterThan(0), () =>
            {
                const r = positionGeometry.sub(vec3(0, 1.76, -.02)),
                    a2 = atan(r.x, r.z);
                const n0 = vn3(vec3(a2.mul(34), r.y.mul(11), length(r.xz).mul(5))).mul(.6).add(vn3(vec3(a2.mul(96), r.y.mul(30), 1)).mul(.4));
                const n = mix(.5, n0, S3(.985, .88, normalize(r).y));
                col.assign(mix(col, P.element(1).xyz.mul(n.mul(.62).add(.62)).mul(vShade), cov));
                cRough.assign(mix(cRough, .55, cov));
                cSkin.mulAssign(cov.oneMinus())
            });
            {
                const pn = vn3(positionGeometry.mul(46)).mul(.55).add(vn3(positionGeometry.mul(160)).mul(.3)).add(vn3(positionGeometry.mul(480)).mul(.15));
                const dd = clamp(uDust.mul(pn.mul(1.15).add(.3)), 0, .8).mul(cov.oneMinus()).mul(dkp);
                col.assign(mix(col, vec3(.93, .93, .9).mul(vShade.mul(.18).add(.82)), dd));
                cRough.assign(mix(cRough, .92, dd))
            }
        });
        /* V545 the eyeballs (pid 7): iris, pupil, catch-lights and blink drawn from each eyeball's own direction, as in the GLSL (this part was missing, so WebGPU eyes were blank white) */
        If(cid.equal(7).and(dot(hdA, hdA).greaterThan(.25)), () =>
        {
            const d = normalize(hdA),
                sg = T.sign(positionGeometry.x),
                c = normalize(vec3(sg.mul(.05).add(PA.z.mul(.34)), PA.w.mul(.22).add(.04), 1)),
                ang = T.acos(clamp(dot(d, c), -1, 1));
            const ri = .6,
                rp = .26,
                ic = P.element(8).xyz.mul(S3(ri, .08, ang).mul(S3(-.4, .3, dot(d.sub(c), vec3(0, -1, 0)).add(.1))).mul(.9).add(.5)).toVar();
            ic.assign(mix(ic, ic.mul(.3), S3(ri * .78, ri, ang)));
            const aw = clamp(T.fwidth(ang).mul(1.25), .014, .09),
                e = P.element(7).xyz.toVar();
            e.assign(mix(e, ic, S3(aw.add(ri), aw.negate().add(ri), ang)));
            e.assign(mix(e, P.element(9).xyz, S3(aw.mul(.9).add(rp), aw.mul(-.9).add(rp), ang)));
            e.mulAssign(S3(-.05, .65, d.y).mul(-.4).add(1));
            const hl = S3(.972, .984, dot(d, normalize(vec3(.34, .44, 1)))).add(S3(.988, .994, dot(d, normalize(vec3(-.3, -.24, 1)))).mul(.65)).mul(PF.w.oneMinus());
            e.assign(mix(e, vec3(1), hl));
            cRough.assign(.07);
            If(PA.x.greaterThan(.5), () =>
            {
                e.assign(mix(P.element(0).xyz.mul(S3(-.2, .6, d.y).mul(.15).add(.85)), P.element(9).xyz, S3(.07, .025, abs(d.y.add(.02)))));
                cRough.assign(.5)
            });
            col.assign(e)
        });
        /* V545 the rest of the GLSL clothing / hair detail that the first port missed: hair strands, the collar skin cut, plaid, close-up cloth grain, folds, seams and stitches */
        {
            const vR = positionGeometry,
                cDist = T.positionView.length(),
                cidV = cid.toVar();
            If(cidV.equal(1), () =>
            {
                const r = vR.sub(vec3(0, 1.76, -.02)),
                    a = atan(r.x, r.z),
                    n0 = vn3(vec3(a.mul(34), r.y.mul(11), length(r.xz).mul(5))).mul(.6).add(vn3(vec3(a.mul(96), r.y.mul(30), 1)).mul(.4)),
                    n = mix(.5, n0, S3(.985, .88, normalize(r).y));
                col.mulAssign(n.mul(.62).add(.62));
                cRough.assign(n.oneMinus().mul(.3).add(.38))
            });
            If(cidV.equal(2).and(PB.z.greaterThan(.5)), () =>
            {
                const ax = abs(vR.x),
                    th = select(vR.z.greaterThan(0), 1.452, 1.5);
                const m = max(S3(.152, .166, ax).mul(S3(1.355, 1.375, vR.y)), S3(.078, .066, ax).mul(S3(th, th.add(.012), vR.y)));
                col.assign(mix(col, P.element(0).xyz.mul(vShade), m));
                cSkin.assign(max(cSkin, m.mul(PF.w.oneMinus())));
                cRough.assign(mix(cRough, .5, m));
                If(m.greaterThan(.5), () =>
                {
                    cidV.assign(0)
                })
            });
            If(cidV.equal(2).or(cidV.equal(3)).and(PB.w.greaterThan(.5)), () =>
            {
                const a1 = vR.x.add(vR.z.mul(.6)),
                    a2 = vR.y,
                    s1 = step(.6, fract(a1.mul(6.5))),
                    s2 = step(.6, fract(a2.mul(6.5))),
                    l1 = step(.9, fract(a1.mul(13).add(.27))),
                    l2 = step(.9, fract(a2.mul(13).add(.27)));
                col.mulAssign(float(1).sub(max(s1, s2).mul(.42)).sub(s1.mul(s2).mul(.2)));
                col.assign(mix(col, vec3(.78, .62, .36).mul(vShade), max(l1, l2).mul(.32).mul(max(s1, s2).oneMinus())))
            });
            If(cidV.greaterThanEqual(2).and(cidV.lessThanEqual(4)).and(cDist.lessThan(9)), () =>
            {
                const n = vn3(vR.mul(240)).mul(.6).add(vn3(vR.mul(vec3(40, 520, 40))).mul(.4));
                col.mulAssign(n.sub(.5).mul(.12).mul(S3(9, 3, cDist)).add(1))
            });
            If(PF.w.lessThan(.5).and(cidV.equal(2).or(cidV.equal(3)).or(cidV.equal(4)).or(cidV.equal(0).and(dot(hdA, hdA).lessThan(.25)))), () =>
            {
                const ax = abs(vR.x),
                    ry = vR.y,
                    rz = vR.z,
                    nr = S3(9, 3, cDist),
                    c0 = vec3(col).toVar(),
                    cc = vec3(col).toVar();
                const isS = select(cidV.equal(2).or(cidV.equal(3)), 1, 0),
                    isT = select(cidV.equal(2), 1, 0),
                    isL = select(cidV.equal(3), 1, 0),
                    isP = select(cidV.equal(4), 1, 0);
                cc.mulAssign(mix(1, mix(.86, 1.07, S3(.95, 1.5, ry)), isS).mul(mix(1, mix(.88, 1.05, S3(.1, .95, ry)), isP)));
                const tor = isS.mul(S3(.3, .26, ax)).mul(S3(.9, .95, ry)).mul(S3(1.58, 1.54, ry));
                const wr = T.sin(ry.mul(47).add(vn3(vR.mul(vec3(8, 2, 8))).mul(6)).add(T.sin(ax.mul(10).add(rz.mul(6))).mul(1.3))),
                    wm = S3(1.19, 1.04, ry).mul(S3(.93, .99, ry)).mul(tor);
                cc.mulAssign(S3(.25, .95, wr).mul(wm).mul(-.12).add(1));
                cc.mulAssign(S3(-.2, -.95, wr).mul(wm).mul(.045).add(1));
                const fm = tor.mul(S3(.1, .2, ax)).mul(S3(.27, .22, ax)).mul(S3(1.13, 1.25, ry)).mul(S3(1.42, 1.33, ry)),
                    fd = abs(fract(ry.mul(6.2).sub(ax.mul(4.4)).add(rz.mul(2)).add(vn3(vR.mul(7)).mul(.6))).sub(.5));
                cc.mulAssign(S3(.1, .02, fd).mul(fm).mul(-.085).add(1));
                const side = S3(.14, .03, abs(rz)),
                    ap = S3(.2, .26, ax).mul(S3(.35, .3, ax)).mul(S3(1.2, 1.29, ry)).mul(S3(1.42, 1.34, ry)).mul(side);
                cc.mulAssign(ap.mul(-.4).add(1));
                cc.mulAssign(isT.mul(S3(1.49, 1.552, ry)).mul(S3(.26, .1, ax)).mul(-.34).add(1));
                cc.mulAssign(isT.mul(S3(.014, 0, abs(ry.sub(.992)))).mul(-.16).add(1));
                const q = ry.sub(.5).div(.035);
                cc.mulAssign(isP.mul(T.exp(q.mul(q).negate())).mul(S3(.01, -.07, rz)).mul(-.2).add(1));
                cc.mulAssign(isP.mul(S3(.9, .78, ry)).mul(S3(.58, .7, ry)).mul(S3(.1, .02, abs(fract(ry.mul(9).add(ax.mul(5)).add(rz.mul(3))).sub(.5)))).mul(-.07).add(1));
                const th = c0.mul(1.4).add(vec3(.09, .08, .06)),
                    qs = select(vR.x.greaterThan(0), 1, -1);
                const stT = isT.mul(S3(.0028, .0008, abs(ry.sub(.972)))).mul(step(.5, fract(atan(vR.x, rz).mul(44))));
                const aa = atan(vR.x.sub(qs.mul(.35)), rz.add(.015));
                const stS = isL.mul(S3(.0028, .0008, abs(ry.sub(1.296))).add(S3(.0028, .0008, abs(ry.sub(1.418))))).mul(step(.5, fract(aa.mul(36))));
                const ss = isT.mul(S3(.005, .0016, abs(rz))).mul(S3(.16, .19, ax)).mul(S3(.95, .99, ry)).mul(S3(1.3, 1.25, ry)).mul(step(.5, fract(ry.mul(60))));
                const stP = isP.mul(S3(.0028, .0008, abs(ry.sub(.172)))).mul(step(.5, fract(atan(vR.x.sub(qs.mul(.108)), rz).mul(42))));
                cc.assign(mix(cc, th, clamp(stT.add(stS).add(ss).add(stP), 0, 1).mul(nr).mul(.8)));
                col.assign(cc)
            })
        }
        return select(want.equal(0), vec4(col, cRough), vec4(cSkin, PF.w, 0, 0))
    });
    const C = core(int(0)),
        K = core(int(1));
    m.colorNode = C.xyz;
    m.roughnessNode = C.w;
    /* rim light, sky/bounce fill and the warm skin glow, added as emission like the GLSL did */
    const em = Fn(() =>
    {
        const d = C.xyz,
            PFw = K.y,
            nrm = normalView,
            rim = pow(clamp(dot(nrm, positionViewDirection), 0, 1).oneMinus(), 2.4),
            bl_ = S3(-.15, .55, dot(nrm, normalize(vec3(.5, .42, -.75))));
        const rk0 = rim.mul(bl_.mul(.7).add(.3)),
            rk = mix(rk0, S3(.2, .36, rk0), .5);
        const upV = normalize(cameraViewMatrix.mul(vec4(0, 1, 0, 0)).xyz),
            dn = dot(nrm, upV);
        return d.mul(.3).add(uRimC).mul(rk).mul(uRimS).mul(PFw.mul(-.6).add(1)).add(d.mul(uBnc.mul(S3(.15, -.85, dn)).add(uSky.mul(S3(0, 1, dn)))).mul(PFw.mul(-.6).add(1))).add(d.mul(vec3(.13, .05, .028)).mul(K.x).mul(clamp(uRim.mul(3), 0, 1)))
    })();
    m.emissiveNode = em;
    /* a touch more saturation, then the lit part is pulled toward 4 soft light steps (cel look) with cool shadows and warm lights */
    m.outputNode = Fn(() =>
    {
        const o = output,
            PFw = K.y,
            L_ = dot(o.xyz, vec3(.299, .587, .114)),
            ol = max(vec3(0), mix(vec3(L_), o.xyz, 1.05)),
            lit = max(ol.sub(em), vec3(0)).toVar();
        const la = max(dot(C.xyz, vec3(.299, .587, .114)), .03),
            r_ = dot(lit, vec3(.299, .587, .114)).div(la),
            q = clamp(r_.div(1.7), 0, 1.5).mul(4),
            i_ = floor(q),
            f_ = q.sub(i_),
            st = i_.add(S3(.36, .64, f_)).div(4).mul(1.7);
        const tr = mix(r_, st, PFw.oneMinus().mul(.6)),
            tint = mix(vec3(.78, .86, 1.14), vec3(1.04, 1, .95), S3(.15, 1.1, tr));
        lit.mulAssign(tr.div(max(r_, .001)).mul(tint));
        return vec4(lit.add(em), o.w)
    })()
}

// ---- the ground: fine grit, mid-scale detail, dry/lush patches in the grass, paving patterns under the paving mask, and a bumpy normal
function gpuGround(m, det, GT_, PT_)
{
    const
    {
        Fn,
        uv,
        texture,
        vec2,
        vec3,
        vec4,
        float,
        mix,
        smoothstep,
        clamp,
        sin,
        step,
        normalize,
        length,
        cameraViewMatrix,
        normalView,
        positionView,
        materialColor
    } = TSL;
    const U = uv(),
        base = texture(m.map, U).mul(materialColor),
        pmF = () => texture(GMASK, U).xyz;
    m.colorNode = Fn(() =>
    {
        const c = base.xyz.toVar();
        c.mulAssign(mix(vec3(1), texture(det, U.mul(400)).xyz.mul(2), .5));
        c.mulAssign(mix(vec3(1), texture(GT_.a, U.mul(70)).xyz.mul(2), .5));
        const wq = U.mul(600),
            n1 = sin(wq.x.mul(.11)).mul(sin(wq.y.mul(.09))).add(sin(wq.x.mul(.047).add(wq.y.mul(.061))).mul(.8)).add(sin(wq.y.mul(.19).sub(wq.x.mul(.13))).mul(.5));
        const isG = step(c.x.add(.02), c.y).mul(step(c.z, c.y));
        c.mulAssign(mix(vec3(1), mix(vec3(.8, .97, .9), vec3(1.2, 1.1, .74), smoothstep(-.9, 1.3, n1)), isG.mul(.8)));
        const pm = pmF(),
            pw = vec2(U.x, U.y.oneMinus()).mul(600);
        const s0 = texture(PT_[0], pw.div(1.6)).xyz.mul(2),
            s1 = texture(PT_[1], pw.div(1.6)).xyz.mul(2),
            s2 = texture(PT_[2], pw.div(2.4)).xyz.mul(2);
        c.mulAssign(mix(vec3(1), s0, pm.x).mul(mix(vec3(1), s1, pm.y)).mul(mix(vec3(1), s2, pm.z)));
        return vec4(c, base.w)
    })();
    m.normalNode = Fn(() =>
    {
        const nw = U.mul(600),
            nA = texture(GT_.n, nw.div(1.5)).xyz.mul(2).sub(1),
            nB = texture(GT_.n, nw.div(5.3).add(.37)).xyz.mul(2).sub(1),
            pm = pmF(),
            ps = clamp(pm.x.add(pm.y).add(pm.z), 0, 1);
        const gg = nA.xy.mul(mix(.55, .95, ps)).add(nB.xy.mul(.5)).mul(smoothstep(25, 70, length(positionView)).oneMinus());
        const ex = normalize(cameraViewMatrix.mul(vec4(1, 0, 0, 0)).xyz),
            ez = normalize(cameraViewMatrix.mul(vec4(0, 0, 1, 0)).xyz);
        return normalize(normalView.add(ex.mul(gg.x)).add(ez.mul(gg.y)))
    })()
}

// ---- facades: fine grain multiplied over the wall texture at arm's length
function gpuFacadeDetail(m, FD)
{
    gpuUniq(m); /* V542 its node reads this material's own map, so it can't share a shader state with the other 'fdet' facades */
    const
    {
        uv,
        texture,
        vec3,
        vec4,
        mix,
        materialColor
    } = TSL;
    const t = texture(m.map).mul(materialColor);
    m.colorNode = vec4(t.xyz.mul(mix(vec3(1), texture(FD, uv().mul(14)).xyz.mul(2), .3)), t.w)
}

// ---- trees: tri-planar leaf texture and a top-lit/bottom-shaded tint over the vertex colours
function gpuTree(m, lt)
{
    const
    {
        Fn,
        texture,
        attribute,
        positionGeometry,
        normalGeometry,
        vec3,
        vec4,
        mix,
        smoothstep,
        pow,
        abs,
        normalize,
        materialColor
    } = TSL;
    m.colorNode = Fn(() =>
    {
        const an0 = pow(abs(normalize(normalGeometry)), vec3(4)),
            an = an0.div(an0.x.add(an0.y).add(an0.z).add(1e-4)),
            op = positionGeometry.mul(1.7);
        const lf = texture(lt, op.zy).x.mul(an.x).add(texture(lt, op.xz).x.mul(an.y)).add(texture(lt, op.xy).x.mul(an.z));
        const c = attribute('color', 'vec3').mul(materialColor.xyz).mul(mix(.6, 1.3, lf)).mul(mix(vec3(.8, .9, .82), vec3(1.12, 1.08, .86), smoothstep(-.8, .9, positionGeometry.y)));
        return vec4(c, 1)
    })()
}

// ---- ground decals (one texture atlas, a tile per instance) that fade with distance
function gpuDecal(m)
{
    const
    {
        uv,
        texture,
        attribute,
        vec2,
        vec4,
        smoothstep,
        distance,
        positionWorld,
        cameraPosition,
        materialColor
    } = TSL;
    const aT = attribute('aT', 'vec4'),
        t = texture(m.map, uv().mul(aT.zw).add(aT.xy)).mul(materialColor);
    m.colorNode = vec4(t.xyz, t.w.mul(smoothstep(42, 70, distance(positionWorld.xz, cameraPosition.xz)).oneMinus()).mul(.92))
}

// ---- character outlines: an inverted hull pushed out a constant number of screen pixels
function gpuOutline(m)
{
    const
    {
        Fn,
        uniform,
        vec2,
        vec4,
        normalize,
        length,
        clamp,
        select,
        cameraProjectionMatrix,
        modelViewMatrix,
        positionLocal,
        normalView
    } = TSL;
    const uOR = uniform(OUTL.res.value),
        uOW = gpuU(OUTL.w);
    m.vertexNode = Fn(() =>
    {
        const p = cameraProjectionMatrix.mul(modelViewMatrix).mul(vec4(positionLocal, 1)).toVar(),
            dd0 = cameraProjectionMatrix.mul(vec4(normalView, 0)).xy.mul(uOR),
            dl = length(dd0),
            dd = select(dl.greaterThan(1e-4), dd0.div(dl), vec2(0));
        const wd = uOW.mul(clamp(p.w.mul(-.017).add(1.45), .85, 1.25));
        p.xy.addAssign(dd.mul(wd.mul(2).div(uOR)).mul(p.w));
        return p
    })()
}

// ---- lamp light cones at night (were a ShaderMaterial): soft additive cones, brightest along their silhouette, fading with distance
function gpuConeMat(uI)
{
    const
    {
        Fn,
        uniform,
        vec3,
        vec4,
        pow,
        clamp,
        abs,
        dot,
        normalize,
        smoothstep,
        distance,
        positionLocal,
        positionWorld,
        normalWorld,
        cameraPosition
    } = TSL;
    const I = gpuU(uI);
    const m = new THREE.MeshBasicNodeMaterial(
    {
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        fog: false
    });
    const a = Fn(() =>
    {
        const vH = positionLocal.y,
            f = abs(dot(normalize(normalWorld), normalize(cameraPosition.sub(positionWorld))));
        return pow(clamp(vH.add(1), 0, 1), 1.4).mul(pow(f, 1.7)).mul(I).mul(smoothstep(0, .1, vH.negate())).mul(smoothstep(38, 72, distance(positionWorld.xz, cameraPosition.xz)).oneMinus())
    })();
    m.colorNode = vec3(1, .78, .5).mul(1.5).mul(a);
    m.opacityNode = a;
    return m
}

// ---- simple dome (chapter 7) and other one-colour-gradient ShaderMaterials fall back to a plain material with the same colour
function gpuPlain(o)
{
    return new THREE.MeshBasicNodeMaterial(Object.assign(
    {
        color: 0xffffff
    }, o ||
    {}))
}

// ---- chapter 7 nexus dome: swirling violet bands, bright at the zenith, dark toward the floor
function gpuNexusDome(u)
{
    const
    {
        Fn,
        vec3,
        vec4,
        sin,
        pow,
        max,
        mix,
        smoothstep,
        clamp,
        normalize,
        atan,
        acos,
        positionLocal
    } = TSL;
    const t = gpuU(u.t);
    const m = new THREE.MeshBasicNodeMaterial(
    {
        side: THREE.BackSide,
        depthWrite: false,
        fog: false
    });
    m.colorNode = Fn(() =>
    {
        const d = normalize(positionLocal),
            a = atan(d.z, d.x),
            r = acos(clamp(d.y, -1, 1)),
            s = sin(a.mul(5).add(r.mul(9)).sub(t.mul(1.1))).mul(.5).add(.5),
            s2 = sin(a.mul(3).sub(r.mul(13)).add(t.mul(1.7))).mul(.5).add(.5),
            sw = s.mul(s2);
        const c = mix(vec3(.05, .015, .1), vec3(.42, .16, .7), sw).add(vec3(1, .62, 1).mul(pow(sw, 9)).mul(.9)).add(vec3(.75, .45, 1).mul(pow(max(0, d.y), 7)).mul(1.3));
        return mix(c, vec3(.02, .01, .04), smoothstep(.1, -.35, d.y))
    })();
    return m
}

// ---- post-processing on WebGPU: the same look as the WebGL chain (ppInit/renderPost) built from three's nodes: ambient occlusion (GTAO from
//      depth), bloom, the game's own grade (AO tint, bloom, ACES with its exposure, saturation/vibrance, contrast, night tint,
//      vignette, lift) and FXAA. The grade's numbers are uniforms fed each frame from the same PP settings the WebGL chain reads.
let PPG = null,
    PPGU = null,
    PPGBAD = 0,
    PPGPASS = null,
    GPUWARM = 0;
/* V541 upscaling (WebGPU only): the scene renders at UPS of full size and FSR 1 (EASU upscale + RCAS sharpen) brings it back to full size. 1 = off. */
/* V544 'auto' (the default) lets the frame-rate watcher (adpTick) pick the scale; a number is the player's fixed choice */
/* V546 user rule: never lower quality on its own. Off is the default; Auto only if the player picks it */
let UPSAUTO = 0,
    PPNOAO = 0;
let UPS = (() =>
{
    try
    {
        const r = localStorage.getItem('pledge.upscale');
        if (r === 'auto' && localStorage.getItem('pledge.upsAutoPicked') === '1')
        {
            UPSAUTO = 1;
            return 1
        }
        if (r == null || r === 'auto' || r === '1' || r === 'off') return 1;
        const v = parseFloat(r);
        return v >= .5 && v < 1 ? v : 1
    }
    catch (e)
    {
        return 1
    }
})();

function ppGPURebuild()
{
    if (PPG)
    {
        try
        {
            PPG.dispose && PPG.dispose()
        }
        catch (e)
        {}
        PPG = null;
        PPGBAD = 0
    }
}

function upsSet(v)
{
    if (v === 'auto')
    {
        UPSAUTO = 1;
        try
        {
            localStorage.setItem('pledge.upscale', 'auto');
            localStorage.setItem('pledge.upsAutoPicked', '1')
        }
        catch (e)
        {}
        return
    }
    if (UPSAUTO || ADP.lv)
    {
        UPS = 1
    }
    UPSAUTO = 0;
    v = +v >= .5 && +v < 1 ? +v : 1;
    UPS = v;
    PPNOAO = 0;
    ADP.lv = 0;
    ADP.shf = 3;
    try
    {
        localStorage.setItem('pledge.upscale', v < 1 ? String(v) : 'off')
    }
    catch (e)
    {}
    ppGPURebuild()
}
/* the automatic steps on WebGPU: full size, then FSR 1 from 77 / 67 / 50 %, then also no ambient occlusion and slower shadow refresh */
function adpSetGPU(lv)
{
    ADP.lv = lv;
    const s = [1, .77, .67, .5, .5][lv],
        na = lv >= 4 ? 1 : 0;
    ADP.shf = lv >= 3 ? 6 : 3;
    if (s !== UPS || na !== PPNOAO)
    {
        UPS = s;
        PPNOAO = na;
        ppGPURebuild()
    }
    console.log('perf level', lv, 'scale', s, na ? 'no AO' : '')
}

function ppGPUInit()
{
    if (PPG || PPGBAD || !GPU || !GPUOK || !PP.on) return;
    try
    {
        const T = TSL,
            {
                pass,
                mrt,
                output,
                normalView,
                directionToColor,
                colorToDirection,
                uniform,
                Fn,
                vec2,
                vec3,
                vec4,
                float,
                mix,
                clamp,
                dot,
                max,
                min,
                pow,
                uv,
                screenUV,
                select
            } = T;
        const sp = PPGPASS = pass(sc, cam);
        const col = sp.getTextureNode('output'),
            dep = sp.getTextureNode('depth');
        const U = PPGU = {
            bk: uniform(.5),
            aok: uniform(.6),
            sat: uniform(1.16),
            vig: uniform(.46),
            nt: uniform(0),
            vib: uniform(.22),
            con: uniform(.42),
            lift: uniform(.05),
            exps: uniform(1.18)
        };
        const aoN = PPNOAO ? null : T.ao(dep, null, cam);
        if (aoN)
        {
            /* normals rebuilt from depth (no second render target for every material) */
            aoN.resolutionScale = .5;
            try
            {
                aoN.radius.value = 1.1;
                aoN.thickness.value = 1
            }
            catch (e)
            {}
        }
        /* V543 the WebGL bright pass: only the part ABOVE the threshold (soft knee) goes into the glow. three's bloom node passes the whole colour of
           anything over its threshold, so the bright title sky turned into a white haze over the whole picture. */
        const bTh = uniform(1).onRenderUpdate(() => 1.05 - NIGHT * .25);
        const bright = Fn(() =>
        {
            const c = clamp(col.xyz, vec3(0), vec3(64)),
                l = max(c.x, max(c.y, c.z)),
                k = clamp(l.sub(bTh).add(.35).div(.7), 0, 1),
                kk = k.mul(k).mul(.5),
                w = max(l.sub(bTh), 0).add(kk.mul(.35));
            return vec4(c.mul(w.div(max(l, .0001))), 1)
        })();
        const blm = T.bloom(bright, .65, 0, 0);
        const RRT = v => v.mul(v.add(.0245786)).sub(.000090537).div(v.mul(v.mul(.983729).add(.4329510)).add(.238081));
        const graded = Fn(() =>
        {
            let c = max(col.xyz, vec3(0)).toVar();
            const ao = aoN ? aoN.getTextureNode().x : float(1);
            c.mulAssign(mix(vec3(1), vec3(pow(ao, 1.18), ao, pow(ao, .82)), U.aok));
            c.addAssign(blm.xyz.mul(U.bk));
            /* ACES fit (same matrices as the WebGL grade) */
            c.assign(c.mul(U.exps.div(.6)));
            const i0 = vec3(.59719, .35458, .04823),
                i1 = vec3(.07600, .90834, .01566),
                i2 = vec3(.02840, .13383, .83777);
            c.assign(vec3(dot(i0, c), dot(i1, c), dot(i2, c)));
            c.assign(RRT(c));
            const o0 = vec3(1.60475, -.53108, -.07367),
                o1 = vec3(-.10208, 1.10813, -.00605),
                o2 = vec3(-.00327, -.07276, 1.07602);
            c.assign(clamp(vec3(dot(o0, c), dot(o1, c), dot(o2, c)), 0, 1));
            const l = dot(c, vec3(.2126, .7152, .0722)),
                sp_ = max(c.x, max(c.y, c.z)).sub(min(c.x, min(c.y, c.z)));
            c.assign(clamp(mix(vec3(l), c, U.sat.add(U.vib.mul(clamp(sp_.mul(1.6), 0, 1).oneMinus()))), 0, 1));
            c.assign(mix(c, c.mul(c).mul(c.mul(-2).add(3)), U.con));
            c.mulAssign(vec3(1.015, 1, .985).add(vec3(-.02, -.005, .04).mul(U.nt)));
            const q = screenUV.sub(.5);
            c.mulAssign(dot(q, q).mul(U.vig).oneMinus());
            c.assign(c.mul(U.lift.oneMinus()).add(vec3(.62, .58, .86).mul(U.lift)));
            return vec4(c, 1)
        })();
        let out;
        if (UPS < 1 && T.fsr1 && T.rtt)
        {
            /* low-res scene, grade and FXAA, then FSR 1 up to full size */
            sp.setResolutionScale(UPS);
            const lo = {
                type: THREE.HalfFloatType,
                resolutionScale: UPS
            };
            out = T.fsr1(T.rtt(T.fxaa(T.rtt(graded, null, null, lo)), null, null, lo), .25)
        }
        else out = T.fxaa(graded);
        PPG = new(THREE.RenderPipeline || THREE.PostProcessing)(R);
        PPG.outputColorTransform = false;
        PPG.outputNode = out;
        R.toneMapping = THREE.NoToneMapping;
        console.log('WebGPU post-processing on' + (UPS < 1 ? ', FSR 1 upscaling from ' + Math.round(UPS * 100) + '%' : ''))
    }
    catch (e)
    {
        PPGBAD = 1;
        PPG = null;
        R.toneMapping = THREE.ACESFilmicToneMapping;
        console.warn('WebGPU post-processing off:', e)
    }
}

function ppGPUFrame()
{
    const U = PPGU;
    U.bk.value = PP.bloomK * (.55 + NIGHT * .9);
    U.aok.value = PP.aoK * (P && P.inside ? .8 : 1);
    U.sat.value = PP.sat;
    U.nt.value = NIGHT;
    U.exps.value = (R.toneMappingExposure || 1.18) * .9;
    let cu = 0;
    try
    {
        if (mode !== 'cine' && mode !== 'title' && mode !== 'loading' && P && P.x != null)
        {
            const fd = Math.hypot(cam.position.x - P.x, cam.position.y - (P.y + (P.jy || 0) + 1.55), cam.position.z - P.z);
            cu = Math.min(1, Math.max(0, (9 - fd) / 5.5))
        }
    }
    catch (e)
    {}
    PP.cu += (cu - PP.cu) * .12;
    if (!isFinite(PP.cu)) PP.cu = 0;
    U.vig.value = .46 + .18 * PP.cu;
    U.lift.value = .05 * (1 - .4 * NIGHT);
    OUTL.res.value.set(innerWidth * R.getPixelRatio(), innerHeight * R.getPixelRatio());
    PPG.render();
    GPUDC = R.info.render.drawCalls
}
let GPUDC = 0;

// ---- grass / plant wind (instanced): sway grows with height, gusts roll across, Danny tramples blades, far tufts shrink away.
//      On WebGPU the instance transform is already applied when positionNode runs, so the tuft's spot is taken as (position now - its own
//      geometry position): close enough for the wind phase and the trample test.
function gpuWind(m)
{
    const
    {
        Fn,
        vec3,
        sin,
        cos,
        clamp,
        smoothstep,
        length,
        max,
        step,
        abs,
        distance,
        positionLocal,
        positionGeometry,
        cameraPosition,
        modelWorldMatrix,
        vec4
    } = TSL;
    const uT = gpuU(DRS.t),
        uWd = gpuU(DRS.wind),
        uPl = TSL.uniform(DRS.pl.value);
    m.positionNode = Fn(() =>
    {
        const p = positionLocal,
            iw = p.sub(positionGeometry),
            hh = clamp(positionGeometry.y.div(.62), 0, 1.6),
            ph = iw.x.mul(.31).add(iw.z.mul(.27));
        const sw = sin(uT.mul(1.7).add(ph)).mul(.5).add(sin(uT.mul(3.1).add(iw.x.mul(.9)).add(iw.z.mul(.7))).mul(.25)).add(sin(uT.mul(.55).add(iw.x.mul(.04)).add(iw.z.mul(.03))).mul(.7));
        const k = hh.mul(hh),
            o = p.toVar();
        o.x.addAssign(sw.mul(.1).mul(k).mul(uWd));
        o.z.addAssign(cos(uT.mul(1.3).add(ph.mul(1.1))).mul(.05).mul(k).mul(uWd));
        const wiw = modelWorldMatrix.mul(vec4(iw, 1)).xyz,
            dp = wiw.xz.sub(uPl.xz),
            dl = length(dp),
            tr = smoothstep(.2, 1.3, dl).oneMinus().mul(step(abs(wiw.y.sub(uPl.y)), 2.2));
        o.xz.addAssign(dp.div(max(dl, .05)).mul(tr).mul(k).mul(.4));
        o.y.assign(iw.y.add(o.y.sub(iw.y).mul(tr.mul(.45).mul(hh).oneMinus())));
        const sh = smoothstep(30, 48, distance(wiw.xz, cameraPosition.xz)).oneMinus();
        return iw.add(o.sub(iw).mul(sh))
    })()
}

// ---- fireflies at night / drifting dust by day (were GL points): instanced camera-facing sprites. Each one wanders inside a 56 m box that
//      follows Danny, fades at the edge of the box, and the fireflies blink. The same {value} uniforms the game already updates drive them.
function gpuDrift(n, sd, u)
{
    const
    {
        Fn,
        vec2,
        vec3,
        vec4,
        float,
        sin,
        cos,
        mod,
        smoothstep,
        length,
        uv,
        instancedBufferAttribute
    } = TSL;
    const S = instancedBufferAttribute(new THREE.InstancedBufferAttribute(sd, 4));
    const uT = gpuU(u.uT),
        uA = gpuU(u.uA),
        uDr = gpuU(u.uDr),
        uBl = gpuU(u.uBl),
        uSz = gpuU(u.uSz),
        uC = TSL.uniform(u.uC.value),
        uCol = TSL.uniform(u.uCol.value);
    const box = 56,
        xz = Fn(() =>
        {
            const q = S.xz.mul(box).add(vec2(sin(uT.mul(.31).add(S.w.mul(40))), cos(uT.mul(.27).add(S.w.mul(23)))).mul(1.4)).add(vec2(.16, .08).mul(uT).mul(uDr));
            return mod(q.sub(uC.xz).add(box * .5), box).sub(box * .5)
        })();
    const m = gpuUniq(new THREE.SpriteNodeMaterial(
    {
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false
    }));
    m.positionNode = vec3(uC.x.add(xz.x), uC.y.sub(.6).add(S.y.mul(3.6)).add(sin(uT.mul(.8).add(S.w.mul(17))).mul(.3)), uC.z.add(xz.y));
    m.scaleNode = uSz;
    const a = Fn(() =>
    {
        const v = smoothstep(.55, 1, length(xz).div(28)).oneMinus().toVar();
        const b = sin(uT.mul(S.w.mul(1.5).add(1.2)).add(S.w.mul(60))).mul(.5).add(.5);
        v.mulAssign(uBl.greaterThan(.5).select(smoothstep(.2, .95, b), float(1)));
        return smoothstep(.5, .05, length(uv().sub(.5))).mul(v).mul(uA)
    })();
    m.colorNode = vec4(uCol.mul(a), a);
    const sp = new THREE.Sprite(m);
    sp.count = n;
    sp.frustumCulled = false;
    sp.renderOrder = 3;
    sp.visible = false;
    return sp
}
/* V541 instanced crowds (party / block crowds via c1CrowdUpd, the stadium fans via c4FanUpd) animate on the graphics card on WebGPU.
   Each instance's spot, facing, phase, speed, bounce, size and standing flag sit in three per-mesh instance buffers that are only rewritten
   when they change (a fan stands up, the band marches, hype changes the bounce); the bob, sway, lean and seat/stand swap are worked out
   in the vertex shader from one time uniform per crowd, so no instance matrices are rebuilt and re-uploaded every frame.
   The (static) instance matrix still holds spot + facing + size so the lighting normals stay right. */
function gpuCrowdMesh(C, m, kind, pose)
{
    const T = TSL,
        {
            Fn,
            vec3,
            float,
            sin,
            cos,
            abs,
            mix,
            positionGeometry,
            instancedBufferAttribute
        } = T,
        n = m.count;
    const A = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4),
        B = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4),
        Uu = new THREE.InstancedBufferAttribute(new Float32Array(n), 1);
    A.setUsage(THREE.DynamicDrawUsage);
    B.setUsage(THREE.DynamicDrawUsage);
    Uu.setUsage(THREE.DynamicDrawUsage);
    m.userData.gA = A;
    m.userData.gB = B;
    m.userData.gU = Uu;
    const uT = C.gT,
        iA = instancedBufferAttribute(A),
        iB = instancedBufferAttribute(B),
        up = instancedBufferAttribute(Uu),
        c4 = kind === 'c4';
    m.material = m.material.clone(); /* the looks / mt() materials are shared caches */
    const ok = m.material.customProgramCacheKey,
        tag = '|gcr' + m.id; /* one shader state per mesh: its instance buffers are baked into the built node state */
    m.material.customProgramCacheKey = function()
    {
        return ok.call(this) + tag
    };
    m.material.positionNode = Fn(() =>
    {
        const ph = iB.x,
            sp = iB.y,
            amp = iB.z;
        let g = positionGeometry.mul(iB.w);
        if (pose === 'seat') g = g.mul(up.oneMinus());
        else if (pose === 'stand') g = g.mul(up);
        const b = abs(sin(uT.mul(sp).add(ph))).mul(amp).mul(c4 ? mix(float(.35), float(1), up) : float(1));
        const yaw = iA.w.add(sin(uT.mul(c4 ? .9 : 1.1).add(ph)).mul(c4 ? mix(float(.12), float(.25), up) : float(.3)));
        let x = g.x,
            y = g.y;
        if (!c4)
        {
            const r = sin(uT.mul(sp).mul(.5).add(ph)).mul(.04),
                cr = cos(r),
                sr = sin(r);
            x = g.x.mul(cr).sub(g.y.mul(sr));
            y = g.x.mul(sr).add(g.y.mul(cr))
        }
        const cy = cos(yaw),
            sy = sin(yaw);
        return vec3(iA.x.add(x.mul(cy)).add(g.z.mul(sy)), iA.y.add(y).add(b).add(c4 ? up.mul(.9) : float(0)), iA.z.sub(x.mul(sy)).add(g.z.mul(cy)))
    })();
    m.material.needsUpdate = true
}
const _gcm = new THREE.Matrix4(),
    _gcq = new THREE.Quaternion(),
    _gcv = new THREE.Vector3(),
    _gcs = new THREE.Vector3(),
    _gcy = new THREE.Vector3(0, 1, 0);

function gpuCrowdSync(C, t, kind)
{
    if (!C.gT) C.gT = TSL.uniform(0);
    C.gT.value = t;
    if (C.gmN !== C.meshes.length)
    {
        /* new meshes (the band's instruments are added after the crowd is made) */
        const pose = new Map();
        for (const d of C.data)
        {
            for (const [m] of d.ms) pose.set(m, kind === 'c4' ? 'seat' : 'c1');
            if (d.mt)
                for (const [m] of d.mt) pose.set(m, 'stand')
        }
        C.gset = C.gset || new Set();
        for (const [m, p] of pose)
            if (!C.gset.has(m))
            {
                gpuCrowdMesh(C, m, kind, p);
                C.gset.add(m)
            } C.gmN = C.meshes.length;
        C.gc = new Float32Array(C.N * 9).fill(NaN)
    }
    const gc = C.gc,
        hy = kind === 'c4' ? ((C4.stand && C4.stand.hype) || 0) : 0,
        dirty = C.gdirty || (C.gdirty = new Set());
    for (let i = 0; i < C.N; i++)
    {
        const d = C.data[i],
            o = i * 9,
            up = kind === 'c4' && (d.x0 != null || (hy > .45 && d.up0)) ? 1 : 0,
            y = d.y || 0;
        if (gc[o] === Math.fround(d.x) && gc[o + 1] === Math.fround(y) && gc[o + 2] === Math.fround(d.z) && gc[o + 3] === Math.fround(d.a) && gc[o + 4] === Math.fround(d.ph) && gc[o + 5] === Math.fround(d.sp) && gc[o + 6] === Math.fround(d.amp) && gc[o + 7] === Math.fround(d.s) && gc[o + 8] === up) continue;
        gc[o] = d.x;
        gc[o + 1] = y;
        gc[o + 2] = d.z;
        gc[o + 3] = d.a;
        gc[o + 4] = d.ph;
        gc[o + 5] = d.sp;
        gc[o + 6] = d.amp;
        gc[o + 7] = d.s;
        gc[o + 8] = up;
        _gcq.setFromAxisAngle(_gcy, d.a);
        _gcv.set(d.x, y, d.z);
        _gcs.set(d.s, d.s, d.s);
        _gcm.compose(_gcv, _gcq, _gcs);
        const put = L =>
        {
            if (L)
                for (const [m, k] of L)
                {
                    const u = m.userData;
                    if (!u.gA) continue;
                    u.gA.array.set([d.x, y, d.z, d.a], k * 4);
                    u.gB.array.set([d.ph, d.sp, d.amp, d.s], k * 4);
                    u.gU.array[k] = up;
                    m.setMatrixAt(k, _gcm);
                    dirty.add(m)
                }
        };
        put(d.ms);
        put(d.mt)
    }
    for (const m of dirty)
    {
        const u = m.userData;
        u.gA.needsUpdate = u.gB.needsUpdate = u.gU.needsUpdate = true;
        m.instanceMatrix.needsUpdate = true
    }
    dirty.clear()
}

function gpuCrowdOff(C, e)
{
    C.noGpu = 1;
    console.warn('GPU crowd off:', e);
    for (const m of C.meshes)
        if (m.material && m.material.positionNode)
        {
            m.material.positionNode = null;
            m.material.needsUpdate = true
        }
}
/* V542 WebGPU draws THREE.Points as 1-pixel dots (no point size), so on WebGPU every Points object (Chapter 5 fire / smoke / glow, the stars,
   the fountain, confetti, fireworks, vigil candles, the framing sparkle) gets a child sprite batch that draws one camera-facing quad per point,
   sized like the WebGL point would be. The Points itself stays as the data holder (its code keeps writing positions / colours) on a layer the
   camera never draws. Colour, opacity and size are read from its material every frame, so fades and colour changes still work. */
const GPTS = new Set();
/* a node material whose nodes read a particular buffer (instancedBufferAttribute) needs its own shader state: the built state remembers the
   buffers, and two materials with the same node graph would otherwise share it (and draw from the first one's buffer) */
let GPUQ = 0;

function gpuUniq(mt)
{
    const k = '|gq' + (++GPUQ),
        ck = mt.customProgramCacheKey;
    mt.customProgramCacheKey = function()
    {
        return ck.call(this) + k
    };
    return mt
}
if (GPU)
{
    try
    {
        const PO = THREE.Points;
        THREE.Points = class extends PO
        {
            constructor(g, m)
            {
                super(g, m);
                gpuPtsReg(this)
            }
        }
    }
    catch (e)
    {
        console.warn('GPU points', e)
    }
}

function gpuPtsReg(p)
{
    if (!GPU || p.__gpr) return;
    p.__gpr = 1;
    p.layers.set(31);
    p.addEventListener('added', () => GPTS.add(p));
    p.addEventListener('removed', () => GPTS.delete(p));
    if (p.parent) GPTS.add(p)
}
if (GPU && typeof stars !== 'undefined' && stars) gpuPtsReg(stars);

function gpuPtsBuild(p)
{
    const T = TSL,
        {
            float,
            vec3,
            vec4,
            min,
            max,
            step,
            distance,
            tan,
            cameraPosition,
            modelWorldMatrix,
            instancedBufferAttribute,
            uniform,
            texture,
            uv
        } = T,
        m = p.material,
        g = p.geometry,
        pa = g.attributes.position,
        ca = g.attributes.color;
    if (p.__gs)
    {
        p.remove(p.__gs);
        try
        {
            p.__gs.material.dispose()
        }
        catch (e)
        {}
    }
    const c5 = !!(m.uniforms && m.uniforms.scale && m.uniforms.size),
        U = m.uniforms ||
        {},
        map = c5 ? (U.map && U.map.value) : m.map;
    const sm = new THREE.SpriteNodeMaterial(
    {
        transparent: m.transparent !== false,
        depthWrite: !!m.depthWrite,
        depthTest: m.depthTest !== false,
        blending: m.blending,
        fog: m.fog !== false && !c5,
        sizeAttenuation: true
    });
    /* the node needs real per-instance buffers: wrap the Points' own arrays (gpuPtsCount re-uploads when the game bumps the originals) */
    const wr = a =>
        {
            const w = new THREE.InstancedBufferAttribute(a.array, a.itemSize);
            w.setUsage(THREE.DynamicDrawUsage);
            w._src = a;
            w._v = a.version;
            return w
        },
        wp = wr(pa),
        wc = ca ? wr(ca) : null;
    p.__gw = [wp, wc];
    const P = instancedBufferAttribute(wp);
    sm.positionNode = P;
    const uO = uniform(1).onRenderUpdate(() => c5 ? U.opacity.value : m.opacity),
        uC = uniform(new THREE.Color(1, 1, 1)).onRenderUpdate(() => c5 ? _gpW : m.color || _gpW);
    let col = vec3(uC),
        a = float(uO);
    if (wc && (c5 || m.vertexColors)) col = col.mul(instancedBufferAttribute(wc));
    if (map)
    {
        const t = texture(map, uv());
        col = col.mul(t.rgb);
        a = a.mul(t.a);
        sm.alphaTest = .01
    }
    sm.colorNode = vec4(col, a);
    /* WebGL point size in pixels -> world size at the point's distance d (H = drawing-buffer height, th = tan(fov/2)) */
    const uS = uniform(1).onRenderUpdate(() => c5 ? U.size.value * U.scale.value : m.size * R.getPixelRatio()),
        uK = uniform(1).onRenderUpdate(() => 2 * Math.tan((cam.fov || 60) * Math.PI / 360) / Math.max(1, innerHeight * R.getPixelRatio())),
        uTh = uniform(.5).onRenderUpdate(() => Math.tan((cam.fov || 60) * Math.PI / 360));
    const d = distance(cameraPosition, modelWorldMatrix.mul(vec4(P, 1)).xyz);
    sm.scaleNode = c5 ? min(uS, d.mul(90)).mul(uK).mul(step(.3, d)) : m.sizeAttenuation !== false ? uS.mul(uTh) : uS.mul(d).mul(uK);
    gpuUniq(sm);
    const s = new THREE.Sprite(sm);
    s.frustumCulled = false;
    s.renderOrder = p.renderOrder;
    s.userData.noMerge = 1;
    s.raycast = () =>
    {};
    p.add(s);
    p.__gs = s;
    p.__gpa = pa;
    p.__gm = m;
    gpuPtsCount(p)
}
const _gpW = new THREE.Color(1, 1, 1);

function gpuPtsCount(p)
{
    for (const w of p.__gw)
        if (w)
        {
            if (w._src.array !== w.array)
            {
                p.__gpa = null;
                return
            }
            if (w._src.version !== w._v)
            {
                w._v = w._src.version;
                w.needsUpdate = true
            }
        } const s = p.__gs,
        pa = p.__gpa,
        dr = p.geometry.drawRange;
    s.count = Math.max(0, Math.min(pa.count - (dr.start || 0), dr.count === Infinity ? pa.count : dr.count));
    s.renderOrder = p.renderOrder
}

function gpuPtsTick()
{
    for (const p of GPTS)
    {
        try
        {
            const pa = p.geometry && p.geometry.attributes.position;
            if (!pa) continue;
            if (!p.__gs || p.__gpa !== pa || p.__gm !== p.material) gpuPtsBuild(p);
            else gpuPtsCount(p)
        }
        catch (e)
        {
            console.warn('GPU points', e);
            GPTS.delete(p)
        }
    }
}
/* V542 WebGPU ignores material.envMapIntensity when the light comes from scene.environment (it uses scene.environmentIntensity instead), so
   every wall got the full sky reflection (blue brick at noon). Scene intensity = the game's usual .55, and materials asking for anything else
   get the environment map set on them directly, which makes WebGPU honour their own envMapIntensity. */
function gpuEnvMats(tex)
{
    if (!GPU || !tex) return;
    sc.environmentIntensity = .55;
    const f = m =>
    {
        if (!m || !m.isMeshStandardMaterial || m.isNodeMaterial) return;
        const ei = m.envMapIntensity;
        if (m.userData.envAuto || (!m.envMap && Math.abs(ei - .55) > .01))
        {
            if (m.envMap !== tex)
            {
                m.envMap = tex;
                m.userData.envAuto = 1;
                m.needsUpdate = true
            }
        }
    };
    sc.traverse(o =>
    {
        const m = o.material;
        if (Array.isArray(m)) m.forEach(f);
        else f(m)
    })
}
