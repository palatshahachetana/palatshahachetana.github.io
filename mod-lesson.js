/* Player for the interactive lessons in lessons/. Loaded only when a lesson is opened.
   Made for 5 to 8 year olds: every screen is read aloud, one idea at a time, big buttons, and a wrong answer
   just means "try again". Each answerable step scores one point if it is right the first time. */
"use strict";
let LP=null;
const LP_SCORED=['mcq','type','sort','order','match','pop'];
/* learn screens that later questions refer back to (price list, graph, passages) */
const LP_KEEP=[115,118,423,426];
const lpSteps=()=>LP.steps;
const lpStep=()=>LP.steps[LP.i];
function lpCompose(no){const base=window.CT_LESSON_DATA[no].steps,e=(window.CT_EXTRA||{})[no];if(!e)return base;
  const rest=LP_KEEP.includes(no)?base:base.filter(x=>x.type!=='learn');
  return [...e.story,...(e.warm||[]),...rest,...(e.more||[])]}
const lpNew=(no,preview)=>({no,preview,steps:lpCompose(no),i:0,st:{},end:false,score:0,total:0,saved:false,spoken:-1});
const lpState=()=>LP.st[LP.i]||(LP.st[LP.i]={});
const lpMix=n=>{const a=shuffle([...Array(n).keys()]);return n>1&&a.every((v,i)=>v===i)?a.reverse():a};
const lpCalm=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- voice and sounds ---------- */
const lpMuted=()=>!!ls.get('ct_mute');
function lpPlain(t){return String(t||'').replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,' ').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}⭐]/gu,' ')
  .replace(/_{2,}/g,' blank ').replace(/\?(?=\s*[=+×÷−])/g,' what ').replace(/([=+×÷−]\s*)\?/g,'$1 what ').replace(/−/g,' take away ').replace(/×/g,' times ').replace(/÷/g,' shared by ').replace(/\+/g,' plus ').replace(/=/g,' equals ').replace(/→/g,' then ').replace(/\s+/g,' ').trim()}
/* Hindi words are spoken with a Hindi voice, everything else in Indian English */
function lpSpeak(text){if(!canSay)return;try{speechSynthesis.cancel();const t=lpPlain(text);if(!t)return;const vs=speechSynthesis.getVoices(),hi=vs.find(v=>/^hi/i.test(v.lang));
  (t.match(/[\u0900-\u097F][\u0900-\u097F\s।,?!.]*|[^\u0900-\u097F]+/g)||[]).forEach(part=>{if(!/[\p{L}\p{N}]/u.test(part))return;const dev=/[\u0900-\u097F]/.test(part);if(dev&&vs.length&&!hi)return;
    const u=new SpeechSynthesisUtterance(part);u.lang=dev?'hi-IN':'en-IN';if(dev&&hi)u.voice=hi;u.rate=.8;speechSynthesis.speak(u)})}catch(e){}}
window.lessonQuiet=()=>{try{speechSynthesis.cancel()}catch(e){}};
let lpAudio=null;
function lpTone(good){if(lpMuted())return;try{lpAudio=lpAudio||new (window.AudioContext||window.webkitAudioContext)();const now=lpAudio.currentTime;
  (good?[523,659,784]:[220,180]).forEach((f,i)=>{const o=lpAudio.createOscillator(),g=lpAudio.createGain(),t=now+i*.11;o.frequency.value=f;o.type=good?'triangle':'sine';g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(lpAudio.destination);o.start(t);o.stop(t+.2)})}catch(e){}}
const lpSay=t=>{if(!lpMuted())lpSpeak(t)};
function lpMiss(s){s.miss=true;lpTone(false);lpSay('Try again')}
function lpWin(){lpTone(true);lpSay(shuffle(['Well done!','Super!','Great job!','Yes, that is right!'])[0])}

/* what the voice reads on each screen */
function lpWords(x,s){
  const list=a=>a.map(v=>lpPlain(v)).filter(Boolean).join(', or ');
  if(x.type==='tell')return x.text;
  if(x.type==='learn')return `${x.title}. ${x.html}`;
  if(x.type==='cards')return `${x.title}. Tap each card.`;
  if(x.type==='mcq')return `${x.q} ${list(x.options)?'Is it '+list((s.mix||x.options.map((_,i)=>i)).map(i=>x.options[i]))+'?':''}`;
  if(x.type==='type')return `${x.q} Tap the numbers, then the green tick.`;
  if(x.type==='sort'){const it=s.done?'':x.items[(s.order||[0])[s.at||0]][0];return `${x.title} ${it?it+'. ':''}Is it ${list(x.groups)}?`}
  if(x.type==='order')return `${x.q}. Tap them in the right order.`;
  if(x.type==='match')return `${x.title}. Tap one on the left, then its partner.`;
  if(x.type==='count')return `${x.q} Tap each one to count.`;
  if(x.type==='pop')return `${x.q}`;
  if(x.type==='memory')return 'Find the pairs. Tap two cards.';
  if(x.type==='trace')return `Trace ${x.chars[s.at||0]} with your finger.`;
  if(x.type==='custom'){const p=document.querySelector('#lpc p');return `${x.title}. ${p?p.textContent:''}`}
  return ''}

/* ---------- finishing ---------- */
function lpFinish(){const steps=lpSteps();
  LP.total=steps.filter(x=>LP_SCORED.includes(x.type)).length;
  LP.score=steps.reduce((n,x,i)=>n+(LP_SCORED.includes(x.type)&&LP.st[i]&&LP.st[i].done&&!LP.st[i].miss?1:0),0);
  LP.end=true;lpTone(true);
  if(LP.preview||LP.saved||!kid)return;
  LP.saved=true;const k='il'+LP.no,passed=LP.score>=Math.ceil(LP.total*.6);
  kid.progress=kid.progress||{};const old=kid.progress[k]||{},done=!!old.done||passed;
  kid.progress[k]=Object.assign({},old,{done,score:LP.score,total:LP.total,bestScore:Math.max(old.bestScore||0,LP.score),lastAttempt:today(),attempts:(old.attempts||0)+1});
  if(done&&!old.done){kid.progress[k].completedAt=today();addStars(5)}
  saveKid()}

/* ---------- screens ---------- */
function lpBody(x,s){
  const yes=text=>`<div class="fb ok" role="status"><b>⭐ Yes!</b>${text?' '+esc(text):''}</div>`,no=text=>`<div class="fb bad" role="status"><b>🙂 Try again.</b>${text?' '+esc(text):''}</div>`;
  const btn=(label,act,i,cls,off,extra)=>`<button class="btn ${cls||''}" data-act="${act}" data-i="${i}" ${extra||''} ${off?'disabled':''}>${esc(label)}</button>`;
  if(x.type==='tell')return `<div class="lp-pic" aria-hidden="true">${esc(x.pic)}</div><p class="lp-say">${esc(x.text)}</p>`;
  if(x.type==='learn')return `<h2>${esc(x.title)}</h2><div class="learn">${x.html}</div>`;
  if(x.type==='custom')return `<h2>${esc(x.title)}</h2><div id="lpc"></div>`;
  if(x.type==='cards'){s.open=s.open||{};return `<h2>${esc(x.title)}</h2><p class="small muted center">Tap each card.</p><div class="opts">${x.cards.map((c,i)=>`<button class="btn lp-card ${s.open[i]?'navy':''}" data-act="lpflip" data-i="${i}" aria-pressed="${!!s.open[i]}">${esc(s.open[i]?c.back:c.front)}</button>`).join('')}</div>`}
  if(x.type==='mcq'){s.mix=s.mix||lpMix(x.options.length);s.no=s.no||{};
    return `<h2>${esc(x.q)}</h2><div class="opts">${s.mix.map(i=>btn(x.options[i],'lpmcq',i,s.done&&i===x.answer?'go':s.no[i]?'lp-no':'',s.done||s.no[i])).join('')}</div>${s.done?yes(x.explain):s.miss?no(''):''}`}
  if(x.type==='type'){s.val=s.val||'';
    return `<h2>${esc(x.q)}</h2><div class="lp-ans" aria-live="polite">${esc(s.val)}</div>${s.done?yes(x.explain):`${s.tries?no(s.tries>1?'The answer is '+x.answer+'. Tap it in.':''):''}<div class="lp-pad">${[1,2,3,4,5,6,7,8,9].map(d=>btn(d,'lpkey',d)).join('')}${btn('⌫','lpkey','del','',false,'aria-label="Delete"')}${btn(0,'lpkey',0)}${btn('✓','lpkey','ok','go',!s.val,'aria-label="Check"')}</div>`}`}
  if(x.type==='sort'){s.order=s.order||lpMix(x.items.length);s.at=s.at||0;const it=x.items[s.order[s.at]];
    return `<h2>${esc(x.title)}</h2>${s.done?yes('Everything is in its box.'):`<p class="wordbig center">${esc(it[0])}</p><div class="opts">${x.groups.map((g,i)=>btn(g,'lpsort',i)).join('')}</div>${s.wrong?no('Try the other box.'):''}`}
    <div class="grid">${x.groups.map((g,gi)=>`<div class="card"><b>${esc(g)}</b><p>${s.order.slice(0,s.at).filter(i=>x.items[i][1]===gi).map(i=>`<span class="pill ok">${esc(x.items[i][0])}</span>`).join(' ')||'–'}</p></div>`).join('')}</div>`}
  if(x.type==='order'){s.mix=s.mix||lpMix(x.items.length);s.n=s.n||0;s.used=s.used||{};
    return `<h2>${esc(x.q)}</h2><p class="center">${x.items.slice(0,s.n).map(v=>`<span class="pill ok">${esc(v)}</span>`).join(' ')||'<span class="muted">Tap the first one</span>'}</p><div class="opts">${s.mix.map(i=>btn(x.items[i],'lporder',i,'',s.used[i])).join('')}</div>${s.done?yes(x.explain):s.wrong?no('That one comes later.'):''}`}
  if(x.type==='match'){s.mix=s.mix||lpMix(x.pairs.length);s.got=s.got||{};
    return `<h2>${esc(x.title)}</h2><div class="grid lp-match"><div class="stack">${x.pairs.map((p,i)=>btn(p[0],'lpleft',i,s.got[i]?'go':s.left===i?'navy':'',s.got[i],`aria-pressed="${s.left===i}"`)).join('')}</div><div class="stack">${s.mix.map(i=>btn(x.pairs[i][1],'lpright',i,s.got[i]?'go':'',s.got[i])).join('')}</div></div>${s.done?yes('All matched.'):s.wrong?no(''):''}`}
  if(x.type==='count'){s.tap=s.tap||{};const n=Object.keys(s.tap).length;
    return `<h2>${esc(x.q)}</h2><div class="lp-grid">${[...Array(x.n).keys()].map(i=>`<button class="btn ${s.tap[i]?'go':''}" data-act="lpcount" data-i="${i}" aria-label="${s.tap[i]?'Number '+s.tap[i]:'Count this one'}">${s.tap[i]?s.tap[i]:esc(x.pic)}</button>`).join('')}</div><p class="wordbig center" role="status">${n}</p>${s.done?yes(`There are ${x.n}.`):''}`}
  if(x.type==='pop'){s.mix=s.mix||lpMix(x.items.length);s.hit=s.hit||{};
    return `<h2>${esc(x.q)}</h2><div class="lp-grid">${s.mix.map(i=>btn(x.items[i][0],'lppop',i,'lp-bubble '+(s.hit[i]?'go':s.bad===i?'lp-shake':''),s.hit[i])).join('')}</div>${s.done?yes('You found them all.'):s.bad!=null?no(''):''}`}
  if(x.type==='memory'){s.got=s.got||{};s.up=s.up||[];s.deck=s.deck||shuffle(x.pairs.flatMap((p,i)=>[[i,p[0]],[i,p[1]]]));
    return `<h2>Find the pairs</h2><div class="lp-grid">${s.deck.map(([p,label],k)=>{const open=s.got[p]||s.up.includes(k);return `<button class="btn ${s.got[p]?'go':open?'navy':''}" data-act="lpmem" data-i="${k}" aria-label="${open?esc(label):'Hidden card'}">${open?esc(label):'❓'}</button>`}).join('')}</div>${s.done?yes('All pairs found.'):''}`}
  if(x.type==='trace'){s.at=s.at||0;
    return `<h2>Trace with your finger</h2><p class="center muted">${s.at+1} of ${x.chars.length}</p><canvas class="lp-canvas" id="lpcv" width="300" height="300" role="img" aria-label="Trace ${esc(x.chars[s.at])}"></canvas><div class="lp-tools"><button class="btn" data-act="lpwipe">🧽 Clean</button>${s.done?'':'<button class="btn ghost" data-act="lpskip">Skip</button>'}</div>${s.ok?yes('Lovely writing.'):''}`}
  return '<p>This step type is not supported.</p>'}
function lpReady(x,s){if(x.type==='learn'||x.type==='tell')return true;if(x.type==='cards')return Object.keys(s.seen||{}).length===x.cards.length;return !!s.done}

/* tracing: the child paints over a faint letter; enough of the letter covered counts as done */
function lpTrace(x,s){const cv=document.getElementById('lpcv');if(!cv)return;const g=cv.getContext('2d'),ch=x.chars[s.at],font=`700 ${ch.length>2?120:190}px 'Noto Sans Devanagari','Nunito Sans',sans-serif`;
  const glyph=(c,fill)=>{c.fillStyle=fill;c.font=font;c.textAlign='center';c.textBaseline='middle';c.fillText(ch,150,160,280)};
  g.clearRect(0,0,300,300);glyph(g,'#d5d8e6');
  const m=document.createElement('canvas');m.width=m.height=300;const mg=m.getContext('2d');glyph(mg,'#000');
  const data=mg.getImageData(0,0,300,300).data,need=[];for(let y=0;y<300;y+=6)for(let px=0;px<300;px+=6)if(data[(y*300+px)*4+3]>128)need.push([px,y]);
  const left=new Set(need.map((_,i)=>i));let down=false,last=null;
  const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*300/r.height]};
  const paint=p=>{g.strokeStyle='#E8A91A';g.lineWidth=22;g.lineCap='round';g.beginPath();g.moveTo(...(last||p));g.lineTo(p[0]+.1,p[1]);g.stroke();
    const a=last||p,steps=Math.max(1,Math.ceil(Math.hypot(p[0]-a[0],p[1]-a[1])/6));for(let k=0;k<=steps;k++){const qx=a[0]+(p[0]-a[0])*k/steps,qy=a[1]+(p[1]-a[1])*k/steps;left.forEach(i=>{if(Math.hypot(need[i][0]-qx,need[i][1]-qy)<15)left.delete(i)})}last=p};
  const stop=()=>{if(!down)return;down=false;last=null;if(!need.length||left.size<=need.length*.3)lpTraced()};
  cv.onpointerdown=e=>{down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}paint(at(e))};
  cv.onpointermove=e=>{if(down)paint(at(e))};cv.onpointerup=stop;cv.onpointercancel=stop}
function lpTraced(){const x=lpStep(),s=lpState();if(s.ok)return;lpWin();
  if(s.at<x.chars.length-1){s.at++;lpDraw();lpSay(lpWords(x,s))}else{s.ok=s.done=true;lpRefresh()}}
/* after the last letter keep the child's drawing on screen: only switch on the Next button */
function lpRefresh(){const el=document.getElementById('lsn');const b=el&&el.querySelector('[data-act=lpnext]');if(b){b.disabled=false;b.classList.add('ready');b.parentNode.classList.add('stick')}const k=el&&el.querySelector('[data-act=lpskip]');if(k)k.remove()}

function lpDraw(){const el=document.getElementById('lsn');if(!el||!LP)return;
  const meta=lessonMeta(LP.no),steps=lpSteps(),n=steps.length,dev=meta.subject==='Hindi'?' lp-hi':'';
  if(LP.end){const ok=LP.score>=Math.ceil(LP.total*.6),stars=LP.total?Math.max(1,Math.round(LP.score/LP.total*3)):3;
    el.innerHTML=`<section class="stack lp${dev}"><div class="card stack center"><div class="lp-party" aria-hidden="true">${'⭐'.repeat(stars)}</div><h2>${ok?'You did it! 🎉':'Good try! Play once more.'}</h2>${LP.total?`<div class="stat">${LP.score} of ${LP.total}</div><p class="muted">right the first time</p>`:''}
    <p class="small muted" role="status">${LP.preview?'Teacher preview: nothing is saved.':esc(saveNote)}</p><div class="row" style="justify-content:center"><button class="btn" data-act="lpagain">🔁 Play again</button>${LP.preview?'':'<a class="btn go" href="#kids">🏠 My lessons</a>'}</div></div></section>`;
    if(LP.spoken!=='end'){LP.spoken='end';lpSay(ok?'You did it! Well done.':'Good try. Play once more.')}return}
  const x=lpStep(),s=lpState(),ready=lpReady(x,s),last=LP.i===n-1;
  el.innerHTML=`<section class="stack lp${dev}"><h1 class="center">${esc(meta.title)}</h1><div class="bar" role="img" aria-label="Screen ${LP.i+1} of ${n}"><i style="width:${(LP.i+1)/n*100}%"></i></div>
  <div class="lp-tools"><button class="btn lp-round" data-act="lphear" aria-label="Read it to me">🔊</button><button class="btn lp-round" data-act="lpmute" aria-pressed="${lpMuted()}" aria-label="Sound off">${lpMuted()?'🔇':'🔈'}</button></div>
  <div class="card stack">${lpBody(x,s)}</div><div class="lp-nav ${ready?'stick':''}"><button class="btn" data-act="lpback" aria-label="Back" ${LP.i?'':'disabled'}>◀</button>
  <button class="btn go ${ready&&!lpCalm()?'ready':''}" data-act="lpnext" ${ready||LP.preview?'':'disabled'}>${last?'Finish 🏁':'Next ▶'}</button></div></section>`;
  if(x.type==='custom'){
    /* a custom step draws its own screen and calls done(correct) once the child has finished */
    x.mount(document.getElementById('lpc'),ok=>{const was=s.done;s.done=true;if(ok!==false&&!was)lpWin();lpRefresh()},{done:!!s.done})}
  if(x.type==='trace'){const go=()=>lpTrace(x,s);if(document.fonts&&document.fonts.load)document.fonts.load("700 190px 'Noto Sans Devanagari'",x.chars.join('')).then(go,go);else go()}
  if(LP.spoken!==LP.i){LP.spoken=LP.i;lpSay(lpWords(x,s))}}
window.lessonMount=()=>{const el=document.getElementById('lsn');if(!el)return;const no=+el.dataset.no,preview=el.dataset.preview==='1';
  const draw=()=>{if(!LP||LP.no!==no||LP.preview!==preview)LP=lpNew(no,preview);lpDraw()};
  if(window.CT_LESSON_DATA[no]&&window.CT_EXTRA)return draw();
  el.innerHTML='<p class="muted center" role="status">Loading…</p>';
  Promise.all([loadScript('lessons/'+lessonMeta(no).file),loadScript('lessons/stories.js')]).then(()=>{if(!window.CT_LESSON_DATA[no])throw Error('empty');if(document.getElementById('lsn')===el)draw()})
    .catch(()=>{el.innerHTML='<section class="card"><p>Could not load this lesson. Check the internet and try again.</p></section>'})};
window.lessonReset=()=>{LP=null;lessonQuiet()};
/* after a tap: redraw, then celebrate if that tap finished the step */
function lpAfter(s,was){lpDraw();if(s.done&&!was)lpWin()}
Object.assign(acts,{
  lpnext(){const x=lpStep();if(!LP.preview&&!lpReady(x,lpState()))return;lessonQuiet();if(LP.i<lpSteps().length-1)LP.i++;else lpFinish();lpDraw();window.scrollTo(0,0)},
  lpback(){if(LP.i)LP.i--;lpDraw()},
  lpagain(){LP=lpNew(LP.no,LP.preview);lpDraw()},
  lphear(){const x=lpStep(),s=lpState();lpSpeak(lpWords(x,s))},
  lpmute(){ls.set('ct_mute',lpMuted()?null:true);lessonQuiet();lpDraw()},
  lpflip(d){const x=lpStep(),s=lpState(),c=x.cards[d.i];if(s.open[d.i])delete s.open[d.i];else{s.open[d.i]=true;(s.seen=s.seen||{})[d.i]=true;lpSay(x.say?c.speak||c.front:`${c.front}. ${c.back}`)}lpDraw()},
  lpmcq(d){const x=lpStep(),s=lpState();if(s.done)return;if(+d.i===x.answer){s.done=true;lpAfter(s)}else{s.no[d.i]=true;lpMiss(s);lpDraw()}},
  lpkey(d){const x=lpStep(),s=lpState();if(s.done)return;
    if(d.i==='del')s.val=s.val.slice(0,-1);
    else if(d.i==='ok'){if(!s.val)return;if(+s.val===+x.answer){s.done=true;lpAfter(s);return}s.tries=(s.tries||0)+1;s.val='';lpMiss(s)}
    else if(s.val.length<4){s.val+=d.i;lpSay(d.i)}
    lpDraw()},
  lpsort(d){const x=lpStep(),s=lpState();if(s.done)return;if(x.items[s.order[s.at]][1]===+d.i){s.at++;s.wrong=false;s.done=s.at===x.items.length;lpDraw();if(s.done)lpWin();else{lpTone(true);lpSay(x.items[s.order[s.at]][0])}}else{s.wrong=true;lpMiss(s);lpDraw()}},
  lporder(d){const x=lpStep(),s=lpState();if(s.done)return;if(x.items[+d.i]===x.items[s.n]){s.used[d.i]=true;s.n++;s.wrong=false;s.done=s.n===x.items.length;lpDraw();if(s.done)lpWin();else lpSay(x.items[+d.i])}else{s.wrong=true;lpMiss(s);lpDraw()}},
  lpleft(d){const x=lpStep(),s=lpState();s.left=+d.i;s.wrong=false;lpSay(x.pairs[d.i][0]);lpDraw()},
  lpright(d){const x=lpStep(),s=lpState();if(s.done||s.left==null){lpSay(x.pairs[d.i][1]);return}
    if(x.pairs[s.left][1]===x.pairs[+d.i][1]){s.got[s.left]=true;s.left=null;s.wrong=false;s.done=Object.keys(s.got).length===x.pairs.length;lpDraw();if(s.done)lpWin();else lpTone(true)}else{s.wrong=true;lpMiss(s);lpDraw()}},
  lpcount(d){const x=lpStep(),s=lpState();if(s.tap[d.i])return;s.tap[d.i]=Object.keys(s.tap).length+1;const n=s.tap[d.i];s.done=n===x.n;lpDraw();lpSay(n);if(s.done){lpTone(true)}},
  lppop(d){const x=lpStep(),s=lpState();if(s.done||s.hit[d.i])return;if(x.items[d.i][1]){s.hit[d.i]=true;s.bad=null;s.done=x.items.every((it,i)=>!it[1]||s.hit[i]);lpDraw();if(s.done)lpWin();else{lpTone(true);lpSay(x.items[d.i][0])}}else{s.bad=+d.i;lpMiss(s);lpDraw()}},
  lpmem(d){const s=lpState(),k=+d.i;if(s.done||s.got[s.deck[k][0]]||s.up.includes(k))return;if(s.up.length===2)s.up=[];s.up.push(k);lpSay(s.deck[k][1]);
    if(s.up.length===2&&s.deck[s.up[0]][0]===s.deck[s.up[1]][0]){s.got[s.deck[k][0]]=true;s.up=[];s.done=Object.keys(s.got).length===s.deck.length/2;lpTone(true)}
    lpDraw();if(s.done)lpWin()},
  lpwipe(){const s=lpState();lpTrace(lpStep(),s)},
  lpskip(){const s=lpState();s.done=true;lpRefresh()}
});
window.lessonPlayerReady=true;
