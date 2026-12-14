(function(H){
"use strict";
const L=H.learn,{state,save,esc,shuffle}=L;
const money=x=>(x<0?'−':'')+'$'+Math.abs(x).toLocaleString('en-US',{maximumFractionDigits:2});
const posting=v=>(v>0?'Dr ':'Cr ')+money(Math.abs(v));
const button=(id,text,secondary=false)=>'<button type="button" data-action="'+id+'" class="btn small '+(secondary?'ghost':'')+'">'+text+'</button>';
const link=(target,title)=>'<a class="study-link" href="#'+target+'">'+esc(title)+' →</a>';
const field=(label,prop='')=>'<label>'+esc(label)+'<input type="text" inputmode="decimal" autocomplete="off" '+prop+'></label>';
const row=(label,amount)=>'<div class="study-row"><span>'+esc(label)+'</span><strong>'+esc(amount)+'</strong></div>';
function parse(s){
 const x=s.trim().replace(/^−/,'-').replace(/^\((.+)\)$/,'-$1');
 if(!/^-?\$?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?%?$/.test(x))return NaN;
 return Number(x.replace(/[$,%]/g,''));
}
function focus(el){if(!el)return;el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:"nearest"})}
function say(el,s,ok=false){
 const out=el.querySelector('[role=status]');
 out.className='study-feedback '+(ok?'yes':'');
 out.textContent=s;
 out.scrollIntoView({block:'nearest'});
}
function mountDrill(el,id,n,guided){
 const last=state.labs[id];
 const topic=L.priorities().find(t=>t.id===id&&t.due<=Date.now());
 guided??=!last||!!topic||!!last.struggling;
 n??=last?1+(last.variant||1)%7:1;
 const d=guided?L.drill(id,n):L.challenge(id,n);
 let i=0,assisted=false,errors=0;
 const fixed=!guided&&d.scene===L.challenge(id,n%7+1).scene;
 function show(){
  const step=d.steps[i];
  const previous=d.steps.slice(0,i).map(s=>row(s.label,s.value)).join('');
  const sign=step.label.includes('negative')?button('sign','Change sign ±',true):'';
  el.innerHTML='<div class="eyebrow">'+(guided?'Guided practice':'Independent practice')+' · '+(i+1)+' / '+d.steps.length+'</div><p>'+esc(d.scene)+'</p>'+previous+
   '<form>'+(step.choices?'<fieldset><legend>'+esc(step.label)+'</legend>'+shuffle(step.choices).map(a=>'<label class="study-choice"><input type="radio" name="pick" value="'+esc(a)+'"> '+esc(a)+'</label>').join('')+'</fieldset>':field(step.label))+sign+
   '<div class="learn-nav"><button class="btn small">Check answer</button>'+button('hint','Hint',true)+button('reveal','Show solution',true)+'</div></form><div role="status"></div>'+
   (i===0?button('solo',guided?'Try independently':'Back to guided practice',true):'')+
   '<div class="drill-help"></div>'+
   (last&&i===0?'<div class="hint">Last attempt · '+(last.solo?'Independent':last.struggling?'Review suggested':'With guidance')+' · '+new Date(last.at).toLocaleDateString()+'</div>':'');
  if(sign)el.querySelector('[data-action=sign]').onclick=()=>{
   const input=el.querySelector('input');
   input.value=input.value.startsWith('-')?input.value.slice(1):'-'+input.value;
   input.focus();
  };
  function nextSet(back=false){mountDrill(el,id,(n+Math.floor(Math.random()*6))%7+1,back);focus(el)}
  function solved(reveal){
   el.querySelector('form').hidden=true;
   el.querySelector('[data-action=solo]')?.remove();
   const end=i===d.steps.length-1;
   if(end){state.labs[id]={at:Date.now(),solo:!guided&&!assisted,variant:n,struggling:assisted};save()}
   say(el,(reveal?'Solution':'Correct')+' · '+step.label+' = '+step.value+'. '+step.hint+(end?(!assisted&&!guided?' Independent set complete.':' Try the next set without hints.'):'') ,true);
   el.insertAdjacentHTML('beforeend',button('next',end?(fixed?'Repeat this case':guided?'Try a different case →':'New numbers →'):'Next step →'));
   if(end&&!guided){
    el.insertAdjacentHTML('beforeend',button('guided','Guided practice',true));
    el.querySelector('[data-action=guided]').onclick=()=>nextSet(true);
   }
   const b=el.querySelector('[data-action=next]');
   b.onclick=()=>{if(end)nextSet();else{i++;errors=0;show();focus(el.querySelector('form'))}};focus(b);
  }
  el.querySelector('form').onsubmit=e=>{
   e.preventDefault();
   const v=step.choices?el.querySelector(':checked')?.value:parse(el.querySelector('input').value);
   if(v===undefined||Number.isNaN(v))return say(el,step.choices?'Choose an answer first.':'Enter a number, including a minus sign for a loss.');
   if(v===step.value)return solved(false);
   assisted=true;
   if(++errors>=2){
    el.querySelector('.drill-help').innerHTML='<div class="cm-box"><div class="cm-title">Review the idea</div><p>'+esc(H.lessons[id].summary)+'</p>'+H.maps.diagram(H.connections[id].overview)+'</div>';
   }
   say(el,step.trap&&step.trap[0]===v?step.trap[1]:step.hint+' Try again.');
  };
  el.querySelector('[data-action=hint]').onclick=()=>{assisted=true;say(el,step.hint)};
  el.querySelector('[data-action=reveal]').onclick=()=>{assisted=true;solved(true)};
  const solo=el.querySelector('[data-action=solo]');if(solo)solo.onclick=()=>nextSet(!guided);
 }
 show();
}
function validate(lines,expected){
 if(lines.some(([a,v])=>!a||!Number.isFinite(v)||!v))return 'Select each account. Enter a positive amount on only one side per line.';
 const total=lines.reduce((t,[a,v])=>t+v,0);
 if(Math.abs(total)>.001)return (total>0?'Debits':'Credits')+' exceed the other side by '+money(Math.abs(total))+'. Check both sides.';
 const left=new Map(expected);
 for(const [a,v] of lines){
  if(!left.has(a))return 'Reconsider '+a+'. This account is either repeated or unrelated to this event.';
  if(Math.sign(v)!==Math.sign(left.get(a)))return a+' is on the opposite side. Check whether the account increases or decreases.';
  if(v!==left.get(a))return 'Check the amount for '+a+'. The entry balances but the amount differs from the transaction.';
  left.delete(a);
 }
 return left.size?'An account is missing.':'';
}
function simulator(el,k){
 let p=state.cases[k]||{n:1,i:0,errors:0}, b;
 const draw=()=>{
  b=L.workbook(k,p.n);
  const {entries,accounts,report}=b,tasks=entries.concat(report),step=tasks[p.i],posted=entries.slice(0,p.i);
  const balances=Object.entries(b.ledger(p.i)).filter(([,v])=>v!==0),t=balances.reduce((sum,[a,v])=>sum+Math.max(0,v),0);
  const ledger='<details class="study-detail" '+(!step?'open':'')+'><summary>Ledger & trial balance · '+posted.length+' entries</summary>'+balances.map(([a,v])=>row(a,posting(v))).join('')+row('Total debits = total credits',money(t))+'</details>';
  const journal=posted.length?'<details class="study-detail"><summary>Posted journal</summary>'+posted.map(x=>'<h4>'+x.date+' · '+x.scene+'</h4>'+solution(x)).join('')+'</details>':'';
  el.innerHTML='<div class="eyebrow">Unit '+k+' · Case '+p.n+'</div><h2>'+b.title+'</h2><p>'+b.intro+'</p>'+ledger+journal;
  if(!step){
   el.insertAdjacentHTML('beforeend','<div class="study-call"><h3>Case complete</h3><p>'+ (p.errors?'You used help or made corrections on '+p.errors+' steps. Try again with new amounts.':'All steps solved independently.')+'</p>'+report.map(s=>row(s.scene,money(s.value))).join('')+'</div>'+button('restart','New amounts')+' '+link('practice/quiz/unit'+k,'Practice for this exam'));
   el.querySelector('[data-action=restart]').onclick=()=>{p=state.cases[k]={n:p.n%6+1,i:0,errors:0};save();draw();focus(el)};return;
  }
  const opt='<option value="">Choose account</option>'+accounts.map(a=>'<option>'+a+'</option>').join('');
  el.insertAdjacentHTML('beforeend','<div class="study-call"><div class="eyebrow">Step '+(p.i+1)+' of '+tasks.length+' · '+step.date+'</div><h3>'+step.scene+'</h3>'+
    '<form>'+(step.lines?step.lines.map((_,i)=>'<div class="study-line"><label>Account '+(i+1)+'<select>'+opt+'</select></label>'+field('Debit')+field('Credit')+'</div>').join(''):field('Your amount'))+
    '<div class="learn-nav"><button class="btn">'+(step.lines?'Post entry':'Check amount')+'</button>'+button('hint','Hint',true)+button('reveal','Show solution',true)+'</div></form><div role="status"></div></div>');
  const form=el.querySelector('form');
  function help(){p.help=true;state.cases[k]=p;save()}
  function done(reveal){
   form.hidden=true;
   say(el,(reveal?'Solution · ':'Correct · ')+step.hint,true);
   const end=p.i+1===tasks.length;
   el.querySelector('[role=status]').insertAdjacentHTML('afterend',solution(step)+button('proceed',end?'Finish case':reveal?'Use solution and continue':'Continue →'));
   const next=el.querySelector('[data-action=proceed]');
   next.onclick=()=>{p.i++;p.errors+=Number(!!p.help);p.help=false;state.cases[k]=p;save();draw();focus(el.querySelector('.study-call'))};
   focus(next);
  }
  form.onsubmit=e=>{
   e.preventDefault();
   const error=step.lines?validate(Array.from(form.querySelectorAll('.study-line'),line=>{
    const [d,c]=Array.from(line.querySelectorAll('input'),input=>input.value.trim()?parse(input.value):0);
    return [line.querySelector('select').value,(d>0&&c===0||c>0&&d===0)?d-c:NaN];
   }),step.lines):parse(form.querySelector('input').value)===step.value?'':'Recheck the ledger. '+step.hint;
   if(error){help();say(el,error)}else done(false);
  };
  form.querySelector('[data-action=hint]').onclick=()=>{help();say(el,step.hint)};
  form.querySelector('[data-action=reveal]').onclick=()=>{help();done(true)};
 };
 function solution(s){return s.lines?s.lines.map(([a,v])=>row(a,posting(v))).join(''):row(s.scene,money(s.value))}
 draw();
}
function directory(el){
 const cards=H.order.flatMap(l=>Object.values(H.lessons[l.id].cards||{}).flat().map(c=>({...c,l}))).sort((a,b)=>a.term.localeCompare(b.term));
 el.innerHTML='<label>Find a term or definition<input type="search" placeholder="Try freight, accrual or goodwill"></label><div aria-live="polite"></div>';
 const q=el.querySelector('input');
 function paint(){
  const matches=cards.filter(c=>(c.term+' '+c.back).toLowerCase().includes(q.value.toLowerCase()));
  el.lastElementChild.innerHTML='<p>'+matches.length+' entries</p>'+matches.map(c=>'<details class="study-detail"><summary>'+esc(c.term)+' · '+c.l.num+'</summary><p>'+c.back+'</p>'+(H.defs?.[c.term]||[]).map(d=>'<p>'+d+'</p>').join('')+link('lesson-'+c.l.id,'Review '+c.l.num)+'</details>').join('');
 }
 q.oninput=paint;paint();
}
const chapterMaps=[
 null,
 ['flow','Business event','Evidence and accounts','Assets = liabilities + equity','Four linked statements','Decisions by users'],
 ['flow','Receipt or invoice','Journal entry','Post to ledger','Trial balance','Check for mistakes'],
 ['flow','Identify the period','Find earned revenue','Match costs to the period','Adjust balances','Measure accrual profit'],
 ['flow','Adjusted trial balance','Statements','Close temporary accounts','Check permanent balances','Optional reversals'],
 ['flow','Verify an order','Buy and track goods','Record sales and cost','Compute gross profit','Deduct operating costs'],
 ['flow','Plan cash needs','Control receipts and payments','Reconcile bank and books','Invest available funds'],
 ['flow','Extend credit','Record a receivable','Estimate credit losses','Collect or write off','Review collection speed'],
 ['flow','Establish ownership','Count units','Assign cost layers','Check valuation','Measure turnover'],
 ['branch','What claim do you hold?','Debt~Classify by intent and ability','Shares~Evaluate influence','Control~Consolidate the group'],
 ['flow','Identify a long-lived asset','Measure initial cost','Estimate service and salvage','Allocate cost over use','Compare book and tax records'],
 ['branch','How did future benefits change?','Improvements~Add qualifying costs','Impairment~Test recoverability','Disposal~Remove book value','Limited life~Deplete or amortize'],
 ['flow','Identify an obligation','Estimate amount','Determine due date','Accrue what is owed','Settle the liability'],
 ['flow','Set repayment terms','Price future payments','Record interest','Update carrying amount','Repay or retire'],
 ['flow','Issue shares','Retain profit','Distribute dividends','Track treasury shares','Reconcile equity']
];
function chapter(el,k){
 const list=H.order.filter(l=>l.chapter.n===k);
 el.innerHTML=H.maps.diagram(chapterMaps[k])+'<p>Choose a lesson to trace its connections or try the problem below.</p><div class="study-path">'+list.map((l,i)=>'<button data-i="'+i+'"><b>'+l.num+'</b> '+esc(l.title)+'</button>').join('')+'</div><div class="study-active"></div>';
 const out=el.lastElementChild;
 function change(i){
  const l=list[i],d=H.lessons[l.id];
  el.querySelectorAll('[data-i]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.i)===i));
  out.innerHTML='<div class="study-call"><h3>'+l.num+' · '+esc(l.title)+'</h3>'+H.maps.diagram(H.connections[l.id].overview)+'<p>'+d.summary+'</p>'+link('lesson-'+l.id,'Open lesson')+'</div><div class="study-drill"></div>';
  mountDrill(out.lastElementChild,l.id);
 }
 el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>change(Number(b.dataset.i)));
 change(0);
 if(k===5){el.querySelector('.study-path').insertAdjacentHTML('beforebegin','<div class="store-lab"></div>');retail(el.querySelector('.store-lab'))}
}
function retail(el){
 el.innerHTML='<h2>Follow one order</h2><p>Buy $10,400 of jackets with 1/10, n/30 terms. Change the transaction to see what reaches the income statement. Assume periodic inventory and no opening stock.</p><div class="study-pair">'+
 '<label>Supplier return ($)<input type="number" min="0" max="2000" step="100" value="600"></label><label>Method<select><option>Gross</option><option>Net</option></select></label><label>Payment<select><option>Day 8</option><option>Day 20</option></select></label><label>Ending inventory ($)<input type="number" min="0" max="8000" step="100" value="3000"></label></div><div aria-live="polite"></div>';
 const [ret,method,time,end]=el.querySelectorAll('input,select'),out=el.lastElementChild;
 function update(){
  if(!ret.value||!end.value||!ret.validity.valid||!end.validity.valid){out.textContent='Use returns of $0–$2,000 and ending inventory of $0–$8,000 in $100 steps.';return}
  const remaining=10400-Number(ret.value),discount=remaining*.01,late=time.selectedIndex,net=method.selectedIndex,cash=remaining-(late?0:discount),goods=remaining-(!late||net?discount:0),lost=late&&net?discount:0,cogs=goods-Number(end.value);
  const lines=[
   ['Recorded purchase',net?10296:10400,'Debit Purchases and credit Accounts Payable. The net method assumes a 1% saving.'],
   ['Purchase return',Number(ret.value)*(net ? 0.99 : 1),'Debit Accounts Payable and credit Purchase Returns at the recorded price.'],
   ['Cash paid',cash,late?'Pay the full remaining invoice. Under net accounting the missed discount becomes an expense.':'Pay 99% of the remaining invoice. Under gross accounting credit Purchase Discounts for '+money(discount)+'.'],
   ['Net purchases',goods,'Subtract returns and any purchase discount taken under the gross method. The net method already reflected the discount.'],
   ['Cost of goods sold',cogs,'Net purchases less ending inventory. The unsold portion stays on the balance sheet.'],
   ['Net sales',11500,'Sales of $12,000 less $500 of customer returns. Supplier returns affect purchases.'],
   ['Gross profit',11500-cogs,'Net sales less the cost of goods sold.'],
   ['Operating expenses',1000,'Rent and delivery to customers are period costs.'],
   ['Discounts lost',lost,'Late payment under the net method creates an additional expense below operating income in this example.'],
   ['Net income',10500-cogs-lost,'Subtract operating expenses and lost discounts from gross profit. Ignore taxes.']
  ];
  out.innerHTML=lines.map(([l,a,why])=>'<details><summary>'+row(l,money(a))+'</summary><p>'+why+'</p></details>').join('')+link('case-2','Post the store’s entries');
 }
 el.oninput=update;update();
}
function page(app,route){
 const [view,num]=route.split('-'),k=Number(num);
 const title={tutor:'Personal tutor',study:'Study tools',exams:'Exam practice',case:'Accounting simulator',dictionary:'Accounting dictionary',chapter:'Chapter '+k+' · '+H.order.find(l=>l.chapter.n===k)?.chapter.title}[view];
 document.title=title+' · AC-297P';
 app.innerHTML='<main class="wrap study"><div class="eyebrow">AC 297P · Practice</div><h1>'+esc(title)+'</h1>'+L.nav()+'<div id="work-area"></div></main>';
 const el=app.querySelector('#work-area');
 if(view==='tutor')L.tutor(el,route);
 else if(view==='case')simulator(el,k);
 else if(view==='dictionary')directory(el);
 else if(view==='chapter')chapter(el,k);
 else{
  const solved=Object.values(state.labs).filter(v=>v.solo).length;
  const review=L.recommendations();
  el.innerHTML='<p>'+solved+' of 75 lesson exercises last solved independently. Review missed questions now. Correct answers return after 1, 3, 7, 14 and 30 days of successful practice.</p>'+review+'<div class="study-pair">'+H.course.units.map((u,i)=>{
   const n=i+1,caseInfo=L.workbook(n,1),p=state.cases[n];
   return '<article class="study-call"><div class="eyebrow">Exam unit '+n+'</div><h2>'+u.name+'</h2>'+link('practice/quiz/unit'+n,'Unit quiz & timed mock exam')+L.history('exam-unit'+n)+'<h3>'+caseInfo.title+'</h3><p>'+caseInfo.intro+'</p>'+link('case-'+n,p?p.i>=caseInfo.entries.length+caseInfo.report.length?'View completed case':'Resume at step '+(p.i+1):'Start practical case')+'<div class="learn-nav">'+u.chapters.map(ch=>link('chapter-'+ch.n,'Ch '+ch.n)).join('')+'</div></article>';
  }).join('')+'</div>'+link('practice/problems/tx','Statement problems');
 }
 if(H.voice)H.voice.mount("practice",app);
}
Object.assign(L,{mountDrill,parse,validate,page,posting});
})(HUB);
