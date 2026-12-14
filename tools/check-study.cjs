// Run from repository root with Node, no external packages required.
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const ctx=vm.createContext({console,document:{addEventListener(){}},localStorage:{getItem(){},setItem(){}}});
ctx.window=ctx;
const run=f=>vm.runInContext(fs.readFileSync(f+".js","utf8"),ctx,{filename:f});
run("assets/course");run("lessons/cases");
const H=ctx.HUB;
for(const l of H.order)run("lessons/"+l.id);
for(const f of ["assets/learning","assets/practice","lessons/drills","lessons/challenges","lessons/connections","assets/connections","assets/tutor","lessons/workbooks","assets/study"])run(f);
const L=H.learn;
let count=0,withHints=0,variants=0,entries=0;
const hits=[0,0,0,0];
for(const l of H.order){
 const qs=H.lessons[l.id].quiz;
 for(let scale=1;scale<=7;scale++){
  const d=L.drill(l.id,scale);
  assert(d.scene && d.steps.length>=2,l.id);
  for(const s of d.steps){
   assert(s.label && s.hint,l.id);
   if(s.choices)assert(s.choices.includes(s.value));
   else assert.equal(L.parse(String(s.value)),s.value);
  }
  variants++;
 }
 qs.forEach((q,i)=>{
  count++;
  const key=l.id+":"+i;
  const sample=L.mix(q,key);
  if(sample.hints.some(Boolean))withHints++;
  const base=sample.order.reduce((a,j,k)=>{a[j]=sample.hints[k];return a},{});
  for(let a=0;a<50;a++){
   const m=L.mix(q,key);hits[m.answer]++;
   assert.equal(m.options[m.answer],q.options[q.answer]);
   m.order.forEach((pos,k)=>assert.equal(m.hints[k],base[pos]));
   assert(!m.hints[m.answer],key);
  }
 });
}
assert.equal(count,527);
for(const x of hits)assert(Math.abs(x/(count*50)-.25)<.025);
for(let k=1;k<=4;k++){
 const pool=H.order.filter(l=>l.unitIndex===k-1).flatMap(l=>H.lessons[l.id].quiz.map((q,i)=>({lesson:l,key:l.id+":"+i,q})));
 for(let j=0;j<35;j++){
  const mock=H.practice.sampleUnit(pool);
  assert.equal(mock.length,20);
  assert.equal(new Set(mock.map(x=>x.key)).size,20);
  assert.equal(mock.filter(x=>x.fresh).length,H.course.units[k-1].chapters.length);
 }
 for(let n=1;n<=6;n++){
  const b=L.workbook(k,n);
  for(const e of b.entries){
   assert.equal(e.lines.reduce((s,[,v])=>s+v,0),0);
   assert.equal(L.validate(e.lines.slice().reverse(),e.lines),"");
   assert(L.validate(e.lines.map(([a,v])=>[a,-v]),e.lines));
   assert(e.lines.every(([a,v])=>b.accounts.includes(a)));
   entries++;
  }
  const bal=b.ledger(b.entries.length);
  assert.equal(Object.values(bal).reduce((a,v)=>a+v,0),0);
  const results=b.report.map(s=>s.value);
  if(k===1){assert.equal(results[1],bal.Cash+bal['Accounts Receivable']);assert.equal(results[0],-bal['Retained Earnings'])}
  if(k===2){assert.equal(results[3],bal.Inventory);assert.equal(results[4],bal.Cash);assert.equal(results[2],bal.Cash+bal.Inventory-12000*n)}
  if(k===3)assert.equal(results[2],bal.Cash+bal["Debt Investments"]);
  if(k===4)assert.equal(results[4],bal.Cash);
 }
}
L.note("1-1:0",false);assert.equal(L.due().length,1);L.note("1-1:0",true,true);assert.equal(L.due().length,0);
for(const x of ["","1,2","3e2","NaN"])assert(Number.isNaN(L.parse(x)));
assert.equal(L.parse("($1,200.50)"),-1200.5);
ctx.HUB.talks={};run("talks/review");
assert.equal(Object.keys(H.talks).length,33);
for(const a of Object.values(H.talks)){assert(a.dur>20&&a.paras[4][1]<a.dur&&fs.statSync(a.src).size>30000)}
console.log({count,withHints,hits,variants,entries});
// Drive the real practice event handlers with a small in-memory UI.
const elems={},cache={};
function element(attrs={}){
 return {classList:{add(){}},focus(){},addEventListener(type,fn){this[type]=fn},getAttribute(k){return attrs[k]},
  getBoundingClientRect(){return {top:100}},
  querySelectorAll(selector){return selector===".pq-opt"?opts:selector==="[data-n]"?[all]:[]},
  querySelector(){return null}};
}
const all=element({"data-n":10}),opts=[0,1,2,3].map(i=>element({"data-j":i}));
ctx.clearInterval=clearInterval;ctx.sessionStorage={getItem:k=>cache[k],setItem:(k,v)=>cache[k]=v};
ctx.document.getElementById=k=>elems[k]||=element();
H.practice.render(element(),"quiz","5-2");all.click();
const snapshot=()=>JSON.parse(cache['ac297p-run-5-2']);
for(let i=0;i<10;i++){
 const q=snapshot().list[i].q;
 opts[(q.answer+(i===4?1:0))%4].click();
 elems['pq-go'].click();
}
assert.equal(L.state.scores['practice-5-2/10'].best,90);
elems['pq-retry'].click();
opts[snapshot().list[0].q.answer].click();elems['pq-go'].click();
assert.equal(L.state.scores['practice-5-2/10'].best,90);
assert(!L.state.scores['practice-5-2/1']);
assert(elems['pr-main'].innerHTML.includes('full scores unchanged'));
console.log('Practice 9/10 followed by 1/1 preserves 90%.');
assert.equal(L.posting(-10400),'Cr $10,400');
assert.equal(L.posting(25),'Dr $25');
const clockButton=element(),set=element();
set.querySelector=sel=>sel==="#timed"?clockButton:null;
ctx.setInterval=()=>1;
H.practice.render(element(),"quiz","unit2");
elems["pr-main"].querySelector=set.querySelector;
H.practice.render(element(),"quiz","unit2");
clockButton.onclick();
const exam=()=>JSON.parse(cache['ac297p-run-unit2']);
assert(exam().end>Date.now());assert.equal(exam().list.length,20);
for(let i=0;i<20;i++)opts[exam().list[i].q.answer].click();
assert.equal(L.state.scores['exam-unit2/20'].best,100);
assert(elems['pr-main'].innerHTML.includes('Chapter 8'));
console.log("Mock exam, unit results and unsigned credits passed.");
// Independently generated cases, stable links, and spaced practice.
assert.equal(withHints,98);
let steps=0;
for(const {id} of H.order){
 const def=H.lessons[id];
 assert.equal(def.sectionMap.length,def.quiz.length,id);
 assert(def.summary.length>55,id);
 let hints=0;
 def.quiz.forEach((q,i)=>{
  const key=id+':'+i,t=L.concept(key);
  assert(t.chart && def.html.includes('data-toc="'+t.name+'"'),key);
  const mixed=L.mix(q,key);
  assert(L.coach(mixed).includes('href="#lesson-'+id+'/section-'+t.section+'"'));
  assert(L.coach(mixed).includes('href="#tutor-'+id+'-'+t.section+'"'));
  if(mixed.hints.some(Boolean))hints++;
  for(const item of L.plan(t))assert.equal(L.concept(item).name,t.name);
 });
 assert(hints>0,id);
 for(let n=1;n<=7;n++){
  const d=L.challenge(id,n);
  assert(d.scene!==L.drill(id,n).scene && d.steps.length>=2,id);
  assert(!/undefined|NaN|\$\{|\[\d/.test(d.scene),id);
  for(const step of d.steps){
   if(n===1)steps++;
   assert(step.label&&step.hint,id);
   if(step.trap)assert.notEqual(step.trap[0],step.value);
   if(step.choices){
    assert.equal(new Set(step.choices).size,step.choices.length,id);
    assert(step.choices.includes(step.value));
   } else {
    assert(Number.isFinite(step.value),id);
    assert.equal(L.parse(String(step.value)),step.value,id);
   }
  }
 }
}
const values=(id,n=1)=>Array.from(L.challenge(id,n).steps,s=>s.value);
for(let n=1;n<=7;n++){
 assert.deepEqual(values("5-2",n),[.98*(1800+100*n),.02*(1800+100*n),1800+100*n]);
 assert.deepEqual(values("8-3",n),[5*(6+n),45,29]);
 assert.equal(values("9-3",n)[2],Number(((1050+105*n)*1.06-(1000+100*n)*.08).toFixed(2)));
 assert.equal(values("13-4",n)[2],(9000+900*n)*1.04-(10000+1000*n)*.03);
 assert.equal(values("14-3",n)[1],(100+10*n)*3-200);
}
assert.notEqual(L.drill('8-2',1).scene,L.drill('8-3',1).scene);
L.state.items={};
const key="5-2:3";
L.note(key,false);
assert.equal(L.priorities()[0].name,"Gross vs. net method");
assert.deepEqual(Array.from(L.plan(L.priorities()[0])),["5-2:2",key]);
L.note(key,true,true);
assert.equal(L.state.items[key].streak,0);
L.note(key,true);
assert.equal(L.state.items[key].streak,0);
for(let i=1;i<=2;i++){
 L.state.items[key].due=0;
 L.note(key,true);
 L.note(key,true);
 assert.equal(L.state.items[key].streak,i);
 assert.equal(L.priorities().length,2-i);
}
console.log('Verified all section links, 525 independent case configurations, '+steps+' independent steps, and tutor scheduling.');
