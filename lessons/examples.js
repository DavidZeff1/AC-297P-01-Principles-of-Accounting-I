/* Worked examples and ungraded transfer questions. Rows are [label, value],
   except T-accounts [account, total debits, total credits]. Lesson 5.5 has its own opening case. */
HUB.examples = {
  "1-1": {
    title: "Who needs to know what a sandwich costs?",
    scene: "A café sells 100 sandwiches. The owner wants to know what to charge next month. A lender wants to know whether the café can repay a loan.",
    kind: "flow",
    rows: [["Daily records", "Sales and costs"], ["Managerial report", "Cost per sandwich"], ["Owner’s decision", "Set a price"]],
    why: "Accounting turns transactions into useful information. Managers can request details for a decision. Outside lenders usually start with the business’s financial statements.",
    check: {"question": "Which report would help the chef decide how much bread to order?", "choices": ["Sales by sandwich type", "Annual balance sheet"], "answer": 0, "feedback": "A balance sheet shows what the business owns and owes on a date. The chef needs sales quantities to estimate tomorrow’s ingredients."}
  },
  "1-2": {
    title: "Who can check the company’s work?",
    scene: "A company prepares its annual financial statements. Its lender asks for an independent audit.",
    kind: "flow",
    rows: [["Company accountant", "Prepares statements"], ["Independent auditor", "Tests the evidence"], ["Lender", "Reads the opinion"]],
    why: "A public accounting firm can provide an outside opinion. Independence matters because the lender needs someone who can challenge management’s estimates.",
    check: {"question": "Who should choose the company’s own estimate of bad debts?", "choices": ["Company management", "The independent auditor"], "answer": 0, "feedback": "Management is responsible for the statements. The auditor tests the estimate. Making it for management would put the auditor in the position of reviewing their own work."}
  },
  "1-3": {
    title: "How much of the shop belongs to its owners?",
    scene: "The shop has $12,000 in assets. It owes suppliers $5,000. What remains for the owners on the books?",
    kind: "split",
    rows: [["Assets", 12000], ["Liabilities", 5000], ["Owners’ equity", 7000]],
    why: "Creditors have a claim on part of the assets. Equity is the amount left after you subtract those claims from total assets.",
    check: {"question": "The shop borrows another $2,000 in cash. What is equity now?", "choices": ["$9,000", "$7,000"], "answer": 1, "feedback": "Cash rises to $14,000 and liabilities rise to $7,000. The difference stays $7,000. Borrowing adds an obligation along with the cash."}
  },
  "1-4": {
    title: "Does buying equipment make you poorer?",
    scene: "You start with $3,000 cash and no debts. You spend $800 on a machine that will last several years.",
    kind: "split",
    rows: [["Assets after purchase", 3000], ["Cash", 2200], ["Equipment", 800]],
    why: "You exchanged one asset for another. The machine still has future use, so buying it leaves total assets and equity unchanged.",
    check: {"question": "What if the $800 paid for this month’s rent instead?", "choices": ["Equity falls $800", "Equity stays the same"], "answer": 0, "feedback": "You used the rental space this month. Rent expense reduces income and equity, while the machine would remain an asset."}
  },
  "1-5": {
    title: "Where does this year’s profit go?",
    scene: "A shop starts with $2,000 of retained earnings, earns $900 and pays $300 in dividends. Follow the profit through three statements.",
    kind: "flow",
    rows: [["Income statement", "$900 net income"], ["Retained earnings", "$2,000 + $900 − $300"], ["Balance sheet", "$2,600 retained"]],
    why: "The income statement measures this year’s result. The retained earnings statement adds it to earlier profits and subtracts distributions. The balance sheet shows the ending amount.",
    check: {"question": "Which statement shows the actual $300 cash payment as a financing outflow?", "choices": ["Statement of cash flows", "Income statement"], "answer": 0, "feedback": "Dividends distribute earnings to owners. They reduce cash and retained earnings without reducing the year’s net income."}
  },
  "2-1": {
    title: "Can a debit and a credit both increase balances?",
    scene: "A bank lends your shop $600. Your cash increases, and so does the amount you owe. Here is the shop’s entry.",
    kind: "entry",
    rows: [["Cash", 600], ["Notes Payable", 600]],
    why: "Debit means left and credit means right. Assets such as Cash increase on the left. Liabilities such as Notes Payable increase on the right.",
    check: {"question": "You repay $100 of principal. Which account gets the debit?", "choices": ["Cash", "Notes Payable"], "answer": 1, "feedback": "The liability shrinks, so debit Notes Payable. Cash also shrinks, so credit Cash. The two accounts decrease on opposite sides."}
  },
  "2-2": {
    title: "How do you turn a receipt into a journal entry?",
    scene: "On May 3, you pay $90 cash for an advertisement that runs that day. Record the event once, in date order.",
    kind: "entry",
    rows: [["Advertising Expense", 90], ["Cash", 90]],
    why: "The ad has already run, so the expense increases with a debit. Cash leaves the business, so Cash decreases with a credit. The journal keeps both sides together.",
    check: {"question": "The newspaper agrees to payment next month instead. Which account gets the credit today?", "choices": ["Accounts Payable", "Cash"], "answer": 0, "feedback": "The ad still ran today. You now owe the newspaper $90, so credit Accounts Payable. Credit Cash when you actually pay."}
  },
  "2-3": {
    title: "How much cash is left after two entries?",
    scene: "Cash starts at $400. Monday’s journal shows a $150 cash sale. Tuesday’s shows $60 paid for utilities. Post both amounts to the Cash ledger.",
    kind: "time",
    rows: [["Opening balance", "$400"], ["Monday · debit", "$400 + $150 = $550"], ["Tuesday · credit", "$550 − $60 = $490"]],
    why: "The journal groups the two sides of each event. Posting collects the changes to one account so you can read its running balance.",
    check: {"question": "You post Monday’s sale to Cash. Should you add another $150 to Cash for the Sales credit?", "choices": ["No, post it to Sales", "Yes, add it again"], "answer": 0, "feedback": "One transaction affects two accounts. Cash receives the debit once. The matching credit belongs on the Sales page."}
  },
  "2-4": {
    title: "What can a balanced trial balance miss?",
    scene: "A clerk records a $200 cash rent payment as an advertising expense. The entry balances. The description is wrong.",
    kind: "entry",
    rows: [["Advertising Expense", 200], ["Cash", 200]],
    why: "The trial balance compares total debits with total credits. Both sides still contain $200, so the test cannot tell you which expense the receipt supports.",
    check: {"question": "What if the clerk records the debit but forgets the cash credit?", "choices": ["The totals still agree", "Debits exceed credits by $200"], "answer": 1, "feedback": "A missing side creates a difference. A wrong account with the correct amount leaves the totals equal."}
  },
  "2-5": {
    title: "What happens when you click Save?",
    scene: "A supplier bill for $75 arrives. You select Office Supplies, enter $75 and save the unpaid bill.",
    kind: "flow",
    rows: [["Your input", "Account and amount"], ["Software posts", "Debit Supplies, credit Payables"], ["Reports update", "Assets and debts rise"]],
    why: "Software can copy the entry to the ledger and update reports immediately. It relies on you to identify what the business actually bought.",
    check: {"question": "You accidentally select Equipment. Will equal debits and credits catch the mistake?", "choices": ["Yes", "No"], "answer": 1, "feedback": "Both accounts can take a debit. The entry still balances. Checking the selected account against the bill catches the error."}
  },
  "2-6": {
    title: "Which side of a T-account has the balance?",
    scene: "Cash begins at zero. You collect $500 and then pay $180. Read the left and right sides as totals for this one asset account.",
    kind: "t",
    rows: [["Cash", 500, 180]],
    why: "The larger side tells you the balance’s direction. Cash has $500 of debits and $180 of credits, so its balance is a $320 debit.",
    check: {"question": "You pay another $70. What is the new balance?", "choices": ["$250 debit", "$390 debit"], "answer": 0, "feedback": "A payment credits Cash. Credits now total $250. Subtract them from the $500 of debits to get a $250 debit balance."}
  },
  "3-1": {
    title: "Can income change without a sale?",
    scene: "A storm destroys uninsured inventory that cost $700. The goods have no remaining value. Nobody has paid or received cash.",
    kind: "entry",
    rows: [["Storm Loss", 700], ["Inventory", 700]],
    why: "A measurable event can change what the business owns even without an exchange. Remove the lost asset and recognize the loss in income.",
    check: {"question": "What if a forecast predicts a storm but the goods are still intact?", "choices": ["Keep the goods on the books", "Record a $700 loss now"], "answer": 0, "feedback": "A forecast alone has not destroyed the goods. The actual damage is the event that caused the loss in this example."}
  },
  "3-2": {
    title: "Which month gets the work?",
    scene: "A shop closes its books on December 31. A technician finishes a $400 repair for a customer on December 29 and collects the money on January 5.",
    kind: "time",
    rows: [["Dec 29", "Earn $400"], ["Dec 31", "Close December"], ["Jan 5", "Collect $400"]],
    why: "Periodicity divides a continuing business into reporting periods. Under accrual accounting, the shop reports the work in the period it completes it.",
    check: {"question": "What if the technician finishes on January 2 instead?", "choices": ["December revenue", "January revenue"], "answer": 1, "feedback": "The completion date crossed the cutoff. Both completion and collection now fall in January."}
  },
  "3-3": {
    title: "When does an advance become revenue?",
    scene: "A customer pays $600 in advance for three equal monthly lessons. You deliver the first lesson today.",
    kind: "split",
    rows: [["Cash collected", 600], ["Revenue earned", 200], ["Lessons still owed", 400]],
    why: "Each lesson fulfills one third of your promise. The remaining $400 is unearned revenue, a liability for services you still owe.",
    check: {"question": "After delivering the second lesson, how much is still unearned?", "choices": ["$200", "$400"], "answer": 0, "feedback": "You have earned $400 in total. One $200 lesson remains. The question asks for the obligation left, not the amount earned so far."}
  },
  "3-4": {
    title: "When should you expense a pair of shoes?",
    scene: "A retailer buys shoes in April for $45, pays the supplier in May and sells them to a customer in June.",
    kind: "time",
    rows: [["April", "Record inventory"], ["May", "Settle the debt"], ["June", "Record $45 of cost"]],
    why: "The May payment clears the payable. Selling the shoes in June uses up the inventory, so the $45 expense belongs with June’s sales revenue.",
    check: {"question": "If the shoes are still on the shelf on June 30, where is the $45?", "choices": ["Inventory", "Cost of goods sold"], "answer": 0, "feedback": "The shoes can still generate a future sale. Their cost stays in inventory until the sale, assuming no damage or loss of value."}
  },
  "3-5": {
    title: "How much insurance has expired?",
    scene: "On October 1, you prepay $1,200 for 12 months of coverage and record an asset. You are adjusting the books on December 31.",
    kind: "split",
    rows: [["12 months prepaid", 1200], ["3 months used", 300], ["9 months left", 900]],
    why: "Each month costs $100. October, November and December have passed. Debit Insurance Expense $300 and credit Prepaid Insurance $300.",
    check: {"question": "How much cash changes hands in the December 31 adjustment?", "choices": ["$0", "$300"], "answer": 0, "feedback": "You paid in October. The adjustment moves the expired portion from an asset to an expense. Recording cash again would count the payment twice."}
  },
  "3-6": {
    title: "Can you earn money before collecting it?",
    scene: "You complete a $900 job in March and collect in April. In March you also incur and pay $250 of wages. These are the only transactions.",
    kind: "compare",
    rows: [["March · cash basis", "$0 − $250 = −$250"], ["March · accrual basis", "$900 − $250 = $650"]],
    why: "The cash basis follows receipts and payments. The accrual basis pairs the work completed with the wages used to do it.",
    check: {"question": "How much April revenue does the same job create under accrual accounting?", "choices": ["$900", "$0"], "answer": 1, "feedback": "March already includes the revenue. April’s collection increases Cash and reduces Accounts Receivable by $900."}
  },
  "4-1": {
    title: "Why adjust the trial balance first?",
    scene: "The ledger shows $500 of supplies before adjustment. A count finds only $120 still on hand. No one recorded the supplies used during the month.",
    kind: "split",
    rows: [["Unadjusted supplies", 500], ["Used this month", 380], ["Ending supplies", 120]],
    why: "Debit Supplies Expense and credit Supplies for $380. The adjusted balances send $380 to the income statement and $120 to the balance sheet.",
    check: {"question": "If you skip the adjustment, how is net income affected?", "choices": ["Too low by $120", "Too high by $380"], "answer": 1, "feedback": "Leaving out the $380 expense overstates profit by $380. The asset is also too high by the same amount. The $120 is what remains."}
  },
  "4-2": {
    title: "Which balances survive closing?",
    scene: "A business starts with $1,000 in retained earnings. It earns $700 of revenue, incurs $400 of expenses and declares $100 in dividends.",
    kind: "flow",
    rows: [["This year’s profit", "$700 − $400 = $300"], ["Change in retained earnings", "$300 − $100 = $200"], ["Next year opens", "$1,200 retained"]],
    why: "Closing moves the period’s net result and dividends into Retained Earnings. Revenue, expense and dividend accounts restart at zero so the next year measures only new activity.",
    check: {"question": "What happens to a $500 Cash balance at closing?", "choices": ["It carries forward", "It resets to zero"], "answer": 0, "feedback": "Cash is a permanent asset account. Closing starts a fresh measure of performance while keeping the resources the business still owns."}
  },
  "4-3": {
    title: "Why reverse wages you just recorded?",
    scene: "Employees earn $300 in December and $200 in January. You accrue the December wages and pay the full $500 in January.",
    kind: "time",
    rows: [["Dec 31 · accrue", "$300 expense"], ["Jan 1 · reverse", "$300 expense credit"], ["Jan payday", "$500 expense debit"]],
    why: "January’s $500 debit minus the $300 reversing credit leaves $200 of January expense. Reversing lets payroll enter the full check normally.",
    check: {"question": "If you skip the reversal, how much of the $500 payment should debit Wages Payable?", "choices": ["$200", "$300"], "answer": 1, "feedback": "The payable represents December’s $300. Clear it with a debit and charge only the other $200 to January expense."}
  },
  "4-4": {
    title: "Can one loan appear in two places?",
    scene: "A company has a $10,000 bank loan. It must repay $2,000 of principal within the next year and $8,000 later. Its operating cycle is under a year.",
    kind: "split",
    rows: [["Loan balance", 10000], ["Current portion", 2000], ["Long-term portion", 8000]],
    why: "A classified balance sheet groups obligations by when they come due. Splitting the loan helps a reader see the near-term cash demand.",
    check: {"question": "Another $1,000 becomes due within a year. How much is now current if no principal has been paid?", "choices": ["$10,000", "$3,000"], "answer": 1, "feedback": "Add the newly due $1,000 to the original $2,000. The other $7,000 still belongs in long-term liabilities."}
  },
  "4-5": {
    title: "Can a business with plenty of assets run short of cash?",
    scene: "You have $1,000 cash, $2,000 of collectible receivables and $5,000 of inventory. Current liabilities are $4,000.",
    kind: "compare",
    rows: [["Current ratio", "$8,000 ÷ $4,000 = 2.00"], ["Quick ratio", "$3,000 ÷ $4,000 = 0.75"]],
    why: "The current ratio counts all current assets. The quick ratio leaves out inventory because you may have to sell it before you can pay a bill.",
    check: {"question": "You trade $1,000 cash for inventory. Which ratio falls immediately?", "choices": ["Current ratio", "Quick ratio"], "answer": 1, "feedback": "Total current assets remain $8,000. Quick assets fall to $2,000 because inventory replaced cash. The quick ratio drops to 0.50."}
  },
  "5-1": {
    title: "What does a customer return do to gross profit?",
    scene: "A shop sells two jackets for $100 each. Each jacket cost $60. A customer returns one in perfect condition for a full refund.",
    kind: "split",
    rows: [["Net sales", 100], ["Cost of jacket kept", 60], ["Gross profit", 40]],
    why: "The refund reduces sales by $100. Returning the jacket to inventory also removes its $60 cost from cost of goods sold. The sale that remains earned $40.",
    check: {"question": "What if the customer keeps both jackets and gets a $20 allowance instead?", "choices": ["$80 gross profit", "$60 gross profit"], "answer": 1, "feedback": "Net sales become $180. Both jackets stayed with the customer, so their $120 cost remains in cost of goods sold. The allowance reduces revenue only."}
  },
  "5-2": {
    title: "Which amount gets the discount?",
    scene: "You buy $10,400 of inventory on credit, return $600 and pay within ten days. The terms are 1/10, n/30, so timely payment saves 1%.",
    kind: "flow",
    rows: [["After the return", "$10,400 − $600"], ["Discount on $9,800", "1% × $9,800 = $98"], ["Cash payment", "$9,800 − $98 = $9,702"]],
    why: "The gross method starts at the full price. The net method assumes you will earn the discount, so it records the original purchase at $10,296 and the return at $594. Both reach the same cash payment.",
    check: {"question": "Under the net method you miss the discount. How much goes to Purchase Discounts Lost?", "choices": ["$104", "$98"], "answer": 1, "feedback": "The returned items no longer qualify. The supplier receives $9,800 instead of $9,702. That $98 difference is the lost discount."}
  },
  "5-3": {
    title: "Why does a sale change inventory at cost?",
    scene: "A store using perpetual inventory sells a $40 pair of headphones for $65 cash. Follow what the store receives and what it gives up.",
    kind: "compare",
    rows: [["Sale · $65", "Debit Cash, credit Sales"], ["Cost · $40", "Debit COGS, credit Inventory"]],
    why: "The customer pays the selling price. Inventory carries the store’s own cost. The $25 difference is gross profit.",
    check: {"question": "The customer returns the pair for a full refund. It can be sold again. How much goes back into Inventory?", "choices": ["$65", "$40"], "answer": 1, "feedback": "The $65 refund reverses the customer side. The inventory entry restores the original $40 cost and reduces cost of goods sold by $40."}
  },
  "5-4": {
    title: "Can a profitable store be losing money on sales?",
    scene: "A store earns $8,000 of gross profit and incurs $10,000 of operating expenses. It also sells land for a $5,000 gain. Ignore taxes and other items.",
    kind: "flow",
    rows: [["Store operations", "$8,000 − $10,000"], ["Operating loss", "−$2,000"], ["After the land gain", "$3,000 net income"]],
    why: "A multiple-step income statement separates ordinary operations from the land gain. That lets you see why the bottom line is positive.",
    check: {"question": "Next year operations stay the same and there is no land sale. What is net income?", "choices": ["$2,000 loss", "$3,000 profit"], "answer": 0, "feedback": "The land gain occurred only once. Without it the store still spends $2,000 more on operations than its gross profit covers."}
  },
  "6-1": {
    title: "Which money can you use today?",
    scene: "You have $300 in the register, $1,200 in a checking account and a customer’s $500 check dated next month.",
    kind: "compare",
    rows: [["Cash today", "$300 + $1,200 = $1,500"], ["Still receivable", "$500 postdated check"]],
    why: "The register money and checking balance are available now. The customer’s future-dated check still represents an amount owed to you.",
    check: {"question": "The customer replaces that check with $500 in currency. How much cash do you report?", "choices": ["$2,000", "$1,500"], "answer": 0, "feedback": "Cash rises by $500 and the receivable falls by $500. Total assets stay the same because you collected an existing claim."}
  },
  "6-2": {
    title: "Can Friday’s receipts cover Thursday’s payroll?",
    scene: "The store has $700 on Monday. It owes employees $1,000 on Thursday and expects to collect $600 on Friday.",
    kind: "time",
    rows: [["Monday", "$700 on hand"], ["Thursday", "$300 short"], ["Friday", "$300 left after payroll"]],
    why: "A cash budget puts receipts and payments in date order. The week ends with enough cash overall, yet the store needs $300 earlier to pay on time.",
    check: {"question": "How much of Friday’s collection must move to Wednesday to cover payroll exactly?", "choices": ["$600", "$300"], "answer": 1, "feedback": "Thursday needs $1,000 and you already have $700. Collecting $300 earlier fills the gap. Collecting all $600 earlier would leave an extra $300."}
  },
  "6-3": {
    title: "Why does the bank show more cash than your books?",
    scene: "The bank shows $1,000. Your books show $920. A $100 check you recorded has yet to clear, and the bank charged a $20 fee you have yet to record.",
    kind: "compare",
    rows: [["Bank side", "$1,000 − $100 = $900"], ["Book side", "$920 − $20 = $900"]],
    why: "Ask who is missing each item. The bank has yet to process the check. Your company needs to record the fee. Both corrected balances reach $900.",
    check: {"question": "Which item needs a new journal entry in your books?", "choices": ["The $100 check", "The $20 fee"], "answer": 1, "feedback": "Debit Bank Fee Expense and credit Cash for $20. You already recorded the check. Entering it twice would understate cash by $100."}
  },
  "6-4": {
    title: "How much cash goes back into the petty cash box?",
    scene: "The fund should hold $100. You find $28 in cash and receipts for $70. The missing $2 has no receipt.",
    kind: "flow",
    rows: [["Count the box", "$28 + $70 = $98"], ["Find the shortage", "$100 − $98 = $2"], ["Restore the cash", "$100 − $28 = $72"]],
    why: "Write a $72 replenishment check. Debit expenses for the $70 of receipts and Cash Short (Over) for $2. Credit the bank Cash account for $72.",
    check: {"question": "What is the Petty Cash account balance after replenishment?", "choices": ["$100", "$72"], "answer": 0, "feedback": "The $72 is the amount transferred. The authorized fund stays at $100. Change the Petty Cash account itself only when changing the fund size."}
  },
  "6-5": {
    title: "Can an investment earn a gain before you sell?",
    scene: "Your company buys 10 trading shares at $20 each. At the reporting date each share trades for $23. You still own all ten.",
    kind: "time",
    rows: [["Purchase", "10 × $20 = $200"], ["Reporting date", "10 × $23 = $230"], ["Unrealized gain", "$230 − $200 = $30"]],
    why: "The shares are measured at current fair value. The $30 increase enters income even though no sale has produced cash.",
    check: {"question": "The price falls to $22 next period. What is the change in that period’s income?", "choices": ["$10 loss", "$20 gain"], "answer": 0, "feedback": "Start with the last reported $230. The new value is $220. The $20 gain since purchase includes both periods, while this period alone lost $10."}
  },
  "7-1": {
    title: "Why is the bank deposit smaller than the sale?",
    scene: "A customer pays $200 by card. The processor keeps a 3% fee and deposits the rest immediately.",
    kind: "split",
    rows: [["Sale", 200], ["Cash received", 194], ["Processing fee", 6]],
    why: "The customer bought $200 of goods. The processor provided a separate service worth $6. Record the sale at $200 and the fee as an expense.",
    check: {"question": "The fee rises to 4% on another $200 sale. How much Sales revenue do you record?", "choices": ["$200", "$192"], "answer": 0, "feedback": "The $192 is the deposit after the $8 fee. The selling price still determines the $200 revenue."}
  },
  "7-2": {
    title: "Why estimate bad debts before you know who will default?",
    scene: "A company sells $10,000 on credit in December. It expects $300 to go unpaid. In March it identifies a customer who cannot pay.",
    kind: "time",
    rows: [["December sale", "$10,000 revenue"], ["December estimate", "$300 expense"], ["March write-off", "Use the allowance"]],
    why: "The credit sale created the risk. Estimating the cost in December keeps that cost in the same period as the revenue. Waiting until March shifts the cost to a later period.",
    check: {"question": "Under direct write-off alone, when would that specific loss become expense?", "choices": ["In December", "In March"], "answer": 1, "feedback": "Direct write-off waits until an account is identified as uncollectible. The allowance method estimates bad debts earlier and uses that estimate when writing off accounts."}
  },
  "7-3": {
    title: "How much should you add to the allowance?",
    scene: "An aging report estimates that $900 of receivables will go unpaid. The Allowance for Doubtful Accounts already has a $250 credit balance.",
    kind: "split",
    rows: [["Required ending credit", 900], ["Existing credit", 250], ["New expense", 650]],
    why: "Aging gives the balance you want at the end. You already have $250 toward that target. Debit Bad Debt Expense and credit the allowance for $650.",
    check: {"question": "What if the existing $250 balance were a debit instead?", "choices": ["$650 expense", "$1,150 expense"], "answer": 1, "feedback": "A debit puts you $250 below zero. First erase the debit and then build the $900 credit. That requires a $1,150 credit to the allowance."}
  },
  "7-4": {
    title: "How much does a three-month note earn?",
    scene: "A customer signs a $4,000 note paying 6% annual simple interest. The note is due in three months.",
    kind: "flow",
    rows: [["One full year", "$4,000 × 6% = $240"], ["Three months", "$240 × 3/12 = $60"], ["Due at maturity", "$4,000 + $60 = $4,060"]],
    why: "The stated rate covers a year. Multiply by the fraction of the year the note is outstanding. Add principal only when calculating the total due.",
    check: {"question": "One month has passed at year-end. How much interest revenue has been earned so far?", "choices": ["$60", "$20"], "answer": 1, "feedback": "One month earns $240 ÷ 12 = $20. The full $60 requires all three months to pass."}
  },
  "8-1": {
    title: "Whose inventory is on the truck?",
    scene: "A seller ships goods on December 29. The buyer receives them on January 3. The sale uses FOB shipping point terms.",
    kind: "time",
    rows: [["Dec 29 · shipment", "Buyer takes ownership"], ["Dec 31 · cutoff", "Buyer counts the goods"], ["Jan 3 · arrival", "Warehouse receives them"]],
    why: "Under these terms the agreed transfer occurs at shipment. The buyer includes the goods in year-end inventory even while the truck is on the road.",
    check: {"question": "Who counts them on December 31 if the terms change to FOB destination?", "choices": ["Seller", "Buyer"], "answer": 0, "feedback": "With FOB destination the seller retains ownership through transit. The buyer takes ownership on delivery in January."}
  },
  "8-2": {
    title: "Which cost goes with the item you sold?",
    scene: "You buy one identical mug for $4, then another for $6. You sell one mug for $10. Compare how the two cost assumptions assign the $10 total cost.",
    kind: "compare",
    rows: [["FIFO · oldest cost first", "$4 sold · $6 left"], ["LIFO · newest cost first", "$6 sold · $4 left"]],
    why: "Both methods account for the same $10 of purchases. FIFO assigns the earlier, cheaper cost to this sale, so it reports $2 more gross profit here.",
    check: {"question": "What would weighted average assign to the mug sold?", "choices": ["$5", "$10"], "answer": 0, "feedback": "Divide the $10 total cost by two mugs. One $5 cost goes to the sale and the other $5 stays in inventory."}
  },
  "8-3": {
    title: "When do you recalculate a moving average?",
    scene: "A store uses perpetual moving average. It buys two units at $6 each, sells one, then buys one more at $10.",
    kind: "time",
    rows: [["Buy two", "$12 ÷ 2 = $6 each"], ["Sell one", "1 left at $6"], ["Buy one", "$16 ÷ 2 = $8 each"]],
    why: "The first sale uses the average available on that date. The next purchase mixes the remaining $6 unit with the new $10 unit.",
    check: {"question": "At what cost do you record the next unit sold?", "choices": ["$8", "$10"], "answer": 0, "feedback": "The new unit cost $10, but moving average pools it with the remaining $6 unit. The two units now carry an average cost of $8 each."}
  },
  "8-4": {
    title: "How much will damaged goods bring in?",
    scene: "A chair cost $80. You expect to sell it for $75 after spending $10 to repair it and $5 to sell it. Apply the lower of cost or net realizable value rule.",
    kind: "flow",
    rows: [["Expected selling price", "$75"], ["Net realizable value", "$75 − $10 − $5 = $60"], ["Write-down", "$80 − $60 = $20"]],
    why: "The amount you expect to recover is $60 after the remaining costs. The chair is carried at the lower amount, leaving a $20 loss.",
    check: {"question": "Another chair cost $80 and has a net realizable value of $95. What amount stays in inventory?", "choices": ["$80", "$95"], "answer": 0, "feedback": "Use the lower amount. A higher expected recovery on this second chair does not create a gain before the sale."}
  },
  "8-5": {
    title: "How much inventory was in the shop before the fire?",
    scene: "Goods available for sale cost $9,000. Sales were $10,000. Historically, gross profit is 30% of sales. Estimate the cost of inventory just before the fire.",
    kind: "flow",
    rows: [["Gross profit", "30% × $10,000 = $3,000"], ["Estimated cost sold", "$10,000 − $3,000 = $7,000"], ["Inventory left", "$9,000 − $7,000 = $2,000"]],
    why: "First convert selling prices to cost. Then subtract the cost of what sold from the cost of everything available. The result depends on how well the old margin fits these sales.",
    check: {"question": "If the gross margin were 40% instead, what inventory would you estimate?", "choices": ["$3,000", "$1,000"], "answer": 0, "feedback": "A higher margin means less cost for the same sales. Estimated cost sold becomes $6,000, leaving $3,000 out of $9,000."}
  },
  "8-6": {
    title: "How can one counting mistake affect two years?",
    scene: "The year-end count misses $500 of inventory. Next year’s ending count is correct. Assume everything else is recorded correctly.",
    kind: "compare",
    rows: [["Year 1 · ending count too low", "Cost sold $500 high · profit $500 low"], ["Year 2 · opening count too low", "Cost sold $500 low · profit $500 high"]],
    why: "Ending inventory is subtracted this year and becomes the opening amount added next year. The same error therefore changes direction across the cutoff.",
    check: {"question": "What is the combined effect on gross profit across both years?", "choices": ["$500 too low", "$0"], "answer": 1, "feedback": "The two errors cancel over the full two years. Each separate year still gives a misleading picture of performance."}
  },
  "9-1": {
    title: "Are you lending money or buying part of a company?",
    scene: "You have $1,000 to invest in a manufacturer. You could buy its bond or buy its common shares. Start by identifying what each contract gives you.",
    kind: "compare",
    rows: [["Bond · debt", "A promise of interest and repayment"], ["Shares · equity", "An ownership interest in the company"]],
    why: "Debt accounting depends partly on your plans and ability to hold the bond. For shares, ask how much influence or control your ownership gives you.",
    check: {"question": "You buy shares and plan to keep them for ten years. Can you classify them as held-to-maturity debt?", "choices": ["Yes", "No"], "answer": 1, "feedback": "The holding period alone cannot turn ownership into a loan. Common shares have no contractual maturity at which the company must repay principal."}
  },
  "9-2": {
    title: "Where does the same $50 gain appear?",
    scene: "Two investors each own a bond that rises from $1,000 to $1,050 because market rates move. Neither sells. Ignore taxes and credit losses.",
    kind: "compare",
    rows: [["Trading debt", "$50 gain in net income"], ["Available-for-sale debt", "$50 gain in other comprehensive income"]],
    why: "Both investors report the bond at $1,050. The classification changes where the unrealized gain appears. Other comprehensive income, or OCI, is reported outside net income.",
    check: {"question": "Which investor reports a higher bond asset at year-end?", "choices": ["The trading investor", "Neither, both report $1,050"], "answer": 1, "feedback": "Fair value is the same for both. A gain reported in OCI still increases the carrying amount of the available-for-sale bond."}
  },
  "9-3": {
    title: "Why can interest income exceed the cash received?",
    scene: "You pay $940 for a $1,000 bond and hold it to maturity in three years. It pays $50 cash each year. Use straight-line amortization for this example.",
    kind: "flow",
    rows: [["Discount at purchase", "$1,000 − $940 = $60"], ["Spread over three years", "$60 ÷ 3 = $20 a year"], ["Annual interest income", "$50 + $20 = $70"]],
    why: "You expect to collect $60 more principal than you paid. Recognizing part of that discount each year raises both income and the investment’s carrying amount.",
    check: {"question": "What is the carrying amount after one year?", "choices": ["$920", "$960"], "answer": 1, "feedback": "Add one year’s $20 of discount amortization to $940. The investment moves toward the $1,000 you will collect at maturity."}
  },
  "9-4": {
    title: "Why does a dividend reduce the investment account?",
    scene: "You own 30% of a company and have significant influence. It earns $10,000 and pays $4,000 in total dividends. You use the equity method.",
    kind: "flow",
    rows: [["Share of earnings", "30% × $10,000 = $3,000"], ["Share of dividends", "30% × $4,000 = $1,200"], ["Investment increase", "$3,000 − $1,200 = $1,800"]],
    why: "You recognize your share of earnings when the company earns them. A dividend transfers part of the investment into cash. Recognizing it as fresh income would count earnings twice.",
    check: {"question": "What investment income do you report for the period?", "choices": ["$1,800", "$3,000"], "answer": 1, "feedback": "Income is your $3,000 share of earnings. The $1,800 figure measures the change in the investment balance after the dividend."}
  },
  "9-5": {
    title: "What did the buyer pay for beyond identifiable assets?",
    scene: "A parent pays $120,000 for all of a business. Identifiable assets have a fair value of $130,000 and liabilities have a fair value of $30,000.",
    kind: "split",
    rows: [["Price paid", 120000], ["Identifiable net assets", 100000], ["Goodwill", 20000]],
    why: "The parent takes on the liabilities as well as the assets. Subtract liabilities first. In this simple acquisition the purchase price above the $100,000 net amount becomes goodwill in the consolidated accounts.",
    check: {"question": "If the liabilities were only $20,000, what would goodwill be at the same price?", "choices": ["$30,000", "$10,000"], "answer": 1, "feedback": "Net assets rise to $110,000. More of the $120,000 price is explained by identifiable net assets, leaving $10,000 for goodwill."}
  },
  "10-1": {
    title: "Which costs belong in the machine account?",
    scene: "A machine costs $8,000. Delivery costs $300, installation costs $700 and employee training costs $400.",
    kind: "compare",
    rows: [["Equipment cost", "$8,000 + $300 + $700 = $9,000"], ["Training expense", "$400"]],
    why: "Delivery and installation get the machine into the location and condition needed for use. Training prepares the operators. Record that cost as an expense when training occurs.",
    check: {"question": "An extra $200 is required to install the machine safely before first use. What is equipment cost now?", "choices": ["$9,600", "$9,200"], "answer": 1, "feedback": "Add the necessary installation cost to $9,000. The $400 training charge remains separate even though it was incurred at about the same time."}
  },
  "10-2": {
    title: "Why depreciate a machine that still works?",
    scene: "A printer costs $6,000 and has no expected resale value. It can run for six years, but you expect to replace it after three because it will be too slow.",
    kind: "time",
    rows: [["Year 1", "$2,000 expense"], ["Year 2", "$2,000 expense"], ["Year 3", "$2,000 expense"]],
    why: "The expected service life measures how long the business plans to use the printer. Straight-line depreciation allocates its cost across those three years.",
    check: {"question": "A buyer offers $5,000 after year one. What is book value before any sale or other adjustment?", "choices": ["$4,000", "$5,000"], "answer": 0, "feedback": "Book value is $6,000 cost minus $2,000 accumulated depreciation. The offer estimates a selling price. Depreciation tracks cost allocated to use."}
  },
  "10-3": {
    title: "How do book value and depreciable cost differ?",
    scene: "A van originally cost $20,000. Its estimated value at the end of use is $2,000. Depreciation recorded so far totals $6,000.",
    kind: "compare",
    rows: [["Original depreciable base", "$20,000 − $2,000 = $18,000"], ["Book value today", "$20,000 − $6,000 = $14,000"]],
    why: "Salvage value sets how much cost to leave at the end. Accumulated depreciation measures how much cost you have already assigned to past periods.",
    check: {"question": "How much depreciation remains if the estimates stay the same?", "choices": ["$14,000", "$12,000"], "answer": 1, "feedback": "Book value today is $14,000. Leave $2,000 for salvage and allocate the remaining $12,000 over future use."}
  },
  "10-4": {
    title: "Can two methods give different first-year expenses?",
    scene: "A machine costs $12,000 with zero salvage value. It should last four years or produce 60,000 units. It produces 20,000 units in its first full year.",
    kind: "compare",
    rows: [["Straight-line", "$12,000 ÷ 4 = $3,000"], ["Units of output", "$0.20 × 20,000 = $4,000"]],
    why: "Straight-line assigns equal cost to each full year. Output assigns cost to units made. The machine produced more than one quarter of its expected total in year one.",
    check: {"question": "If it makes only 5,000 units in year two, what is that year’s output-based expense?", "choices": ["$1,000", "$3,000"], "answer": 0, "feedback": "Each unit absorbs $12,000 ÷ 60,000 = $0.20. Multiply by 5,000 units. The $3,000 figure uses time instead of actual production."}
  },
  "10-5": {
    title: "Why keep two depreciation schedules?",
    scene: "A machine has $10,000 of cost to allocate. The financial statements spread it evenly over five years. For this example, assume the tax schedule allows $4,000 in year one.",
    kind: "compare",
    rows: [["Financial records", "$2,000 first-year expense"], ["Illustrative tax schedule", "$4,000 first-year deduction"]],
    why: "The two schedules serve different purposes. The financial schedule follows expected use. The assumed tax schedule allows more cost earlier. Both start with the same cost.",
    check: {"question": "How much cost remains for future tax deductions in this example?", "choices": ["$8,000", "$6,000"], "answer": 1, "feedback": "The tax schedule has used $4,000 of $10,000. The $8,000 remaining on the financial schedule comes from the smaller book expense."}
  },
  "10-6": {
    title: "What did you acquire if the landlord still owns the building?",
    scene: "You sign a three-year office lease. The present value of unpaid lease payments is $24,000 at commencement. Assume no initial payments, incentives or other adjustments.",
    kind: "entry",
    rows: [["Right-of-use Asset", 24000], ["Lease Liability", 24000]],
    why: "The asset represents your right to use the space for three years. The liability represents the payments you have promised. The landlord still owns the building.",
    check: {"question": "Which amount is the initial asset in this example?", "choices": ["The whole building’s market value", "The $24,000 right to use it"], "answer": 1, "feedback": "The lease gives you access for a limited term. You record that right, while ownership of the entire property remains with the landlord."}
  },
  "11-1": {
    title: "Which workshop bill should you capitalize?",
    scene: "A repair shop charges $150 for a routine oil change and $2,000 for an upgrade that increases the van’s carrying capacity for years.",
    kind: "compare",
    rows: [["Maintain existing performance", "$150 expense today"], ["Increase future capacity", "$2,000 added to the asset"]],
    why: "The oil change keeps the van working as expected. The upgrade adds future benefits, so its cost becomes part of the asset and is allocated over future use.",
    check: {"question": "A second routine service costs $600. Does the larger price alone make it an improvement?", "choices": ["Yes", "No"], "answer": 1, "feedback": "Ask what the work accomplishes. Routine work that only maintains existing performance is still maintenance even when the bill is larger."}
  },
  "11-2": {
    title: "How can selling below original cost create a gain?",
    scene: "A machine originally cost $10,000. Depreciation through the sale date totals $7,000. A buyer pays $3,800 cash.",
    kind: "flow",
    rows: [["Original cost", "$10,000"], ["Book value", "$10,000 − $7,000 = $3,000"], ["Gain on sale", "$3,800 − $3,000 = $800"]],
    why: "The company already recognized $7,000 of cost through depreciation. Compare proceeds with the $3,000 still on the books to avoid counting that expense again.",
    check: {"question": "What if the buyer offers only $2,600?", "choices": ["$7,400 loss", "$400 loss"], "answer": 1, "feedback": "Subtract the $3,000 book value from $2,600. Comparing with original cost would include the $7,000 already recognized."}
  },
  "11-3": {
    title: "What is the cost of a machine received in a trade?",
    scene: "You trade in equipment with a $3,000 book value and a reliable $4,000 fair value. You add $2,000 cash. The exchange has commercial substance.",
    kind: "split",
    rows: [["New equipment", 6000], ["Trade-in fair value", 4000], ["Cash paid", 2000]],
    why: "The new machine costs the fair value you gave up plus cash. Separately, giving up a $4,000 asset carried at $3,000 creates a $1,000 gain.",
    check: {"question": "You pay $500 more cash for a better replacement. The old equipment is unchanged. What happens to the gain?", "choices": ["It stays $1,000", "It rises to $1,500"], "answer": 0, "feedback": "Extra cash raises the new asset’s cost. The gain still compares the old equipment’s $4,000 fair value with its $3,000 book value."}
  },
  "11-4": {
    title: "Which number measures an impairment loss?",
    scene: "A machine held for use has a $12,000 book value. Expected undiscounted cash flows total $10,000. Fair value is $7,000. Use the two-step U.S. GAAP model.",
    kind: "flow",
    rows: [["Carrying amount", "$12,000"], ["Recoverability test", "$10,000 is below $12,000"], ["Measure the loss", "$12,000 − $7,000 = $5,000"]],
    why: "The cash flow estimate tells you whether the asset fails the recovery test. Once it fails, fair value determines how far to write it down.",
    check: {"question": "What amount becomes the new carrying value?", "choices": ["$10,000", "$7,000"], "answer": 1, "feedback": "The $10,000 was used to test recoverability. Subtracting the $5,000 loss from the old $12,000 book value leaves $7,000."}
  },
  "11-5": {
    title: "What happens to the cost of unsold minerals?",
    scene: "A quarry has $100,000 of depletable cost and 50,000 tons of usable stone. It extracts 4,000 tons and sells 3,000 of them.",
    kind: "split",
    rows: [["Depletion on stone extracted", 8000], ["Cost of stone sold", 6000], ["Stone still in inventory", 2000]],
    why: "Each ton takes $2 of quarry cost with it. Extraction moves that cost into inventory. Selling the stone moves the related cost from inventory into expense.",
    check: {"question": "Another 500 tons from this inventory sell. How much additional depletion cost moves to expense?", "choices": ["$2,000", "$1,000"], "answer": 1, "feedback": "Multiply 500 tons by $2. The other 500 tons still carry $1,000 of depletion cost in inventory."}
  },
  "11-6": {
    title: "How long should you amortize a patent?",
    scene: "A purchased patent costs $24,000. Its legal protection lasts 12 more years, but the product will be obsolete in six. Assume zero residual value.",
    kind: "flow",
    rows: [["Expected benefit", "6 years"], ["Annual amortization", "$24,000 ÷ 6 = $4,000"], ["After one year", "$20,000 carrying value"]],
    why: "Amortization allocates a finite-lived intangible asset’s cost. Here the economic benefit ends before legal protection expires, so the expected six years drive the expense.",
    check: {"question": "With the same legal term but only four years of expected use, what is annual amortization?", "choices": ["$6,000", "$2,000"], "answer": 0, "feedback": "Divide the $24,000 cost by the four useful years. Using the 12-year legal term would spread cost into years with no expected benefit."}
  },
  "12-1": {
    title: "Why is a customer deposit a debt?",
    scene: "A customer prepays $800 for four equal service visits due over the next four months. Your team has completed one visit.",
    kind: "split",
    rows: [["Cash received", 800], ["Service revenue", 200], ["Current liability", 600]],
    why: "A liability can be a promise to perform work. You still owe three visits worth $200 each, all due within the next year.",
    check: {"question": "After the second visit, what is the remaining liability?", "choices": ["$400", "$600"], "answer": 0, "feedback": "Each completed visit removes $200 from Unearned Revenue. After two visits, two promises worth $400 remain."}
  },
  "12-2": {
    title: "How much interest belongs in December?",
    scene: "On December 1, you borrow $6,000 on a three-month note at 8% annual simple interest. Principal and interest are due on March 1.",
    kind: "time",
    rows: [["Dec 1 · borrow", "$6,000 principal"], ["Dec 31 · accrue", "$6,000 × 8% ÷ 12 = $40"], ["Mar 1 · repay", "$6,000 + $120 = $6,120"]],
    why: "The loan costs $40 per month. At December 31, debit Interest Expense and credit Interest Payable for the month already used.",
    check: {"question": "How much interest expense belongs to the new year through March 1?", "choices": ["$120", "$80"], "answer": 1, "feedback": "January and February account for two months, or $80. The $120 cash payment includes the $40 already recognized in December."}
  },
  "12-3": {
    title: "Why record a warranty cost before anyone asks for repairs?",
    scene: "You sell 100 appliances with standard repair warranties. Based on experience, five repairs are expected at $60 each. The obligation is probable and reasonably estimable.",
    kind: "entry",
    rows: [["Warranty Expense", 300], ["Estimated Warranty Liability", 300]],
    why: "The sale creates the promise. Five expected repairs times $60 gives the $300 estimated cost. Record the expense with the related sales.",
    check: {"question": "A covered repair uses $60 of parts. What happens to the liability?", "choices": ["It stays at $300", "It falls to $240"], "answer": 1, "feedback": "The repair fulfills part of the promise. Debit the warranty liability and credit parts inventory for $60. Charging expense again would count the same repair twice."}
  },
  "12-4": {
    title: "Why is wage expense larger than the paycheck?",
    scene: "An employee earns $1,000 this week. The employer withholds $180 for taxes and $20 for benefits. Ignore the employer’s separate costs for now.",
    kind: "split",
    rows: [["Gross wages", 1000], ["Take-home pay", 800], ["Withheld for others", 200]],
    why: "The employee earned the full $1,000. The employer pays $800 directly and owes the remaining $200 to other parties until it sends them the money.",
    check: {"question": "The employer also incurs $75 of its own payroll taxes. What is the employee’s take-home pay?", "choices": ["$800", "$725"], "answer": 0, "feedback": "The additional $75 is an employer expense. It raises the employer’s total cost to $1,075 and leaves the employee’s deductions unchanged."}
  },
  "12-5": {
    title: "When does earned vacation become a cost?",
    scene: "Employees earn 10 vacation days this year at $150 per day. Unused days carry forward and vest. Payment is probable and the amount can be estimated.",
    kind: "time",
    rows: [["This year · earn leave", "10 × $150 = $1,500"], ["Year-end · unused", "$1,500 payable"], ["Next year · take leave", "Reduce the payable"]],
    why: "The work performed this year earned the benefit. The employer records compensation expense now even though the paid days off come later.",
    check: {"question": "Employees use four of those days at the same rate. How much of this payable remains?", "choices": ["$900", "$600"], "answer": 0, "feedback": "Four days use $600 of the obligation. Six unused days remain, so the liability is 6 × $150 = $900."}
  },
  "13-1": {
    title: "How much of a loan payment actually reduces the debt?",
    scene: "You owe $10,000 at the start of a month. The monthly interest rate is 1%. You make a $600 payment at month-end.",
    kind: "split",
    rows: [["Monthly payment", 600], ["Interest", 100], ["Principal repaid", 500]],
    why: "First calculate the month’s interest on the opening debt. The remaining $500 reduces principal, so next month starts with $9,500 outstanding.",
    check: {"question": "At the same 1% monthly rate, how much is next month’s interest?", "choices": ["$100", "$95"], "answer": 1, "feedback": "Use the reduced balance. One percent of $9,500 is $95. A fixed total payment can contain a different amount of interest each month."}
  },
  "13-2": {
    title: "Who owes whom when a company issues bonds?",
    scene: "A company borrows $100,000 by issuing 100 bonds with a $1,000 face value each. Each bond pays 6% annual interest once a year.",
    kind: "flow",
    rows: [["Bondholder lends", "$1,000 per bond"], ["Company pays interest", "$60 each year per bond"], ["At maturity", "Repay $1,000 per bond"]],
    why: "The bond indenture is the contract that sets these terms. Each investor owns part of the loan and the company is the borrower.",
    check: {"question": "An investor buys five bonds. What annual interest is due to this investor?", "choices": ["$300", "$6,000"], "answer": 0, "feedback": "Each bond earns $60 a year. Five earn $300. The $6,000 amount is what the company pays all investors across the 100 bonds."}
  },
  "13-3": {
    title: "Why would someone pay less than a bond’s face value?",
    scene: "A one-year bond promises $1,000 at maturity plus a single $50 interest payment. Investors require an 8% return.",
    kind: "flow",
    rows: [["Cash due in one year", "$1,000 + $50 = $1,050"], ["Price today", "$1,050 ÷ 1.08 = $972.22"], ["Discount", "$1,000 − $972.22 = $27.78"]],
    why: "Investors pay less today because the promised 5% coupon is below the 8% return they require. The discount supplies the additional return over the year.",
    check: {"question": "If investors require exactly 5% instead, what price will they pay?", "choices": ["$1,050", "$1,000"], "answer": 1, "feedback": "Discount the $1,050 payment by 1.05. The result is $1,000, which equals face value. The entire $1,050 arrives a year later."}
  },
  "13-4": {
    title: "Why does interest expense differ from the coupon?",
    scene: "An issuer starts the year with a bond carrying amount of $950. Face value is $1,000, the annual coupon is 6% and the annual effective rate is 8%.",
    kind: "flow",
    rows: [["Interest expense", "$950 × 8% = $76"], ["Cash interest", "$1,000 × 6% = $60"], ["Discount amortized", "$76 − $60 = $16"]],
    why: "The effective rate applies to the opening carrying amount. The coupon rate applies to face value. The $16 difference increases the recorded debt to $966.",
    check: {"question": "What amount will you multiply by 8% next year?", "choices": ["$966", "$1,000"], "answer": 0, "feedback": "Next year begins at the updated carrying amount of $966. Face value still determines the cash coupon, while the effective rate measures borrowing cost."}
  },
  "13-5": {
    title: "When does retiring a bond create a loss?",
    scene: "A company buys back a bond before maturity. Its face value is $10,000, its current carrying amount is $9,700 and the company pays $9,900. Ignore accrued interest.",
    kind: "compare",
    rows: [["Liability removed", "$9,700"], ["Cash paid", "$9,900"]],
    why: "The company spends $200 more than the debt on its books, so it records a $200 loss. The face amount would be due at maturity.",
    check: {"question": "What if it pays only $9,500 to remove the same liability?", "choices": ["$200 gain", "$500 gain"], "answer": 0, "feedback": "The company removes $9,700 of recorded debt for $9,500. The $500 comparison uses face value and ignores the unamortized discount."}
  },
  "13-6": {
    title: "How easily can operating earnings cover interest?",
    scene: "A company has $24,000 of earnings before interest and taxes, often called EBIT. Its annual interest expense is $6,000.",
    kind: "flow",
    rows: [["Earnings before interest and tax", "$24,000"], ["Divide by interest", "$24,000 ÷ $6,000"], ["Times interest earned", "4 times"]],
    why: "Each dollar of interest has four dollars of earnings behind it. The ratio measures earnings coverage. It cannot tell you how much cash is in the bank today.",
    check: {"question": "Earnings fall to $12,000 while interest stays fixed. What is the new coverage?", "choices": ["4 times", "2 times"], "answer": 1, "feedback": "Divide $12,000 by the unchanged $6,000. Cutting earnings in half also cuts coverage in half."}
  },
  "14-1": {
    title: "Does the company receive money every time its shares trade?",
    scene: "A corporation issues a new share to Ana for $50. A month later Ana sells that share to Ben for $65.",
    kind: "compare",
    rows: [["Original issue", "Ana pays the company $50"], ["Private resale", "Ben pays Ana $65"]],
    why: "The corporation and its shareholders keep separate records. The share’s resale changes who owns it. The corporation receives no cash from that private trade.",
    check: {"question": "How much cash did the corporation receive from the two events combined?", "choices": ["$115", "$50"], "answer": 1, "feedback": "Only the initial issue brought cash into the company. The $65 went to Ana, who sold a share she already owned."}
  },
  "14-2": {
    title: "Who gets the dividend first?",
    scene: "A company declares $12,000 in dividends. Cumulative preferred shares are owed $3,000 from last year plus $3,000 for this year. The rest goes to common shareholders.",
    kind: "split",
    rows: [["Declared dividend", 12000], ["Preferred shareholders", 6000], ["Common shareholders", 6000]],
    why: "Cumulative preferred shares carry unpaid prior dividends forward. Cover the arrears and this year’s preference before allocating anything to common shareholders.",
    check: {"question": "If only $5,000 were declared, what would common shareholders receive?", "choices": ["$0", "$2,000"], "answer": 0, "feedback": "The $6,000 preferred claim uses all $5,000 available. The unpaid $1,000 preference carries forward. Ignoring last year’s arrears would give common shareholders too much."}
  },
  "14-3": {
    title: "What happens when a company buys back its own shares?",
    scene: "A company repurchases 100 of its own shares for $12 each and holds them as treasury stock. Use the cost method.",
    kind: "entry",
    rows: [["Treasury Stock", 1200], ["Cash", 1200]],
    why: "Treasury Stock is a contra equity account. Its debit lowers total equity. Cash falls by the same $1,200 and the repurchase creates no expense.",
    check: {"question": "The company reissues all 100 shares for $15 each. Where does the extra $300 go?", "choices": ["Sales revenue", "Additional paid-in capital"], "answer": 1, "feedback": "Reissuing the company’s own shares is an equity transaction. Remove the $1,200 treasury stock balance and credit the $300 excess to paid-in capital."}
  },
  "14-4": {
    title: "Do twice as many shares mean twice the ownership?",
    scene: "You own 10 shares out of 100 outstanding. The company announces a two-for-one split. Everyone gets two shares for each old share.",
    kind: "compare",
    rows: [["Before split", "10 ÷ 100 = 10%"], ["After split", "20 ÷ 200 = 10%"]],
    why: "Your share count doubles and so does everyone else’s. The fraction stays the same. The split itself leaves total stockholders’ equity unchanged.",
    check: {"question": "What percentage would you own after a three-for-one split of the original shares?", "choices": ["10%", "30%"], "answer": 0, "feedback": "You would hold 30 shares out of 300. Dividing 30 by the old total of 100 would ignore the extra shares everyone else received."}
  },
  "14-5": {
    title: "How can equity grow faster than profit?",
    scene: "Opening equity is $10,000. Owners invest $4,000 for new shares. The company earns $2,000 and pays $500 in dividends. There are no other changes.",
    kind: "flow",
    rows: [["Owner investment", "+$4,000 paid-in capital"], ["Earnings retained", "$2,000 − $500 = $1,500"], ["Closing equity", "$10,000 + $5,500 = $15,500"]],
    why: "The statement of stockholders’ equity separates changes by account. Issuing shares increases contributed capital. Income and dividends change retained earnings.",
    check: {"question": "How much did retained earnings alone increase?", "choices": ["$5,500", "$1,500"], "answer": 1, "feedback": "Retained earnings rose by profit less dividends. The $4,000 investment belongs in contributed capital, even though it also increases total equity."}
  },
};
