// PLEDGE → Unreal export, part 1: static pass over src/js (no game running).
// Pulls every written line of story text and every cutscene's ordered beats straight out of the source with a JS parser,
// tagged with where it lives (file:line, the function it's in, the quest id and step index when it's inside a quest).
// Output: JSON on stdout-free files in the out dir given as argv[2].
const fs=require('fs'),path=require('path'),acorn=require('acorn');
const ROOT=path.resolve(__dirname,'../..'),OUT=process.argv[2]||path.join(ROOT,'export/unreal/Data');
const order=fs.readFileSync(path.join(ROOT,'src/order.txt'),'utf8').split('\n').map(s=>s.trim()).filter(s=>s.startsWith('js/'));
/* calls that put words on screen: name → how to read the arguments */
const SPEECH={c1Line:'line',c1Say:'bubble',bubble:'bubble',c1Sub:'subtitle',big:'title',C_:'card',c1Card:'card',card:'cardObj',c8Lines:'lines',c5List:'checklist'};
/* calls that make up a cutscene timeline (in source order) */
const BEATS=new Set(['c1CineOn','c1CineOff','c7Cine','c1Hud','c4ShotF','c4CamOn','c4CamOff','c4Shot','c4Follow','c4Wt','c4To','c4ToF','c4Face','c4Look','c4DanAt','c4DanTo','c4Dup','c4Pup','c4Person','c4Off','c4Fade','c4Confetti','c4Roar','c4Song','c1Line','c8Lines','c1Sub','c1Say','bubble','big','sfx','tone','noise','goIn','goOut','c6Cine','c8Cine','c4Cine','dmgNum','c1Card','C_','card','c4StandsOn','c4Band']);
/* functions the quests run as cutscene steps (from the runtime pass, when it has run): each one is a scene even without the c4 camera */
const SCENEFN=new Set();try{const R=JSON.parse(fs.readFileSync(path.join(OUT,'_runtime.json')));for(const q of R.quests)for(const st of q.steps){if(st.t!=='cine'&&!st.start)continue;for(const t of[st.run,st.start]){if(!t)continue;const m=t.match(/^(?:async\s+)?function\s+([\w$]+)/);if(m)SCENEFN.add(m[1]);for(const c of t.matchAll(/\b([a-z]\w*(?:Cine|Scene|Intro|Outro|End|Reveal|Talk|Run|Win|Office|Arrive|Kickoff|Ambulance|Party|Pick)\w*)\(/g))SCENEFN.add(c[1])}}}catch(e){}
let SRC='',FILE='';const src=n=>SRC.slice(n.start,n.end);const lineOf=n=>SRC.slice(0,n.start).split('\n').length;
function str(n){if(!n)return null;if(n.type==='Literal')return typeof n.value==='string'?n.value:String(n.value);
  if(n.type==='TemplateLiteral'){let s='';n.quasis.forEach((q,i)=>{s+=q.value.cooked;if(n.expressions[i])s+='{'+src(n.expressions[i])+'}'});return s}
  if(n.type==='BinaryExpression'&&n.operator==='+'){const a=str(n.left),b=str(n.right);return (a??'{'+src(n.left)+'}')+(b??'{'+src(n.right)+'}')}
  if(n.type==='ConditionalExpression'){const a=str(n.consequent),b=str(n.alternate);if(a!=null&&b!=null)return a+' / '+b}
  if(n.type==='CallExpression'&&n.callee.name==='pick'&&n.arguments[0]&&n.arguments[0].type==='ArrayExpression')return n.arguments[0].elements.map(str).filter(x=>x!=null).join(' | ');
  return null}
const calleeName=c=>c.callee.type==='Identifier'?c.callee.name:(c.callee.type==='MemberExpression'&&!c.callee.computed?c.callee.property.name:null);
const speakerKey=s=>{if(!s||s==='null'||s==='0')return'';if(/ · /.test(s)&&!/[\[\](){}]/.test(s))return s.split(' · ')[0].trim();if(/DANNY|^P$|PM\b/.test(s))return'danny';const m=s.match(/([A-Za-z_$][\w$]*)\s*\]?\s*$/);return m?m[1]:s};
const lines=[],scenes=[],quests=[],cast=[];let LID=0;
/* the context: walk with an explicit ancestor stack */
function ctxOf(stack){let fn=null,qid=null,step=null,stepFn=null;
  for(let i=stack.length-1;i>=0;i--){const n=stack[i],p=stack[i-1];
    if(!fn&&(n.type==='FunctionDeclaration'&&n.id))fn=n.id.name;
    if(!fn&&(n.type==='ArrowFunctionExpression'||n.type==='FunctionExpression')&&p){if(p.type==='VariableDeclarator'&&p.id.name)fn=p.id.name;else if(p.type==='Property'&&p.key)stepFn=stepFn||(p.key.name||p.key.value)}
    if(n.type==='ObjectExpression'&&!qid){const idp=n.properties.find(q=>q.key&&(q.key.name==='id')&&q.value.type==='Literal'&&typeof q.value.value==='string'),stp=n.properties.find(q=>q.key&&q.key.name==='steps');if(idp&&stp){qid=idp.value.value;
        /* which step: the element of the steps array this node sits in */
        for(let j=i+1;j<stack.length;j++){const a=stack[j];if(a.type==='ArrayExpression'&&stack[j-1]&&(stack[j-1].type==='ArrowFunctionExpression'||stack[j-1].type==='ReturnStatement')){const el=stack[j+1];step=a.elements.indexOf(el);break}}}}}
  return{fn,qid,step,stepFn}}
/* a speaker written as a local variable: look for how the enclosing function(s) made it (name:'…' on a spawn, NN.key, C4.xx.key, find(…name…)) */
function resolveVar(v,stack){if(!/^[A-Za-z_$][\w$]*$/.test(v))return null;for(let i=stack.length-1;i>=0;i--){const f=stack[i];if(!/Function/.test(f.type))continue;const t=src(f);
    const re=new RegExp('\\b'+v.replace(/\$/g,'\\$')+'\\s*=\\s*([^;]{0,400})');const m=t.match(re);if(!m)continue;const rhs=m[1];
    let k=rhs.match(/^\s*c\d(?:Dup|K|Cast|Who|N|Get)\(\s*['"](\w+)['"]/);if(k)return'NN.'+k[1];k=rhs.match(/name:\s*['"]([^'"]+)['"]/);if(k)return k[1];k=rhs.match(/\bNN\.(\w+)/);if(k)return'NN.'+k[1];k=rhs.match(/C\d\.(?:pt|gm|cast|st)\.(\w+)/);if(k)return'NN.'+k[1];k=rhs.match(/c2a===['"](\w+)['"]/);if(k)return'NN.'+k[1];k=rhs.match(/name\)?\s*===?\s*['"]([^'"]+)['"]/);if(k)return k[1];k=rhs.match(/\/\^?([A-Z][a-z]+)/);if(k)return k[1]}return null}
function speech(kind,name,c,stack){const a=c.arguments,cx=ctxOf(stack),base={file:FILE,line:lineOf(c),fn:cx.fn||'',quest:cx.qid||'',step:cx.step,call:name};
  const push=(sp,text,replies,extra)=>{if(text==null||text==='null'||/^-?[\d.]+$/.test(text)||!String(text).trim())return;const rv=sp&&resolveVar(sp.trim(),stack);const sp2=rv?(rv.startsWith('NN.')?rv:rv):sp;lines.push(Object.assign({id:'L'+String(++LID).padStart(5,'0'),kind,speaker:sp||'',resolved:rv||'',speakerKey:speakerKey(rv?(rv.startsWith('NN.')?rv.slice(3):rv):sp),text,replies:replies||[]},base,extra||{}))};
  if(kind==='line'){push(src(a[0]||{start:0,end:0}),str(a[1]),a[2]?[str(a[2])??'{'+src(a[2])+'}']:[])}
  else if(kind==='bubble')push(a[0]?src(a[0]):'',str(a[1]));
  else if(kind==='subtitle'||kind==='title')push(kind==='subtitle'?'(narration)':'(title)',str(a[0]));
  else if(kind==='checklist'){push('(checklist)',str(a[0]),a[1]&&a[1].type==='ArrayExpression'?a[1].elements.map(e=>str(e.type==='ArrayExpression'?e.elements[0]:e)).filter(Boolean):[])}
  else if(kind==='card'){/* C_(title,speaker,text,choices) */const ch=a[3]&&a[3].type==='ArrayExpression'?a[3].elements.map(e=>e&&e.type==='ArrayExpression'?str(e.elements[0]):str(e)).filter(x=>x!=null):[];push(str(a[1])??(a[1]?src(a[1]):''),str(a[2]),ch,{title:str(a[0])||''})}
  else if(kind==='cardObj'){const o=a[0];if(!o||o.type!=='ObjectExpression')return;const g=k=>{const p=o.properties.find(q=>q.key&&(q.key.name===k||q.key.value===k));return p&&p.value};const ch=g('ch');push(str(g('sp'))??(g('sp')?src(g('sp')):''),str(g('text')),ch&&ch.type==='ArrayExpression'?ch.elements.map(e=>e&&e.type==='ArrayExpression'?str(e.elements[0]):null).filter(x=>x!=null):[],{title:str(g('title'))||''})}
  else if(kind==='lines'){const arr=a[0];if(!arr||arr.type!=='ArrayExpression')return;let k=0;for(const e of arr.elements){if(!e)continue;if(e.type==='ArrayExpression'){const sp=e.elements[0]?src(e.elements[0]):'';push(sp==='null'?'(narration)':sp,str(e.elements[1]),e.elements[2]&&e.elements[2].type!=='Literal'?[]:[],{order:k++})}}}}
function walk(n,stack){if(!n||typeof n.type!=='string')return;stack.push(n);
  if(n.type==='CallExpression'){const nm=calleeName(n);if(nm&&SPEECH[nm])try{speech(SPEECH[nm],nm,n,stack)}catch(e){}}
  /* the story cast: every person a scene spawns with a name (c4Person / c4Pup / c4Dup … {name:'…',title:'…'}) */
  if(n.type==='CallExpression'){const nm=calleeName(n);if(nm&&/^(c\dPerson|c\dPup|c\dDup|spawn)$/.test(nm)){const o=n.arguments.find(x=>x&&x.type==='ObjectExpression');if(o){const g=k=>{const p=o.properties.find(q=>q.key&&(q.key.name===k||q.key.value===k));return p?str(p.value):null};const name=g('name');if(name&&!/[{}]/.test(name)){const cx=ctxOf(stack);cast.push({name,title:g('title')||'',clique:n.arguments[0]?(str(n.arguments[0])||''):'',house:g('house')||'',quest:cx.qid||'',fn:cx.fn||'',file:FILE,line:lineOf(n)})}}}}
  /* a cutscene: any function whose own body (and arrow callbacks inside it) uses the cutscene camera */
  if((n.type==='FunctionDeclaration'||n.type==='ArrowFunctionExpression'||n.type==='FunctionExpression')&&n.body&&!isInsideScene(stack)){
    const body=src(n.body);
    if(/\bc4Shot\(|\bc4CamOn\(|\bc4Follow\(|\bc1CineOn\(|\bc[678]Cine\(/.test(body)||(n.type==='FunctionDeclaration'&&n.id&&SCENEFN.has(n.id.name))){
      const cx=ctxOf(stack),beats=[];collectBeats(n.body,beats,0);
      if(beats.length>1){const nm=cx.fn||((cx.qid||'scene')+'_'+cx.step);scenes.push({id:nm+'@'+FILE.replace(/^js\//,'').replace(/\.js$/,'')+':'+lineOf(n),fn:cx.fn||'',quest:cx.qid||'',step:cx.step,file:FILE,line:lineOf(n),beats});n.__scene=1}}}
  for(const k in n){if(k==='__scene')continue;const v=n[k];if(Array.isArray(v))v.forEach(x=>walk(x,stack));else if(v&&typeof v.type==='string'&&k!=='parent')walk(v,stack)}
  stack.pop()}
function isInsideScene(stack){return stack.slice(0,-1).some(s=>s.__scene)}
function collectBeats(n,out,depth){if(!n||typeof n.type!=='string')return;
  if(n.type==='CallExpression'){const nm=calleeName(n);if(nm&&BEATS.has(nm)){const args=n.arguments.map(a=>{const s=str(a);return s!=null&&a.type!=='Identifier'?{text:s}:{expr:src(a).slice(0,240)}});out.push({beat:nm,line:lineOf(n),depth,args});
      if(nm==='c8Lines'||nm==='c1Line'){/* text already in args */}}}
  const deeper=(n.type==='ArrowFunctionExpression'||n.type==='FunctionExpression')?1:0;
  for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(x=>collectBeats(x,out,depth+deeper));else if(v&&typeof v.type==='string')collectBeats(v,out,depth+deeper)}}
for(const f of order){FILE=f;SRC=fs.readFileSync(path.join(ROOT,'src',f),'utf8');let ast;try{ast=acorn.parse(SRC,{ecmaVersion:'latest',sourceType:'script',allowReturnOutsideFunction:true,allowAwaitOutsideFunction:true})}catch(e){console.error('parse',f,e.message);continue}walk(ast,[])}
fs.mkdirSync(OUT,{recursive:true});
fs.writeFileSync(path.join(OUT,'_static_lines.json'),JSON.stringify(lines));fs.writeFileSync(path.join(OUT,'_static_scenes.json'),JSON.stringify(scenes));fs.writeFileSync(path.join(OUT,'_static_cast.json'),JSON.stringify(cast));
console.log('static: lines',lines.length,'scenes',scenes.length,'beats',scenes.reduce((a,s)=>a+s.beats.length,0));
