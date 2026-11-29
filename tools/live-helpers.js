/* tools/live-helpers.js: LT, quick quest positioning for the live test server (loaded after the story drivers; joined onto one line, so block comments only).
   await LT.quest('dojo',11)  jump to quest 'dojo' step 11 and return once the game is playable there (cutscenes before it are skipped)
   await LT.settle()          like clear, but waits until play mode has held for 40 frames (no cutscene still starting)
   await LT.clear()           skip running cutscenes, click through cards/wheels, close minigame screens, until mode is 'play'
   await LT.adv(120)          step 120 frames, clicking through any card/wheel on the way (cutscenes play)
   await LT.until(()=>cond,600)  step (clicking through) until cond() is true; returns true/false
   LT.at(x,z,face)            put Danny outside at x,z
   LT.st()                    one-line state: quest, step, step type, mode, cutscene, Danny position, hp */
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
 st(){const s=typeof curStep==='function'&&curStep();return [AM?AM.m.id+'#'+AM.i:'no quest',s?s.t:'-',mode+(CINE?'+cine':''),P.inside||'out',P.x.toFixed(1)+','+P.z.toFixed(1),'hp '+Math.round(S.hp)+'/'+S.mhp].join(' | ')}};1
