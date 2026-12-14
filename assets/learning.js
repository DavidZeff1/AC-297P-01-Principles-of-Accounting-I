// Keep canonical question indices for spaced practice. Only presentation order changes.
(function(H){
"use strict";
const feedback={
 "1-1:7":["Creditors are one audience. Investors also use these reports.", "Owners use the reports alongside people deciding whether to lend.", null, "An analyst can build a custom analysis from shared financial statements."],
 "1-2:3":[null, "FASB sets accounting standards.", "The SEC oversees securities markets.", "The IRS administers federal tax laws."],
 "1-3:7":["Income adds to the accumulated profits of a business.", "Selling shares raises contributed capital.", "Collection swaps a receivable for cash. The original sale already affected income.", null],
 "1-4:4":["Check the direction of cash when the company pays a bill.", null, "Payment settles the cost immediately. Nothing remains owed.", "That would fit payment of a previously recorded payable. These utilities have yet to be expensed."],
 "1-5:6":["Those groups classify balance sheet accounts.", "Profit categories leave out investing and financing cash flows.", null, "Maturity categories tell you when amounts come due."],
 "2-1:3":["Each of those normally grows with a credit.", null, "Revenue and liabilities grow on the credit side.", "Expenses belong here, but ordinary equity and liability balances grow with credits."],
 "2-2:5":["That entry gives up land and receives cash. Trace what the company actually acquires.", null, "The deposit is part of the land’s cost too.", "Only $5,000 leaves the bank. A promise covers the balance."],
 "2-3:2":["Analyzing evidence comes before the journal entry.", null, "Reporting comes after ledger balances are ready.", "A check documents a payment. The payment still needs to reach the ledger."],
 "2-4:2":["A single debit lacks its matching credit.", null, "Moving a debit into the credit column throws both columns off.", "A wrong total on one side normally makes the columns disagree."],
 "2-5:3":["Reports can reuse ledger data automatically.", null, "The interface can hide the two sides while the ledger still records them.", "Keep supporting evidence so a reviewer can verify the transaction."],
 "2-6:3":["Credits reduce a debit balance. Subtract the payments.", "The magnitude works. Keep the balance on the side with more postings.", null, "That amount covers only the payments. Include the receipts."],
 "3-1:5":["A debit to Building would increase the asset.", null, "Destruction removes a resource even without a buyer.", "There is no insurer or buyer providing cash."],
 "3-2:4":["A shorter period creates more cutoffs within ongoing jobs.", null, "Users still need results for the short period.", "An unfinished job often requires more estimates."],
 "3-3:2":["Cash and production can both occur before a customer receives anything.", null, "A deposit can create a liability for work still owed.", "Finished items on a shelf are still the seller’s inventory."],
 "3-4:5":["That would consume all five years of benefit immediately.", null, "Spread the full $60,000 across five equal years.", "Five full years at that rate would exceed original cost."],
 "3-5:4":["This is the original cost. Two years of use are already recorded.", "This is accumulated depreciation. Deduct it from cost to get book value.", null, "One full year of use remains."],
 "3-6:4":["That is the whole cash receipt. Only one month of work is done.", null, "April includes a full month of service.", "That amount is the obligation for May and June."],
 "4-1:1":["Both wage expense and a payable are missing.", null, "An accrual is needed for work already received.", "After adjustment, profit falls and liabilities rise."],
 "4-2:4":["This direction closes a loss. The summary has a credit balance.", null, "Revenue already closed. Only the difference remains.", "The balance still needs to reach retained earnings."],
 "4-3:5":["Depreciation stays in a cumulative contra asset.", null, "The count established how many supplies remain. Reversing it would restore used supplies.", "Coverage already consumed should stay expensed."],
 "4-4:3":["Operating land is used by the company. This land is held for appreciation.", null, "The question assumes a long holding period. A near-term resale business could be different.", "Land is a physical resource."],
 "4-5:3":["That puts the liabilities on top. Measure assets per dollar owed.", null, "Three blocks of $150,000 fit into $450,000.", "That would require $600,000 in current assets."],
 "5-1:1":["Operating expenses are deducted after the merchandise margin.", null, "That difference includes other expenses and skips the merchandise subtotal.", "That takes you further down the statement to the bottom line."],
 "5-2:4":["The gross method tracks the discount in its own account.", null, "The buyer clears the entire payable with a debit.", "A lost discount arises when the buyer misses the deadline under the net method."],
 "5-3:2":["Purchases collects costs under periodic inventory.", null, "The goods are still in stock. Charge expense when sold.", "A credit purchase increases what the company owes."],
 "5-4:4":["Check the numerator. Use the gross profit subtotal before operating costs.", null, "That is merchandise cost as a share of sales. The two shares add to 100%.", "Net sales go in the denominator. Here gross profit is smaller than sales."],
 "5-5:4":["A bank statement confirms money movement. It cannot show how many boxes arrived.", "A request starts the purchase before any shipment arrives.", null, "A price list shows rates. You still need evidence of quantities."],
 "6-1:5":["A year is a common cutoff for current assets.", null, "A one-week instrument may qualify but longer maturities can qualify too.", "The operating cycle can be much longer than the cash-equivalent window."],
 "6-2:2":["Common shareholders have no contractual interest payment.", null, "Ordinary common shares have no scheduled principal repayment.", "The financing decision changes ownership. It need not change customer demand."],
 "6-3:3":["The bank has yet to deduct these payments.", null, "The business already entered each check when issued.", "Until clearing, the bank statement includes money already committed."],
 "6-4:4":["Debit the fund when its authorized size increases.", "Credit the bank account that supplies the replenishment.", null, "The fund continues into the next period."],
 "6-5:2":["A year-end remeasurement occurs after the purchase.", null, "Face amount can differ from the price paid.", "Expected proceeds can change before sale."],
 "7-1:4":["The card processor keeps $20 before sending funds.", null, "Immediate settlement leaves no outstanding claim on the processor.", "The customer paid $1,000. The processor’s fee is a separate expense."],
 "7-2:2":["Material defaults can shift profit between periods.", null, "Business size alone tells you little about expected defaults.", "A credit sale creates risk. The size of the potential misstatement matters."],
 "7-3:5":["The collection recovers value. It creates no new bad debt cost.", null, "Collection increases cash with a debit.", "The written-off customer balance must be restored before collection."],
 "7-4:3":["This is interest for twelve months.", null, "That is one month’s interest. Count three months.", "Convert the annual percentage to a decimal and the term to one quarter."],
 "8-1:3":[null, "The buyer takes ownership on arrival under the stated terms.", "The carrier transports the goods without purchasing them.", "Only one company includes these goods in inventory at this cutoff."],
 "8-2:4":[null, "Try separating the first 100 pounds from the next 20.", "That keeps the latest purchases. LIFO assigns those to sales first.", "That is the cost of the 150 pounds sold. The question asks what remains."],
 "8-3:3":["The purchase costs are the same in both systems. The date of assignment changes.", null, "Beginning units remain available until a sale consumes them.", "Blending purchase layers is the average-cost method."],
 "8-4:3":["Recorded cost exceeds what can be recovered.", null, "The rule compares two amounts and selects the lower one.", "Cost and NRV are alternative measurements of the same item."],
 "8-5:2":["That is the gross profit. Find what is left for cost.", null, "Profit is already included in the selling price.", "That would imply no gross profit at all."],
 "8-6:3":["Faster movement generally increases turns.", null, "A falling ratio alone cannot establish better performance.", "The ratio uses cost of sales and average inventory. Check quantities held."],
 "9-1:2":["Trading debt takes ordinary price changes into earnings.", null, "Accumulated OCI is a separate equity component.", "The balance sheet still updates the security to fair value."],
 "9-2:2":["A market-rate decline in value on this AFS holding belongs in OCI.", null, "The company is the investor. A price change is separate from interest.", "The change first enters comprehensive income through OCI."],
 "9-3:3":["A below-market coupon makes buyers demand a discount.", null, "Matching rates support a price at face value.", "A zero coupon offers no interim cash payments to justify a premium at positive yields."],
 "9-4:3":["That is the investee’s whole income. Use the investor’s share.", null, "The equity method recognizes the investor’s share as profits arise.", "This share of profit increases the investment. Dividends reduce it."],
 "9-5:4":["That preserves the seller’s old cost. Use acquisition-date fair value for the acquired land.", null, "This includes only Sledge’s land. Keep the parent’s original parcel.", "This includes only the acquired company’s old book amount."],
 "10-1:5":["Title fees are part of acquiring the land.", "Demolition to prepare a purchased site generally enters land cost.", null, "Initial grading makes the land usable. Look for a separate improvement that wears out."],
 "10-2:1":["Resale prices can rise while an asset is depreciated.", null, "Recording expense transfers no money into savings.", "Book value tracks unallocated cost under this model."],
 "10-3:1":["Separate the expected sale proceeds at retirement.", null, "That gives current book value after prior expense.", "This is the amount left out of the allocation."],
 "10-4:1":["That spreads the full cost and ignores residual value.", null, "Residual value reduces the cost to spread.", "Four years at that rate would leave $20,000. The expected residual value is $10,000."],
 "10-5:2":[null, "MACRS concerns tax recovery of asset cost.", "The A refers to accelerated deductions.", "The C and R stand for cost recovery."],
 "10-6:2":["A lessee can control use while the lessor retains title.", null, "Tax deductions and financial reporting serve different purposes.", "A payment schedule also creates rights and obligations before cash moves."],
 "11-1:3":["A routine repair maintains normal performance. This work extends life.", null, "That fits a capitalization approach. The specified restoration method reduces earlier depreciation.", "Cash paid is a credit."],
 "11-2:2":["That is cost before depreciation.", "This is the amount already allocated. Find the balance left.", null, "Part of the cost remains after $75,000 of use."],
 "11-3:2":["The truck is worth less than its carrying amount.", null, "This is the value surrendered. Measure how far it fell below book value.", "The shortfall in the truck’s value must be recognized."],
 "11-4:2":["That is the recovery shortfall. Use fair value to measure the loss.", null, "Use carrying amount as the starting point for the write-down.", "The undiscounted cash flows fall short, so the asset fails the test."],
 "11-5:3":["That covers all tons extracted. Some are still on hand.", null, "This amount remains in inventory for the unsold tons.", "That is the number of tons sold. Multiply by the cost per ton."],
 "11-6:4":["Five years could fit rapid obsolescence. The question asks for the longest possible period.", "A shorter useful life is possible. Find the outer limit here.", null, "Benefits cannot extend past the assumed expiration of this right."],
 "12-1:1":["A bill due in nine months would also qualify.", "A long operating cycle can extend the classification window.", null, "Most of a five-year loan is long term."],
 "12-2:3":["This covers all six months. Stop at December 31.", null, "Count October, November and December.", "Interest accrues before payment."],
 "12-3:4":["The high end is the largest exposure, with no evidence it is more likely.", "A midpoint is not automatically the best estimate under US GAAP.", null, "The loss is probable and can be estimated within a range."],
 "12-4:5":["Gross pay measures expense before deductions.", null, "Withholdings are still owed to third parties.", "Employer taxes require their own entry."],
 "12-5:3":["The final retirement benefit can vary. The employer follows a contribution formula.", null, "Actuarial estimates are associated with defined benefit obligations.", "A promised retirement payout describes a defined benefit."],
 "13-1:2":["That is the value after one period.", "Simple interest leaves out earnings on prior interest.", null, "That discounts a future payment back to today."],
 "13-2:2":["Security requires a pledge of specific assets.", null, "Serial describes when principal comes due.", "A coupon describes how interest is paid."],
 "13-3:4":["This is total coupon cash. The premium reduces the overall borrowing cost.", null, "Subtract the premium received instead of adding it.", "That is the premium alone. Apply it against total coupons."],
 "13-4:1":["This produces the cash coupon.", null, "Equal amortization belongs to straight-line allocation.", "Cash alone misses the adjustment for a premium or discount."],
 "13-5:7":["Electing fair value changes the recorded liability too.", null, "Issuing debt does not change the number of common shares.", "The liability is measured again at each reporting date."],
 "13-6:5":["An unperformed ordinary purchase commitment generally leaves both sides waiting to perform.", null, "A significant commitment can matter to readers even before delivery.", "The goods have yet to be received."],
 "14-1:4":["A charter establishes the company.", null, "A prospectus describes an investment offering.", "A debenture is a form of debt."],
 "14-2:3":["Par determines the split within contributed capital. It may be far below fair value.", null, "Issuing shares transfers value even without cash.", "The seller’s old cost says little about current exchange value."],
 "14-3:6":["A transaction in the company’s own shares stays within equity.", null, "The excess is contributed capital. There is no operating profit.", "Cash received exceeds treasury cost. The credit must balance the entry."],
 "14-4:2":["A split preserves retained earnings. A stock dividend can transfer some of it.", null, "A split sends no cash to shareholders.", "Each owner has more shares representing the same fraction."],
 "14-5:2":["The common stock column tracks share capital.", "Treasury stock tracks the cost of repurchased shares.", null, "The total includes contributions and other equity movements as well."],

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
 // Repeating the same missed item before its scheduled date is practice.
 if(ok&&old.misses&&old.due>Date.now())return;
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
 return '<div class="learn-nav"><a href="#study">Study tools</a><a href="#tutor">Personal tutor</a><a href="#exams">Mock exams</a><a href="#case-2">Accounting simulator</a><a href="#dictionary">Dictionary</a><a href="#review">Review due ('+due().length+')</a></div>';
}
H.learn={esc,nav,shuffle,mix,explain,state,save,note,due,score,history};
})(HUB);
