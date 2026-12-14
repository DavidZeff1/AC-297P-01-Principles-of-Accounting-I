// Transfer practice changes the decision, timing or unknown from the guided case.
(function(L){
"use strict";
const money=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
const task=(scene,...steps)=>({scene,steps});
const ask=(label,value,hint,trap)=>({label,value:Math.round(value*100)/100,hint,trap});
const choose=(label,choices,hint)=>({label,value:choices[0],choices,hint});
L.challenge=function(id,n=1){
 const x=100*n;
 switch(id){
  case "1-1": return task(`A café may close its evening shift. Its landlord wants evidence next year’s rent can be paid.`,
   choose("Which figure helps the café decide?", ["Evening sales less avoidable costs", "Annual rent already committed", "Total company assets"], "Compare the income that disappears with the costs saved by closing."),
   choose("Which evidence helps the landlord?", ["Operating cash flows", "Orders per evening", "Time per coffee"], "Rent requires available cash over time."));
  case "1-2": return task(`A controller is offered a bonus for hiding an unpaid supplier bill of ${money(x+600)} for services already used.`,
   choose("Which balance would be too low?", ["Accounts Payable", "Sales", "Cash"], "The firm owes a supplier even before paying."),
   ask("By how much would profit before tax be overstated?", x+600, "The missing debit to expense leaves profit too high."));
  case "1-3": return task(`A repair shop ends with ${money(x+2500)} of assets and ${money(900)} of debt. The owner contributed ${money(500)} today. There were no other changes.`,
   ask("Closing equity", x+1600, "Find the owners’ residual after paying debt."),
   ask("Equity just before the contribution", x+1100, "Remove the new investment from closing equity."));
  case "1-4": return task(`An owner invests ${money(x+300)} cash. The company buys a computer for ${money(250)} cash, then earns ${money(80)} cash for repairs.`,
   ask("Net increase in cash", x+130, "Combine both receipts and deduct the computer payment."),
   ask("Profit before depreciation", 80, "An owner contribution goes to equity and a computer is an asset.", [x+380, "Only the repair work earned revenue. The owner supplied capital."]));
  case "1-5": return task(`Opening retained earnings were ${money(900)}. Closing retained earnings are ${money(x+1000)}. Dividends were ${money(120)}. Expenses totaled ${money(310)}. No other changes occurred.`,
   ask("Net income", x+220, "Undo the dividend reduction and subtract opening retained earnings."),
   ask("Revenue", x+530, "Add expenses back to net income."));
  case "2-1": return task(`A store issues a ${money(x+50)} credit to a customer who returned goods bought on account. Use periodic inventory.`,
   choose("Which account is debited?", ["Sales Returns and Allowances", "Accounts Receivable", "Sales Revenue"], "A return reduces revenue through a contra account with a debit balance."),
   ask("How much less does the customer owe?", x+50, "Credit the receivable by the amount of the return."));
  case "2-2": return task(`A customer pays ${money(x+120)} cash. Of that, ${money(100)} clears an old invoice and the rest is for future work.`,
   ask("Credit Accounts Receivable", 100, "Clear the old claim only."),
   ask("Credit Unearned Revenue", x+20, "The balance represents work still owed.", [x+120, "Part of this receipt settled an existing invoice."]));
  case "2-3": return task(`The cash ledger ends at ${money(x+950)} after receipts of ${money(700)} and payments of ${money(250)}. A receipt of ${money(60)} is in the journal but missing from these ledger totals.`,
   ask("Opening cash from the uncorrected ledger", x+500, "Undo receipts and add back payments."),
   ask("Corrected closing cash", x+1010, "Post the missing receipt as a debit to Cash."));
  case "2-4": return task(`A ${money(x+400)} credit sale was posted to Sales twice but to Accounts Receivable only once.`,
   choose("Which trial balance column is larger?", ["Credit", "Debit", "Neither"], "Sales is a credit. Only that side was duplicated."),
   ask("Size of the imbalance", x+400, "Keep the first credit and remove the extra posting."));
  case "2-5": return task(`The software imports ${10+n} invoices at ${money(50)} each. Two rows repeat invoices already included.`,
   ask("Valid invoice total", 400+50*n, "Exclude both duplicates before multiplying by unit price."),
   choose("Which control catches a repeat without blocking equal prices?", ["Supplier and invoice number", "Invoice total alone", "Journal balance"], "Different legitimate bills can have the same dollar amount."));
  case "2-6": return task(`A receivable ends with a ${money(x+450)} debit. The opening debit was ${money(350)}. Customers paid ${money(200)}. No returns occurred.`,
   ask("Credit postings to the account", 200, "Collections reduce the receivable."),
   ask("Sales on account", x+300, "Start from ending receivables, restore collections and deduct the opening balance."));
  case "3-1": return task(`A consultant earns ${money(x+800)}, pays current expenses of ${money(330)} and sells a desk carried at ${money(180)} for ${money(220)}.`,
   ask("Gain on the desk", 40, "Compare proceeds with the value still on the books.", [220, "The first $180 recovers the remaining asset."]),
   ask("Net income", x+510, "Include operating profit and the disposal gain."));
  case "3-2": return task(`A fiscal year ends June 30. A ${money(1200+120*n)} one-year maintenance contract starts April 1. Service is even throughout and the customer prepaid.`,
   ask("Revenue through June 30", 300+30*n, "Count April, May and June out of twelve months."),
   ask("Liability at June 30", 900+90*n, "Nine months of service are still owed."));
  case "3-3": return task(`A device and four months of support sell together for ${money(500+50*n)} paid up front. Separate prices are ${money(400)} and ${money(100)}. The device is delivered and one month passes.`,
   ask("Amount allocated to all support", 100+10*n, "Support accounts for one fifth of total stand-alone prices."),
   ask("Total revenue to date", 425+42.5*n, "Include the device plus one quarter of the support allocation.", [500+50*n, "Three months of the service obligation are still outstanding."]));
  case "3-4": return task(`A delivery van costs ${money(10000+1000*n)}, has residual value ${money(1000)} and lasts five years. Use straight-line depreciation.`,
   ask("Cost to allocate", 9000+1000*n, "Set aside the amount expected to be recovered on disposal."),
   ask("Expense for the first six months", 900+100*n, "Divide by five and take half a year."));
  case "3-5": return task(`Before adjustment, Unearned Revenue has a ${money(x+900)} credit. Contract records show ${money(250)} of work remains.`,
   ask("Revenue earned since the last adjustment", x+650, "Subtract what is still owed from what was deferred.", [250, "This is the remaining obligation. Move only the earned portion."]),
   choose("Which account is debited?", ["Unearned Revenue", "Cash", "Service Revenue"], "Reduce the liability. Cash was received earlier."));
  case "3-6": return task(`Accrual revenue is ${money(x+2000)}. Receivables grew by ${money(300)}. Expense was ${money(700)} and unpaid bills fell by ${money(100)}. These are the only timing differences.`,
   ask("Cash collected", x+1700, "Subtract revenue that is still uncollected."),
   ask("Cash-basis profit", x+900, "Paying down old bills makes cash paid $100 higher than current expense."));
  case "4-1": return task(`A worksheet shows ${money(x+1400)} in revenue and ${money(800)} in expenses. Supplies fell from ${money(350)} to ${money(130)} with no purchases. The usage has yet to be recorded.`,
   ask("Adjusted total expenses", 1020, "Add supplies consumed to the expense column."),
   ask("Income carried to the equity statement", x+380, "Deduct adjusted expenses from revenue."));
  case "4-2": return task(`Sales are ${money(1000)}, expenses ${money(x+1100)}, dividends ${money(50)} and opening retained earnings ${money(1400)}.`,
   choose("Which way does the loss close to Retained Earnings?", ["Debit", "Credit", "No entry"], "A net loss reduces equity."),
   ask("Closing retained earnings", 1250-x, "Subtract both the loss and dividends from the opening balance."));
  case "4-3": return task(`Accrued revenue of ${money(x+200)} is reversed January 1. On January 10 the business bills ${money(x+450)} for all work through that date.`,
   ask("January 1 debit to Service Revenue", x+200, "Reverse the credit recorded at year-end."),
   ask("Net January revenue after billing", 250, "Offset the full invoice credit with the opening reversal.", [x+450, "The invoice includes work earned last year."]));
  case "4-4": return task(`A business has cash of ${money(x+150)}, inventory of ${money(400)}, equipment of ${money(900)}, supplier bills of ${money(200)} and a loan of ${money(800)} with ${money(150)} due next month and the rest in three years. Its operating cycle is six months.`,
   ask("Current assets", x+550, "Combine cash and inventory. Equipment provides longer-term use."),
   ask("Current liabilities", 350, "Add the bills and just the portion of principal due soon."));
  case "4-5": return task(`A shop has current assets of ${money(x+800)} and current liabilities of ${money(500)}. It buys ${money(200)} of inventory on short-term credit.`,
   ask("Working capital after the purchase", x+300, "Adding equal amounts to current assets and liabilities preserves their difference."),
   choose("What happens to the current ratio?", ["Falls", "Rises", "Stays the same"], "The original ratio exceeds one. Adding the same amount to both sides brings the ratio closer to one."));
  case "5-1": return task(`A ${money(x+1000)} credit sale has a ${money(100)} return. The customer then takes a 2% discount on the remaining invoice. The goods kept cost ${money(500)}.`,
   ask("Net sales", 882+98*n, "Apply 98% to the invoice after returns.", [880+98*n, "The returned $100 no longer qualifies for a discount."]),
   ask("Gross profit", 382+98*n, "Subtract the cost of merchandise the customer kept."));
  case "5-2": return task(`A buyer uses periodic inventory and the net method. Invoice ${money(x+2000)}, terms 2/10, n/30. Goods invoiced at ${money(200)} go back. The buyer pays on day 20.`,
   ask("Payable after the return, before payment", 1764+98*n, "Both the purchase and return enter at 98% of invoice price.", [1800+x, "The net method initially assumes the discount will be taken."]),
   ask("Debit to Purchase Discounts Lost", 36+2*n, "The missed discount applies only to merchandise kept."),
   ask("Cash paid", 1800+x, "Clear the net payable and add the discount lost."));
  case "5-3": return task(`A customer returns ${n+2} undamaged units for a cash refund. Each sold for ${money(45)} and cost ${money(28)}. Use perpetual inventory.`,
   ask("Cash refunded", 45*(n+2), "The customer receives the original selling price per unit."),
   ask("Debit to Inventory", 28*(n+2), "Restore the units at their original cost.", [45*(n+2), "That is the refund. The inventory ledger tracks cost."]),
   ask("Decrease in gross profit, as a positive amount", 17*(n+2), "The revenue reduction is partially offset by the reversal of cost."));
  case "5-4": return task(`Net sales are ${money(x+2000)}. Gross margin is 40%. Freight-out is ${money(80)} and other operating expenses are ${money(340)}. A land sale produces a ${money(90)} gain.`,
   ask("Cost of goods sold", 1200+60*n, "If 40% remains as gross profit, 60% went to merchandise cost."),
   ask("Operating income", 380+40*n, "Deduct delivery and other operating expenses from gross profit."),
   ask("Income before tax", 470+40*n, "Include the land gain after the operating subtotal."));
  case "5-5": return task(`A cashier receives ${money(x+300)} in cash, records ${money(x+240)} and prepares the bank deposit. The register independently logs every sale.`,
   ask("Unexplained difference", 60, "Compare what customers handed over with the recorded deposit."),
   choose("Who should compare the register log with the bank record?", ["A supervisor with no cash duties", "The cashier", "The person preparing the deposit"], "An independent reviewer can detect a missing deposit even if the cash sheet was altered."));
  case "6-1": return task(`There is ${money(x+800)} in checking, of which ${money(300)} is restricted for construction. One ${money(200)} Treasury bill was acquired with two months remaining. A ${money(400)} bill purchased at issue for six months now has one month left. Both are highly liquid with minimal risk.`,
   ask("Unrestricted checking cash", x+500, "Set aside the construction funds."),
   ask("Total unrestricted cash and equivalents", x+700, "Use maturity at purchase to test both bills.", [x+1100, "The six-month investment did not qualify at purchase."]));
  case "6-2": return task(`A firm starts with ${money(400)}, collects ${money(x+1000)} and pays ${money(x+1200)} before month-end. It must end with ${money(500)} and can borrow in ${money(100)} increments.`,
   ask("Closing cash before financing", 200, "Opening cash plus receipts less payments."),
   ask("Minimum borrowing", 300, "Cover the gap between available cash and the required reserve."));
  case "6-3": return task(`Bank statement ${money(x+3000)}, outstanding checks ${money(400)}, deposit in transit ${money(250)}. The books show ${money(x+2920)} before a ${money(20)} fee and one returned customer check.`,
   ask("Adjusted bank balance", x+2850, "Add deposits on the way and deduct checks still waiting to clear."),
   ask("Amount of the returned check", 50, "Subtract the fee from the books, then find the remaining gap to the adjusted bank figure.", [70, "Part of the gap is already explained by the bank fee."]));
  case "6-4": return task(`A ${money(x+200)} fund holds ${money(70)} cash and valid receipts for ${money(x+130)}. Management raises the fund by ${money(50)} while replenishing it.`,
   ask("Debit to the Petty Cash account", 50, "Only the permanent increase changes the fund account."),
   ask("Total check written", x+180, "Replace what was spent and add the increase."));
  case "6-5": return task(`A trader holds ${n+10} shares bought at ${money(20)} each. Last year-end they were marked to ${money(24)}. Today they sell at ${money(23)} without fees.`,
   ask("Loss this year, as a positive amount", n+10, "Compare sale price to the most recent carrying amount."),
   ask("Gain across the full holding period", 3*(n+10), "Compare the sale price with the original cost."));
  case "7-1": return task(`Customers spend ${money(x+1000)} on cards and ${money(300)} on store credit. The card processor deposits proceeds immediately after a 3% fee.`,
   ask("Trade receivables still due from customers", 300, "Only store credit leaves a customer balance."),
   ask("Cash deposited", 970+97*n, "The processor keeps three cents per card dollar."));
  case "7-2": return task(`A December credit sale of ${money(x+500)} becomes entirely uncollectible in March. Compare direct write-off with a December allowance estimate that predicted this exact loss.`,
   choose("Which method charges December?", ["Allowance", "Direct write-off", "Both"], "The estimate assigns the credit cost to the period of sale."),
   ask("How much extra March expense arises under direct write-off?", x+500, "Direct write-off delays the full charge until a specific account fails."));
  case "7-3": return task(`Receivables are ${money(x+5000)} and the allowance has a ${money(400)} credit. Write off a confirmed ${money(150)} account.`,
   ask("Remaining allowance credit", 250, "The write-off debits the allowance."),
   ask("Net receivables after write-off", x+4600, "Both the gross claim and the allowance decrease by $150.", [x+4450, "Reduce the allowance when you reduce receivables. The estimate already included this loss."]));
  case "7-4": return task(`A customer settles a four-month note for ${money(1040+104*n)} including interest. The principal was ${money(1000+x)}. Use simple interest.`,
   ask("Interest collected", 40+4*n, "Remove the returned principal from the maturity amount."),
   ask("Annual interest rate, as a percent", 12, "Divide interest by principal and multiply by three four-month periods.", [4, "Four percent was earned in four months. Convert to a full year."]));
  case "8-1": return task(`A warehouse count of ${money(x+1300)} excludes goods worth ${money(300)} sent to a consignee and a ${money(400)} purchase in transit FOB destination. Neither shipment has reached its buyer.`,
   choose("Which goods still belong to this business?", ["Goods sent on consignment", "Purchase in transit", "Both shipments"], "The consignee sells for the owner. The destination purchase remains with the seller until delivery."),
   ask("Correct ending inventory", x+1600, "Include the unsold goods at the consignee."));
  case "8-2": return task(`Periodic inventory starts with ${10+n} units at $5. Another 10 cost $8 each. Six units remain after all sales.`,
   ask("Ending inventory under FIFO", 48, "FIFO leaves the six newest units."),
   ask("By how much does LIFO cost of goods sold exceed FIFO cost?", 18, "Compare the cost of the six remaining units. Total cost available is identical under both methods."));
  case "8-3": return task(`Under perpetual LIFO, buy ${10+n} units at $5, sell ${6+n}, then buy six at $9 and sell five.`,
   ask("First sale cost", 5*(6+n), "Only the first layer exists at this sale."),
   ask("Second sale cost", 45, "All five can come from the newest $9 layer."),
   ask("Ending inventory cost", 29, "Four original units and one new unit remain."));
  case "8-4": return task(`Two FIFO items cost ${money(x+120)} and ${money(100)}. Their net realizable values are ${money(x+100)} and ${money(115)}. Compare item-by-item and aggregate tests.`,
   ask("Total write-down item by item", 20, "The gain on the second item is left unrecorded."),
   ask("Write-down if aggregate testing is appropriate", 5, "Compare combined cost with combined NRV. The surplus offsets some of the shortfall."));
  case "8-5": return task(`Goods available at retail ${money(x+2000)}, at cost ${money(1200+60*n)}. Sales at retail ${money(x+1500)}. Assume no markdowns.`,
   ask("Unsold goods at retail", 500, "Remove sales from goods available at selling prices."),
   ask("Estimated ending inventory at cost", 300, "Multiply remaining retail by available cost divided by available retail.", [200, "The margin is 40%. The cost share is 60%."]));
  case "8-6": return task(`Opening inventory was understated by ${money(x+300)} and ending inventory by ${money(100)}. Purchases are correct.`,
   choose("Is current cost of goods sold too high or too low?", ["Too low", "Too high", "Correct"], "Opening inventory adds to cost. Ending inventory is deducted. The larger error is at the start."),
   ask("Overstatement of pretax income", x+200, "The two errors push in opposite directions. Net the amounts."));
  case "9-1": return task(`A bank buys a fixed-maturity bond and has both the intent and ability to hold it to maturity. No fair value option is elected. Its market quote then drops ${money(x+80)} solely because interest rates rise.`,
   choose("Debt classification", ["Held to maturity", "Trading", "Equity method"], "Intent and ability to hold the bond to maturity support amortized cost."),
   ask("Loss in current earnings from the rate change", 0, "An isolated market-rate change does not remeasure held-to-maturity debt."));
  case "9-2": return task(`Trading debt gains ${money(x+300)}. Available-for-sale debt loses ${money(120)} due solely to a temporary market-rate change. The company can and intends to hold for recovery. Ignore taxes.`,
   ask("Increase in net income", x+300, "The trading gain enters earnings. The noncredit loss goes to OCI."),
   ask("Increase in comprehensive income", x+180, "Combine net income with the loss reported in OCI."));
  case "9-3": return task(`An investor buys a bond for ${money(1050+105*n)}. Face amount is ${money(1000+x)}, annual coupon 8%, annual yield 6%. Use effective interest.`,
   ask("First cash coupon", 80+8*n, "Apply the stated rate to face amount."),
   ask("Interest income in year one", 63+6.3*n, "Apply the yield to the investment’s opening carrying amount."),
   ask("Closing carrying amount", 1033+103.3*n, "The coupon exceeds interest earned. Deduct the excess from the investment."));
  case "9-4": return task(`A 30% equity-method stake starts at ${money(x+2500)}. The investee loses ${money(1000)} and distributes ${money(200)} in total dividends. Ignore other changes.`,
   ask("Share of loss, positive amount", 300, "Apply the ownership fraction to the loss."),
   ask("Closing investment", x+2140, "Deduct the share of loss and the investor’s share of the distribution.", [x+2200, "The dividend also reduces the investment."]));
  case "9-5": return task(`A parent reports ${money(x+4000)} of sales, including ${money(500)} to its wholly owned subsidiary. The subsidiary sells everything to outsiders for ${money(750)}. Its entire bill to the parent is unpaid.`,
   ask("Consolidated sales", x+4250, "Count only transactions with customers outside the group."),
   ask("Intercompany receivable shown on the consolidated balance sheet", 0, "Eliminate the parent’s receivable against the subsidiary’s payable."));
  case "10-1": return task(`A firm pays ${money(9000+900*n)} for a site. Land alone is worth ${money(4000)} and the building ${money(6000)}. A new paved parking area costs another ${money(500)}.`,
   ask("Cost assigned to land", 3600+360*n, "Allocate the combined purchase price in proportion to fair values."),
   ask("Total depreciable cost before salvage", 5900+540*n, "Combine the building allocation with the limited-life parking improvement."));
  case "10-2": return task(`A machine cost ${money(5000+x)}. Accumulated depreciation is ${money(1800)}. A buyer offers ${money(4200+x)}. The company keeps using it.`,
   ask("Book value", 3200+x, "Subtract accumulated depreciation from historical cost."),
   ask("Gain recorded on receiving the offer", 0, "The offer does not complete a sale under the cost model."));
  case "10-3": return task(`A press cost ${money(11000+1000*n)} with ${money(1000)} residual value. Its expected output is 10,000 units. It prints 2,500 this year.`,
   ask("Depreciation per unit", 1+0.1*n, "Divide depreciable cost by lifetime output."),
   ask("Expense this year", 2500+250*n, "Multiply the unit rate by actual output."));
  case "10-4": return task(`A machine costing ${money(13000+1200*n)} is ready on October 1. It has ${money(1000)} residual value and a four-year useful life. Use monthly straight-line depreciation.`,
   ask("First calendar year expense", 750+75*n, "Three months of the 48-month life have elapsed.", [3000+300*n, "That covers a full year. Count October through December."]),
   ask("Book value at the end of the next calendar year", 9250+825*n, "Deduct fifteen months of depreciation from cost."));
  case "10-5": return task(`An asset costs ${money(x+5000)}. Year-one tax deductions were ${money(1800)}, book depreciation ${money(1000)}. In year two, tax depreciation is ${money(700)} and book depreciation ${money(1000)}. Assume no other differences.`,
   ask("Remaining tax basis after year two", x+2500, "Remove both tax deductions from cost."),
   ask("How much higher is book value than tax basis?", 500, "Compare cumulative deductions across both years."));
  case "10-6": return task(`A finance lease starts with a liability of ${money(10000+1000*n)}. The annual rate is 5% and the first year-end payment is ${money(3000)}. No other adjustments apply.`,
   ask("First year interest", 500+50*n, "Apply the annual rate to the opening liability."),
   ask("Liability after the payment", 7500+1050*n, "Add interest before subtracting cash paid.", [7000+1000*n, "Part of the payment covers interest."]));
  case "11-1": return task(`A machine upgrade adds capacity for three years and costs ${money(3000+300*n)}. Routine cleaning costs ${money(150)}. The upgrade is ready January 1 and has zero salvage.`,
   ask("Amount capitalized", 3000+300*n, "Separate the improvement from the recurring service."),
   ask("Total first-year expense using straight-line depreciation", 1150+100*n, "Include one year of upgrade depreciation plus cleaning."));
  case "11-2": return task(`An asset cost ${money(8000+x)} and had ${money(5000)} accumulated depreciation on January 1. It is sold June 30 for ${money(2200)}. Annual straight-line depreciation is ${money(1200)}.`,
   ask("Book value on sale date", x+2400, "Record the extra six months before removing the asset."),
   ask("Loss, positive amount", x+200, "Compare updated book value to cash received."));
  case "11-3": return task(`Trade a van carried at ${money(x+5000)} for a machine with reliably measured value ${money(x+6500)}. Also pay ${money(2000)}. The exchange has commercial substance.`,
   ask("Implied value of van surrendered", x+4500, "Deduct cash paid from the value received."),
   ask("Loss, positive amount", 500, "Compare the van’s implied fair value with its carrying amount."));
  case "11-4": return task(`A US held-for-use asset group is carried at ${money(x+5000)}. Its undiscounted cash flows total ${money(x+4900)}, fair value ${money(x+3800)}. It has four years remaining, zero residual and straight-line depreciation.`,
   ask("Impairment loss", 1200, "The cash flow shortfall triggers the test. Measure the write-down to fair value.", [100, "The recovery shortfall triggers recognition. Fair value determines the amount."]),
   ask("Next full year’s depreciation", 950+25*n, "Divide the new basis by remaining useful life."));
  case "11-5": return task(`Depletion costs $3 per ton. A mine extracts ${1000+100*n} tons, sells 800 and starts with no stock. Ignore other production costs.`,
   ask("Depletion cost included in cost of goods sold", 2400, "Only units sold enter expense."),
   ask("Depletion cost held in inventory", 600+300*n, "Multiply unsold tons by cost per ton."));
  case "11-6": return task(`A purchased patent costs ${money(12000+1200*n)}. It has ten legal years remaining but only four years of expected economic benefit. Assume zero residual and straight-line amortization.`,
   ask("Annual amortization", 3000+300*n, "The product will be obsolete before the right expires.", [1200+120*n, "Ten years is the legal limit. Expected use ends after four."]),
   ask("Carrying amount after two years", 6000+600*n, "Two years of the four-year benefit remain."));
  case "12-1": return task(`A ${money(x+5000)} term loan requires four quarterly principal installments of ${money(250)} over the next year. The rest matures in four years. The company also owes ${money(320)} for supplies. Its operating cycle is one year.`,
   ask("Total current liabilities", 1320, "Combine next year’s principal installments and trade bills."),
   ask("Long-term portion of the note", x+4000, "Remove only the principal due within the year."));
  case "12-2": return task(`A bank deducts a 6% annual discount in advance on a six-month note with face value ${money(10000+1000*n)}. No other fees apply.`,
   ask("Interest withheld", 300+30*n, "Multiply the face value by the annual rate for half a year."),
   ask("Cash received", 9700+970*n, "The bank advances face value less interest but still collects the full face amount at maturity."));
  case "12-3": return task(`A loss is probable. The reasonable range is ${money(x+1000)} to ${money(x+1800)}. Counsel considers ${money(x+1500)} the best estimate. Use US GAAP.`,
   ask("Accrual with counsel’s estimate", x+1500, "Use the best estimate if one is available.", [x+1000, "The low end applies only if no amount is a better estimate."]),
   ask("Accrual instead if all amounts are equally likely", x+1000, "With no better amount, accrue the minimum and assess additional disclosure."));
  case "12-4": return task(`An employee takes home ${money(x+1700)}. Deductions are ${money(300)}. Employer taxes and benefits add ${money(260)}.`,
   ask("Gross wages", x+2000, "Add the employee deductions back to take-home pay."),
   ask("Total cost to employer", x+2260, "Add only employer costs to gross wages.", [x+2560, "Gross wages already include the employee deductions."]));
  case "12-5": return task(`A plan matches half of employee contributions up to the first 6% of salary. An employee earns ${money(40000+1000*n)} and contributes 8%.`,
   ask("Employee contribution", 3200+80*n, "Apply the full employee election to salary."),
   ask("Employer contribution", 1200+30*n, "Match half of the first 6% of pay.", [1600+40*n, "Two percentage points of the employee’s contribution are above the match limit."]));
  case "13-1": return task(`An installment loan opens at ${money(10000+1000*n)}. Payments of ${money(3000)} are due at each year-end. Interest is 10% annually.`,
   ask("Principal after payment one", 8000+1100*n, "Accrue one year of interest then subtract the payment."),
   ask("Interest in payment two", 800+110*n, "Apply the same rate to the reduced debt."));
  case "13-2": return task(`A bond permits the issuer to repay early at 102% of face. It also permits the investor to exchange the bond for shares. Face value is ${money(10000+1000*n)}.`,
   choose("Which feature belongs to the investor?", ["Conversion option", "Call option", "Collateral pledge"], "The holder decides whether to exchange debt for stock."),
   ask("Cash for an issuer call, excluding interest", 10200+1020*n, "Treat 102 as a price per $100 of face."));
  case "13-3": return task(`A bond’s coupons have a present value of ${money(x+2400)} and its principal has a present value of ${money(7200)}. Face value is ${money(x+10000)}.`,
   ask("Issue price", x+9600, "Add the two discounted cash flow streams."),
   ask("Discount at issuance", 400, "Compare face value with the amount investors pay."));
  case "13-4": return task(`A discount bond opens at ${money(9000+900*n)} with face ${money(10000+1000*n)}, annual coupon 6% and annual yield 8%. Payments are semiannual.`,
   ask("Interest expense this half-year", 360+36*n, "Apply half of 8% to opening carrying value.", [720+72*n, "That rate covers twelve months. This period covers six."]),
   ask("Discount amortization", 60+6*n, "Subtract the cash coupon based on 3% of face."),
   ask("Carrying amount after payment", 9060+906*n, "The discount shrinks, so carrying amount grows."));
  case "13-5": return task(`A company retires ${money(x+10000)} face value of bonds at 101% immediately after a coupon payment. Unamortized premium is ${money(350)}. No other costs apply.`,
   ask("Carrying amount", x+10350, "Add the unused premium to face amount."),
   ask("Gain on retirement", 250-n, "Subtract the redemption price from the debt removed."));
  case "13-6": return task(`Annual interest is ${money(x+500)}. A lender requires operating earnings before interest and taxes equal to at least four times interest. Actual EBIT is ${money(1800+4*x)}.`,
   ask("Required EBIT", 2000+4*x, "Multiply interest by required coverage."),
   ask("Earnings shortfall", 200, "Compare required earnings with actual EBIT."));
  case "14-1": return task(`A corporation raises ${money(x+5000)} by issuing ordinary voting shares. Two unrelated shareholders then trade existing shares for ${money(500)}.`,
   ask("Cash received by the company from both events", x+5000, "The company receives only the original issue proceeds."),
   choose("Who usually elects the board?", ["Voting shareholders", "Company lenders", "External auditors"], "Voting rights allow owners to choose their representatives."));
  case "14-2": return task(`A company has 100 cumulative preferred shares with ${money(100)} par and a 5% dividend. One year is in arrears. This year it declares ${money(x+1500)} total dividends.`,
   ask("Amount for preferred shareholders", 1000, "Cover both the unpaid year and the current year.", [500, "Cumulative rights preserve last year’s unpaid amount."]),
   ask("Amount available for common shareholders", x+500, "Deduct the total preferred claim from the declaration."));
  case "14-3": return task(`A company reissues ${100+10*n} treasury shares bought at $12 for $9 each. The cost method applies. Paid-in capital from prior treasury transactions holds ${money(200)}.`,
   ask("Cash proceeds", 900+90*n, "Use the reissue price for cash."),
   ask("Debit to Retained Earnings", 100+30*n, "Use the $200 treasury paid-in capital balance against the shortfall before charging retained earnings."));
  case "14-4": return task(`An owner holds ${100+10*n} shares. The company makes a 2-for-1 split, then distributes a 10% stock dividend to all holders.`,
   ask("Shares after both events", 220+22*n, "Double the shares first and apply the dividend to the new count."),
   choose("What happens to the ownership percentage?", ["Stays the same", "Doubles", "Rises by 10%"], "Everyone’s shares grow in the same proportion."));
  case "14-5": return task(`Opening equity is ${money(x+6000)}. Profit is ${money(1200)}, cash dividends ${money(300)}, a stock dividend transfers ${money(400)} within equity and a buyback costs ${money(500)}.`,
   ask("Net increase in retained earnings", 500, "Subtract both dividends from profit. The cost-method buyback goes to Treasury Stock."),
   ask("Closing total equity", x+6400, "Remove the cash dividend and buyback from opening equity plus profit.", [x+6000, "The stock dividend shifts dollars between equity columns. It leaves total equity unchanged."]));
  default: throw new Error("Unknown lesson "+id);
 }
};
})(HUB.learn);
