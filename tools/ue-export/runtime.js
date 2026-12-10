// PLEDGE → Unreal export, part 2: runtime pass. Boots the built game headless once and dumps the live data tables
// (quests with their evaluated steps, named characters, cliques, interiors, attacks, hit feel, boss moves, ambient chat,
// the save-state schema) to _runtime.json in the out dir given as argv[2].
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../..');const {INIT}=require(ROOT+'/tools/run.js');const {chromium}=require('playwright');
const OUT=process.argv[2]||path.join(ROOT,'export/unreal/Data');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:800,height:450}});
  p.on('pageerror',e=>{});await p.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());await p.addInitScript(INIT);
  await p.goto('file://'+ROOT+'/dist/PLEDGE.html?test&seed=1',{waitUntil:'commit',timeout:0});await p.waitForFunction(()=>window.PLEDGE_READY,null,{timeout:600000,polling:250});
  const data=await p.evaluate(()=>{
    const prim=(o,depth=0)=>{if(o==null)return o;const t=typeof o;if(t==='string'||t==='number'||t==='boolean')return o;if(t==='function'){return{fn:String(o).slice(0,400)}}
      if(depth>3)return undefined;if(Array.isArray(o))return o.slice(0,5000).map(x=>prim(x,depth+1));if(o.isObject3D||o.isMaterial||o.isTexture||o.isBufferGeometry||o instanceof HTMLElement)return undefined;
      const r={};for(const k of Object.keys(o)){if(k==='g'||k==='bub'||k==='tag'||k==='P'||k==='pup'||k==='rag')continue;const v=prim(o[k],depth+1);if(v!==undefined)r[k]=v}return r};
    const callLab=s=>{try{return typeof s.lab==='function'?String(s.lab()):s.lab}catch(e){return null}};
    /* quests: evaluate steps() against a neutral state; anything that throws keeps its source */
    const quests=M.map(m=>{let steps=[];try{steps=m.steps()}catch(e){steps=[{t:'error',err:e.message}]}
      return{id:m.id,ch:m.ch??null,main:!!m.main,side:!!m.side,name:m.name||'',who:m.who||'',at:prim(m.at),pre:prim(m.pre),desc:m.desc||'',
        steps:steps.map((s,i)=>{const o={i,t:s.t||'?'};for(const k of['label','title','sp','tx','r','x','z','when','press','act','goal','int','foes','boss','lab','dojoBoss','ch','items'])if(s[k]!==undefined){o[k]=k==='lab'?callLab(s):prim(s[k])}
          if(s.ch&&Array.isArray(s.ch))o.choices=s.ch.map(c=>Array.isArray(c)?c[0]:c);if(s.run)o.run=String(s.run).slice(0,600);if(s.ok)o.ok=String(s.ok).slice(0,300);if(s.start)o.start=String(s.start).slice(0,300);return o})}});
    const chars=Object.entries(NN).map(([k,n])=>({key:k,name:n.name,title:n.title||'',clique:n.cl||'',lvl:n.lvl??null,x:n.hx??n.x,z:n.hz??n.z,int:n.int||'',look:prim(n.look||n.app||n.opts||null),named:!!n.named}));
    const cliques=Object.entries(CL).map(([k,c])=>Object.assign({key:k},prim(c)));
    const ints=Object.entries(INT).map(([k,I])=>({id:k,name:I.name||I.label||'',x0:I.x0,z0:I.z0,w:I.w,d:I.d,door:prim(I.door||null),floors:I.floors||null,objs:(I.objs||[]).length}));
    const atk=Object.entries(ATK).map(([k,a])=>Object.assign({id:k},prim(a)));
    const feel=typeof FEELK!=='undefined'?Object.entries(FEELK).map(([k,a])=>({id:k,hitstop:a.hs,trauma:a.tr,fovKick:a.fov,sparkSize:a.sz,sparkColor:a.col,rumbleStrong:a.rb[0],rumbleWeak:a.rb[1],rumbleMs:a.rb[2]})):[];
    const bossMoves=typeof DBMOVES!=='undefined'?Object.entries(DBMOVES).map(([k,m])=>({id:k,name:m.name||k,element:m.el||'',close:!!m.close})):[];
    const chat=typeof CHAT!=='undefined'?prim(CHAT,0):null;
    const schema={};const walkS=(o,pre,d)=>{for(const k of Object.keys(o||{})){const v=o[k],t=Array.isArray(v)?'array':typeof v;if(t==='object'&&v&&d<2){schema[pre+k]='object';walkS(v,pre+k+'.',d+1)}else schema[pre+k]=t==='object'?'object':t}};walkS(S,'',0);
    const majors=typeof MAJORS!=='undefined'?prim(MAJORS):null;
    return{chapters:CHN.slice(),version:typeof PLEDGEV!=='undefined'?PLEDGEV:'',quests,chars,cliques,ints,atk,feel,bossMoves,chat,schema,majors,saveKeys:['pledge.save.v1','pledge.save.s2','pledge.save.s3','pledge.slot']}});
  fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(OUT,'_runtime.json'),JSON.stringify(data));console.log('runtime: quests',data.quests.length,'steps',data.quests.reduce((a,q)=>a+q.steps.length,0),'chars',data.chars.length,'cliques',data.cliques.length,'interiors',data.ints.length,'attacks',data.atk.length);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
