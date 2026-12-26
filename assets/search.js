document.addEventListener('DOMContentLoaded',async()=>{
 const f=$('.find'),out=$('.hits'),say=$('.found');say.textContent='Loading the questions.';try{await GMH.need(GMH.topics.map(t=>t.n))}catch(e){say.textContent=e.message;return}
 const plain=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g,'$1/$2').replace(/\\sqrt/g,'√').replace(/\\times/g,'×').replace(/\\pi/g,'π').replace(/\\[a-zA-Z]+|[{}\\]/g,' ').replace(/\s+/g,' ').toLowerCase()};
 const all=GMH.topics.flatMap(t=>GMH.data[t.n].q.map(q=>({q,s:`${t.name.toLowerCase()} ${LV[q.l].toLowerCase()} ${plain(q.q)}`})));let w=0;
 function go(){const k=f.value.trim().toLowerCase().split(/\s+/).filter(Boolean);history.replaceState(null,'',k.length?'#'+encodeURIComponent(f.value.trim()):location.pathname);if(!k.length){say.textContent='Search all 2,400 questions by word, number or topic.';out.replaceChildren();return}
  const r=all.filter(x=>k.every(z=>x.s.includes(z)));say.textContent=r.length?`${r.length.toLocaleString('en-GB')} ${r.length===1?'question':'questions'}${r.length>60?', showing the first 60':''}`:'Nothing found. Try a shorter word.';
  out.innerHTML=r.slice(0,60).map(({q})=>`<li><a href="${GMH.link(q.i)}"><div class="w">${GMH.topics[q.T-1].name}, ${LV[q.l].toLowerCase()} ${+q.i.slice(-2)}</div>${q.q}</a></li>`).join('');maths(out);Motion.lines($$('li',out).slice(0,8),{y:6,gap:20,t:220})}
 f.oninput=()=>{clearTimeout(w);w=setTimeout(go,140)};f.value=decodeURIComponent(location.hash.slice(1));go();f.focus();
});
