// Map original quiz positions to a concept. Shuffling leaves keys intact.
(function(H){
"use strict";
const L=H.learn,{esc,state}=L;
function concept(key){
 const [id,pos]=key.split(':'),section=H.lessons[id]?.sectionMap?.[pos];
 if(!section)return;
 const name=Object.keys(H.connections[id].sections)[section-1];
 return {id,section,name,chart:H.connections[id].sections[name],key};
}
function priorities(now=Date.now()){
 const groups=new Map();
 for(const [key,stat] of Object.entries(state.items)){
  if(!stat.misses || stat.streak>=2)continue;
  const t=concept(key);
  if(!t)continue;
  const group=t.id+'/'+t.section;
  const row=groups.get(group)||{...t,misses:0,due:Infinity,keys:[]};
  row.misses+=stat.misses;
  row.due=Math.min(row.due,stat.due);
  row.keys.push(key);
  groups.set(group,row);
 }
 return [...groups.values()].sort((a,b)=>Number(a.due>now)-Number(b.due>now)||b.misses-a.misses||a.due-b.due);
}
function reviewLink(t){
 return '<a class="study-link" href="#lesson-'+t.id+'/section-'+t.section+'">Open section · '+esc(t.name)+' →</a>';
}
function coach(q){
 const t=concept(q.key);
 if(!t)return '';
 const repeat=state.items[q.key]?.misses>=2;
 return '<details class="coach cm-box"'+(repeat?' open':'')+'><summary>'+(repeat?'Review this step':'See the diagram')+' · '+esc(t.name)+'</summary>'+
 H.maps.diagram(t.chart)+'<div class="learn-nav">'+reviewLink(t)+'<a href="#tutor-'+t.id+'-'+t.section+'">Practice this topic →</a></div></details>';
}
function plan(t){
 const keys=t.keys||[];
 const pool=[...H.lessons[t.id].sectionMap].flatMap((s,i)=>s===t.section?[t.id+':'+i]:[]);
 const due=keys.filter(k=>state.items[k].due<=Date.now()).sort((a,b)=>state.items[b].misses-state.items[a].misses);
 const alternate=pool.find(k=>!state.items[k])||pool.find(k=>!keys.includes(k)&&state.items[k].due<=Date.now());
 // A different question first tests transfer. Never replace a missed item's history with its sibling's result.
 return [...new Set([alternate,...due,...(!due.length?[keys[0]||pool[0]]:[])].filter(Boolean))].slice(0,3);
}
function tutor(el,route){
 const list=priorities();
 const match=/^tutor-(\d+-\d+)-(\d+)$/.exec(route);
 const wanted=match&&concept(match[1]+':'+H.lessons[match[1]]?.sectionMap.indexOf(match[2]));
 let topic=wanted?(list.find(t=>t.id===wanted.id&&t.section===wanted.section)||wanted):list.find(t=>t.due<=Date.now());
 if(!topic){
  const pending=H.order.find(l=>state.labs[l.id]&&!state.labs[l.id].solo);
  const lesson=pending||H.order.find(l=>!state.labs[l.id])||H.order[0];
  el.innerHTML='<article class="study-call"><h2>'+(list.length?'Your next review is scheduled':'Start with a short case')+'</h2><p>'+(list.length?'Next topic · '+esc(list[0].name)+' · '+new Date(list[0].due).toLocaleDateString()+'. ':'')+'Quiz mistakes guide your next review. Practice stays on this device.</p><h3>'+lesson.num+' · '+esc(lesson.title)+'</h3><div class="study-drill"></div></article>';
  L.mountDrill(el.querySelector('.study-drill'),lesson.id);
  return;
 }
 const queue=plan(topic);
 let i=0;
 function show(){
  const key=queue[i],pos=Number(key.split(':')[1]);
  const q=L.mix(H.lessons[topic.id].quiz[pos],key);
  const old=state.items[key],guided=old?.misses>=2&&!old.streak;
  const early=old&&old.due>Date.now();
  const title=topic.id.replace('-','.')+' · '+esc(topic.name);
  el.innerHTML='<article class="study-call"><div class="eyebrow">'+title+' · '+(i+1)+' / '+queue.length+'</div><p class="hint">'+(early?'Extra practice. A correct answer keeps the scheduled review date.':!old?'Try the same idea in a different question.':guided?'This question has tripped you up twice. Use the diagram if needed.':'Try the question again from memory.')+'</p>'+
   '<h2 tabindex="-1">'+q.q+'</h2><div class="tutor-options">'+q.options.map((v,j)=>'<button type="button" class="study-choice" data-choice="'+j+'">'+v+'</button>').join('')+'</div>'+
   '<details class="coach cm-box"><summary>Hint · show the diagram</summary>'+H.maps.diagram(topic.chart)+'</details><div role="status"></div><div class="learn-nav">'+reviewLink(topic)+'</div></article>';
  const hint=el.querySelector('details'),out=el.querySelector('[role=status]');
  let helped=false,done=false;
  hint.ontoggle=()=>{if(hint.open)helped=true};
  const buttons=el.querySelectorAll('[data-choice]');
  buttons.forEach((b,j)=>b.onclick=()=>{
   if(done)return;
   done=true;
   const ok=j===q.answer,assisted=helped||hint.open;
   if(!ok||!early)L.note(key,ok,assisted);
   buttons.forEach(o=>o.disabled=true);
   buttons[q.answer].classList.add('correct-choice');
   if(!ok)hint.open=true;
   const after=state.items[key];
   out.innerHTML='<p><strong>'+(ok?'Correct.':'Correct answer · '+q.options[q.answer]+'.')+'</strong> '+(ok?q.why:L.explain(q,j))+'</p>'+
    '<p class="hint">'+(ok?(assisted?'With a hint. ':'')+'Next check · '+new Date(after.due).toLocaleDateString():'Saved for another attempt. Try a case to apply the rule.')+'</p>'+
    '<button type="button" class="btn small">'+(i+1<queue.length?'Next question →':'Apply it in a case →')+'</button>';
   const next=out.querySelector('button');
   next.onclick=()=>{
    if(++i<queue.length){show();el.querySelector('h2').focus();return}
    el.innerHTML='<h2>'+title+'</h2><p>'+esc(H.lessons[topic.id].summary)+'</p><div class="study-drill"></div><div class="learn-nav">'+reviewLink(topic)+'<a href="#study">Study tools →</a></div>';
    L.mountDrill(el.querySelector('.study-drill'),topic.id,1,queue.some(k=>state.items[k]?.streak===0));
    el.scrollIntoView({block:'start'});
   };
   out.scrollIntoView({block:'nearest'});
   next.focus({preventScroll:true});
  });
 }
 show();
}
function recommendations(){
 const list=priorities().slice(0,5);
 if(!list.length)return '';
 return '<aside class="study-call"><h3>Topics to revisit</h3><p>Two unaided correct reviews clear a topic’s missed questions. Opening a hint keeps the question in practice.</p>'+list.map(t=>'<div class="study-row"><a class="study-link" href="#tutor-'+t.id+'-'+t.section+'">'+t.id.replace('-','.')+' · '+esc(t.name)+' →</a><span>'+t.misses+' missed · '+(t.due<=Date.now()?'due now':new Date(t.due).toLocaleDateString())+'</span></div>').join('')+'</aside>';
}
Object.assign(L,{concept,coach,priorities,plan,tutor,recommendations});
})(HUB);
