// Celebrations for finished sets, topics, parts of the course and big totals. One at a time, the largest one reached.
// A click, any key or a few seconds closes it.
const Cheer=(()=>{
 const NAME={Number:'Number',Ratio:'Ratio and proportion',Algebra:'Algebra',Geometry:'Geometry',Data:'Probability and statistics'},MILE=[100,250,500,1000,1500,2000],num=n=>n.toLocaleString('en-GB');
 let box=null,timer=0,run=0,off=null;try{run=+sessionStorage.getItem('gmh.run')||0}catch(e){}
 const keep=n=>{run=n;try{sessionStorage.setItem('gmh.run',n)}catch(e){}};
 // everything that is finished in b and was not finished in a, largest first
 function gains(a,b){const T=GMH.topics,full=(m,n,l)=>GMH.ids(n,l).every(i=>m[i]===1),L=[1,2,3,4],top=(m,n)=>L.every(l=>full(m,n,l)),part=(m,g)=>T.filter(t=>t.g===g).every(t=>top(m,t.n)),all=m=>T.every(t=>top(m,t.n)),count=m=>Object.values(m).filter(v=>v===1).length,
   ch=[...new Set(Object.keys(b).filter(i=>b[i]===1&&a[i]!==1).map(i=>i.slice(0,-2)))].map(k=>{const[n,c]=k.slice(1).split('-');return[+n,CODE.indexOf(c)+1]}),ns=[...new Set(ch.map(c=>c[0]))],out=[];if(!ch.length)return out;
  if(all(b)&&!all(a))out.push({k:'all'});[...new Set(ns.map(n=>T[n-1].g))].forEach(g=>{if(part(b,g)&&!part(a,g))out.push({k:'part',g})});ns.forEach(n=>{if(top(b,n)&&!top(a,n))out.push({k:'topic',n})});ch.forEach(([n,l])=>{if(full(b,n,l)&&!full(a,n,l))out.push({k:'set',n,l})});
  const x=count(a),y=count(b),m=MILE.filter(v=>x<v&&y>=v).pop();if(m)out.push({k:'mile',m});return out}
 // the words, the picture and where to go next
 function about(o){const T=GMH.topics,m=GMH.marks(),open=(n,l)=>GMH.ids(n,l).find(i=>m[i]!==1),t=T[o.n-1];
  if(o.k==='set'){const l=[1,2,3,4].map(i=>(o.l-1+i)%4+1).find(l=>open(o.n,l));return{h:`${LV[o.l]} set done`,p:`All 20 ${LV[o.l].toLowerCase()} questions on ${t.name.toLowerCase()}.`,s:Art.set(o.l),g:t.g,go:l&&[GMH.link(open(o.n,l)),`${LV[l]} questions next`],t:8e3,n:0}}
  if(o.k==='topic'){const x=[...T.slice(o.n),...T.slice(0,o.n-1)].find(t=>[1,2,3,4].some(l=>open(t.n,l)));return{h:'Topic done',p:`All 80 questions on ${t.name.toLowerCase()}.`,s:Art.whole(o.n),g:t.g,go:x&&[GMH.page(x.n),`Next topic: ${x.name}`],t:12e3,n:8}}
  if(o.k==='tut'){const f=[1,2,3,4].map(l=>open(o.n,l)).find(Boolean);return{h:'Tutorial finished',p:`All ${t.c} lessons on ${t.name.toLowerCase()}.`,s:Art.whole(o.n),g:t.g,go:f&&[GMH.link(f),'Start the questions'],t:12e3,n:4}}
  if(o.k==='part'){const k=T.filter(t=>t.g===o.g).length;return{h:`${NAME[o.g]} done`,p:`All ${num(k*80)} questions, in ${k} topics.`,s:Art.whole(o.g),g:o.g,go:['index.html','See all topics'],t:15e3,n:14}}
  if(o.k==='all')return{h:'Every question done',p:'2,400 questions, 30 topics, 4 levels. You finished all of it.',s:Art.finale,g:'',go:['exam.html','Try an exam paper'],t:3e4,n:30};
  return{h:`${num(o.m)} questions done`,p:`${num(2400-o.m)} left.`,s:Art.score(48,Math.round(o.m/50)),g:'',t:6e3,n:3}}
 function shut(){if(!box)return;const b=box;box=null;clearTimeout(timer);off?.();if(CALM)return b.remove();b.style.pointerEvents='none';b.animate([{opacity:1},{opacity:0}],{duration:200,easing:'ease',fill:'forwards'});setTimeout(()=>b.remove(),200)}
 function show(list){if(!list.length)return;shut();const o=list[0],d=about(o),more=list.filter(x=>x.k==='set'&&x!==o&&!(o.k!=='set'&&o.k!=='mile')).length,born=performance.now(),b=box=document.createElement('div');b.className='cheer';b.setAttribute('role','dialog');b.setAttribute('aria-label',d.h);if(d.g)b.dataset.g=d.g;
  b.innerHTML=`<div class="cbox"><canvas aria-hidden="true"></canvas><h2></h2><p></p><div class="row">${d.go?'<a class="btn"></a>':''}<button class="btn alt" type="button">Carry on</button></div></div>`;$('h2',b).textContent=d.h;$('p',b).textContent=d.p+(more?` You finished ${more} more ${more===1?'set':'sets'} too.`:'');if(d.go){const a=$('a',b);a.href=d.go[0];a.textContent=d.go[1];a.onclick=()=>setTimeout(shut)}document.body.append(b);tell(`${d.h}. ${$('p',b).textContent}`);
  Art.mount($('canvas',b),d.s,{mode:'play',now:1});Motion.go(b,[{opacity:0},{opacity:1}],{duration:260,easing:'ease'});const late=o.k==='mile'?500:1050;Motion.lines([$('h2',b),$('p',b),$('.row',b)],{wait:late,gap:90,t:520,y:18});
  if(!CALM)setTimeout(()=>{if(box!==b)return;const c=$('canvas',b).getBoundingClientRect(),x=c.x+c.width/2,y=c.y+c.height/2;Motion.burst(x,y,o.k==='set'?46:70,15,Math.PI*2);if(d.n)Motion.fireworks(d.n);else Motion.party()},late+80);
  const wait=ms=>{clearTimeout(timer);timer=setTimeout(shut,ms)};wait(d.t);const row=$('.row',b);row.onpointerenter=()=>clearTimeout(timer);row.onpointerleave=()=>wait(4e3);row.addEventListener('focusin',()=>clearTimeout(timer));
  b.onclick=e=>{if(!e.target.closest('a'))shut()};const key=e=>{if(performance.now()-born<500||/^(Shift|Control|Alt|Meta|Tab)$/.test(e.key))return;if(e.key==='Escape'||!b.contains(e.target))shut()};addEventListener('keydown',key,true);off=()=>removeEventListener('keydown',key,true)}
 // one more question is right
 function hit(a,b){keep(run+1);const g=gains(a,b);if(g.length)setTimeout(()=>show(g),CALM?0:650);else if(run%5===0){const e=toast(`${run} in a row`);e.classList.add('hot');setTimeout(()=>Motion.from(e,24+Math.min(run,40),9),180)}}
 return{hit,miss:()=>keep(0),undo:()=>keep(Math.max(0,run-1)),gains,show,shut}
})();
addEventListener('pageshow',e=>{if(e.persisted)Cheer.shut()});
