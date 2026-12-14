/* Course connections. Section keys match data-toc, so reordering a lesson is safe.
   Each node has a short label and optional detail separated by ~.
   Branches start with a common parent. Formulas alternate operands and operators. */
HUB.connections = {
  "1-1": {
    overview: ["flow", "Business activity", "Accounting records", "Reports for different users", "Decisions"],
    sections: {
      "The big idea": ["flow", "Business event", "Collect evidence", "Record and summarize", "Report the result"],
      "Who uses it": ["branch", "Who needs the numbers?", "Managers and employees~Operations, jobs and pay", "Investors and analysts~Returns and risk", "Lenders~Ability to repay", "Government~Tax and regulation"],
      "Financial vs. managerial": ["branch", "One accounting system", "Financial accounting~Standard reports for outside users", "Managerial accounting~Custom reports for internal decisions"],
      "Who sets the rules": ["branch", "Who shapes reporting rules?", "U.S. public companies~SEC oversight and FASB standards", "International reporting~IASB issues IFRS"],
      "A quality system": ["flow", "Accurate source data", "Consistent processing", "Checks for errors", "Useful reports"],
      "Judgment and estimates": ["flow", "Past claims", "Estimate future warranty costs", "Recognize expense with sales", "Compare with actual claims"],
      "Historical cost vs. fair value": ["branch", "What amount are we measuring?", "Historical cost~Original purchase amount", "Fair value~Current market exit price"],
    }
  },
  "1-2": {
    overview: ["flow", "Workplace", "Who uses your work", "Professional responsibility", "Trust in the numbers"],
    sections: {
      "Many kinds of accountants": ["branch", "Accounting careers", "Public practice~Serve clients", "Industry or nonprofit~Work inside one organization", "Government~Manage or examine public funds"],
      "Public accounting": ["flow", "Client financial statements", "Independent testing", "Audit opinion", "Users assess reliability"],
      "Industry and nonprofit": ["branch", "Internal accounting", "Business~Track performance and costs", "Nonprofit~Track available resources and restrictions"],
      "Government": ["flow", "Public resources", "Authorize spending", "Account for actual use", "Report to the public"],
      "Ethics": ["flow", "Pressure to change a result", "Check evidence and standards", "Raise concerns", "Preserve honest reporting"],
    }
  },
  "1-3": {
    overview: ["formula", "Resources~Assets", "=", "Creditors’ claims~Liabilities", "+", "Owners’ claim~Equity"],
    sections: {
      "The equation": ["formula", "Assets", "−", "Liabilities", "=", "Owners’ equity"],
      "The three elements": ["branch", "One balance sheet", "Assets~Resources controlled", "Liabilities~Obligations to others", "Equity~Residual claim"],
      "Who are the owners?": ["branch", "Who holds equity?", "Sole proprietorship~One owner", "Partnership~Partners", "Corporation~Stockholders"],
      "The balance sheet": ["branch", "Corporation’s equity", "Contributed capital~Owners invest", "Retained earnings~Profits kept after dividends"],
    }
  },
  "1-4": {
    overview: ["flow", "Identify the transaction", "Find affected accounts", "Update affected accounts", "Verify the equation"],
    sections: {
      "The rule": ["formula", "Change in assets", "=", "Change in liabilities", "+", "Change in equity"],
      "Four transactions": ["branch", "Edelweiss transactions", "Collect a debt~Cash rises, receivables fall", "Finance equipment~Assets and debt rise", "Earn $5,000, spend $3,000~Equity rises $2,000"],
      "Revenue and expenses": ["branch", "Effect on retained earnings", "Earn revenue~Income increases", "Incur expenses~Income decreases"],
      "Revenue vs. income": ["formula", "$5,000~Service revenue", "−", "$3,000~Expenses", "=", "$2,000~Net income"],
    }
  },
  "1-5": {
    overview: ["flow", "Income statement~Net income", "Retained earnings~Add profit, subtract dividends", "Balance sheet~Ending equity and cash", "Cash flow statement~Check ending cash"],
    sections: {
      "What investors want": ["branch", "Investor questions", "Profitability~Income statement", "Resources and debts~Balance sheet", "Cash generation~Cash flow statement"],
      "The four statements": ["branch", "Four views", "Performance~Income for the period", "Owners’ claim~Retained earnings for the period", "Financial position~Balances on a date", "Cash movements~Flows for the period"],
      "Quartz statements": ["formula", "$220,000~Opening earnings", "+", "$80,000~Net income", "−", "$30,000~Dividends", "=", "$270,000~Closing earnings"],
      "Cash vs. income": ["branch", "Quartz’s results", "Net income~$80,000 earned after expenses", "Operating cash flow~$35,000 net cash from operations"],
      "How they tie together": ["branch", "Two paths into the balance sheet", "Net income less dividends~Updates retained earnings", "Opening cash plus net cash flows~Gives ending cash"],
    }
  },
  "2-1": {
    overview: ["flow", "Source document", "Identify account types", "Choose debits and credits", "Update balances"],
    sections: {
      "Why a system": ["flow", "Evidence of a transaction", "Permanent record", "Account totals", "Reports you can trace"],
      "Accounts": ["flow", "Individual transactions", "Group by account", "All accounts together~General ledger"],
      "Debits and credits": ["branch", "Two sides of an entry", "Debit~Left side", "Credit~Right side", "Balance check~Total debits equal total credits"],
      "The rules": ["branch", "Which side increases the balance?", "Debit~Assets, expenses and dividends", "Credit~Revenue, capital and liabilities"],
      "Transaction analysis": ["flow", "Read the document", "Which accounts change?", "Increase or decrease?", "Apply each account’s rule"],
      "An account’s balance": ["formula", "Opening cash", "+", "Cash receipts", "−", "Cash payments", "=", "Ending cash"],
      "Credit myths": ["branch", "Same deposit, two viewpoints", "Your books~Debit Cash, an asset", "Bank’s books~Credit your deposit, a liability"],
    }
  },
  "2-2": {
    overview: ["flow", "Source document", "Dated journal entry", "Post each line", "Account balances in the ledger"],
    sections: {
      "A logbook": ["flow", "Business event", "Record the date", "Enter all affected accounts", "Keep an explanation"],
      "Anatomy of an entry": ["branch", "Journal entry", "Debit lines~List first", "Credit lines~Indent below", "Verification~Both sides total the same"],
      "Xao’s journal": ["formula", "$30,000~Debit Land", "=", "$5,000~Credit Cash", "+", "$25,000~Credit Notes Payable"],
      "Special journals": ["branch", "Choose a journal", "Frequent similar transactions~Special journal", "Unusual or adjusting entry~General journal"],
      "Page numbers": ["flow", "Statement balance", "Ledger reference", "Journal page", "Source document"],
      "Why it isn’t enough": ["flow", "Journal~Grouped by date", "Post by account", "Ledger~Grouped by account"],
    }
  },
  "2-3": {
    overview: ["flow", "Journal lines", "Post to individual accounts", "Calculate ending balances", "Prepare trial balance"],
    sections: {
      "One page per account": ["branch", "Ledger accounts", "Cash page~Money received and paid", "Receivables page~Customer balances", "Other pages~One per account"],
      "Posting": ["flow", "Journal debit or credit", "Find the matching ledger page", "Keep the same side", "Update its balance"],
      "The audit trail": ["flow", "Ledger balance", "Posting reference", "Original journal entry", "Supporting evidence"],
      "The steps so far": ["flow", "Analyze the event", "Journalize", "Post to ledger", "List balances"],
    }
  },
  "2-4": {
    overview: ["flow", "Ledger balances", "Trial balance~Test equality", "Investigate possible errors", "Prepare statements"],
    sections: {
      "Debits equal credits": ["formula", "Total debit balances", "−", "Total credit balances", "=", "$0~If the trial balance agrees"],
      "What it can’t catch": ["branch", "What does the equality test miss?", "Both sides omitted~No change in totals", "Wrong account~Amount still balances", "Duplicate entry~Both sides repeat"],
      "From trial balance to statements": ["branch", "Where do balances go?", "Revenue and expense~Income statement", "Profit and dividends~Retained earnings statement", "Assets, debts and equity~Balance sheet"],
      "Chart of accounts": ["flow", "Account number", "Account name", "Account category", "Statement location"],
      "Control and subsidiary": ["formula", "Balance owed by A", "+", "Balance owed by B", "+", "Other customer balances", "=", "Accounts Receivable control balance"],
    }
  },
  "2-5": {
    overview: ["flow", "Evidence", "Human account selection", "Automated posting", "Review the reports"],
    sections: {
      "Mechanical work": ["flow", "Enter transaction once", "Post to accounts", "Recalculate balances", "Refresh reports"],
      "The software": ["flow", "Source documents", "Accounting software", "Linked journals and ledgers", "Statements"],
      "Data entry": ["flow", "Select the account", "Enter date and amount", "Check both sides", "Save the entry"],
      "Common features": ["branch", "Connected records", "Customer invoice~Updates receivables", "Supplier bill~Updates payables", "Payment~Updates cash"],
      "You still need the basics": ["flow", "Wrong account selected", "Entry still balances", "Report is misleading", "Check the original document"],
    }
  },
  "2-6": {
    overview: ["flow", "Journal entry", "Post left or right", "Find the difference", "Carry the balance to the trial balance"],
    sections: {
      "The scratch pad": ["branch", "One T-account", "Left side~Debits", "Right side~Credits"],
      "T-account vs. ledger": ["formula", "$33,800~Cash debits", "−", "$7,500~Cash credits", "=", "$26,300~Debit balance"],
      "All of Xao’s accounts": ["flow", "Xao’s January entries", "Separate T-accounts", "One balance per account", "January trial balance"],
      "Build a balance": ["branch", "Which side is larger?", "Debits~Debit balance", "Credits~Credit balance", "Equal totals~Zero balance"],
    }
  },
  "3-1": {
    overview: ["flow", "Measurable event", "Classify its effect", "Combine income components", "Net income or loss"],
    sections: {
      "Two ideas of income": ["branch", "Two measures of income", "Economic view~Change in wealth excluding owner flows", "Accounting view~Recognized revenues, expenses, gains and losses"],
      "Four building blocks": ["formula", "Revenues", "+", "Gains", "−", "Expenses", "−", "Losses", "=", "Net income"],
      "Non-exchange events": ["flow", "Uninsured damage", "Asset loses value", "Recognize a loss", "Income falls"],
    }
  },
  "3-2": {
    overview: ["flow", "Continuous activity", "Choose a reporting cutoff", "Assign earnings and costs", "Report one period"],
    sections: {
      "A line in the sand": ["flow", "Business begins", "Period-end cutoff", "Measure that interval", "Next period begins"],
      "Calendar vs. fiscal year": ["branch", "Annual reporting window", "Calendar year~January through December", "Other fiscal year~Different year-end tied to business needs"],
      "Shorter is harder": ["flow", "Shorter reporting periods", "More unfinished transactions at cutoff", "More allocations and estimates"],
      "Accrual basis": ["branch", "Work crosses a cutoff", "Revenue~Recognize as earned", "Expenses~Recognize as incurred", "Cash~Track separately"],
    }
  },
  "3-3": {
    overview: ["flow", "Customer agreement", "Identify distinct promises", "Allocate the price", "Recognize revenue as each promise is fulfilled"],
    sections: {
      "When to recognize revenue": ["branch", "When does control pass?", "At a point in time~Phone handed over at pickup", "Over time~Service provided each month"],
      "Complex contracts": ["flow", "Identify contract", "Identify promises", "Determine price", "Allocate by relative prices", "Recognize as delivered"],
      "A bundle example": ["branch", "$600 phone bundle", "Phone delivered~$225 at delivery", "Service over 12 months~$375 total at $31.25 per month"],
    }
  },
  "3-4": {
    overview: ["flow", "Cost incurred", "Identify the benefit", "Choose the period", "Recognize expense"],
    sections: {
      "Three approaches": ["branch", "How does the cost help earn revenue?", "Direct link~Match with the sale", "Several periods~Allocate over useful life", "No future benefit~Expense now"],
      "Spreading a cost": ["formula", "Cost less salvage value", "÷", "Useful life in years", "=", "Annual straight-line depreciation"],
      "Payment isn’t the trigger": ["branch", "When does cash move?", "Pay before use~Asset first, expense later", "Pay after use~Expense and payable first"],
    }
  },
  "3-5": {
    overview: ["flow", "Unadjusted balances", "Measure what changed", "Post adjustments", "Adjusted trial balance", "Statements"],
    sections: {
      "Why adjust?": ["flow", "Time passes", "Records lag behind", "Recognize amounts earned or used", "Period-end balances"],
      "Prepaid expenses": ["formula", "Prepaid cost", "−", "Expired portion", "=", "Remaining prepaid asset"],
      "Supplies": ["formula", "Opening supplies", "+", "Purchases", "−", "Physical count", "=", "Supplies expense"],
      "Depreciation": ["flow", "Use the asset", "Debit Depreciation Expense", "Credit Accumulated Depreciation", "Book value falls"],
      "Unearned revenues": ["flow", "Customer pays first~Liability", "Deliver the service", "Debit Unearned Revenue", "Credit Revenue"],
      "Accrued salaries": ["flow", "Employees work", "Debit Salaries Expense", "Credit Salaries Payable", "Payment later clears the debt"],
      "Interest, rent, revenue": ["branch", "Amount earned or incurred before cash", "Interest or rent owed~Expense and payable", "Service already provided~Receivable and revenue"],
      "Sort the adjustments": ["branch", "Which event came first?", "Cash paid~Prepaid expense", "Cash received~Unearned revenue", "Expense incurred~Accrued payable", "Revenue earned~Accrued receivable"],
      "Adjusted trial balance": ["flow", "Post each adjustment", "Recompute ledger balances", "Check equal totals", "Use adjusted figures in statements"],
    }
  },
  "3-6": {
    overview: ["flow", "Cash transactions", "Separate timing differences", "Measure accrual income", "Reassess the business"],
    sections: {
      "Two bases": ["branch", "Same activity, different timing", "Cash basis~Receipts and payments", "Accrual basis~Revenue earned and costs incurred"],
      "Ortiz’s checkbook": ["formula", "$9,000~Advance", "÷", "3~Months of service", "=", "$3,000~April revenue"],
      "The offer": ["formula", "$144.25~April accrual income", "×", "100~Offer multiple", "=", "$14,425~Offer based on earnings"],
    }
  },
  "4-1": {
    overview: ["flow", "Trial balance", "Adjustments", "Adjusted balances", "Income and retained earnings", "Balance sheet"],
    sections: {
      "The adjusting process": ["flow", "Unadjusted accounts", "Record expired costs and accruals", "Post entries", "Recheck totals"],
      "England’s adjustments": ["flow", "England Tours~Identify missing expenses", "Adjust assets and payables", "Adjusted debits and credits~$60,000 each"],
      "The statements": ["formula", "$32,800~Revenue", "−", "$30,200~Expenses", "=", "$2,600~Net income"],
      "The worksheet": ["flow", "Worksheet columns~Adjusted balances", "Income statement~Find profit", "Retained earnings~Carry profit forward", "Balance sheet~Include ending equity"],
      "Other cases": ["branch", "Retained earnings on the worksheet", "Prior ending balance~Next opening balance", "Net loss~Subtract from retained earnings"],
    }
  },
  "4-2": {
    overview: ["flow", "Record transactions", "Adjust accounts", "Prepare statements", "Close temporary accounts", "Start the next period"],
    sections: {
      "The cycle": ["flow", "Analyze and record", "Post and check", "Adjust and report", "Close and recheck"],
      "Why close?": ["branch", "Period-end accounts", "Temporary~Revenue, expenses and dividends reset", "Permanent~Assets, liabilities and equity carry forward"],
      "Four closing entries": ["flow", "Close revenue to Income Summary", "Close expenses to Income Summary", "Transfer profit or loss to retained earnings", "Close dividends to retained earnings"],
      "Post-closing trial balance": ["flow", "Check permanent accounts", "Confirm equal debit and credit totals", "Verify temporary accounts are zero"],
      "Software and closing": ["flow", "Choose closing date", "Software transfers period results", "Verify opening balances"],
    }
  },
  "4-3": {
    overview: ["flow", "Accrue at cutoff", "Optionally reverse", "Record the routine payment", "Either route gives the same split~December $2,000 · January $3,000"],
    sections: {
      "What it is": ["flow", "Period end~Record an accrual", "Next day~Swap debits and credits", "Payment day~Record the full payment"],
      "Side by side": ["branch", "Two routes to the same result", "With reversal~Record the whole payment as expense", "Without reversal~Clear payable and expense the new part"],
      "When to reverse": ["branch", "Should you reverse?", "Accrued wages~Often useful before payroll", "Depreciation~Keep accumulated depreciation in place"],
    }
  },
  "4-4": {
    overview: ["flow", "Identify the balance", "Consider timing and purpose", "Group current and long-term items", "Read the notes"],
    sections: {
      "Why classify?": ["flow", "Classify by timing", "Separate near-term resources and claims", "Assess liquidity"],
      "Asset sections": ["branch", "Asset groups", "Current~Used or realized soon", "Long-term investments~Held beyond the near term", "PP&E~Physical operating assets", "Intangibles~Nonphysical rights"],
      "Liabilities and equity": ["branch", "Claims on assets", "Current liabilities~Due soon", "Long-term debt~Due later", "Owners’ equity~Residual claim"],
      "Classy Company": ["formula", "$400,000~Total note", "=", "$50,000~Current portion", "+", "$350,000~Long-term portion"],
      "Notes": ["flow", "Statement amount", "Read accounting policy", "Check restrictions and due dates", "Interpret the balance"],
    }
  },
  "4-5": {
    overview: ["flow", "Operating cycle", "Identify current resources and bills", "Compare liquidity measures", "Check actual cash timing"],
    sections: {
      "Liquidity": ["flow", "Cash", "Buy inventory", "Sell on credit", "Collect receivables", "Cash available again"],
      "The ratios": ["branch", "Liquidity measures", "Working capital~Current assets less current liabilities", "Current ratio~Current assets divided by current liabilities", "Quick ratio~Quick assets divided by current liabilities"],
      "Play with Classy": ["branch", "Classy owes $150,000 soon", "$450,000 current assets~Current ratio 3.0", "$225,000 quick assets~Quick ratio 1.5"],
    }
  },
  "5-1": {
    overview: ["flow", "Gross sales", "Subtract returns, allowances and discounts", "Net sales", "Subtract cost of goods sold", "Gross profit"],
    sections: {
      "Gross profit": ["formula", "Net sales", "−", "Cost of goods sold", "=", "Gross profit"],
      "Sales and returns": ["branch", "After a credit sale", "Return~Customer sends goods back", "Allowance~Customer keeps goods at a lower price", "Both~Debit Sales Returns and Allowances, credit Receivables"],
      "Trade discounts": ["formula", "List price", "−", "Trade discount", "=", "Recorded selling price"],
      "Credit cards": ["formula", "$200~Gross sale", "=", "$194~Bank deposit", "+", "$6~Card fee expense"],
      "Cash discounts": ["branch", "2/10, n/30", "Pay within 10 days~Subtract 2% of eligible balance", "Pay after day 10~Full balance due by day 30"],
    }
  },
  "5-2": {
    overview: ["flow", "Purchases~Add freight-in, subtract returns and discounts", "Net purchases~Add beginning inventory", "Goods available~Subtract ending inventory", "Cost of goods sold~Deduct from net sales", "Gross profit"],
    sections: {
      "Periodic purchases": ["flow", "Buy on credit", "Debit Purchases", "Credit Accounts Payable", "Update Inventory at period end"],
      "Returns and discounts": ["flow", "Original invoice", "Subtract approved returns", "Compute discount on eligible balance", "Pay the remainder"],
      "Gross vs. net method": ["branch", "Same invoice, two starting amounts", "Gross method~Record full price, track discounts taken", "Net method~Record discounted price, track discounts lost"],
      "Freight terms": ["branch", "Who bears the freight cost?", "Buyer~Freight-in increases goods cost", "Seller~Freight-out is a selling expense"],
      "Net purchases and COGS": ["formula", "Beginning inventory", "+", "Net purchases", "−", "Ending inventory", "=", "Cost of goods sold"],
      "Detailed income statement": ["flow", "Sales less reductions", "Net sales less cost of goods sold", "Gross profit less operating expenses", "Operating income"],
      "Closing a merchant": ["flow", "Remove beginning inventory", "Include net purchase costs", "Bring in ending inventory", "Remaining cost belongs to goods sold"],
    }
  },
  "5-3": {
    overview: ["flow", "Purchase increases Inventory", "Sale records revenue and cost", "Ledger shows expected stock", "Count and resolve differences"],
    sections: {
      "Why perpetual": ["branch", "When does inventory change in the books?", "Periodic~Update after the count", "Perpetual~Update with each purchase and sale"],
      "The entries": ["branch", "One perpetual credit sale", "Selling price~Debit Receivables, credit Sales", "Original cost~Debit Cost of Goods Sold, credit Inventory"],
      "Run the register": ["flow", "Scan a sale", "Add selling price to sales", "Move product cost out of inventory", "Update gross profit"],
      "Not as simple as it looks": ["flow", "Recorded stock exceeds count", "Check timing and errors", "Identify actual shrinkage", "Reduce recorded inventory"],
    }
  },
  "5-4": {
    overview: ["flow", "Net sales", "Gross profit", "Operating income", "Income before tax", "Net income"],
    sections: {
      "Two formats": ["branch", "Same bottom line", "Single-step~Subtract all expenses from revenues and gains", "Multiple-step~Show profit at each stage"],
      "The steps explained": ["formula", "Gross profit", "−", "Operating expenses", "=", "Operating income"],
      "Margins": ["branch", "Each dollar of net sales", "Gross margin~Gross profit divided by net sales", "Net margin~Net income divided by net sales"],
      "Global practice": ["branch", "Two ways to group expenses", "Nature~What was used, such as wages", "Function~Where it was used, such as selling"],
    }
  },
  "5-5": {
    overview: ["flow", "Approve the purchase", "Count the delivery", "Match order, receipt and invoice", "Resolve differences", "Authorize payment"],
    sections: {
      "The $400 bill": ["branch", "Three documents", "Order~Quantity and agreed price", "Receiving report~Actual count and condition", "Invoice~Amount requested"],
      "Why controls matter": ["formula", "$400~Supplier invoice", "−", "$320~Value received", "=", "$80~Amount to investigate"],
      "Separate the jobs": ["branch", "Separate responsibilities", "Manager~Authorizes the purchase", "Warehouse~Takes custody", "Bookkeeper~Checks and records"],
      "Name the control": ["branch", "What does the rule control?", "Access~Who can reach assets", "Approval~Who may authorize", "Documentation~What can be traced", "Verification~Who checks the evidence"],
      "Retail controls": ["flow", "Protect merchandise", "Record the sale", "Compare drawer with register", "Verify the deposit"],
      "Purchasing cycle": ["flow", "Approved request", "Purchase order", "Receiving report", "Compare with invoice", "Release only approved payments"],
      "Audit the process": ["flow", "Select paid invoices", "Look for matching and approval", "Investigate exceptions", "Decide how much more to test"],
    }
  },
  "6-1": {
    overview: ["flow", "Identify the resource", "Can it be spent now?", "Check restrictions and maturity", "Choose balance sheet classification"],
    sections: {
      "What is cash?": ["branch", "Is the amount available now?", "Cash and demand deposits~Include in cash", "Postdated check~Keep as a receivable"],
      "Restricted funds": ["flow", "Restricted funds", "Identify the allowed use", "Determine when funds become available", "Classify separately as appropriate"],
      "Cash equivalents": ["flow", "Highly liquid investment", "Known cash amount", "Insignificant value risk", "Generally three months or less at acquisition"],
    }
  },
  "6-2": {
    overview: ["flow", "Forecast receipts and payments", "Find cash gaps", "Arrange funds", "Protect and verify balances"],
    sections: {
      "Planning cash": ["formula", "Opening cash", "+", "Expected receipts", "−", "Expected payments", "=", "Projected ending cash"],
      "Raising cash": ["branch", "Funding a shortage", "Collect earlier~Convert receivables to cash", "Borrow~Increase liabilities", "Issue shares~Increase equity"],
      "Controlling cash": ["flow", "Authorize payment", "Separate handling from recording", "Retain evidence", "Reconcile independently"],
    }
  },
  "6-3": {
    overview: ["flow", "Compare bank and ledger", "Identify who missed each item", "Adjust both sides to one balance", "Post book corrections only"],
    sections: {
      "Why reconcile?": ["branch", "Which record needs adjusting?", "Bank~Add deposits in transit, subtract outstanding checks", "Books~Record bank collections, interest, fees and returned checks"],
      "The Tackle Shop": ["branch", "How do we reach $52,503.51?", "Bank side~$50,670.23 plus net $1,833.28", "Book side~$47,535.30 plus net $4,968.21"],
      "Debit cards": ["flow", "Card purchase", "Cash leaves bank", "Match receipt with statement", "Record missing payment once"],
      "Proof of cash and kiting": ["branch", "What each check compares", "Reconciliation~Adjusted ending balances", "Proof of cash~Opening balances, receipts, payments and closing balances"],
    }
  },
  "6-4": {
    overview: ["flow", "Establish fixed fund", "Exchange cash for vouchers", "Count and investigate differences", "Replenish and record costs"],
    sections: {
      "Setting it up": ["flow", "Transfer money into the box", "Debit Petty Cash", "Credit bank Cash", "Total cash unchanged"],
      "Vouchers": ["formula", "Cash remaining", "+", "Valid vouchers", "=", "Expected fund total if balanced"],
      "Replenishing": ["formula", "Authorized fund", "−", "Cash remaining", "=", "Replenishment check"],
      "Growing the fund": ["flow", "Increase the authorized fund", "Debit Petty Cash for increase", "Credit Cash for increase", "New fund target"],
    }
  },
  "6-5": {
    overview: ["flow", "Buy a trading investment", "Update to market value", "Recognize changes in income", "Use latest carrying amount at sale"],
    sections: {
      "Short-term intent": ["flow", "Buy for near-term resale", "Classify as current", "Measure at fair value", "Report change in earnings"],
      "Webster and Merriam": ["formula", "$50,000~Purchase", "−", "$5,000~March loss", "+", "$15,000~April gain", "=", "$60,000~April value"],
      "Why fair value?": ["formula", "Current market price", "×", "Shares held", "=", "Fair value at reporting date"],
      "Derivatives": ["flow", "Underlying price changes", "Contract value changes", "Measure the derivative", "Assess gain or loss"],
    }
  },
  "7-1": {
    overview: ["flow", "Offer credit", "Record a claim", "Collect or estimate losses", "Compare benefits with costs"],
    sections: {
      "Kinds of receivables": ["branch", "What supports the claim?", "Ordinary customer invoice~Accounts receivable", "Formal written promise~Notes receivable", "Other claims~Other receivables"],
      "Costs and benefits": ["branch", "Selling on credit", "Potential benefit~Additional profitable sales", "Potential cost~Delayed cash, collection costs and bad debts"],
      "Credit cards": ["branch", "Customer pays by card", "Immediate funding~Debit cash and fee expense", "Delayed funding~Record amount due from processor, then collect"],
    }
  },
  "7-2": {
    overview: ["flow", "Credit sale", "Risk of nonpayment", "Choose when to recognize expense", "Remove uncollectible balances"],
    sections: {
      "Bad debts": ["flow", "Credit sale", "Receivable remains unpaid", "Assess collectibility", "Recognize expected loss"],
      "Direct write-off": ["flow", "Specific account deemed uncollectible", "Debit Bad Debt Expense", "Credit Accounts Receivable"],
      "The matching problem": ["branch", "When is the loss recognized?", "Direct write-off~When a specific debt fails", "Allowance approach~Estimate expected losses on receivables"],
    }
  },
  "7-3": {
    overview: ["flow", "Group receivables by age", "Estimate ending allowance", "Adjust for existing balance", "Report expected collections", "Use allowance for write-offs"],
    sections: {
      "The allowance": ["formula", "Gross receivables", "−", "Credit balance in allowance", "=", "Net realizable value"],
      "Aging analysis": ["flow", "Age each balance", "Multiply groups by expected loss rates", "Sum required credits", "Adjust from current balance"],
      "Writing off": ["branch", "Write-off under allowance method", "Debit Allowance~Reduces estimated losses remaining", "Credit Receivables~Removes the customer balance", "Net result~Net receivables unchanged by this entry"],
      "Managing receivables": ["formula", "Net credit sales", "÷", "Average net receivables", "=", "Receivables turnover"],
    }
  },
  "7-4": {
    overview: ["flow", "Accept the note", "Compute interest", "Accrue the earned portion", "Collect principal and interest or record dishonor"],
    sections: {
      "What a note is": ["flow", "Maker signs promise", "Payee holds a note receivable", "Principal comes due at maturity"],
      "Interest": ["formula", "Principal", "×", "Annual rate", "×", "Fraction of year", "=", "Simple interest"],
      "Butchko and Hewlett": ["formula", "$10,000~Principal", "+", "$300~Three months of interest", "=", "$10,300~Amount due"],
      "Year-end accrual": ["branch", "$300 total interest", "Through June 30~Accrue $100 for June", "Following period~Earn the remaining $200"],
    }
  },
  "8-1": {
    overview: ["flow", "Identify goods", "Determine ownership at cutoff", "Assign production stage", "Include the right inventory"],
    sections: {
      "Kinds of inventory": ["flow", "Raw materials", "Work in process", "Finished goods", "Cost of goods sold when sold"],
      "Goods in transit": ["branch", "When does the buyer take ownership?", "FOB shipping point~At shipment", "FOB destination~At delivery"],
      "Consignment": ["flow", "Consignor sends goods", "Consignee holds goods for sale", "Consignor retains inventory until sale", "Consignee earns commission on sale"],
    }
  },
  "8-2": {
    overview: ["flow", "Identify costs available", "Apply a cost flow method", "Split between inventory and cost sold", "Calculate gross profit"],
    sections: {
      "Why it matters": ["formula", "Goods available at cost", "=", "Ending inventory", "+", "Cost of goods sold"],
      "What’s in the cost": ["flow", "Purchase price", "Subtract returns and discounts", "Add necessary inbound costs", "Inventory cost"],
      "The nail barrel": ["formula", "$306~Total nail cost", "÷", "270 lb~Available", "=", "$1.1333~Average per lb, rounded"],
      "Gonzales Chemical": ["branch", "Same sales of $304,000", "FIFO~Oldest costs leave first", "LIFO~Newest costs leave first", "Average~Use blended unit cost"],
      "Choosing a method": ["branch", "Choosing a cost method", "Traceable items~Specific identification", "Interchangeable items~Apply a permitted cost flow assumption consistently"],
    }
  },
  "8-3": {
    overview: ["flow", "Purchase adds a cost layer", "Sale removes assigned costs", "Update inventory and expense", "Reconcile with physical count"],
    sections: {
      "Running records": ["formula", "Opening units", "+", "Units purchased", "−", "Units sold", "=", "Expected units on hand"],
      "Layer by layer": ["branch", "At each perpetual sale", "FIFO~Remove earliest remaining costs", "LIFO~Remove latest available costs", "Moving average~Use current average"],
      "Journal entries": ["branch", "Accounts at a sale", "Revenue entry~Debit Cash or Receivables, credit Sales", "Cost entry~Debit Cost of Goods Sold, credit Inventory"],
      "Moving average": ["formula", "Cost on hand after purchase", "÷", "Units on hand after purchase", "=", "New moving average cost"],
    }
  },
  "8-4": {
    overview: ["flow", "For this NRV test, exclude LIFO and retail-method inventory", "Estimate proceeds less remaining costs", "Compare NRV with cost", "Write down any shortfall"],
    sections: {
      "Conservatism": ["branch", "Compare cost and NRV", "NRV below cost~Recognize a write-down", "NRV at or above cost~Keep original cost"],
      "What NRV is": ["formula", "Expected selling price", "−", "Completion costs", "−", "Necessary selling costs", "=", "Net realizable value"],
      "Item or aggregate": ["branch", "Where is the comparison made?", "By item~Compare each item then total", "In aggregate~Compare group cost with group NRV"],
    }
  },
  "8-5": {
    overview: ["flow", "Gather cost and sales data", "Estimate cost sold or retail balance", "Convert to ending inventory at cost", "Verify when possible"],
    sections: {
      "When to estimate": ["branch", "Inventory quantity unavailable", "Past margin is reliable~Gross profit method", "Cost-to-retail relationship is reliable~Retail method"],
      "Gross profit method": ["flow", "Net sales times gross margin", "Estimated gross profit", "Subtract from sales to find cost sold", "Subtract cost sold from goods available"],
      "Retail method": ["formula", "Ending inventory at retail", "×", "Cost-to-retail percentage", "=", "Estimated inventory at cost"],
    }
  },
  "8-6": {
    overview: ["flow", "Choose inventory levels", "Monitor turnover", "Verify physical quantities", "Trace errors across periods"],
    sections: {
      "The balancing act": ["branch", "Inventory levels", "Too much~Storage, spoilage and tied-up cash", "Too little~Lost sales and stockouts", "Measure~Cost of goods sold divided by average inventory"],
      "Inventory errors": ["flow", "Year 1 ending inventory too high", "Year 1 cost sold too low", "Year 1 profit too high", "Year 2 opening inventory too high", "Year 2 profit too low if count corrected"],
    }
  },
  "9-1": {
    overview: ["flow", "Identify debt or equity", "Assess intent or influence", "Select measurement method", "Locate gains and losses"],
    sections: {
      "Nature and intent": ["branch", "What did the investor acquire?", "Bond~Right to repayment and interest", "Stock~Ownership interest"],
      "The map": ["branch", "Choose the accounting model", "Debt~Trading, available for sale or held to maturity", "Equity~Fair value, equity method or consolidation"],
      "Fair value option": ["flow", "Eligible investment", "Elect fair value option", "Remeasure at reporting dates", "Include value changes in earnings"],
    }
  },
  "9-2": {
    overview: ["flow", "Debt classification", "Measure fair value", "Separate interest from value changes", "Report changes in earnings or OCI"],
    sections: {
      "Trading": ["flow", "Trading debt", "Update investment to fair value", "Recognize unrealized gain or loss in net income"],
      "Available-for-sale": ["branch", "Available-for-sale debt", "Ordinary interest~Net income", "Unrealized market rate change~Other comprehensive income"],
      "What OCI is": ["formula", "Net income", "+", "Other comprehensive income", "=", "Comprehensive income"],
      "On the statements": ["branch", "Where to look", "Balance sheet~Investment at fair value", "Income statement~Trading gains and losses", "Equity~Accumulated other comprehensive income"],
    }
  },
  "9-3": {
    overview: ["flow", "Purchase bond", "Collect coupons", "Amortize price difference", "Carrying amount reaches face value", "Collect principal"],
    sections: {
      "What a bond is": ["flow", "Investor lends money", "Issuer pays scheduled interest", "Issuer repays face value at maturity"],
      "Par, premium, discount": ["branch", "Compare stated rate with market rate", "Lower~Discount below face", "Equal~Price at face", "Higher~Premium above face"],
      "Amortization": ["branch", "Effect on investor’s interest income", "Discount~Add amortization to cash received", "Premium~Subtract amortization from cash received"],
      "Follow the cash": ["formula", "Total coupons", "+", "Principal collected", "−", "Purchase price", "=", "Total interest income over the bond’s life"],
    }
  },
  "9-4": {
    overview: ["flow", "Assess influence", "Choose fair value or equity method", "Record earnings and dividends", "Update investment balance"],
    sections: {
      "Small stakes": ["branch", "Small holding without significant influence", "Market changes~Update fair value through earnings", "Ordinary dividends~Recognize dividend income"],
      "Significant influence": ["branch", "Under the equity method", "Share of profit~Increase investment and income", "Share of loss~Reduce investment and income", "Dividend received~Increase cash and reduce investment"],
      "Legg Company": ["formula", "$250,000~Initial investment", "+", "$2,500~Share of profit", "−", "$1,000~Dividend", "=", "$251,500~Ending investment"],
    }
  },
  "9-5": {
    overview: ["flow", "Obtain control", "Measure identifiable net assets", "Calculate goodwill", "Eliminate internal balances", "Report one group"],
    sections: {
      "Why companies buy companies": ["flow", "Purchase controlling interest", "Parent directs subsidiary", "Separate legal companies", "One economic reporting entity"],
      "Paying more than book value": ["formula", "$400,000~Price paid", "−", "$300,000~Book equity", "=", "$100,000~Acquisition differential"],
      "Goodwill": ["formula", "$100,000~Differential", "−", "$35,000~Land adjustment", "=", "$65,000~Goodwill"],
      "Consolidating": ["flow", "Combine balances", "Eliminate parent investment against subsidiary equity", "Allocate fair value adjustments and goodwill", "Consolidated totals"],
      "After acquisition": ["branch", "After acquisition", "External transactions~Retain in group totals", "Intercompany transactions~Eliminate on consolidation"],
    }
  },
  "10-1": {
    overview: ["flow", "Identify the asset", "Gather necessary costs", "Assign costs to the right assets", "Capitalize or expense"],
    sections: {
      "The PP&E section": ["branch", "Long-lived operating assets", "Land~Usually no depreciation", "Buildings and equipment~Depreciate over service lives", "Land improvements~Depreciate separately"],
      "Capital expenditures": ["branch", "Will the cost prepare the asset for use?", "Necessary delivery and installation~Add to asset cost", "Employee training~Expense when incurred"],
      "Land vs. improvements": ["branch", "Costs on a site", "Permanent land preparation~Land account", "Parking areas and fences~Land improvements"],
      "Lump-sum purchases": ["formula", "Bundle price", "×", "Asset’s share of total fair value", "=", "Allocated asset cost"],
      "Materiality": ["flow", "Small purchase", "Assess significance to the statements", "Apply a consistent capitalization policy"],
    }
  },
  "10-2": {
    overview: ["flow", "Estimate useful service", "Choose allocation period", "Assign expense over use", "Track remaining book value"],
    sections: {
      "Allocation, not valuation": ["branch", "Depreciation allocates cost over useful life", "Balance sheet~Cost less accumulated depreciation", "Income statement~Expense assigned to this period"],
      "What limits service life": ["branch", "What ends useful service?", "Wear~Physical deterioration", "Better technology~Obsolescence", "Demand outgrows capacity~Inadequacy"],
    }
  },
  "10-3": {
    overview: ["flow", "Cost less salvage", "Depreciable base", "Allocate by expected use", "Accumulated depreciation", "Remaining book value"],
    sections: {
      "Why several methods": ["branch", "Pattern of benefit", "Even use~Straight-line", "Output varies~Units of output", "Higher early benefit~Accelerated depreciation"],
      "Terminology": ["formula", "Original cost", "−", "Estimated salvage value", "=", "Depreciable base"],
      "Reading a building": ["formula", "$1,500,000~Accumulated depreciation", "÷", "$100,000~Annual depreciation", "=", "15 years~Straight-line use"],
    }
  },
  "10-4": {
    overview: ["flow", "Establish cost and useful life", "Select method", "Calculate period expense", "Update carrying amount", "Apply revised estimates going forward"],
    sections: {
      "Build a schedule": ["branch", "Compute the period’s charge", "Straight-line~Base divided by useful life", "Units of output~Cost per unit times actual output", "Double-declining~Twice straight-line rate times opening book value, limited by salvage"],
      "Entries and reporting": ["flow", "Debit Depreciation Expense", "Credit Accumulated Depreciation", "Report lower book value"],
      "Changes in estimates": ["formula", "Current book value less revised salvage", "÷", "Revised years remaining", "=", "New annual straight-line expense"],
    }
  },
  "10-5": {
    overview: ["flow", "One purchase", "Separate financial and tax schedules", "Different deductions by year", "Track timing differences"],
    sections: {
      "Two sets of rules": ["branch", "Why keep two schedules?", "Financial reporting~Reflect how benefits are used", "Tax computation~Apply permitted recovery rules"],
      "MACRS": ["flow", "Identify property class", "Choose applicable recovery period and convention", "Find table percentage", "Multiply by tax basis"],
      "Keeping track": ["flow", "Compare annual deductions", "Track cumulative differences", "Reconcile remaining book and tax bases"],
    }
  },
  "10-6": {
    overview: ["flow", "Identify the right to use an asset", "Classify the lease", "Recognize applicable asset and obligation", "Track future payments"],
    sections: {
      "Substance over form": ["branch", "Lease agreement", "Lessor~Retains legal ownership", "Lessee~Gets use of the asset and promises payment"],
      "Two kinds of leases": ["branch", "Typical longer-term leases", "Finance~Interest plus amortization", "Operating~Generally one lease expense", "Both~Right-of-use asset and lease liability"],
      "Why it matters": ["flow", "Recognize leased resources", "Show required payments as obligations", "Assess leverage and future cash needs"],
    }
  },
  "11-1": {
    overview: ["flow", "Later spending", "Assess future benefits", "Expense upkeep or capitalize improvement", "Revise future depreciation if needed"],
    sections: {
      "Capital or revenue expenditure": ["branch", "What did the work achieve?", "Routine maintenance~Expense now", "Longer life or more capacity~Capitalize qualifying cost"],
      "Restore or improve": ["branch", "Capitalized work in this lesson", "Restoration~Reduce accumulated depreciation", "Betterment~Increase the asset account"],
    }
  },
  "11-2": {
    overview: ["flow", "Update depreciation", "Find book value", "Compare with proceeds", "Remove asset and accumulated depreciation", "Recognize difference"],
    sections: {
      "Disposals": ["formula", "Original cost", "−", "Depreciation through disposal date", "=", "Book value at disposal"],
      "Abandonment": ["branch", "Scrap with no proceeds", "Positive book value~Loss equals remaining book value", "Zero book value~Remove balances without a loss"],
      "Sale": ["formula", "Sale proceeds", "−", "Book value", "=", "Gain if positive, loss if negative"],
    }
  },
  "11-3": {
    overview: ["flow", "Assess commercial substance", "Measure fair value", "Account for cash exchanged", "Recognize gain or loss on old asset"],
    sections: {
      "Exchanges": ["branch", "Exchange with commercial substance", "New asset cost~Fair value surrendered plus cash paid", "Gain or loss~Old asset’s fair value less book value"],
      "Truck for a boat": ["branch", "$250,000 truck book value", "Fair value $150,000~$100,000 loss", "Fair value $350,000~$100,000 gain", "Fair value $100,000 plus $50,000 cash~$150,000 boat and $150,000 loss"],
    }
  },
  "11-4": {
    overview: ["flow", "Warning sign", "Test recoverability", "Measure loss if necessary", "Depreciate revised amount"],
    sections: {
      "What impairment is": ["branch", "U.S. held-for-use asset test", "Undiscounted cash flows cover book value~No impairment under this test", "Cash flows fall short~Write down to fair value"],
      "Test an asset": ["formula", "Book value before write-down", "−", "Fair value after failed test", "=", "Impairment loss"],
    }
  },
  "11-5": {
    overview: ["flow", "Determine depletable cost", "Allocate cost per unit", "Move extracted cost into inventory", "Expense units sold"],
    sections: {
      "Cost and depletion": ["formula", "Resource cost less residual value", "÷", "Estimated recoverable units", "=", "Depletion per unit"],
      "The mine": ["formula", "$10 million~Cost after residual value", "÷", "5 million tons~Estimated ore", "=", "$2 per ton~Depletion"],
      "Extraction equipment": ["branch", "Can equipment be used elsewhere?", "Only at this site~Consider the shorter of equipment and resource lives", "Reusable elsewhere~Consider its full expected service"],
    }
  },
  "11-6": {
    overview: ["flow", "Identify intangible right", "Establish recognized cost", "Assess useful life", "Amortize or test for impairment"],
    sections: {
      "What they are": ["branch", "Intangible asset life", "Finite~Amortize over useful life", "Indefinite~Test for impairment without routine amortization"],
      "Mercury’s patent": ["formula", "$50,000~Patent cost", "÷", "5 years~Useful life", "=", "$10,000~Annual amortization"],
      "Specific intangibles": ["branch", "Source of economic benefit", "Patent or copyright~Protected invention or work", "Trademark or franchise~Brand or operating rights", "Goodwill~Residual value in a business acquisition"],
    }
  },
  "12-1": {
    overview: ["flow", "Identify present obligation", "Determine settlement timing", "Check refinancing criteria", "Report current and long-term portions"],
    sections: {
      "The definition": ["branch", "Normal classification window", "Short operating cycle~Use one year", "Longer operating cycle~Use the operating cycle"],
      "Typical obligations": ["branch", "What must the company deliver?", "Cash to suppliers or employees~Payables and accruals", "Goods or services to customers~Unearned revenue", "Amounts collected for others~Remittance payable"],
      "Refinancing": ["flow", "Short-term debt due soon", "Assess intent to refinance long term", "Check evidence of ability", "Use long-term classification only if criteria are met"],
    }
  },
  "12-2": {
    overview: ["flow", "Borrow principal", "Accrue interest as time passes", "Separate interest from principal", "Settle at maturity"],
    sections: {
      "Oliva’s note": ["formula", "$10,000~Principal", "×", "8%~Annual rate", "×", "½~Year", "=", "$400~Interest"],
      "Across year end": ["branch", "$400 across two years", "October through December~Accrue $200 payable", "January through March~Expense $200 more and settle all $400"],
      "Interest traps": ["branch", "What changes borrowing cost?", "Day count~Changes time fraction", "Compounding~Interest earns interest", "Rule of 78s~More interest assigned early"],
      "Interest up front": ["formula", "$1,000~Interest withheld", "÷", "$9,000~Cash available", "=", "11.11%~Cost for the term"],
    }
  },
  "12-3": {
    overview: ["flow", "Identify possible loss", "Assess likelihood", "Estimate amount", "Accrue or disclose", "Update as facts change"],
    sections: {
      "What they are": ["flow", "Past event", "Uncertain future outcome", "Possible payment", "Evaluate loss contingency"],
      "Record or disclose?": ["branch", "How likely is a loss?", "Probable and estimable~Record liability and expense", "Reasonably possible or probable but unestimable~Disclose as appropriate", "Remote~Generally no accrual or disclosure"],
      "Timing": ["flow", "Event creating the obligation", "Evidence about the loss", "Recognize in the appropriate reporting period"],
      "Warranties": ["flow", "Sales with warranties", "Estimate repair cost", "Record expense and liability", "Charge repairs against liability"],
    }
  },
  "12-4": {
    overview: ["flow", "Determine gross pay", "Subtract employee deductions", "Pay net wages", "Record employer costs", "Remit liabilities"],
    sections: {
      "Employee or contractor": ["branch", "Worker classification", "Employee~Payroll and withholding responsibilities", "Independent contractor~Payment for contracted services"],
      "Gross to net": ["formula", "Gross pay", "−", "Employee taxes withheld", "−", "Other deductions", "=", "Net pay"],
      "The payroll entry": ["branch", "Payroll entry", "Debit~Gross wage expense", "Credit~Withholdings payable", "Credit~Net cash paid or wages payable"],
      "Employer costs": ["formula", "Gross wages", "+", "Employer payroll taxes", "+", "Employer-paid benefits", "=", "Total employer cost"],
      "Reports and controls": ["flow", "Verify time worked", "Authorize payroll", "Pay employees", "Remit withholdings", "Reconcile and report"],
    }
  },
  "12-5": {
    overview: ["flow", "Employee service", "Earned benefits", "Estimate present obligation", "Recognize compensation cost", "Settle later"],
    sections: {
      "Compensated absences": ["flow", "Past service", "Rights vest or accumulate", "Payment probable and reasonably estimable", "Accrue qualifying leave"],
      "Pension plans": ["branch", "What does the employer promise?", "Defined contribution~Specified contributions", "Defined benefit~Benefit based on a formula"],
      "Retiree benefits": ["flow", "Work performed now", "Benefits earned for retirement", "Estimate future costs", "Allocate cost to service periods"],
    }
  },
  "13-1": {
    overview: ["flow", "Future payments", "Discount to present value", "Compute each period’s interest", "Apply remaining payment to principal"],
    sections: {
      "Term notes": ["branch", "Interest-only note", "During the term~Pay interest on outstanding principal", "At maturity~Repay principal and final interest"],
      "Time value of money": ["branch", "Direction through time", "Today to future~Compound at the periodic rate", "Future to today~Discount at the periodic rate", "Series of equal payments~Use annuity factors"],
      "Loan payments": ["formula", "Level payment", "−", "Interest on opening balance", "=", "Principal repaid"],
    }
  },
  "13-2": {
    overview: ["flow", "Issuer sets terms", "Investors lend funds", "Trustee monitors compliance", "Interest and principal are paid"],
    sections: {
      "The indenture": ["branch", "Bond indenture", "Payment terms~Face amount, coupon and maturity", "Investor rights~Security, priority and restrictions"],
      "Match the feature": ["branch", "Who can exercise the right?", "Issuer~Call eligible bonds early", "Investor~Convert eligible bonds to shares", "Trustee~Enforce the indenture"],
      "The trustee": ["flow", "Monitor required payments", "Check agreement compliance", "Act for bondholders if terms are breached"],
    }
  },
  "13-3": {
    overview: ["flow", "Determine promised cash flows", "Discount at market rate", "Record issue price", "Amortize discount or premium", "Repay face value"],
    sections: {
      "Pricing a bond": ["formula", "Present value of coupons", "+", "Present value of principal", "=", "Bond issue price"],
      "Recording the issue": ["branch", "Cash received compared with face", "Below face~Debit discount", "At face~Record cash and bonds payable", "Above face~Credit premium"],
      "Carrying value": ["branch", "Carrying amount heads toward face", "Discount~Amortization increases the liability", "Premium~Amortization decreases the liability"],
      "The shortcoming": ["flow", "Straight-line amortization", "Equal dollar adjustments", "Carrying amount changes", "Implied interest rate varies"],
    }
  },
  "13-4": {
    overview: ["flow", "Opening carrying value", "Apply effective rate", "Compare expense with coupon", "Amortize difference", "Next opening balance"],
    sections: {
      "The method": ["formula", "Opening carrying amount", "×", "Market rate per period at issue", "=", "Interest expense"],
      "Amortization table": ["formula", "Opening carrying amount", "+", "Interest expense", "−", "Cash coupon", "=", "Closing carrying amount"],
      "Compared with straight-line": ["branch", "Which amount stays constant?", "Straight-line~Dollar amortization", "Effective interest~Rate applied to carrying amount"],
      "Entries and balance sheet": ["branch", "Interest expense compared with coupon", "Expense exceeds cash~Credit discount, raise carrying amount", "Expense below cash~Debit premium, lower carrying amount"],
    }
  },
  "13-5": {
    overview: ["flow", "Update accrued interest", "Measure current debt balance", "Apply issue or retirement terms", "Report the resulting gain, loss or expense"],
    sections: {
      "Between interest dates": ["formula", "$6,000~Full coupon", "−", "$2,000~Accrued interest collected", "=", "$4,000~Issuer’s net interest"],
      "Early retirement": ["formula", "Carrying amount retired", "−", "Reacquisition price", "=", "Gain if positive, loss if negative"],
      "Fair value option": ["branch", "Fair value inputs", "Level 1~Unadjusted active-market quote for identical instrument", "Level 2~Observable comparable inputs", "Level 3~Unobservable model inputs"],
    }
  },
  "13-6": {
    overview: ["flow", "Identify debt and commitments", "Measure borrowing and coverage", "Include financing leases", "Evaluate payment pressure"],
    sections: {
      "Debt ratios": ["branch", "What are you measuring?", "Debt to assets~Creditor share of financing", "Debt to equity~Creditors compared with owners", "Times interest earned~EBIT divided by interest expense"],
      "Commitments": ["flow", "Future contractual commitments", "Identify amounts and dates", "Disclose material commitments", "Assess whether a loss must be recorded"],
      "Financing leases": ["flow", "Present value of lease payments", "Recognize right and liability", "Split payment into interest and principal", "Reduce remaining liability"],
    }
  },
  "14-1": {
    overview: ["flow", "Form a separate legal entity", "Issue shares", "Separate company and owner activity", "Assess benefits and costs"],
    sections: {
      "Forming a corporation": ["flow", "File incorporation documents", "Obtain corporate status", "Issue shares", "Owners elect directors"],
      "Advantages": ["branch", "Benefits of corporate form", "Investors~Transferable ownership and limited liability", "Business~Continuity and access to capital"],
      "Disadvantages": ["branch", "Possible costs", "Administration~Formal reporting and regulation", "Taxation~Corporate income and shareholder dividends may both be taxed"],
      "Sort it": ["branch", "How does incorporation affect owners?", "Benefits~Limited liability and transferable shares", "Trade-offs~More administration and possible double taxation"],
    }
  },
  "14-2": {
    overview: ["flow", "Identify share rights", "Record contributed capital", "Declare dividend", "Allocate preferences", "Pay shareholders"],
    sections: {
      "Common vs. preferred": ["branch", "Rights by share class", "Common~Usual voting rights and residual claim", "Preferred~Priority defined in the share terms"],
      "Par value": ["formula", "Cash received on issue", "=", "Par value credited to stock", "+", "Additional paid-in capital"],
      "Dividend dates": ["flow", "Declaration~Record dividend payable", "Record date~Identify eligible owners, no entry", "Payment~Reduce cash and payable"],
      "Preferred dividends": ["flow", "Declared dividend", "Cover cumulative arrears", "Cover current preferred dividend", "Distribute available remainder to common"],
    }
  },
  "14-3": {
    overview: ["flow", "Repurchase own shares", "Record treasury stock at cost", "Reduce outstanding shares and equity", "Record reissue within equity"],
    sections: {
      "Why buy back?": ["branch", "Possible uses for repurchased shares", "Employee plans~Provide shares for compensation", "Capital structure~Reduce shares outstanding", "Future transactions~Hold for later reissue"],
      "The cost method": ["formula", "Shares repurchased", "×", "Price paid per share", "=", "Treasury stock debit and cash credit"],
      "Reissuing shares": ["branch", "Reissue proceeds versus cost", "Above cost~Credit paid-in capital for excess", "Below cost~Use related paid-in capital, then retained earnings if needed"],
    }
  },
  "14-4": {
    overview: ["flow", "Increase shares proportionally", "Ownership fraction stays constant", "Determine split or dividend", "Update per-share and equity records"],
    sections: {
      "Your slice of the pie": ["formula", "Shares owned", "÷", "Total outstanding shares", "=", "Ownership percentage"],
      "Stock splits": ["branch", "Two-for-one split", "Shares outstanding~Double", "Par per share~Halves", "Total equity~Unchanged"],
      "Stock dividends": ["flow", "Stock dividend", "Issue additional shares", "Transfer retained earnings to paid-in capital", "Total equity unchanged"],
      "Compare the effects": ["branch", "Same total equity, different records", "Split~Adjust share count and par per share", "Stock dividend~Reclassify amounts within equity"],
    }
  },
  "14-5": {
    overview: ["flow", "Opening equity", "Add owner contributions and income", "Deduct distributions and buybacks", "Include other equity changes", "Match balance sheet equity"],
    sections: {
      "Why it exists": ["branch", "Equity statement columns", "Contributions~Stock and paid-in capital", "Accumulated profits~Retained earnings", "Repurchases~Treasury stock reduces equity", "Other comprehensive income~Accumulated OCI"],
      "Build the statement": ["formula", "Opening retained earnings", "+", "Net income", "−", "Cash and stock dividends charged to earnings", "=", "Closing retained earnings"],
      "International approach": ["flow", "Permitted asset revaluation", "Identify gain eligible for other comprehensive income", "Accumulate revaluation surplus in equity"],
    }
  },
};
