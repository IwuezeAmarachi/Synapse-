/* ══════════════════════════════════════════════════════════
   Synapse blog — post content store
   Each entry: slug → { title, cat, catLabel, excerpt, cover,
   author, avatar, date, body (HTML) }
   post.html renders from this; blog.html links into it.
   ══════════════════════════════════════════════════════════ */

window.POSTS = {
  "cash-buffer": {
    title: "How to build a cash buffer without freezing growth",
    cat: "guides",
    catLabel: "Guides",
    excerpt: "A practical framework for deciding how many months of runway to hold — and where to keep it so it still earns.",
    cover: "assets/blog-jar.jpg",
    author: "Maya Chen",
    avatar: "assets/avatar-maya.jpg",
    date: "14 July, 2026",
    body: `
      <p>Every finance conversation eventually lands on the same question: how much cash should we keep on hand? Hold too little and one slow quarter becomes an emergency. Hold too much and money that could fund growth sits still, losing value to inflation.</p>
      <h2>Start with your real burn, not your average</h2>
      <p>Most teams calculate runway from an average of the last six months. Averages hide spikes. Instead, take your three heaviest months of the past year and treat that as your true monthly burn. A buffer that survives your worst months is a buffer you can actually trust.</p>
      <h2>The 3&ndash;6&ndash;12 rule</h2>
      <p>We see healthy companies converge on three tiers: <strong>three months</strong> of worst-case burn in an instant-access account, <strong>six months</strong> in short-term deposits that unlock within days, and anything beyond <strong>twelve months</strong> deliberately deployed — into growth, debt paydown, or distributions. The point isn&rsquo;t the exact numbers; it&rsquo;s that every tier has a job.</p>
      <h2>Make the buffer earn its keep</h2>
      <p>A buffer doesn&rsquo;t have to be idle. Keeping tiers two and three in interest-bearing accounts typically recovers 3&ndash;5% a year — enough to cover your software stack. In Synapse, savings rules can sweep anything above your target balance into an earning account automatically, so the discipline runs itself.</p>
      <p>Review the target quarterly, after every new hire, and before any big contract. A cash buffer is not a number you set once — it&rsquo;s a policy you keep.</p>
    `
  },
  "multi-currency-accounts": {
    title: "Multi-currency accounts, explained in plain English",
    cat: "basics",
    catLabel: "Money basics",
    excerpt: "What actually happens when you hold, convert and spend in ten currencies — the fees, the timing and the traps to avoid.",
    cover: "assets/blog-cards.jpg",
    author: "David Okafor",
    avatar: "assets/avatar-david.jpg",
    date: "30 June, 2026",
    body: `
      <p>A multi-currency account is simpler than it sounds: one account, several balances, each held in its own currency. You receive dollars as dollars, euros as euros, and nothing converts until you decide it should.</p>
      <h2>Why conversion timing matters</h2>
      <p>The silent cost in international business isn&rsquo;t the transfer fee — it&rsquo;s forced conversion. If every incoming payment converts to your home currency automatically, you pay the spread twice: once when money arrives, and again when you pay a supplier abroad. Holding balances in the currencies you actually spend eliminates the round trip.</p>
      <h2>The fees that actually matter</h2>
      <p>Compare providers on three numbers: the <strong>FX margin</strong> over the mid-market rate (this is where most of the cost hides), the <strong>receiving fee</strong> per incoming payment, and the <strong>local payout fee</strong>. A shiny &ldquo;zero transfer fees&rdquo; banner usually means the margin is doing the work.</p>
      <h2>Traps to avoid</h2>
      <p>Watch for weekend markups — some providers widen their FX margin when markets close. Check whether &ldquo;local account details&rdquo; are truly local (a real IBAN or sort code) or just a routing alias. And never let a subscription auto-renew in a currency you don&rsquo;t hold; that&rsquo;s a conversion you didn&rsquo;t choose.</p>
      <p>Held well, ten currencies feel like one account. Held carelessly, one currency can cost like ten.</p>
    `
  },
  "smarter-scheduled-payments": {
    title: "Scheduled payments just got smarter",
    cat: "product",
    catLabel: "Product updates",
    excerpt: "Our scheduling engine now retries failed transfers automatically and warns you before a bill would overdraw an account.",
    cover: "assets/blog-app.jpg",
    author: "Sofia Almeida",
    avatar: "assets/avatar-sofia.jpg",
    date: "22 June, 2026",
    body: `
      <p>Scheduled payments should be the most boring feature in your finance stack — set it, forget it, never think about it again. This release gets us much closer to properly boring.</p>
      <h2>Automatic retries</h2>
      <p>When a scheduled transfer fails — a banking rail hiccup, a temporary hold, a timeout — Synapse now retries it automatically with exponential backoff, up to three times over six hours. You&rsquo;ll only hear about it if all three attempts fail, and the notification tells you exactly why.</p>
      <h2>Overdraft warnings, before they happen</h2>
      <p>The engine now looks 72 hours ahead. If an upcoming bill would push an account below zero — or below a minimum balance you&rsquo;ve set — you get a warning while there&rsquo;s still time to move money. The alert includes a one-tap top-up from your linked account.</p>
      <h2>Smarter schedules</h2>
      <p>You can now anchor payments to &ldquo;last business day of the month&rdquo; or &ldquo;first Monday&rdquo;, not just fixed dates. Rent, payroll and supplier runs stop drifting around weekends and holidays.</p>
      <p>Everything above is live today on all plans — no settings to flip. Your existing schedules picked up the new behaviour the moment we shipped.</p>
    `
  },
  "spending-leaks": {
    title: "The five spending leaks every small team has",
    cat: "guides",
    catLabel: "Guides",
    excerpt: "From forgotten seats to duplicate tools — how to find the quiet costs draining your budget each month.",
    cover: "assets/blog-charts.jpg",
    author: "Liam Carter",
    avatar: "assets/avatar-liam.jpg",
    date: "9 June, 2026",
    body: `
      <p>Big overspends get caught in review meetings. The dangerous ones are small, recurring and invisible — each too minor to question, together often 10&ndash;15% of a team&rsquo;s monthly spend. Here are the five we see most.</p>
      <h2>1. Seats nobody sits in</h2>
      <p>Licences for people who left, changed roles, or tried a tool once. Audit any subscription with per-seat pricing quarterly; most teams find 20% of seats are unused.</p>
      <h2>2. Duplicate tools</h2>
      <p>Two project trackers, three whiteboards, four AI assistants. Duplication creeps in through team-level sign-ups. One card per team with category insights makes overlap visible fast.</p>
      <h2>3. Annual plans on monthly prices</h2>
      <p>Anything you&rsquo;ve paid monthly for a year running deserves the annual rate — the discount is usually 15&ndash;20%. The reverse leak also exists: annual plans auto-renewing for tools you dropped in February.</p>
      <h2>4. Currency round trips</h2>
      <p>Paying a EUR invoice from a USD card converts twice. If a vendor bills you in a currency regularly, hold a balance in it.</p>
      <h2>5. The &ldquo;small enough&rdquo; tier creep</h2>
      <p>Usage-based tools that quietly climbed a tier while nobody watched. Set a spending limit per vendor card — a hard cap turns silent creep into a conversation.</p>
      <p>None of these need heroics. They need visibility, a monthly fifteen-minute review, and card-level controls doing the enforcement for you.</p>
    `
  },
  "reconciliation-engine": {
    title: "How we reconcile a million transactions a day",
    cat: "engineering",
    catLabel: "Engineering",
    excerpt: "A look inside the pipeline that matches, flags and settles payments in near real time — without waking anyone up.",
    cover: "assets/blog-terminal.jpg",
    author: "David Okafor",
    avatar: "assets/avatar-david.jpg",
    date: "27 May, 2026",
    body: `
      <p>Reconciliation is the unglamorous heart of a payments product: proving that every transaction our users see matches what actually moved between banks. At our scale that&rsquo;s roughly a million events a day, and the tolerance for silent errors is zero.</p>
      <h2>Three streams, one truth</h2>
      <p>Every payment produces at least three records: our ledger entry, the processor&rsquo;s event, and the bank statement line. The pipeline treats the ledger as the claim and the other two as evidence. A transaction is only &ldquo;settled&rdquo; when all three agree on amount, currency and direction.</p>
      <h2>Matching is mostly boring — by design</h2>
      <p>Ninety-seven percent of events match automatically on reference IDs within seconds. The interesting engineering is in the remainder: partial captures, refunds that arrive before their charge, batched settlements that need unbundling. For those we run a scoring matcher over amount, time-window and counterparty, and anything below a confidence threshold goes to a review queue instead of guessing.</p>
      <h2>Failing loudly, recovering quietly</h2>
      <p>Unmatched items page nobody at 3 a.m. — they age through escalating states: retry, re-fetch statements, then surface in the morning review with full context attached. Genuine anomalies (a duplicate, an amount mismatch) freeze the affected entry immediately while everything else keeps flowing.</p>
      <p>The result is a system where &ldquo;did the money really move?&rdquo; is a question our dashboard answers in real time — and our on-call engineers almost never hear at night.</p>
    `
  },
  "virtual-vs-physical-cards": {
    title: "Virtual cards vs physical cards: when to use which",
    cat: "basics",
    catLabel: "Money basics",
    excerpt: "Simple rules for choosing the right card for subscriptions, travel and day-to-day team spending.",
    cover: "assets/blog-runway.jpg",
    author: "Maya Chen",
    avatar: "assets/avatar-maya.jpg",
    date: "12 May, 2026",
    body: `
      <p>Every Synapse account can issue both virtual and physical cards, and the best setups use them for different jobs. The short version: virtual for anything online and recurring, physical for the real world.</p>
      <h2>Virtual cards: one per vendor</h2>
      <p>A virtual card exists the moment you create it, and you can create as many as you need. The power move is one card per subscription or vendor: if a service is compromised or won&rsquo;t take no for an answer at cancellation time, you kill that card and nothing else is touched. Pair each with a monthly limit and price creep gets stopped at the network level.</p>
      <h2>Physical cards: the ones you hand over</h2>
      <p>Restaurants, travel, hardware stores, anywhere with a terminal. Give each team member one physical card with a sensible weekly limit rather than sharing a single company card — shared cards are how receipts become archaeology.</p>
      <h2>A setup that works</h2>
      <p>Most teams land on: one physical card per person, one virtual card per recurring vendor, and a single &ldquo;experiments&rdquo; virtual card with a tight cap for trying new tools. Every card carries its own limit, so the budget enforces itself instead of relying on memory.</p>
    `
  },
  "spending-limits": {
    title: "Introducing spending limits for every card",
    cat: "product",
    catLabel: "Product updates",
    excerpt: "Set weekly or monthly caps per card, per person or per team — live now on all paid plans.",
    cover: "assets/blog-growth.jpg",
    author: "Sofia Almeida",
    avatar: "assets/avatar-sofia.jpg",
    date: "28 April, 2026",
    body: `
      <p>Budgets are promises; limits are guarantees. Starting today, every card in Synapse — virtual or physical — can carry its own spending limit, enforced at authorisation time on all paid plans.</p>
      <h2>How it works</h2>
      <p>Open any card and set a cap: per transaction, per week, or per month. When a charge would cross the cap, it&rsquo;s declined at the terminal and the cardholder gets an instant notification explaining why — no surprise statements three weeks later.</p>
      <h2>Limits that follow your structure</h2>
      <p>Caps can attach to a card, a person, or a whole team. Set a $1,500 weekly limit on the marketing team and every card under it shares the pool; give a contractor a one-off card capped at exactly the project fee. Team owners can raise a limit for 24 hours with one tap when something legitimate needs through.</p>
      <h2>What&rsquo;s next</h2>
      <p>Category-level limits (cap travel separately from software) and auto-expiring cards are in beta now. If you want early access, flip on Labs in your workspace settings.</p>
      <p>Spending limits are live for Business and Global plans today — you&rsquo;ll find them on every card&rsquo;s detail view.</p>
    `
  }
};
