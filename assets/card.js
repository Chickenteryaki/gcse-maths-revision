// One question: its text, a box to type the answer, the worked solution and the two marks.
// ---- reading a typed answer: 3/4, 2 1/2, 3√5, 2π, 4.5 × 10^6, −7
function readAnswer(t){
 let s=t.trim().toLowerCase().replace(/[−–—]/g,'-').replace(/\u202f|\u00a0/g,' ').replace(/^[a-z]\s*=\s*/,'').replace(/£/g,'').replace(/(\d),(?=\d{3}(?!\d))/g,'$1').replace(/(\d) (?=\d{3}(?!\d))/g,'$1');
 s=s.replace(/sqrt|root/g,'√').replace(/\bpi\b|pi/g,'π').replace(/×|\*/g,'*').replace(/÷/g,'/').replace(/²/g,'^2').replace(/³/g,'^3');
 s=s.replace(/(\d)\s*x\s*(?=10\s*\^)/g,'$1*').replace(/(\d)e([+-]?\d+)/g,'$1*10^$2');
 // units that were typed after the number
 s=s.replace(/\s*(%|°|degrees?|(cm|mm|km|m)(\^[23])?|g\/cm\^3|kg\/m\^3|km\/h|mph|m\/s(\^2)?|kg|g|ml|litres?|hours?|minutes?|mins?|seconds?|secs?|s|h|days?|years?|p|n)\s*$/,'');
 s=s.replace(/^(about|pattern|year|the)\s+/,'').replace(/^(\d+)(st|nd|rd|th)\b/,'$1');
 s=s.replace(/(\s+(?:[a-z]{2,}|m|g|s|h)(\^[23])?|\s*%|\s*°c?)+\s*$/,'');
 s=s.replace(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/,(m,a,b,c)=>a[0]==='-'?`(${a}-${b}/${c})`:`(${a}+${b}/${c})`);
 if(!s||!/^[\d.+\-*/^()√π\s]+$/.test(s))return NaN;
 const k=s.match(/\d+\.?\d*|\.\d+|[+\-*/^()√π]/g)||[];if(k.join('')!==s.replace(/\s/g,''))return NaN;let i=0;
 const sum=()=>{let v=prod();while(k[i]==='+'||k[i]==='-')v=k[i++]==='+'?v+prod():v-prod();return v};
 const prod=()=>{let v=neg();for(;;){if(k[i]==='*'){i++;v*=neg()}else if(k[i]==='/'){i++;v/=neg()}else if(i<k.length&&(/[(√π]/.test(k[i][0])||/[\d.]/.test(k[i][0])&&/[)π]/.test(k[i-1])))v*=pow();else return v}};
 const neg=()=>k[i]==='-'?(i++,-neg()):k[i]==='+'?(i++,neg()):pow();
 const pow=()=>{const v=atom();if(k[i]==='^'){i++;return v**neg()}return v};
 const atom=()=>{const c=k[i++];if(c==='('){const v=sum();if(k[i++]!==')')throw 0;return v}if(c==='√')return Math.sqrt(k[i]==='√'?atom():atom());if(c==='π')return Math.PI;if(c===undefined||!/[\d.]/.test(c[0]))throw 0;return +c};
 try{const v=sum();return i===k.length&&Number.isFinite(v)?v:NaN}catch(e){return NaN}}
// 'ok', 'near' (rounded where an exact value is needed, or rounded differently), 'no', or 'bad' (cannot be read)
function judge(q,texts){
 if(q.w){const p=texts[0].split(/,|;|\band\b/).map(x=>x.trim()).filter(Boolean);if(p.length!==q.v.length){const bad=!p.length||p.map(readAnswer).some(Number.isNaN);return{r:bad?'bad':'no',each:['no']}}const j=judge({...q,w:0},p);return{r:j.r==='near'?'no':j.r,each:[j.r==='ok'?'ok':'no']}}
 const x=texts.map(readAnswer);if(x.some(Number.isNaN))return{r:'bad',each:x.map(v=>Number.isNaN(v)?'bad':'')};
 const hit=(a,b)=>Math.abs(a-b)<=q.t*1.0001+1e-9*Math.abs(b),near=(a,b)=>Math.abs(a-b)<=Math.max(.006*Math.abs(b),q.t);let each;
 if(q.o||q.v.length===1)each=x.map((v,i)=>hit(v,q.v[i])?'ok':near(v,q.v[i])?'near':'no');
 else{const left=[...q.v];each=x.map(v=>{const i=left.findIndex(b=>hit(v,b));if(i>=0){left.splice(i,1);return'ok'}return'no'});each=each.map((e,j)=>{if(e==='ok')return e;const i=left.findIndex(b=>near(x[j],b));if(i>=0){left.splice(i,1);return'near'}return e})}
 return{r:each.every(e=>e==='ok')?'ok':each.every(e=>e!=='no')?'near':'no',each}}
const inline=h=>h.replace(/^<p>/,'').replace(/<\/p>$/,'');
/* o.title: heading for the question; o.exam: no solution or checking until it is marked; o.link: show a link to the topic */
function card(q,o={}){
 const e=document.createElement('article');e.className='q l'+q.l;e.id=o.id===false?'':q.i;const t=GMH.topics[q.T-1];
 e.innerHTML=(o.turn?'':`<div class="qh">${o.title?`<span class="num">${o.title}</span>`:`<span class="tag">${LV[q.l]}</span>`}${o.exam?'':`<span>Question ${+q.i.slice(-2)}</span>`}${o.link?`<a href="${GMH.link(q.i)}">${t.name}</a>`:''}${o.paper?'':`<span>${q.n?'No calculator':'Calculator'}</span>`}<span class="mk">${q.m} ${q.m===1?'mark':'marks'}</span></div>`)+`<div class="qb">${q.q}</div>${q.f?`<figure class="fgw">${q.f}</figure>`:''}`+
  (q.v?`<form class="ansr${q.b.length>1?' many':''}" autocomplete="off">${q.b.map((b,i)=>`<label>${b?b.replace(/^(\([a-e]\) ?)?(.*)$/,(m,p,r)=>(p?`<span>${p}</span>`:'')+(r?/^[a-zA-Z](_|\s=)/.test(r)?`<span class="k">${r}</span>`:`<span>${r}</span>`:'')):''}${q.g&&q.v.length===1?'£':''}<input type="text" inputmode="text" aria-label="${q.b[i]&&!/_/.test(q.b[i])?q.b[i].replace(' =',''):'Your answer'}" ${q.b[i]?'':`placeholder="${q.w?'Separate with commas':'Your answer'}"`}>${q.u||''}</label>`).join('')}${o.exam?'':'<button class="btn alt">Check</button>'}${q.x?`<span class="keys">${(q.x===1?['√','π','/','(',')']:q.x===2?['/','−']:['×','^','−']).map(c=>`<button type="button" aria-label="Type ${c}">${c}</button>`).join('')}</span>`:''}</form><p class="say" role="status"></p>`:'')+
  (o.exam?'<div class="act"></div>':o.turn?`<div class="act"><button class="btn alt sb" aria-expanded="false">Show solution</button>${q.v&&!q.h?'':'<button class="btn alt mb" data-m="1" aria-pressed="false">I got it right</button>'}</div>`:'<div class="act"><button class="btn sb" aria-expanded="false">Show solution</button><button class="btn alt mb" data-m="1" aria-pressed="false">Got it</button><button class="btn alt mb re" data-m="2" aria-pressed="false">Do again</button>'+(q.y?`<a class="ln how" href="${GMH.page(q.T)}#learn-${q.y}"${o.link?' target="_blank"':''}>Learn this method</a>`:'')+'</div>');
 const ins=$$('.ansr input',e),say=$('.say',e),act=$('.act',e);let focus=ins[0];
 ins.forEach(i=>{i.onfocus=()=>focus=i;i.oninput=()=>{i.className='';if(say&&!o.exam){say.textContent='';say.className='say'}o.typed?.(ins.map(x=>x.value))}});
 $$('.keys button',e).forEach(b=>b.onclick=()=>{const i=focus,a=i.selectionStart??i.value.length;i.setRangeText(b.textContent,a,i.selectionEnd??a,'end');i.focus();i.dispatchEvent(new Event('input'))});
 const paint=()=>{if(o.turn)return;const m=GMH.marks()[q.i];$$('.mb',e).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===m))};
 const solve=on=>{let s=$('.sol',e);if(on&&!s){s=document.createElement('div');s.className='sol';s.fresh=1;s.innerHTML=`<div class="an"><h3>Answer</h3>${q.a}</div><h3>Working</h3><div class="wk">${q.s}</div>${q.z?`<figure class="fgw">${q.z}</figure>`:''}`;maths(s);act.after(s)}else if(s)s.hidden=!on;if(s?.fresh&&!o.exam){s.fresh=0;Motion.lines($$('.an,.wk>*',s),{wait:80,gap:70});Motion.draw(s,250)}const b=$('.sb',e);if(b){b.textContent=on?'Hide solution':'Show solution';b.setAttribute('aria-expanded',on)}};
 // in a round, the first press always counts, even if the question already has that mark
 const mark=v=>{GMH.did();if(o.turn){$('.mb',e)?.setAttribute('aria-pressed',true);o.marked?.(1);return}const now=GMH.marks()[q.i],to=now===v&&!(o.fresh?.())?0:v;if(to!==now)GMH.mark(q.i,to);paint();if(to===1)Motion.from($('.mb',e),9,5);o.marked?.(to)};
 const check=()=>{if(ins.every(i=>!i.value.trim())){say.className='say no';say.textContent='Type your answer first.';ins[0].focus();return}
  GMH.did();
  const j=judge(q,ins.map(i=>i.value));ins.forEach((i,n)=>i.className=j.each[n]==='ok'?'ok':j.each[n]?'no':'');
  if(j.r==='ok'){say.className='say ok';say.textContent=q.h?'Correct. Check the rest of your answer with the solution, then press '+(o.turn?'I got it right.':'Got it or Do again.'):'Correct.'+(q.x?' Compare the form of your answer with the solution.':'');Motion.right(ins,$('.ansr .btn',e));if(q.h)return;if(o.turn){o.marked?.(1);return}if(GMH.marks()[q.i]!==1){GMH.mark(q.i,1);paint()}o.marked?.(1)}
  else{if(j.r==='no'&&!o.turn)Cheer.miss();Motion.wrong(ins.filter(i=>i.className==='no'));say.className='say no';say.textContent=j.r==='bad'?(ins.length>1&&ins.some(i=>!i.value.trim())?'Fill in every box.':'That could not be read as a number. Type something like 12.5, 3/4 or 2√3.'):j.r==='near'?(q.x===1||q.x===2?'Very close, but give the exact value.':'Very close. Check your rounding.'):'Not correct yet. Try again, or look at the solution.'}};
 if(!o.exam){if(ins.length)$('.ansr',e).onsubmit=x=>{x.preventDefault();check()};$('.sb',e).onclick=()=>solve($('.sb',e).getAttribute('aria-expanded')!=='true');$$('.mb',e).forEach(b=>b.onclick=()=>mark(+b.dataset.m));paint()}
 else if(ins.length)$('.ansr',e).onsubmit=x=>x.preventDefault();
 e.api={solve,mark,paint,ins,judge:()=>judge(q,ins.map(i=>i.value))};return maths(e)}
// A set of questions shown one at a time, with a bar at the bottom. Left and right arrow keys move.
function runner(box,ids,o={}){let at=0,cards={};
 box.innerHTML='<div class="stage"></div><div class="dock"><button class="btn alt pv">Back</button><span class="pos"></span><span class="strip"></span><button class="btn nx">Next</button></div>';
 const st=$('.stage',box),pv=$('.pv',box),nx=$('.nx',box),strip=$('.strip',box);
 const bars=()=>{const m=GMH.marks();strip.innerHTML=ids.length<=60?ids.map((i,k)=>`<i class="${(o.res?o.res[i]:m[i])?'m'+(o.res?o.res[i]:m[i]):''}${k===at?' at':''}"></i>`).join(''):'';$('.pos',box).textContent=`${at+1} of ${ids.length}`};
 const show=(k,first,still)=>{const was=at,had=st.firstChild;at=Math.max(0,Math.min(ids.length-1,k));const id=ids[at],c=cards[id]??=card(GMH.q(id),{link:o.link,fresh:()=>!!o.res&&!o.res[id],marked:v=>{if(o.res){if(v)o.res[id]=v;else delete o.res[id]}o.changed?.();bars()}});c.api.paint();const fresh=!c.shown;c.shown=1;st.replaceChildren(c);if(!still){if(had&&at!==was)Motion.slide(c,at>was?26:-26);if(fresh)Motion.draw(c,60)}pv.disabled=!at;nx.textContent=at===ids.length-1?(o.last||'Finish'):'Next';bars();o.moved?.(id,at);if(!first)scrollTo({top:Math.min(scrollY,box.getBoundingClientRect().top+scrollY-70),behavior:'instant'})};
 pv.onclick=()=>show(at-1);nx.onclick=()=>at===ids.length-1?o.end?.():show(at+1);
 const key=e=>{if(!box.isConnected||box.hidden||e.target.matches?.('input,textarea,select')||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='ArrowRight'&&at<ids.length-1)show(at+1,0,1);else if(e.key==='ArrowLeft'&&at)show(at-1,0,1)};
 if(box.k)removeEventListener('keydown',box.k);box.k=key;addEventListener('keydown',key);return{show,bars,get at(){return at}}}
