document.addEventListener('DOMContentLoaded',()=>{
 const n=+document.body.dataset.t,D=GMH.data[n],qs=D.q,ids=qs.map(q=>q.i),views={grid:$('.v-grid'),one:$('.v-one'),list:$('.v-list'),guide:$('.v-guide'),learn:$('.v-learn')},tabs=$$('.tabs button');maths($('.v-guide'));
 // ---- a square for every question
 const rows=$('.rows');rows.innerHTML=[1,2,3,4].map(l=>`<div class="lr l${l}"><div><b>${LV[l]}</b><em></em></div><div class="cells">${GMH.ids(n,l).map((i,k)=>`<a class="c" href="#${i}">${k+1}</a>`).join('')}</div></div>`).join('');
 const cells=$$('.c',rows);let run=null,built=false,tut=null;const les=GMH.les[n]||[];
 let first=true;function paint(){const m=GMH.marks();cells.forEach(c=>{const v=m[c.hash.slice(1)];if(!first&&v===1&&!c.matches('.m1')&&c.offsetParent)Motion.go(c,[{transform:'scale(.9)'},{transform:'scale(1.22)',offset:.4},{transform:'none'}],{duration:520,delay:160});c.className='c'+(v?' m'+v:'');c.setAttribute('aria-label',`Question ${c.textContent}${v===1?', got it':v===2?', do again':''}`)});$$('.lr',rows).forEach((r,l)=>{const k=GMH.ids(n,l+1).filter(i=>m[i]===1).length;$('em',r).textContent=k===20?'All 20 done':`${k} of 20 done`;if(!first&&k===20&&!r.matches('.full')&&r.offsetParent)$$('.c',r).forEach((c,i)=>Motion.go(c,[{transform:'none'},{transform:'translateY(-14px) rotate(-6deg) scale(1.12)',offset:.4},{transform:'none'}],{duration:620,delay:250+i*38}));if(r.offsetParent||first)r.classList.toggle('full',k===20)});
  Motion.count($('.tdone'),ids.filter(i=>m[i]===1).length,k=>`${k} of 80 done`,600);const next=ids.find(i=>m[i]!==1),b=$('.start');b.hidden=!next;if(next){b.href='#'+next;b.textContent=ids.some(i=>m[i])?`Continue with ${LV[CODE.indexOf(next.split('-')[1][0])+1].toLowerCase()} question ${+next.slice(-2)}`:'Start question 1'}if(built)$$('.v-list .q').forEach(e=>e.api.paint());
  const z=Object.keys(GMH.learnt()).filter(i=>i.startsWith(`L${n}-`)).length,lb=$('.learnb');lb.hidden=!les.length;lb.textContent=!z?'New to this? Start the tutorial':z<les.length?`Tutorial: ${z} of ${les.length} lessons done`:'Tutorial finished: look again'}
 function view(v){for(const k in views)views[k].hidden=k!==v;press(tabs.find(b=>b.dataset.v===(v==='one'?'grid':v)),tabs);$('.head').hidden=v==='one'||v==='learn';$('.tabs').hidden=v==='one';document.body.classList.toggle('study',v==='learn');Sky.show(v==='grid');if(v==='list'&&!built)build();if(v==='grid')paint();if(!first&&v==='guide')Motion.lines($$('.v-guide section,.facts .fact'),{gap:35})}
 // ---- the whole list, with filters
 let lev=0,show='all';const list=$('.items');
 function build(){built=true;list.append(...qs.map(q=>card(q,{id:false})));list.lastElementChild;filter()}
 function filter(){const m=GMH.marks();let k=0;$$('.q',list).forEach((e,i)=>{const q=qs[i],ok=(!lev||q.l===lev)&&(show==='all'||(show==='todo'&&m[q.i]!==1)||(show==='redo'&&m[q.i]===2)||(show==='nc'&&q.n));e.hidden=!ok;k+=ok});$('.none').hidden=k>0}
 const L=$$('.fl button'),S=$$('.fs button');L.forEach(b=>b.onclick=()=>{lev=+b.dataset.l;press(b,L);filter()});S.forEach(b=>b.onclick=()=>{show=b.dataset.s;press(b,S);filter()});
 // ---- where the address points: a question, #list, #guide or nothing
 function go(){const h=decodeURIComponent(location.hash.slice(1));if(ids.includes(h)){view('one');run??=runner($('.stagebox'),ids,{last:'Back to topic',end:()=>location.hash='',moved:id=>{GMH.set('last',id);if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);document.title=`${LV[CODE.indexOf(id.split('-')[1][0])+1]} ${+id.slice(-2)} | ${GMH.topics[n-1].name}`}});run.show(ids.indexOf(h));scrollTo(0,0)}
  else if(/^learn(-\d+)?$/.test(h)&&les.length){view('learn');tut??=tutorial(views.learn,n);const k=h==='learn'?tut.first():h.slice(6)-1;tut.show(k);document.title=`Lesson ${tut.at+1} | ${GMH.topics[n-1].name}`;scrollTo(0,0);
   // on a phone the list of lessons is above the lesson, so go past it
   if(h!=='learn'&&innerWidth<=900)$('.les',views.learn).scrollIntoView()}
  else{document.title=GMH.topics[n-1].name+' | GCSE Maths';view(h==='list'||h==='guide'?h:'grid')}}
 tabs.forEach(b=>b.onclick=()=>{const v=b.dataset.v;history.pushState(null,'',v==='grid'?location.pathname:'#'+v);go();});
 addEventListener('hashchange',go);addEventListener('popstate',go);addEventListener('storage',()=>{paint();run?.bars();tut?.bars()});addEventListener('pageshow',e=>{if(e.persisted)paint()});$('.allq').onclick=e=>{e.preventDefault();history.pushState(null,'',location.pathname);go()};paint();go();
 // a topic that was just picked opens with its drawing on the whole screen
 let wait=0,pick='';try{pick=sessionStorage.getItem('gmh.pick');sessionStorage.removeItem('gmh.pick')}catch(e){}
 if(!views.grid.hidden&&!CALM){let B=[];if(+pick===n)wait=Motion.unfold($('.th'),$('.tart'),$$('.th .back,.th h1,.th .lead'),()=>B.forEach(a=>a?.finish()));B=cells.map((c,i)=>Motion.go(c,[{opacity:0,transform:'scale(.9) translateY(8px)'},{opacity:1,transform:'none'}],{duration:380,delay:wait+(i%20)*17+(i/20|0)*55,fill:'backwards'}))}first=false;document.documentElement.classList.remove('pre');
});
