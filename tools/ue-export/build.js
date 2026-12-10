// PLEDGE → Unreal export, part 3: assemble the pack in export/unreal from the static and runtime passes.
// node tools/ue-export/build.js [workdir]   (tools/ue-export/run.sh does all three steps)
// Every table is written twice: DT_*.json in Unreal's DataTable JSON format (canonical: keeps arrays and line breaks) and DT_*.csv
// for spreadsheets / CSV import. Row structs for every table are in Source/PledgeData/Public/PledgeDataTypes.h.
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../..');const W=process.argv[2]||path.join(ROOT,'export/unreal/Data');
const OUT=path.join(ROOT,'export/unreal'),D=path.join(OUT,'Data');fs.mkdirSync(path.join(D,'Cutscenes'),{recursive:true});
const R=JSON.parse(fs.readFileSync(path.join(W,'_runtime.json'))),L=JSON.parse(fs.readFileSync(path.join(W,'_static_lines.json'))),SC=JSON.parse(fs.readFileSync(path.join(W,'_static_scenes.json'))),CAST=JSON.parse(fs.readFileSync(path.join(W,'_static_cast.json')));
/* coordinates: game metres, Y up, right-handed (three.js) → Unreal centimetres, Z up, left-handed: X=x*100, Y=z*100, Z=y*100 (swapping two axes flips the handedness) */
const ux=v=>v==null||isNaN(v)?0:Math.round(v*1000)/10,uyaw=a=>a==null?0:Math.round((90-a*180/Math.PI)*100)/100;
const csvCell=v=>{if(v==null)v='';if(v&&typeof v==='object'&&!Array.isArray(v))v='('+Object.entries(v).map(([k,x])=>k+'='+x).join(',')+')';if(Array.isArray(v))v='('+v.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')+')';v=String(v).replace(/\r?\n/g,'\\n');return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
function table(name,rows,cols){fs.writeFileSync(path.join(D,name+'.json'),JSON.stringify(rows,null,1));fs.writeFileSync(path.join(D,name+'.csv'),[['Name'].concat(cols).join(',')].concat(rows.map(r=>[r.Name].concat(cols.map(c=>r[c])).map(csvCell).join(','))).join('\n')+'\n');return rows.length}
const chName=c=>(R.chapters&&R.chapters[c])||'';const counts={};
/* ---------- characters: the named NPCs (runtime) + the story cast spawned by scenes (static), merged by name */
const charRows=[],seen=new Map();
for(const c of R.chars){const id=c.key.replace(/[^A-Za-z0-9_]/g,'_');seen.set(c.name,id);charRows.push({Name:id,DisplayName:c.name,Title:c.title,Clique:c.clique,Level:c.lvl||1,HomeInterior:c.int,HomeLocation:{X:ux(c.x),Y:ux(c.z),Z:0},Named:true,Source:'NN.'+c.key})}
for(const c of CAST){if(seen.has(c.name))continue;const id=c.name.replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'');if(charRows.some(r=>r.Name===id))continue;seen.set(c.name,id);charRows.push({Name:id,DisplayName:c.name,Title:c.title,Clique:c.clique||c.house,Level:1,HomeInterior:'',HomeLocation:{X:0,Y:0,Z:0},Named:false,Source:c.file+':'+c.line+(c.fn?' ('+c.fn+')':'')})}
/* speaker resolution for dialogue: "Grant Ashby · …" strings, NN.key / C4.gm.key / C4.pt.key expressions, DANNY */
const byKey=new Map(R.chars.map(c=>[c.key,c.key.replace(/[^A-Za-z0-9_]/g,'_')]));
function speakerId(sp,key,rv){if(rv){if(rv.startsWith('NN.')&&byKey.has(rv.slice(3)))return byKey.get(rv.slice(3));if(rv.startsWith('NN.')){const k=rv.slice(3),f=charRows.find(r=>r.DisplayName.toLowerCase().split(' ')[0]===k.toLowerCase());return f?f.Name:k}if(seen.has(rv))return seen.get(rv);const f=charRows.find(r=>r.DisplayName.split(' ')[0]===rv||r.DisplayName===rv);if(f)return f.Name}if(!sp)return'';if(sp==='(narration)'||sp==='(title)'||sp==='(checklist)')return sp.replace(/[()]/g,'').toUpperCase();if(key==='danny')return'Danny';const nm=sp.split(' · ')[0].trim();if(seen.has(nm))return seen.get(nm);if(byKey.has(key))return byKey.get(key);if(key&&key.length>2){const k=key.toLowerCase(),f=charRows.find(r=>r.DisplayName.toLowerCase().split(' ')[0]===k)||charRows.find(r=>r.Name.toLowerCase().split('_').includes(k));if(f)return f.Name}return''}
counts.Characters=table('DT_Characters',charRows,['DisplayName','Title','Clique','Level','HomeInterior','HomeLocation','Named','Source']);
/* ---------- cliques and their bark lines */
counts.Cliques=table('DT_Cliques',R.cliques.map(c=>({Name:c.key,DisplayName:c.n||c.key,Color:c.c||'',ShirtColor:'#'+(c.shirt||0).toString(16).padStart(6,'0'),PantsColor:'#'+(c.pants||0).toString(16).padStart(6,'0'),FemaleShare:c.fem??0.5,LevelMin:(c.lv||[1,1])[0],LevelMax:(c.lv||[1,1])[1]})),['DisplayName','Color','ShirtColor','PantsColor','FemaleShare','LevelMin','LevelMax']);
const barks=[];R.cliques.forEach(c=>(c.say||[]).forEach((t,i)=>barks.push({Name:c.key+'_'+i,Clique:c.key,Text:t})));counts.CliqueBarks=table('DT_CliqueBarks',barks,['Clique','Text']);
/* ---------- ambient chat (CHAT: scripted two-person conversations, greetings, reactions, solo lines; {slot} words filled at runtime) */
const amb=[];const C=R.chat||{};for(const[k,v]of Object.entries(C)){if(k==='slots')continue;const put=(cat,arr)=>arr.forEach((t,i)=>{if(typeof t==='string')amb.push({Name:cat+'_'+i,Category:cat,Lines:t.split('|'),Alternating:t.includes('|')})});if(Array.isArray(v))put(k,v);else if(v&&typeof v==='object')for(const[s,a]of Object.entries(v))if(Array.isArray(a))put(k+'.'+s,a)}
counts.AmbientChat=table('DT_AmbientChat',amb,['Category','Lines','Alternating']);fs.writeFileSync(path.join(D,'AmbientChatSlots.json'),JSON.stringify(C.slots||{},null,1));
/* ---------- interiors */
counts.Interiors=table('DT_Interiors',R.ints.map(I=>({Name:I.id,DisplayName:I.name,Origin:{X:ux(I.x0),Y:ux(I.z0),Z:0},SizeCm:{X:ux(I.w),Y:ux(I.d)},InteractableCount:I.objs})),['DisplayName','Origin','SizeCm','InteractableCount']);
/* ---------- combat */
counts.Attacks=table('DT_Attacks',R.atk.map(a=>({Name:a.id,Duration:a.d,DamageMul:a.m,RangeCm:ux(a.r),PushCm:ux(a.push||0),IsKick:a.id[0]==='k'})),['Duration','DamageMul','RangeCm','PushCm','IsKick']);
counts.HitFeel=table('DT_HitFeel',R.feel.map(f=>({Name:f.id,HitStop:f.hitstop,Trauma:f.trauma,FovKick:f.fovKick,SparkSize:f.sparkSize,SparkColor:f.sparkColor,RumbleStrong:f.rumbleStrong,RumbleWeak:f.rumbleWeak,RumbleMs:f.rumbleMs})),['HitStop','Trauma','FovKick','SparkSize','SparkColor','RumbleStrong','RumbleWeak','RumbleMs']);
counts.BossMoves=table('DT_BossMoves',R.bossMoves.map(m=>({Name:m.id,DisplayName:m.name,Element:m.element,CloseRange:m.close})),['DisplayName','Element','CloseRange']);
/* ---------- cutscenes: one Sequencer script per scene (ordered beats, args converted where they are plain numbers) */
const sceneIx=[];const sceneByFn=new Map();
for(const s of SC){const id=s.id.split('@')[0].replace(/[^A-Za-z0-9_]/g,'_')+(SC.filter(x=>x.id.split('@')[0]===s.id.split('@')[0]).length>1?'_L'+s.line:'');s.uid=id;if(s.fn&&!sceneByFn.has(s.fn))sceneByFn.set(s.fn,id);
  const beats=s.beats.map((b,i)=>{const o={i,beat:b.beat,depth:b.depth,line:b.line,args:b.args};
    if(b.beat==='c4Shot'){/* camera position, look-at, blend seconds */o.camera={position:b.args[0]&&(b.args[0].expr||b.args[0].text),lookAt:b.args[1]&&(b.args[1].expr||b.args[1].text),blend:b.args[2]?Number(b.args[2].text||0):0}}
    if(b.beat==='c4Wt')o.wait=Number((b.args[0]||{}).text)||null;
    if(b.beat==='c1Line'||b.beat==='c1Say'||b.beat==='bubble'){o.speaker=b.args[0]&&(b.args[0].expr||b.args[0].text);o.text=b.args[1]&&(b.args[1].text||b.args[1].expr);if(b.args[2])o.reply=b.args[2].text||b.args[2].expr}
    return o});
  fs.writeFileSync(path.join(D,'Cutscenes',id+'.json'),JSON.stringify({id,function:s.fn,quest:s.quest,step:s.step,source:s.file+':'+s.line,beats},null,1));
  sceneIx.push({Name:id,Function:s.fn,QuestId:s.quest||'',StepIndex:s.step==null?-1:s.step,BeatCount:beats.length,DialogueLines:beats.filter(b=>b.text).length,CameraShots:beats.filter(b=>b.beat==='c4Shot').length,Source:s.file+':'+s.line})}
/* link scenes to the quest steps that run them (the step's run/start source names the scene function) */
const stepScene=(st)=>{const srcs=[st.run,st.start].filter(Boolean).join(' ');for(const[fn,id]of sceneByFn)if(new RegExp('\\b'+fn+'\\(').test(srcs))return id;return''};
/* ---------- quests and steps */
const qRows=[],sRows=[];
for(const q of R.quests){qRows.push({Name:q.id,Chapter:q.ch??0,ChapterName:chName(q.ch),Type:q.main?'Main':'Side',Title:q.name,Giver:q.who&&byKey.get(q.who)||q.who||'',Prereqs:Array.isArray(q.pre)?q.pre:[],StepCount:q.steps.length,Description:q.desc||''});
  for(const st of q.steps){const sc=stepScene(st);if(sc){const ix=sceneIx.find(x=>x.Name===sc);if(ix&&!ix.QuestId){ix.QuestId=q.id;ix.StepIndex=st.i}}
    sRows.push({Name:q.id+'_'+String(st.i).padStart(2,'0'),QuestId:q.id,Index:st.i,Type:st.t,Objective:st.label||(typeof st.lab==='string'?st.lab.trim():'')||'',Title:st.title||'',Speaker:st.sp||'',Text:st.tx||'',Choices:st.choices||[],Location:st.x!=null?{X:ux(st.x),Y:ux(st.z),Z:0}:{X:0,Y:0,Z:0},HasLocation:st.x!=null,RadiusCm:st.r!=null?ux(st.r):0,TimeWindow:Array.isArray(st.when)?st.when:[],SceneId:sc,Fight:st.foes?JSON.stringify(st.foes):'',Logic:[st.ok&&('done when: '+st.ok),st.start&&('on start: '+st.start),st.run&&!sc&&('runs: '+st.run)].filter(Boolean).join(' | ').slice(0,900)})}}
counts.Quests=table('DT_Quests',qRows,['Chapter','ChapterName','Type','Title','Giver','Prereqs','StepCount','Description']);
counts.QuestSteps=table('DT_QuestSteps',sRows,['QuestId','Index','Type','Objective','Title','Speaker','Text','Choices','Location','HasLocation','RadiusCm','TimeWindow','SceneId','Fight','Logic']);
counts.Cutscenes=table('DT_Cutscenes',sceneIx,['Function','QuestId','StepIndex','BeatCount','DialogueLines','CameraShots','Source']);
/* ---------- dialogue: every written line, with its speaker resolved where possible and the quest/step/scene it belongs to */
const dRows=L.filter(l=>l.text).map(l=>{const sc=l.fn&&sceneByFn.get(l.fn)||'';const ix=sc&&sceneIx.find(x=>x.Name===sc);return{Name:l.id,Kind:l.kind,SpeakerId:speakerId(l.speaker,l.speakerKey,l.resolved),SpeakerRaw:l.speaker,Text:l.text,Replies:l.replies||[],CardTitle:l.title||'',QuestId:l.quest||(ix&&ix.QuestId)||'',StepIndex:l.step!=null?l.step:(ix?ix.StepIndex:-1),SceneId:sc,Order:l.order??0,Source:l.file+':'+l.line+(l.fn?' ('+l.fn+')':'')}});
counts.Dialogue=table('DT_Dialogue',dRows,['Kind','SpeakerId','SpeakerRaw','Text','Replies','CardTitle','QuestId','StepIndex','SceneId','Order','Source']);
/* ---------- save schema */
fs.writeFileSync(path.join(D,'SaveSchema.json'),JSON.stringify({note:'Fields of the game state S as saved in localStorage ('+R.saveKeys.join(', ')+'). Map these to a USaveGame subclass; never rename the web save keys.',fields:R.schema},null,1));
/* ---------- the readable script: chapters → quests → steps, with the lines of each step's scene in order */
let md='# PLEDGE: story script\n\nGenerated from the game ('+R.version+') by tools/ue-export. Chapter → quest → step, with every written line in play order. Speaker IDs match DT_Characters.\n';
const chs=[...new Set(qRows.map(q=>q.Chapter))].sort((a,b)=>a-b);
for(const c of chs){md+='\n## Chapter '+c+(chName(c)?': '+chName(c):'')+'\n';for(const q of qRows.filter(q=>q.Chapter===c).sort((a,b)=>(a.Type>b.Type?1:-1))){md+='\n### '+q.Title+' ('+q.Name+', '+q.Type.toLowerCase()+(q.Giver?', from '+q.Giver:'')+')\n';
    for(const s of sRows.filter(s=>s.QuestId===q.Name)){const head=s.Type==='go'?'Go: '+s.Objective:s.Type==='cond'?'Objective: '+s.Objective.replace(/\n/g,' ').trim():s.Type==='card'?'Card: '+s.Title:s.Type==='cine'?'Scene'+(s.SceneId?' `'+s.SceneId+'`':''):s.Type;md+='\n'+(s.Index+1)+'. '+head+'\n';
      if(s.Type==='card'&&s.Text)md+='   > **'+(s.Speaker||'')+'**: '+s.Text.replace(/\n+/g,' ')+(s.Choices.length?'  \n   > _Danny: '+s.Choices.join(' / ')+'_':'')+'\n';
      const ls=dRows.filter(d=>(d.SceneId&&d.SceneId===s.SceneId)||(!d.SceneId&&d.QuestId===q.Name&&d.StepIndex===s.Index&&d.Kind!=='card'));for(const d of ls.slice(0,80))md+='   - '+(d.SpeakerId||d.SpeakerRaw||'?')+': '+d.Text.replace(/\n+/g,' ')+(d.Replies.length?' _(Danny: '+d.Replies.join(' / ')+')_':'')+'\n'}}}
fs.writeFileSync(path.join(OUT,'STORY.md'),md);
fs.writeFileSync(path.join(D,'manifest.json'),JSON.stringify({gameVersion:R.version,generated:new Date().toISOString().slice(0,10),tables:counts,cutsceneFiles:sceneIx.length,coordinates:'Unreal cm, Z up: X=x*100, Y=z*100, Z=y*100; yaw(deg)=90-face(rad)*180/PI'},null,1));
console.log('export/unreal:',JSON.stringify(counts));
