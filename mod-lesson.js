/* Player for the interactive lessons in lessons/. Loaded only when a lesson is opened.
   Each answerable step scores one point if it is right the first time. */
"use strict";
let LP=null;
const lpStep=()=>window.CT_LESSON_DATA[LP.no].steps[LP.i];
const LP_SCORED=['mcq','type','sort','order','match'];
const lpNew=(no,preview)=>({no,preview,i:0,st:{},end:false,score:0,total:0,saved:false});
const lpState=()=>LP.st[LP.i]||(LP.st[LP.i]={});
const lpMix=n=>shuffle([...Array(n).keys()]);
function lpMiss(s){s.miss=true}
function lpFinish(){const steps=window.CT_LESSON_DATA[LP.no].steps;
  LP.total=steps.filter(x=>LP_SCORED.includes(x.type)).length;
  LP.score=steps.reduce((n,x,i)=>n+(LP_SCORED.includes(x.type)&&LP.st[i]&&LP.st[i].done&&!LP.st[i].miss?1:0),0);
  LP.end=true;
  if(LP.preview||LP.saved||!kid)return;
  LP.saved=true;const k='il'+LP.no,passed=LP.score>=Math.ceil(LP.total*.6);
  kid.progress=kid.progress||{};const old=kid.progress[k]||{},done=!!old.done||passed;
  kid.progress[k]=Object.assign({},old,{done,score:LP.score,total:LP.total,bestScore:Math.max(old.bestScore||0,LP.score),lastAttempt:today(),attempts:(old.attempts||0)+1});
  if(done&&!old.done){kid.progress[k].completedAt=today();addStars(5)}
  saveKid()}
function lpBody(x,s){
  const fb=(ok,text)=>`<div class="fb ${ok?'ok':'bad'}" role="status"><b>${ok?'Correct!':'Not yet.'}</b>${text?' '+esc(text):''}</div>`;
  const opt=(label,i,cls,off,act,extra)=>`<button class="btn ${cls}" data-act="${act}" data-i="${i}" ${extra||''} ${off?'disabled':''}>${esc(label)}</button>`;
  if(x.type==='learn')return `<h2>${esc(x.title)}</h2><div class="learn">${x.html}</div>`;
  if(x.type==='custom')return `${x.title?`<h2>${esc(x.title)}</h2>`:''}<div id="lpc"></div>`;
  if(x.type==='cards'){s.open=s.open||{};return `<h2>${esc(x.title)}</h2>${x.say?'<p class="small muted">Tap a card to hear it.</p>':''}<div class="opts">${x.cards.map((c,i)=>`<button class="btn lp-card ${s.open[i]?'navy':''}" data-act="lpflip" data-i="${i}" aria-pressed="${!!s.open[i]}">${esc(s.open[i]?c.back:c.front)}</button>`).join('')}</div>`}
  if(x.type==='mcq')return `<h2>${esc(x.q)}</h2><div class="opts">${(s.mix=s.mix||lpMix(x.options.length)).map(i=>opt(x.options[i],i,s.done&&i===x.answer?'go':'',s.done,'lpmcq')).join('')}</div>${s.pick!=null?fb(s.pick===x.answer,x.explain):''}`;
  if(x.type==='type')return `<h2>${esc(x.q)}</h2><form class="row" data-form="lptype"><label class="grow">Your answer<input id="lpin" inputmode="${/^\d+$/.test([].concat(x.answer)[0])?'numeric':'text'}" autocomplete="off" maxlength="60" value="${esc(s.val||'')}" ${s.done?'disabled':''}></label><button class="btn go" ${s.done?'disabled':''}>Check</button></form>${s.val?fb(!s.miss,(s.miss?'The answer is '+[].concat(x.answer)[0]+'. ':'')+(x.explain||'')):''}`;
  if(x.type==='sort'){s.order=s.order||lpMix(x.items.length);s.at=s.at||0;const it=x.items[s.order[s.at]];
    return `<h2>${esc(x.title)}</h2>${s.done?fb(true,'Everything is in its box.'):`<p class="wordbig center">${esc(it[0])}</p><div class="opts">${x.groups.map((g,i)=>opt(g,i,'',false,'lpsort')).join('')}</div>${s.wrong?fb(false,'Try the other box.'):''}`}
    <div class="grid">${x.groups.map((g,gi)=>`<div class="card"><b>${esc(g)}</b><p>${s.order.slice(0,s.at).filter(i=>x.items[i][1]===gi).map(i=>`<span class="pill ok">${esc(x.items[i][0])}</span>`).join(' ')||'–'}</p></div>`).join('')}</div>`}
  if(x.type==='order'){s.mix=s.mix||lpMix(x.items.length);s.n=s.n||0;s.used=s.used||{};
    return `<h2>${esc(x.q)}</h2><p>${x.items.slice(0,s.n).map(v=>`<span class="pill ok">${esc(v)}</span>`).join(' ')||'<span class="muted small">Tap in order</span>'}</p><div class="opts">${s.mix.map(i=>opt(x.items[i],i,'',s.used[i],'lporder')).join('')}</div>${s.done?fb(true,x.explain):s.wrong?fb(false,'That one comes later.'):''}`}
  if(x.type==='match'){s.mix=s.mix||lpMix(x.pairs.length);s.got=s.got||{};
    return `<h2>${esc(x.title)}</h2><div class="grid lp-match"><div class="stack">${x.pairs.map((p,i)=>opt(p[0],i,s.got[i]?'go':s.left===i?'navy':'',s.got[i],'lpleft',`aria-pressed="${s.left===i}"`)).join('')}</div><div class="stack">${s.mix.map(i=>opt(x.pairs[i][1],i,s.got[i]?'go':'',s.got[i],'lpright')).join('')}</div></div>${s.done?fb(true,'All matched.'):s.wrong?fb(false,'Try again.'):''}`}
  return '<p>This step type is not supported.</p>'}
const lpReady=(x,s)=>x.type==='learn'||(x.type==='cards'?Object.keys(s.seen||{}).length===x.cards.length:!!s.done);
function lpDraw(){const el=document.getElementById('lsn');if(!el||!LP)return;
  const meta=lessonMeta(LP.no),steps=window.CT_LESSON_DATA[LP.no].steps,n=steps.length;
  const head=`<div class="row"><h1 style="margin-right:auto">${esc(meta.title)}</h1><span class="pill">${esc(meta.subject)} · Grade ${esc(meta.grade)}</span></div>`;
  if(LP.end){const ok=LP.score>=Math.ceil(LP.total*.6);
    el.innerHTML=`<section class="stack">${head}<div class="card stack center"><h2>${ok?'Lesson complete! ⭐':'Good try!'}</h2>${LP.total?`<div class="stat">${LP.score} of ${LP.total}</div><p class="muted">right the first time</p>`:''}
    <p class="small muted" role="status">${LP.preview?'Teacher preview: nothing is saved.':esc(saveNote)}</p><div class="row" style="justify-content:center"><button class="btn" data-act="lpagain">Start again</button>${LP.preview?'':'<a class="btn go" href="#kids">Back to My Learning</a>'}</div></div></section>`;return}
  const x=steps[LP.i],s=lpState();
  el.innerHTML=`<section class="stack${meta.subject==='Hindi'?' lp-hi':''}" lang="${esc(meta.lang||'en')}">${head}<div class="bar" role="img" aria-label="Step ${LP.i+1} of ${n}"><i style="width:${LP.i/n*100}%"></i></div>
  <div class="card stack">${lpBody(x,s)}</div><div class="row"><button class="btn ghost" data-act="lpback" ${LP.i?'':'disabled'}>Back</button><span class="grow small muted center">Step ${LP.i+1} of ${n}</span>
  <button class="btn go" data-act="lpnext" ${lpReady(x,s)||(LP.preview)?'':'disabled'}>${LP.i===n-1?'Finish':'Next'}</button></div></section>`;
  if(x.type==='custom'){const box=document.getElementById('lpc');
    /* a custom step draws its own screen and calls done(correct) once the child has finished */
    x.mount(box,ok=>{s.done=true;if(ok===false)lpMiss(s);const b=el.querySelector('[data-act=lpnext]');if(b)b.disabled=false},{done:!!s.done})}}
window.lessonMount=()=>{const el=document.getElementById('lsn');if(!el)return;const no=+el.dataset.no,preview=el.dataset.preview==='1';
  const draw=()=>{if(!LP||LP.no!==no||LP.preview!==preview)LP=lpNew(no,preview);lpDraw()};
  if(window.CT_LESSON_DATA[no])return draw();
  el.innerHTML='<p class="muted center" role="status">Loading…</p>';
  loadScript('lessons/'+lessonMeta(no).file).then(()=>{if(!window.CT_LESSON_DATA[no])throw Error('empty');if(document.getElementById('lsn')===el)draw()})
    .catch(()=>{el.innerHTML='<section class="card"><p>Could not load this lesson. Check the internet and try again.</p></section>'})};
window.lessonReset=()=>{LP=null};
Object.assign(acts,{
  lpnext(){const x=lpStep();if(!LP.preview&&!lpReady(x,lpState()))return;if(LP.i<window.CT_LESSON_DATA[LP.no].steps.length-1)LP.i++;else lpFinish();lpDraw();window.scrollTo(0,0)},
  lpback(){if(LP.i)LP.i--;lpDraw()},
  lpagain(){LP=lpNew(LP.no,LP.preview);lpDraw()},
  lpflip(d){const s=lpState();if(s.open[d.i])delete s.open[d.i];else{s.open[d.i]=true;(s.seen=s.seen||{})[d.i]=true;const x=lpStep(),c=x.cards[d.i];if(x.say&&canSay)say(c.speak||c.front,x.say)}lpDraw()},
  lpmcq(d){const x=lpStep(),s=lpState();if(s.done)return;s.pick=+d.i;s.done=true;if(s.pick!==x.answer)lpMiss(s);lpDraw()},
  lpsort(d){const x=lpStep(),s=lpState();if(s.done)return;if(x.items[s.order[s.at]][1]===+d.i){s.at++;s.wrong=false;s.done=s.at===x.items.length}else{s.wrong=true;lpMiss(s)}lpDraw()},
  lporder(d){const x=lpStep(),s=lpState();if(s.done)return;if(x.items[+d.i]===x.items[s.n]){s.used[+d.i]=true;s.n++;s.wrong=false;s.done=s.n===x.items.length}else{s.wrong=true;lpMiss(s)}lpDraw()},
  lpleft(d){const s=lpState();s.left=+d.i;s.wrong=false;lpDraw()},
  lpright(d){const x=lpStep(),s=lpState();if(s.done||s.left==null)return;
    if(x.pairs[s.left][1]===x.pairs[+d.i][1]){s.got[s.left]=true;s.left=null;s.wrong=false;s.done=Object.keys(s.got).length===x.pairs.length}else{s.wrong=true;lpMiss(s)}lpDraw()}
});
Object.assign(forms,{lptype(){const x=lpStep(),s=lpState(),v=document.getElementById('lpin').value.trim();if(s.done||!v)return;
  const norm=t=>String(t).trim().toLowerCase().replace(/\s+/g,' ');s.val=v;s.done=true;if(![].concat(x.answer).some(a=>norm(a)===norm(v)))lpMiss(s);lpDraw()}});
window.lessonPlayerReady=true;
