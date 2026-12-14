// Each posting is [account, signed amount]. Debits are positive. Values scale with a new set.
(function(L){
 const cash="Cash",ar="Accounts Receivable",ap="Accounts Payable",stock="Common Stock",re="Retained Earnings",inv="Inventory",cost="Cost of Goods Sold",sales="Sales",equip="Equipment",dep="Depreciation Expense",acc="Accumulated Depreciation",rev="Service Revenue",wage="Wages Expense",wp="Wages Payable",is="Income Summary",notes="Notes Payable",ie="Interest Expense",ip="Interest Payable",div="Dividends",extra="Additional Paid-in Capital";
 const cases=[
 ["Close a service company’s first month","Post cash and credit work, accrue wages and close the books.",[
 ["Jan 1","Issue shares at par for $5,000 cash.","Capital is an owner contribution.",cash,5000,stock,-5000],
 ["Jan 9","Complete $3,000 of work on account.","The client owes you money before collection.",ar,3000,rev,-3000],
 ["Jan 19","Collect $2,000 of the receivable.","Replace the receivable with cash. Revenue was already earned.",cash,2000,ar,-2000],
 ["Jan 31","Accrue $800 of unpaid wages.","Recognize the expense and an obligation.",wage,800,wp,-800],
 ["Close 1","Close the revenue account to Income Summary.","Reverse the normal revenue balance.",rev,3000,is,-3000],
 ["Close 2","Close wages to Income Summary.","Remove the expense with a credit.",is,800,wage,-800],
 ["Close 3","Transfer the profit from Income Summary to retained earnings.","The balance left in Income Summary is the profit.",is,2200,re,-2200]
 ],[["Income statement","Net income",2200,"Revenue earned less wages incurred."],["Balance sheet","Total assets",8000,"Combine cash and outstanding receivables."],["Balance sheet","Total equity",7200,"Add contributed capital to retained earnings."]]],
 ["Run a jacket store","Use perpetual inventory and the gross method. The store starts with $12,000 cash and $12,000 common stock.",[
 ["May 5","Buy $10,400 of jackets on credit. Terms 1/10, n/30.","Under perpetual inventory, purchases increase Inventory.",inv,10400,ap,-10400],
 ["May 7","Return $600 of the jackets before payment.","Both the payable and stock fall.",ap,600,inv,-600],
 ["May 10","Pay the remaining invoice within the discount period.","Remove the full payable. The discount reduces inventory cost.",ap,9800,cash,-9702,inv,-98],
 ["May 12","Sell jackets for $8,000 on account. Record the selling price first.","The customer owes the selling price.",ar,8000,sales,-8000],
 ["May 12","The jackets sold cost $5,000. Record the cost.","Only the carrying cost leaves the shelf.",cost,5000,inv,-5000],
 ["May 15","The customer returns $800 of the invoiced goods. Reduce their bill.","Use the contra-revenue account.","Sales Returns and Allowances",800,ar,-800],
 ["May 15","Restore the returned jackets to inventory at $500 cost.","The returned items can be sold again.",inv,500,cost,-500],
 ["May 18","Collect the full remaining customer balance. No customer discount applies.","Clear the sale less the return.",cash,7200,ar,-7200]
 ],[["Income statement","Net sales",7200,"Deduct customer returns."],["Income statement","Cost of goods sold",4500,"Remove the cost of returned jackets."],["Income statement","Gross profit",2700,"Subtract cost of goods sold from net sales."],["Balance sheet","Ending inventory",5202,"Start with net purchase cost, then deduct the cost sold."],["Balance sheet","Ending cash",9498,"Opening cash less supplier payment plus collection."]],[cash,12000,stock,-12000]],
 ["Invest and dispose of equipment","Start with $20,000 cash and common stock of the same amount. Ignore income taxes.",[
 ["Jan 1","Buy a $10,000 machine. Pay $2,000 for installation on the same cash invoice.","Capitalize both costs to prepare the machine for use.",equip,12000,cash,-12000],
 ["Jan 2","Pay $500 for routine maintenance.","This maintains existing performance.","Repairs Expense",500,cash,-500],
 ["Jan 5","Buy $2,000 of bonds at par for cash and hold to maturity.","Record the investment at the price paid.","Debt Investments",2000,cash,-2000],
 ["Dec 31","Book one full year of straight-line depreciation. Useful life is five years and salvage value is $2,000.","Spread cost less salvage over five years.",dep,2000,acc,-2000],
 ["Dec 31","Sell the machine for $11,000 cash after depreciation.","Remove original cost and accumulated depreciation. Compare cash to book value.",cash,11000,acc,2000,equip,-12000,"Gain on Disposal",-1000]
 ],[["Disposal","Book value immediately before sale",10000,"Remove one year of depreciation."],["Income statement","Gain on sale",1000,"Proceeds less book value."],["Balance sheet","Total assets after sale",18500,"Combine ending cash and the investment."]],[cash,20000,stock,-20000]],
 ["Finance a new company","Record financing, earnings and distributions. The first year starts with zero balances.",[
 ["Jan 1","Issue $1 par shares for $10,000 cash. Total par is $2,000.","Split proceeds between par and additional capital.",cash,10000,stock,-2000,extra,-8000],
 ["Jan 1","Borrow $5,000 on a two-year note at 8% per year.","Borrowing increases debt.",cash,5000,notes,-5000],
 ["Sep 30","Receive $4,000 for services completed today.","Work is complete, so the cash is earned.",cash,4000,rev,-4000],
 ["Dec 10","Declare and pay a $1,000 cash dividend today. Use Dividends.","A distribution reduces equity.",div,1000,cash,-1000],
 ["Dec 31","Accrue a full year of unpaid note interest.","Apply the annual rate to principal.",ie,400,ip,-400]
 ],[["Income statement","Net income",3600,"Subtract interest from earned revenue."],["Equity statement","Ending retained earnings",2600,"Deduct dividends from net income."],["Equity statement","Total equity",12600,"Combine paid-in capital and retained earnings."],["Balance sheet","Total liabilities",5400,"Include accrued interest and principal."],["Balance sheet","Total assets",18000,"Check that liabilities plus equity matches cash."]]]
 ];
 function workbook(k,n){
  const [title,intro,events,report,opening=[]]=cases[k-1];
  const scale=s=>s.replace(/\$[\d,]+/g,v=>'$'+(Number(v.slice(1).replace(/,/g,''))*n).toLocaleString('en-US'));
  function lines(p){return p.flatMap((a,i)=>i%2?[]:[[a,p[i+1]*n]])}
  const entries=events.map(([date,scene,hint,...p])=>({date,scene:scale(scene),hint,lines:lines(p)}));
  const accounts=[...new Set([cash,ar,ap,inv,re,ie,rev,stock,notes,...entries.flatMap(e=>e.lines.map(x=>x[0]))])].sort();
  function ledger(i){
   const out={};
   for(const [a,v] of lines(opening).concat(entries.slice(0,i).flatMap(e=>e.lines)))out[a]=(out[a]||0)+v;
   return out;
  }
  return {title,intro:scale(intro),entries,accounts,ledger,report:report.map(([date,scene,value,hint])=>({date,scene,value:value*n,hint}))};
 }
 L.workbook=workbook;
})(HUB.learn);
