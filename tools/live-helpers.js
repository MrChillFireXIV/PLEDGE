/* tools/live-helpers.js: LT, quick quest positioning for the live test server (loaded after the story drivers; joined onto one line, so block comments only).
   await LT.quest('dojo',11)  jump to quest 'dojo' step 11 and return once the game is playable there (cutscenes before it are skipped)
   await LT.settle()          like clear, but waits until play mode has held for 40 frames (no cutscene still starting)
   await LT.clear()           skip running cutscenes, click through cards/wheels, close minigame screens, until mode is 'play'
   await LT.adv(120)          step 120 frames, clicking through any card/wheel on the way (cutscenes play)
   await LT.until(()=>cond,600)  step (clicking through) until cond() is true; returns true/false
   LT.at(x,z,face)            put Danny outside at x,z
   LT.st()                    one-line state: quest, step, step type, mode, cutscene, Danny position, hp
   STORY / CUTSCENE TESTING (V513)
   LT.play('dojo2',9)         start quest step 9 LIVE (its cutscene plays, not skipped): earlier steps are skipped, then step 9 starts
   LT.line()                  the conversation box right now: {who,text,replies:[...]} (finishes the typing), or null
   await LT.next(frames)      play on until a NEW line / subtitle / title card shows (or the scene ends); returns it. Does not click.
   await LT.say(re,frames)    play on (answering with the first reply) until a line matching re shows; returns it or null
   await LT.transcript(n)     play the scene to the end (or n lines), answering with the first reply; returns all lines as text
   LT.who('Ren')              find a character (NPC or cutscene puppet) by name
   LT.facing(a,b)             how far a is turned away from facing b, in degrees (0 = looking right at b)
   tools/lv film NAME <<'EOF' LT.play('dojo2',9) EOF   one command: plays the scene, screenshots every line, writes NAME.txt + a captioned contact sheet NAME.png */
window.LT={
 W:ms=>new Promise(r=>setTimeout(r,ms)),
 tap(){if(mode==='card'||mode==='wheel'){T3.click(0);return 1}return 0},
 async clear(max=400){for(let i=0;i<max;i++){if(mode==='play'&&!CINE&&(typeof GRAB==='undefined'||!GRAB.on))return true;if(CINE&&i%15===3){try{cineSkip()}catch(e){}}if(!LT.tap()&&mode!=='play'&&!CINE&&mode!=='card'&&mode!=='wheel'){try{const e=document.getElementById(mode);if(e)e.hidden=true}catch(e){}mode='play'}RT.step(3);await LT.W(4)}return false},
 async settle(max=1500){let calm=0;for(let i=0;i<max&&calm<40;i++){const ok=mode==='play'&&!CINE&&(typeof GRAB==='undefined'||!GRAB.on);calm=ok?calm+1:0;if(!ok){if(CINE&&i%15===3){try{cineSkip()}catch(e){}}LT.tap();if(mode!=='play'&&!CINE&&mode!=='card'&&mode!=='wheel'){try{const e=document.getElementById(mode);if(e)e.hidden=true}catch(e){}mode='play'}}RT.step(2);await LT.W(3)}return calm>=40},
 async adv(n=60){for(let i=0;i<n;i+=2){LT.tap();RT.step(2);await LT.W(3)}return LT.st()},
 async until(fn,max=900){for(let i=0;i<max;i+=2){try{if(fn())return true}catch(e){}LT.tap();RT.step(2);await LT.W(3)}return false},
 at(x,z,face){goOut(x,z);if(face!=null)P.face=face;RT.step(1);return LT.st()},
 async quest(id,i){if(typeof C4!=='undefined')C4.auto=1;if(typeof S!=='undefined'&&S.pledged&&!S.prole)S.prole='pouch';chapJump(id);await LT.W(30);await LT.settle();if(!AM||AM.m.id!==id){startMission(M.find(m=>m.id===id));await LT.W(20)}
   if(i!=null&&AM&&AM.i!==i){await LT.clear(200);AM.i=i-1;nextStep();await LT.until(()=>AM&&AM.i>=i,600);await LT.settle()}return LT.st()},
/* ---------- story testing ---------- */
 line(){const w=document.getElementById('wheel');if(!w||w.hidden||!(mode==='wheel'||mode==='card'))return null;try{if(typeof TYPE!=='undefined'&&TYPE)typeStop(false)}catch(e){}
   const g=id=>{const e=document.getElementById(id);return e?e.textContent.trim():''};return{who:g('wname'),text:g('wline'),replies:[...document.querySelectorAll('#wpills button')].map(b=>b.textContent.replace(/^\s*\d+\s*/,'').trim()).filter(Boolean)}},
 _key(){const l=LT.line();const cs=document.getElementById('c1sub'),sub=cs&&!cs.hidden?cs.textContent:((document.getElementById('sub')||{}).textContent||'');const b=document.getElementById('big'),bt=b&&b.style.opacity!=='0'?b.textContent:'';const t=document.getElementById('dbtitle'),tt=t?([...t.querySelectorAll('*')].filter(c=>!c.children.length).map(c=>c.textContent.trim()).filter(Boolean).join(' · ')||t.textContent):'';return JSON.stringify([l&&l.who,l&&l.text,l&&l.replies,sub.trim(),bt.trim(),tt.trim()])},
 async next(max=3000){const k0=LT._key0||'';for(let i=0;i<max;i+=2){const k=LT._key();if(k!==k0&&k!=='[null,null,null,"","",""]'){LT._key0=k;const[who,text,replies,sub,big,card]=JSON.parse(k);return{who,text,replies,sub,big,card}}
   if(!CINE&&mode==='play'&&i>240&&!(AM&&curStep()&&curStep().t==='cine'))return{ended:true};RT.step(2);await LT.W(3)}return{timeout:true}},
 async say(re,max=6000){for(let i=0;i<max;i+=2){const l=LT.line();if(l&&re.test(l.text||''))return l;if(mode==='wheel'||mode==='card')LT.tap();RT.step(2);await LT.W(3)}return null},
 async transcript(n=80){const out=[];LT._key0='';for(let k=0;k<n;k++){const l=await LT.next();if(l.ended||l.timeout){out.push(l.ended?'(scene ended)':'(timed out)');break}
   if(l.text)out.push((l.who||'?')+': '+l.text+(l.replies&&l.replies.length?'   [reply: '+l.replies.join(' / ')+']':''));else if(l.card)out.push('[TITLE CARD] '+l.card);else if(l.big)out.push('[TITLE] '+l.big);else if(l.sub)out.push('(narration) '+l.sub);
   if(l.text){LT.tap();RT.step(2);await LT.W(3)}}return out.join('\n')},
 async play(id,i){if(typeof C4!=='undefined')C4.auto=0;chapJump(id);await LT.W(30);await LT.settle();if(!AM||AM.m.id!==id){startMission(M.find(m=>m.id===id));await LT.W(20);await LT.settle()}AM.i=(i||0)-1;try{const b=document.getElementById('big');if(b)b.style.opacity='0'}catch(e){}LT._key0='';nextStep();RT.step(2);return LT.st()},
 who(name){const re=new RegExp(name,'i');return (typeof C4!=='undefined'&&C4.pups||[]).concat(NP).find(n=>n&&re.test(n.name||''))||null},
 facing(a,b){if(a===P||a==='D')a={x:P.x,z:P.z,g:PM};if(b===P||b==='D')b={x:P.x,z:P.z};const want=Math.atan2(b.x-a.x,b.z-a.z);let d=(a.g?a.g.rotation.y:a.a)-want;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return Math.round(Math.abs(d)*180/Math.PI)},
 st(){const s=typeof curStep==='function'&&curStep();return [AM?AM.m.id+'#'+AM.i:'no quest',s?s.t:'-',mode+(CINE?'+cine':''),P.inside||'out',P.x.toFixed(1)+','+P.z.toFixed(1),'hp '+Math.round(S.hp)+'/'+S.mhp].join(' | ')}};try{const st=document.createElement('style');st.textContent='*{transition:none!important}';document.head.appendChild(st)}catch(e){}/* test page only: UI shows its finished state (the stepped clock froze transitions) */1
