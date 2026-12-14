/* Lesson 5.5 · The Control Structure */
(function () {
  // Draw each pair separately so the gap is visible even without color.
  function documentRow(name, action, count, detail) {
    var pair = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M4 19v-3a12 12 0 0 1 24 0v3"/><rect x="3" y="16" width="7" height="11" rx="3" fill="currentColor"/><rect x="22" y="16" width="7" height="11" rx="3" fill="currentColor"/></svg>';
    return '<div class="doc-line"><div><strong>' + name + '</strong><small>' + action + '</small></div>' +
      '<div class="doc-pairs" aria-hidden="true">' + pair.repeat(count) + '<i></i>'.repeat(10 - count) + '</div>' +
      '<div><b>' + count + ' pairs</b><small>' + detail + '</small></div></div>';
  }

  HUB.register("5-5", {
    summary: "Follow the money and the records separately. If one person can take cash and erase the sale, add an independent check at the point where the two records should agree.",
    sectionMap: "23461427",
    html: `
<section class="sec" data-toc="The $400 bill">
  <div class="eyebrow kind try">You work in accounts payable</div>
  <h2>Should you pay this $400 bill?</h2>
  <p>Your electronics store buys headphones for <b>$40 a pair</b>. Compare the three documents before you release the money.</p>
  <div class="panel bill-check">
    <div class="doc-list ws-say" data-say="The purchase order shows ten pairs at forty dollars each. The receiving report shows eight pairs arrived in good condition. The supplier billed for ten pairs, or four hundred dollars.">
      ${documentRow("Purchase order", "We ordered", 10, "$40 each")}
      ${documentRow("Receiving report", "We counted", 8, "In good condition")}
      ${documentRow("Invoice", "Supplier billed us for", 10, "$400 total")}
    </div>
    <div data-widget="sorter" data-key="bill"></div>
  </div>
</section>

<section class="sec" data-toc="Why controls matter">
  <div class="eyebrow kind">The big idea</div>
  <h2>Who would notice the two missing pairs?</h2>
  <p>The order and the bill agree. Only the warehouse count tells you two pairs are missing. Comparing all three documents is a <b>three-way match</b>.</p>
  <div class="money-proof ws-say" data-say="The supplier billed four hundred dollars. Eight pairs at forty dollars account for three hundred twenty dollars. The remaining eighty dollars needs investigation.">
    <div><strong>$400</strong>Amount billed</div><span aria-hidden="true">−</span>
    <div><strong>$320</strong>8 pairs × $40</div><span aria-hidden="true">=</span>
    <div><strong>$80</strong>Unexplained</div>
  </div>
  <h3>Four goals of internal control</h3>
  <div class="grid2">
    <div class="tile ws-say"><b>Protect assets</b><p>Keep the $80 in the bank until someone resolves the shortage.</p></div>
    <div class="tile ws-say"><b>Keep records accurate</b><p>Record the eight pairs that arrived. Otherwise the books show two extra pairs.</p></div>
    <div class="tile ws-say"><b>Follow company policy</b><p>Get the required approval even if the supplier wants payment today.</p></div>
    <div class="tile ws-say"><b>Evaluate efficiency</b><p>Track how often deliveries come up short and how long corrections take.</p></div>
  </div>
  <h3>What makes those checks work?</h3>
  <div class="control-flow">
    <div class="ws-say"><b>Control environment</b>Managers follow the rules themselves, hire carefully and train staff to flag shortages.</div>
    <div class="ws-say"><b>Accounting system</b>The system records the order, delivery and bill under the same purchase number.</div>
    <div class="ws-say"><b>Control procedure</b>An employee compares the three records and stops payment when they disagree.</div>
  </div>
</section>

<section class="sec" data-toc="Separate the jobs">
  <div class="eyebrow kind">Separation of duties</div>
  <h2>Who approves, who handles, who records?</h2>
  <p>Imagine the same employee receives ten pairs, takes two home and records only eight. The shelf and the books now agree. A count alone could miss the theft.</p>
  <div class="control-flow roles">
    <div class="ws-say"><b>1 · Authorize</b><strong>Manager</strong>Approves the purchase of ten pairs.</div>
    <div class="ws-say"><b>2 · Take custody</b><strong>Warehouse clerk</strong>Counts and stores the pairs that arrive.</div>
    <div class="ws-say"><b>3 · Record</b><strong>Bookkeeper</strong>Checks the documents and enters the transaction.</div>
  </div>
  <p><b>Separation of duties</b> puts these jobs in different hands. The bookkeeper can ask why the clerk reported eight when the manager approved ten.</p>
  <div class="callout analogy"><div class="label">What can still go wrong?</div><p>If two employees secretly cooperate to hide a theft, that’s <b>collusion</b>. Splitting the jobs reduces risk, but it cannot guarantee honesty.</p></div>
</section>

<section class="sec" data-toc="Name the control">
  <div class="eyebrow kind">Recognize the clue</div>
  <h2>Which safeguard would help?</h2>
  <p>Look at what the rule changes. A key controls who can enter a room. A signature controls who can approve a purchase.</p>
  <div data-widget="steps" data-key="proc"></div>
  <div class="panel">
    <div class="panel-title"><h3>Identify the control</h3></div>
    <div data-widget="sorter" data-key="which"></div>
  </div>
  <div class="callout def"><div class="label">Cost versus benefit</div><p>A $50 lock that prevents $500 in expected losses makes sense. Spending $1,000 for the same benefit would cost more than it saves.</p></div>
</section>

<section class="sec" data-toc="Retail controls">
  <div class="eyebrow kind">From the shelf to the bank</div>
  <h2>How does the store protect a sale?</h2>
  <p>Follow one pair of headphones. Before the sale, the store protects its inventory. After the sale, it protects the cash.</p>
  <div data-widget="steps" data-key="store"></div>
  <div class="panel">
    <div class="panel-title"><h3>Count the drawer</h3></div>
    <div data-widget="sorter" data-key="cash"></div>
  </div>
</section>

<section class="sec" data-toc="Purchasing cycle">
  <div class="eyebrow kind">Buying inventory</div>
  <h2>How does an order become a payment?</h2>
  <p>The person paying the bill may never see the goods. Each step leaves evidence for the next person, on paper or electronically.</p>
  <div data-widget="steps" data-key="buy"></div>
  <div class="panel">
    <div class="panel-title"><h3>Pay or hold?</h3><span class="hint">Assume all other approvals are in place.</span></div>
    <div data-widget="sorter" data-key="match"></div>
  </div>
</section>

<section class="sec" data-toc="Audit the process">
  <div class="eyebrow kind">Independent review</div>
  <h2>Did anyone actually check the bill?</h2>
  <p>An auditor picks a sample of paid invoices and looks for evidence that someone compared each bill with the order and the receiving report before payment.</p>
  <div class="grid2">
    <div class="tile ws-say"><span class="k">The check worked</span><b>The supplier corrected the bill to $320.</b><p>The reviewer documented the shortage and approved payment for eight pairs. Consistent evidence like this may let the auditor test fewer individual transactions.</p></div>
    <div class="tile warn ws-say"><span class="k">The check failed</span><b>The store paid $400 without review.</b><p>The auditor investigates the missing approval and may test more payments to see how often this happens.</p></div>
  </div>
  <p>Even a well-designed procedure only helps if people carry it out. That’s why auditors test what employees actually did.</p>
</section>

<section class="sec" data-toc="Key terms">
  <div class="eyebrow kind">Recall</div>
  <h2>Explain each term in your own words</h2>
  <p>Think of an example from the store, then flip the card to check.</p>
  <div data-widget="cards" data-key="terms"></div>
</section>

<section class="sec" data-toc="Practice check">
  <div class="eyebrow kind check">Practice check</div>
  <h2>Can you spot the risk?</h2>
  <p>Answer 6 of 8 correctly to complete this lesson. Take your time with each explanation.</p>
  <div class="panel"><div data-widget="quiz"></div></div>
</section>

<section class="sec" data-toc="Recap">
  <div class="eyebrow kind">Recap</div>
  <h2>Three questions to ask before paying</h2>
  <div class="control-flow">
    <div class="ws-say"><b>Purchase order</b>What did we agree to buy, and at what price?</div>
    <div class="ws-say"><b>Receiving report</b>What arrived, and in what condition?</div>
    <div class="ws-say"><b>Invoice</b>What does the supplier want us to pay?</div>
  </div>
  <p>If a quantity or price differs, pause and investigate. In the opening case, checking the receiving report caught an <b>$80 discrepancy</b>.</p>
  <p>Keep approval, custody and recording separate. Restrict access, track numbered documents and have someone independent verify the records. Choose controls whose benefits justify their cost.</p>
</section>`,

    data: {
      proc: { numbered: false, items: [
        { t: "Limited access", b: "<p><b>Who can reach the asset?</b> Only supervisors have stockroom keys. This reduces the number of people who can remove inventory.</p>" },
        { t: "Duty authorization", b: "<p><b>Who can say yes?</b> A cashier can enter a return, but a sales manager must approve the refund. The approval gives the cashier permission to act.</p>" },
        { t: "Separation of duties", b: "<p><b>Who does each part?</b> One employee handles cash and another records it. This makes it harder for one person to take cash and change the books to hide it.</p>" },
        { t: "Prenumbering", b: "<p><b>Is a document missing?</b> Checks 104, 105 and 107 are on file. Find out what happened to 106. Even a voided check should be accounted for.</p>" },
        { t: "Independent verification", b: "<p><b>Does the evidence agree?</b> Someone outside the cash-handling process compares the bank statement with the company’s books. This comparison is a bank reconciliation.</p>" },
        { t: "Outside review", b: "<p><b>Who checks the system?</b> An outside CPA tests whether staff follow the procedures and recommends improvements.</p>" }
      ]},
      store: { items: [
        { t: "Display", b: "<p><b>Risk</b> · Someone takes an expensive pair off the shelf.</p><p><b>Control</b> · Keep a display model on the floor. Staff use a claim ticket to retrieve the sale item from locked storage. Cameras help monitor the floor.</p>" },
        { t: "Checkout", b: "<p><b>Risk</b> · Nobody knows who processed a refund.</p><p><b>Control</b> · Each cashier signs in with a personal code or key. Every sale and refund can be traced to an employee. This creates accountability.</p>" },
        { t: "Exit", b: "<p><b>Risk</b> · Unpaid merchandise leaves the store.</p><p><b>Control</b> · Staff compare receipts with purchases. Tags on unpaid items can trigger an alert at the exit.</p>" },
        { t: "Cash count", b: "<p><b>Risk</b> · The cash in the drawer falls short.</p><p><b>Control</b> · A supervisor counts the drawer and compares it with opening cash plus cash sales, less cash refunds and cash removed for deposit.</p>" },
        { t: "Deposit", b: "<p><b>Risk</b> · Cash builds up in the store.</p><p><b>Control</b> · Deposit cash daily and have a separate employee compare the deposit record with the bank statement.</p>" }
      ]},
      buy: { items: [
        { t: "Request", b: "<p>A supervisor checks the budget and approves a request for ten pairs of headphones. This authorizes the buyer to start shopping.</p>" },
        { t: "Choose supplier", b: "<p>A trained buyer compares bids, freight and discounts. Rules on gifts and deals with relatives help keep personal interests out of the decision.</p>" },
        { t: "Order", b: "<p>The buyer sends a <b>purchase order</b> to the supplier for ten pairs at $40 each. This sets the quantity and agreed price.</p>" },
        { t: "Inspect", b: "<p>The warehouse checks the delivery against an open order. The clerk inspects the goods and writes the actual count and condition on the <b>receiving report</b>.</p>" },
        { t: "Match", b: "<p>Accounts payable compares the supplier’s <b>invoice</b> with both records. Check the price against the order and the quantity against the order and the delivery. Resolve differences before paying.</p>" },
        { t: "Approve payment", b: "<p>An independent reviewer checks the documents and approves payment. Schedule it in time to earn any available discount. Mark the invoice paid to prevent a second payment.</p>" }
      ]}
    },

    sorters: {
      bill: {
        categories: [{ id: "pay", label: "Pay $400" }, { id: "hold", label: "Hold the bill" }],
        items: [{ text: "What would you do?", cat: "hold", why: "The bill matches the order, but only eight pairs arrived. The extra two cost 2 × $40 = <b>$80</b>. Ask the supplier to deliver them or correct the bill before paying." }]
      },
      which: {
        categories: [{ id: "acc", label: "Limited access" }, { id: "auth", label: "Authorization" }, { id: "sep", label: "Separation of duties" }, { id: "pre", label: "Prenumbering" }, { id: "ver", label: "Independent check" }],
        items: [
          { text: "A cashier handles the money. A different employee records cash receipts.", cat: "sep", why: "Two people split custody and recording. Neither can change both the cash and the records alone." },
          { text: "Only the sales manager can approve a refund.", cat: "auth", why: "The clue is permission to approve an action. A stockroom key would instead control physical access." },
          { text: "The supervisor compares the drawer count with the expected cash balance.", cat: "ver", why: "The supervisor checks one source of evidence against another." },
          { text: "The office investigates a gap in the sequence of checks.", cat: "pre", why: "Sequential numbers make it possible to identify exactly which document is missing." },
          { text: "Only supervisors have keys to the stockroom.", cat: "acc", why: "The key restricts physical access to inventory." },
          { text: "Someone outside the cash team reconciles the bank account each month.", cat: "ver", why: "A separate reviewer compares the bank’s record with the company’s record." }
        ]
      },
      cash: {
        categories: [{ id: "ok", label: "It balances" }, { id: "short", label: "$10 short" }, { id: "over", label: "$10 over" }],
        items: [{ text: "The drawer started with $50. Cash sales were $240. No one removed cash or issued refunds. You count $280. What did you find?", cat: "short", why: "Expected cash is $50 + $240 = $290. The drawer holds $280, so $10 is missing. Investigate the difference before assuming theft." }]
      },
      match: {
        categories: [{ id: "pay", label: "Pay" }, { id: "hold", label: "Hold" }],
        items: [
          { text: "All ten pairs arrive. The order says $40 each. The invoice says $45 each.", cat: "hold", why: "The count agrees, but the price is $5 too high on each pair. Request a $50 correction." },
          { text: "The last two pairs arrive. Receiving now confirms all ten. The order and invoice both show ten at $40 each.", cat: "pay", why: "Both the delivery and the agreed price now support the $400 bill." },
          { text: "A supplier bills you for 50 desks. The warehouse received them, but there is no authorized purchase order.", cat: "hold", why: "Delivery proves the desks arrived. You still need evidence that someone authorized the purchase." },
          { text: "You ordered 100 chairs at $40. The warehouse reports 90. The supplier bills for 100.", cat: "hold", why: "Ten chairs are unaccounted for. Resolve the $400 difference before paying the invoice." },
          { text: "All 10 printers arrived in good condition. The invoice matches the order and offers 2/10, n/30.", cat: "pay", why: "The documents agree. Schedule payment within ten days to take the 2% discount if possible." }
        ]
      }
    },

    cards: {
      terms: [
        { term: "Internal control", back: "Policies and procedures that protect assets, keep records reliable, support compliance and help evaluate efficiency." },
        { term: "Control environment", back: "The attitudes, policies and management practices that shape how seriously people take controls." },
        { term: "Separation of duties", back: "Different employees authorize transactions, take custody of assets and record transactions." },
        { term: "Collusion", back: "Two or more people secretly working together to bypass controls." },
        { term: "Purchase order", back: "The buyer’s order specifying the goods, quantities and agreed prices." },
        { term: "Receiving report", back: "The receiving department’s record of what arrived, how much arrived and in what condition." },
        { term: "Supplier invoice", back: "The seller’s request for payment for the goods or services billed." },
        { term: "Document matching", back: "Comparing an invoice with the purchase order and the receiving report before authorizing payment." },
        { term: "Independent verification", back: "A separate person checks a transaction or balance against supporting evidence." },
        { term: "Prenumbered documents", back: "Forms assigned consecutive numbers in advance so missing documents can be identified." }
      ]
    },

    quiz: [
      { q: "A manager skips required approvals whenever the store is busy. Which part of internal control does this weaken most directly?",
        options: ["The receiving report", "The control environment", "The inventory count", "The payment terms"], answer: 1,
        why: "Employees learn what matters by watching management. Ignoring a rule signals that staff can ignore it too.",
        hints: { 0: "A receiving report describes a delivery. The manager’s example shapes the control environment.", 2: "Counting stock checks quantities. Here the risk comes from the example managers set for staff.", 3: "Payment terms set due dates and discounts. Skipping approvals changes how seriously employees take the rules." } },
      { q: "A cashier holds the cash and can also edit the cash receipts ledger. Which change best addresses that risk?",
        options: ["Lock the store overnight", "Number every receipt", "Deposit the money weekly", "Assign recording to a separate bookkeeper"], answer: 3,
        why: "Separate custody from recording so the cashier cannot take cash and change the books to hide the shortage.",
        hints: { 0: "A lock limits entry after hours. The cashier still controls both cash and records during the day. Split those jobs.", 1: "Numbers help find missing receipts. They still leave the cashier free to change the ledger. Separate the two duties.", 2: "Deposit timing affects how much cash is on hand. It leaves one person in control of both the money and the books." } },
      { q: "Checks 701, 702 and 704 are on file. Why investigate 703?",
        options: ["Every check number should be accounted for, even if voided", "A missing number proves theft", "The bank owes you $703", "Checks must be paid in order"], answer: 0,
        why: "Prenumbering flags a gap. The check could be voided, misplaced or misused. The gap alone does not tell you which." },
      { q: "A clerk compares a supplier’s bill with the purchase order. Which document is still needed to confirm the quantity delivered?",
        options: ["Bank statement", "Purchase request", "Receiving report", "Supplier price list"], answer: 2,
        why: "The receiving report records the physical count. An order shows what you requested and an invoice shows what the supplier charged." },
      { q: "You ordered 12 keyboards at $25 each. Ten arrived. The supplier bills $300. How much of the bill is unsupported by this delivery?",
        options: ["$250", "$50", "$300", "$25"], answer: 1,
        why: "Two keyboards are missing. At $25 each, 2 × $25 = $50 needs investigation.",
        hints: { 0: "You calculated the value that arrived. Subtract that $250 from the $300 bill to find the unsupported $50.", 2: "Hold the full bill for review, but ten keyboards support $250 of it. The difference is $50.", 3: "That is the price of one keyboard. Two are missing, so multiply $25 by two." } },
      { q: "A supervisor compares the register total with the cash in the drawer. Which control is the comparison itself?",
        options: ["Independent verification", "Limited access", "Duty authorization", "Prenumbering"], answer: 0,
        why: "The supervisor checks a recorded figure against the actual cash. A key restricts access and an approval grants permission." },
      { q: "Which result shows that a business is using internal control to evaluate efficiency?",
        options: ["A larger advertising budget", "Higher list prices", "A new product line", "A report tracking how long invoice corrections take"], answer: 3,
        why: "Measuring delays helps managers identify wasted time. Other goals include protecting assets, keeping accurate records and following policy." },
      { q: "Why might an auditor inspect fewer individual payments after testing a company’s controls?",
        options: ["Written policies prevent all fraud", "The company always earns a profit", "Tests show that employees consistently check supporting documents", "The company uses electronic invoices"], answer: 2,
        why: "Evidence that a control works can reduce the need for detailed testing. Written policies or electronic records alone cannot show that anyone performed the check." }
    ]
  });
})();
