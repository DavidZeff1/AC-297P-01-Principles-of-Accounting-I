// Keep canonical question indices for spaced practice. Only presentation order changes.
(function(H){
"use strict";
const feedback={
 "3-3:7":["The $300 is a stand-alone price. Allocate the $600 received in proportion to both stand-alone prices.",null,"That is the plan’s share. The phone accounts for $300 of the $800 stand-alone total.","The plan is another promise. Some of the bundle price belongs to it."],
 "3-5:2":["You used purchases alone. Include the supplies carried in and remove those left.","That is everything available. The $300 still on hand remains an asset.",null,"That is the unused asset. Expense only the portion consumed."],
 "4-1:8":["You added the asset costs without deducting accumulated depreciation.",null,"Use each asset once and deduct the $5,000 of cost already used.","You found total liabilities. Add the listed resources at their net amounts."],
 "4-5:6":["A payment reduces the denominator as well as the numerator. Start with $400,000 left in current assets.","Equal dollar reductions affect the smaller balance proportionally more.",null,"Subtract the payment from both balances. The remaining liability is $100,000."],
 "5-1:6":["That is the deposit. The discount also clears part of the receivable.",null,"That is just the discount. The cash clears the rest of the invoice.","A discount reduces the cash collected. The receivable can only clear its recorded balance."],
 "5-2:7":["Starting purchases still need freight and reductions.",null,"That includes freight but omits returns and discounts.","Returns and discounts lower the cost. Subtract both amounts."],
 "5-2:8":[null,"That is goods available. The $95,000 left still belongs in inventory.","You added the remaining goods. Subtract unsold cost from goods available.","Include beginning inventory before removing goods still on hand."],
 "5-3:3":["This brings goods back into stock. A sale moves their cost out.",null,"The $1,500 selling price measures revenue. Only the $1,000 cost leaves inventory.","That treatment fits a periodic system. Perpetual records also update cost at each sale."],
 "6-3:2":["The books already contain the receipt. The bank has yet to process it.",null,"The bank is missing an increase. Add the deposit.","The books already contain this cash. Leave them alone."],
 "6-3:4":[null,"The bank has already reversed the failed deposit. Correct the company’s records instead.","The customer’s payment failed. Reverse the cash increase.","The bank has already reduced its figure. Match that change on the books."],
 "7-3:3":["That is the desired closing balance. You already have $10,000 toward it.","Adding would clear a debit balance. This balance is a credit.",null,"That is the old balance. Find how much more credit you need."],
 "8-3:4":["That uses the oldest units first. Start with the $14 layer.",null,"That blends the layers. LIFO uses the entire newest layer first.","Only 4,000 units cost $12. Take the 6,000 newest units first."],
 "10-4:2":["This covers twelve months. Count April through December.",null,"That covers January through March, before the machine was ready.","Count April as the first month in service. Nine months fall in year one."],
 "11-2:3":["Cash received is proceeds. Compare it to the remaining book value.",null,"That is the loss on a scrap with no proceeds. This sale recovers $10,000.","Book value exceeds cash received. The difference is a loss."],
 "11-2:4":[null,"That is the cash received. Part of it recovers the book value.","The buyer pays more than the carrying amount. That makes the difference a gain.","Using original cost counts $75,000 of depreciation twice. Deduct it first."],
 "12-4:2":["That uses the exercise’s Medicare rate. Apply 6.5% here.",null,"Convert 6.5% into 0.065 before multiplying.","That covers only $1,000 of the $3,000 pay."],
 "13-4:2":["That is the cash coupon. Use the opening carrying amount and market yield.",null,"That is straight-line expense. Effective interest uses the current carrying amount.","That is a full year of interest. Use half the annual rate for six months."],
 "13-4:3":["That spreads the premium evenly. Compute this period’s actual expense first.",null,"That measures expense. Subtract it from the cash coupon.","That figure comes from a discount example. For a premium, cash exceeds expense."],
 "13-4:5":[null,"The coupon is the cash payment. Discount amortization adds to expense.","That spreads the discount evenly. Use 5% of the opening carrying amount.","This covers a year. Multiply the annual rate by six twelfths."],
 "14-5:5":["You deducted cash dividends only. Stock dividends also shift retained earnings.",null,"That is the balance before distributions. Remove both dividends.","The stock dividend is included, but the cash distribution is missing."]
};
function shuffle(a){
 a=a.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
function mix(q,key){
 const order=shuffle(q.options.map((_,i)=>i)), hints=q.hints||feedback[key.replace(/:(\d+)$/,(_,n)=>':'+(+n+1))]||{};
 return {...q,key,options:order.map(i=>q.options[i]),answer:order.indexOf(q.answer),hints:order.map(i=>hints[i]),order};
}
function explain(q,j){
 const tip=q.hints?.[j];
 if(!tip && j!=null && j!==q.answer){
  const value=s=>/^[-$]?[0-9,]+(?:\.\d+)?%?$/.test(s)?Number(s.replace(/[$,%]/g,"")):NaN;
  const given=value(q.options[j]),want=value(q.options[q.answer]);
  if(Number.isFinite(given)&&Number.isFinite(want)){
    const diff=Number(Math.abs(given-want).toFixed(4)).toLocaleString("en-US",{maximumFractionDigits:4});
    const unit=q.options[j].startsWith("$")?"$":"",suffix=q.options[j].endsWith("%")?" percentage points":"";
    return "Your answer is "+unit+diff+suffix+(given>want?" too high. ":" too low. ")+q.why;
  }
 }
 return [tip,q.why].filter(Boolean).join(' ');
}
const storeKey="ac297p-skills-v2";
let state={};
try{state=JSON.parse(localStorage.getItem(storeKey))||{}}catch{}
for(const k of ["items","sections","scores","labs","cases"])state[k] ||= {};
function save(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{}}
function note(key,ok,retry=false){
 const old=state.items[key]||{misses:0,streak:0};
 const streak=ok?(retry?old.streak:old.streak+1):0;
 const days=ok&&retry?1:[0,1,3,7,14,30][Math.min(5,streak)];
 state.items[key]={misses:old.misses+Number(!ok),streak,due:Date.now()+days*86400000};
 save();
}
function due(){return Object.keys(state.items).filter(k=>state.items[k].due<=Date.now()).sort((a,b)=>state.items[b].misses-state.items[a].misses||state.items[a].due-state.items[b].due)}
function score(key,right,n){
 const pct=Math.round(100*right/n), id=key+'/'+n;
 state.scores[id]={pct,right,n,at:Date.now(),best:Math.max(pct,state.scores[id]?.best||0)};save();
}
function history(key){
 return Object.entries(state.scores).filter(([id])=>id.startsWith(key+'/')).sort((a,b)=>b[1].at-a[1].at).map(([,s])=>'<div class="hint">Latest '+s.right+'/'+s.n+' · '+new Date(s.at).toLocaleDateString()+' · Best for '+s.n+' questions '+s.best+'%</div>').join('');
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function nav(){
 return '<div class="learn-nav"><a href="#study">Study tools</a><a href="#exams">Mock exams</a><a href="#case-2">Accounting simulator</a><a href="#dictionary">Dictionary</a><a href="#review">Review due ('+due().length+')</a></div>';
}
H.learn={esc,nav,shuffle,mix,explain,state,save,note,due,score,history};
})(HUB);
