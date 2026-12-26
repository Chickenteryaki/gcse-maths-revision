// The tutorial of a topic. There is one lesson for each method: the idea, a worked question that opens one step at a time, the usual mistake, then one to try.
function tutorial(box,n){
 const L=GMH.les[n]||[];if(!L.length)return null;
 const id=k=>`L${n}-${String(k+1).padStart(2,'0')}`,T=GMH.topics[n-1];let at=-1;
 box.innerHTML=`<nav class="toc" aria-label="Lessons"><a class="toct" href="${GMH.page(n)}">${T.name}</a><p class="tocn"></p><ol>${L.map((e,k)=>`<li><a href="#learn-${k+1}"><i>${k+1}</i><span>${e.t}</span></a></li>`).join('')}</ol></nav><div class="les"></div>`;maths($('.toc',box));
 const les=$('.les',box),links=$$('.toc li a',box);
 function bars(){const m=GMH.learnt(),k=L.filter((e,i)=>m[id(i)]).length;links.forEach((a,i)=>{const on=!!m[id(i)];if(on&&!a.matches('.ok')&&at>=0)Motion.go($('i',a),[{transform:'scale(.6)'},{transform:'scale(1.35)',offset:.5},{transform:'none'}],{duration:480});a.classList.toggle('ok',on);a.setAttribute('aria-label',`Lesson ${i+1}: ${$('span',a).textContent}${on?', done':''}`);i===at?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current')});$('.tocn',box).textContent=k===L.length?`All ${k} lessons done`:k?`${k} of ${L.length} lessons done`:`${L.length} lessons`}
 function show(k){k=Math.max(0,Math.min(L.length-1,k));const was=at;at=k;const e=L[k],m=GMH.marks(),done=GMH.learnt()[id(k)],
   go=[...e.p.filter(i=>m[i]!==1),...e.p.filter(i=>m[i]===1)].slice(0,8).sort((a,b)=>e.p.indexOf(a)-e.p.indexOf(b));
  les.innerHTML=`<p class="lno">Lesson ${k+1} of ${L.length}</p><h1>${e.t}</h1><div class="idea">${e.i}</div>`+
   e.w.map((w,j)=>`<section class="ex pt0"><h2>${e.w.length>1?`Worked question ${j+1}`:'Worked question'}</h2><div class="wq"><div class="qb">${w.q}</div>${w.f?`<figure class="fgw">${w.f}</figure>`:''}</div><ol class="steps" aria-live="polite">${w.s.map((s,i)=>`<li class="step pt0"><b class="sn" aria-hidden="true">${i+1}</b><div><p class="do">${s[0]}</p>${s[1]?`<p class="why">${s[1]}</p>`:''}${s[2]?`<div class="mt">${s[2]}</div>`:''}${s[3]?`<figure class="fgw">${s[3]}</figure>`:''}</div></li>`).join('')}</ol></section>`).join('')+
   `<div class="act nxt"><button class="btn" type="button"></button><button class="ln" type="button">Show every step</button></div>
   <div class="tail pt0"><div class="notes"><section class="wo"><h2>Watch out</h2>${e.x}</section>${e.k?`<section><h2>Exam tip</h2>${e.k}</section>`:''}</div><section class="turn"><h2>Your turn</h2><p class="sub">Cover the steps above, then try this on paper.${e.y.every(q=>q.n)?' No calculator.':''}</p></section>
   <section class="prac"${go.length?'':' hidden'}><h2>Exam questions that use this method</h2><div class="chips">${go.map(i=>`<a class="chip l${CODE.indexOf(i.split('-')[1][0])+1}${m[i]===1?' m1':''}" href="#${i}">${LV[CODE.indexOf(i.split('-')[1][0])+1]} ${+i.slice(-2)}</a>`).join('')}</div></section>
   <div class="act"><a class="btn" href="${k+1<L.length?`#learn-${k+2}`:GMH.page(n)}">${k+1<L.length?'Next lesson':'Go to the questions'}</a>${k?`<a class="btn alt" href="#learn-${k}">Lesson before</a>`:''}</div></div>`;
  // the questions to try. The lesson is done when all of them are right
  const right=new Set(),turn=$('.turn',les);e.y.forEach((q,j)=>{const c=card(q,{id:false,turn:1,marked:()=>{right.add(j);if(right.size===e.y.length)finish(k)}});if(e.y.length>1){const h=document.createElement('p');h.className='tq';h.textContent=`Question ${j+1}`;turn.append(h)}turn.append(c)});
  maths(les);
  const P=$$('.pt0',les),b=$('.nxt .btn',les),nxt=$('.nxt',les);let up=0;
  const label=()=>{const p=P[up];nxt.hidden=!p;if(p)b.textContent=p.matches('.tail')?'Now try one':p.matches('.ex')?'Next worked question':$('.sn',p).textContent==='1'?'Show step 1':'Next step'};
  const open=(p,wait=0)=>{p.hidden=false;if(p.matches('.step'))Motion.lines([$('.sn',p),...$('.sn+div',p).children],{wait,gap:90,t:420});else if(p.matches('.tail'))Motion.lines([...p.children],{gap:80});else Motion.lines([p]);Motion.draw(p,120)};
  P.forEach((p,i)=>{p.hidden=!done&&i>0});up=done?P.length:1;label();
  b.onclick=()=>{const p=P[up++];open(p);label();const to=nxt.hidden?p:nxt;to.scrollIntoView({block:nxt.hidden?'start':'nearest',behavior:CALM?'auto':'smooth'});if(nxt.hidden)$('input',p)?.focus({preventScroll:true})};
  $('.nxt .ln',les).onclick=()=>{P.slice(up).forEach(p=>{p.hidden=false});up=P.length;label()};
  bars();if(was!==k){if(was>=0)Motion.slide(les,k>was?26:-26);Motion.draw($('.wq',les),80)}}
 function finish(k){if(!GMH.learn(id(k)))return;bars();const m=GMH.learnt();if(L.every((e,i)=>m[id(i)]))setTimeout(()=>Cheer.show([{k:'tut',n}]),CALM?0:700);else toast(`Lesson ${k+1} done`)}
 // the first lesson that is not finished
 const first=()=>{const m=GMH.learnt(),i=L.findIndex((e,k)=>!m[id(k)]);return i<0?0:i};
 return{show,bars,first,size:L.length,get at(){return at}}}
