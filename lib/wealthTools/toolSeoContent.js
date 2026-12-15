/**
 * Server-safe SEO / LLM-facing copy for Wealth Tools.
 * Kept free of React so it can render in RSC HTML without JavaScript.
 */

export const WEALTH_TOOL_SEO = [
  {
    id: "sip",
    title: "SIP Calculator",
    short: "Future value of monthly SIPs",
    whatItDoes:
      "Estimates how a systematic monthly investment (SIP) may grow over a chosen tenure at an assumed annualised return. It shows invested amount, estimated gains, and an illustrative future value.",
    whoFor:
      "Salaried investors, first-time mutual fund investors, and anyone comparing SIP amounts or tenures before a portfolio review.",
    inputs: [
      { name: "Monthly SIP amount", detail: "How much you plan to invest each month (₹)." },
      { name: "Assumed annual return", detail: "A planning return rate — not a promise of future performance." },
      { name: "Investment tenure", detail: "How many years you expect to keep investing." },
    ],
    example: {
      setup:
        "₹10,000 monthly SIP for 15 years at an assumed 12% annualised return.",
      result:
        "Illustrative future value is about ₹50.5 lakh, with roughly ₹18 lakh invested and the rest as estimated gains. Change the return assumption to see sensitivity.",
    },
    faqs: [
      {
        question: "Is the SIP calculator result guaranteed?",
        answer:
          "No. Results depend on the return assumption you enter. Markets can deliver higher or lower outcomes. Treat the number as a planning range only.",
      },
      {
        question: "Does a higher assumed return always mean I should invest more aggressively?",
        answer:
          "No. Assumed return is an input for illustration. Suitability depends on goals, horizon, and risk capacity — not on the highest number the calculator can show.",
      },
      {
        question: "Can NRIs use this SIP calculator?",
        answer:
          "Yes, as an educational tool. Product eligibility, tax, and repatriation rules need separate review.",
      },
    ],
  },
  {
    id: "lumpsum",
    title: "Lumpsum Future Value Calculator",
    short: "Growth of a one-time investment",
    whatItDoes:
      "Projects how a one-time investment may grow at an assumed compound annual return. Useful for comparing lumpsum versus SIP paths.",
    whoFor:
      "Investors with a bonus, maturity proceeds, or idle cash who want a directional future-value estimate.",
    inputs: [
      { name: "Lumpsum amount", detail: "The one-time principal you invest (₹)." },
      { name: "Assumed annual return", detail: "Compound annual growth rate used for illustration." },
      { name: "Investment tenure", detail: "Years the amount may remain invested." },
    ],
    example: {
      setup: "₹5,00,000 invested for 10 years at an assumed 10% annual return.",
      result:
        "Illustrative future value is about ₹12.97 lakh. Gains and principal are shown separately so you can stress-test lower returns.",
    },
    faqs: [
      {
        question: "Should I prefer lumpsum or SIP?",
        answer:
          "It depends on cash-flow timing, market levels, and behaviour. This tool only shows growth maths — not which path is suitable for you.",
      },
      {
        question: "Does the calculator include taxes or exit loads?",
        answer:
          "No. Figures are pre-tax illustrative estimates. Tax and product costs can change net outcomes.",
      },
      {
        question: "What return should I assume?",
        answer:
          "Use a conservative planning rate. Past category averages are not guarantees of future results.",
      },
    ],
  },
  {
    id: "retirement",
    title: "Retirement Corpus Calculator",
    short: "Corpus needed for retirement spend",
    whatItDoes:
      "Estimates a working retirement corpus by growing today’s monthly spend with inflation, then applying a sustainable withdrawal-rate assumption, and comparing it with your existing corpus.",
    whoFor:
      "Professionals planning conventional retirement (often ages 50–65) who need a corpus target and gap estimate.",
    inputs: [
      { name: "Current age & retirement age", detail: "Defines years left to accumulate." },
      { name: "Monthly expense today", detail: "Today’s lifestyle spend to inflate forward (₹)." },
      { name: "Inflation & withdrawal rate", detail: "Planning assumptions for cost growth and drawdown." },
      { name: "Existing retirement corpus", detail: "What you already have earmarked (₹)." },
    ],
    example: {
      setup:
        "Age 35, retire at 60, ₹50,000 monthly spend today, 6% inflation, 4% withdrawal rate, ₹20 lakh existing corpus.",
      result:
        "Illustrative suggested corpus and gap help frame how much more you may need to accumulate before retirement.",
    },
    faqs: [
      {
        question: "Is a 4% withdrawal rate safe in India?",
        answer:
          "It is a common planning shorthand, not a guarantee. Sequence-of-returns risk, longevity, and healthcare costs can require a lower rate or a flexible plan.",
      },
      {
        question: "Does this include pension or rental income?",
        answer:
          "Only through the existing corpus and expense inputs you enter. Explicit pension streams need a separate review.",
      },
      {
        question: "Can I use this for early retirement?",
        answer:
          "Yes for a directional target. For FIRE-style early retirement, also try the dedicated FIRE calculator on this site.",
      },
    ],
  },
  {
    id: "fire",
    title: "FIRE Calculator",
    short: "Financial independence & early retirement",
    whatItDoes:
      "Estimates a financial-independence corpus from today’s expenses, savings, and monthly investments. It shows a core FIRE target, projected wealth at retirement, shortfall or surplus, extra SIP needed, Coast FIRE, and a higher planning benchmark.",
    whoFor:
      "Investors exploring Financial Independence, Retire Early (FIRE), or anyone stress-testing an earlier exit from full-time work.",
    inputs: [
      { name: "Ages", detail: "Current age, target retirement age, and plan-until age." },
      { name: "Expenses & savings", detail: "Monthly household spend, retirement savings, and current SIP (₹)." },
      { name: "Retirement income", detail: "Pension, rent, or other dependable income from retirement onward." },
      { name: "Returns, inflation, lifestyle", detail: "Pre- and post-retirement return assumptions, inflation, and lifestyle vs today’s budget." },
    ],
    example: {
      setup:
        "Age 35, retire at 50, plan until 90, ₹50,000 monthly expenses, ₹20 lakh savings, ₹25,000 monthly SIP, comfortable lifestyle, 10% pre-retirement and 7% post-retirement returns, 6% inflation.",
      result:
        "You get an illustrative core FIRE target, projected wealth, funding ratio, and any extra monthly investment the model suggests — all educational estimates, not forecasts.",
    },
    faqs: [
      {
        question: "What does FIRE mean?",
        answer:
          "FIRE stands for Financial Independence, Retire Early. The same model also works for conventional retirement ages.",
      },
      {
        question: "What is Coast FIRE in this calculator?",
        answer:
          "Coast FIRE is an estimate of how much you would need saved today so that, without further contributions, growth alone might reach your core target by retirement — under the assumptions you enter.",
      },
      {
        question: "Are FIRE numbers guaranteed?",
        answer:
          "No. Markets, inflation, healthcare, and longevity can change outcomes. Use results as a planning range, then review holdings and risk with a research-led portfolio review.",
      },
      {
        question: "Does this replace retirement planning advice?",
        answer:
          "No. Calculators are educational utilities. Suitability-based next steps come through a portfolio review under SEBI Registered Research Analyst processes.",
      },
    ],
  },
  {
    id: "education",
    title: "Child Education Calculator",
    short: "Inflation-aware education goal",
    whatItDoes:
      "Grows today’s education cost with education inflation, grows existing savings at an assumed return, then estimates a monthly SIP that may close the shortfall.",
    whoFor:
      "Parents and guardians planning school, college, or overseas education goals.",
    inputs: [
      { name: "Current education cost", detail: "Today’s estimated cost of the goal (₹)." },
      { name: "Years until education starts", detail: "Time left before fees begin." },
      { name: "Education inflation", detail: "Assumed annual rise in education costs." },
      { name: "Existing savings & assumed return", detail: "What you already set aside and expected growth." },
    ],
    example: {
      setup:
        "₹15 lakh current cost, 12 years to start, 8% education inflation, ₹3 lakh existing savings at 10% assumed return.",
      result:
        "Illustrative future cost, future value of savings, shortfall, and an indicative monthly SIP to close the gap.",
    },
    faqs: [
      {
        question: "Should education inflation match general CPI?",
        answer:
          "Often education costs rise faster than headline CPI. Use a rate that matches the type of education you are planning for.",
      },
      {
        question: "Does the SIP figure pick a mutual fund?",
        answer:
          "No. It is only a savings-rate estimate. Product choice and risk need a separate suitability discussion.",
      },
      {
        question: "Can I model multiple children?",
        answer:
          "Run the calculator once per goal, or sum costs carefully. Overlapping timelines need a combined cash-flow review.",
      },
    ],
  },
  {
    id: "insurance",
    title: "Insurance Need Calculator",
    short: "Directional life-cover estimate",
    whatItDoes:
      "Builds a directional life-cover estimate using income replacement years, liabilities, existing cover, and liquid assets available to the family.",
    whoFor:
      "Earners with dependents who want a starting cover number before an insurance planning review.",
    inputs: [
      { name: "Annual income", detail: "Income to replace for dependents (₹)." },
      { name: "Income replacement years", detail: "How many years of income support you want to plan for." },
      { name: "Liabilities, existing cover, liquid assets", detail: "Debts to clear, cover already in force, and liquid assets family could use." },
    ],
    example: {
      setup:
        "₹12 lakh annual income, 15 replacement years, ₹20 lakh liabilities, ₹50 lakh existing cover, ₹10 lakh liquid assets.",
      result:
        "Illustrative income need, gross need, and suggested additional cover — a starting point, not a product recommendation.",
    },
    faqs: [
      {
        question: "Is this a product recommendation?",
        answer:
          "No. It does not assess medical underwriting, claim eligibility, or product suitability.",
      },
      {
        question: "Should I buy the exact cover the calculator shows?",
        answer:
          "Use it as a directional range. Actual cover depends on dependents, goals, existing benefits, and underwriting.",
      },
      {
        question: "Does PrimeIdea guarantee claims?",
        answer:
          "No. Insurance is subject to policy terms. Investors should read documents carefully.",
      },
    ],
  },
  {
    id: "allocation",
    title: "Asset Allocation Checker",
    short: "Risk-aligned mix starting point",
    whatItDoes:
      "Compares your current equity–debt–cash mix with a simple age- and risk-based starting point, and shows gaps versus the suggestion.",
    whoFor:
      "Investors who want a quick allocation sense-check before a full portfolio review.",
    inputs: [
      { name: "Age", detail: "Used in a simple glide-path style starting point." },
      { name: "Risk profile", detail: "Conservative, moderate, or aggressive starting label." },
      { name: "Current equity / debt / cash %", detail: "Your present mix to compare." },
    ],
    example: {
      setup: "Age 40, moderate risk, current mix 60% equity / 30% debt / 10% cash.",
      result:
        "Suggested mix and equity/debt/cash gaps help you see whether a deeper rebalancing discussion is needed.",
    },
    faqs: [
      {
        question: "Is the suggested mix personalised advice?",
        answer:
          "No. Real allocation needs risk capacity, goals, tax, and existing holdings — use a portfolio review for that.",
      },
      {
        question: "What if my percentages do not add to 100%?",
        answer:
          "The model normalises the mix for comparison. Enter figures that reflect how you think about your liquid portfolio.",
      },
      {
        question: "Does this include real estate or ESOPs?",
        answer:
          "Typically focus on financial assets first. Illiquid holdings need a separate net-worth conversation.",
      },
    ],
  },
  {
    id: "emergency",
    title: "Emergency Fund Calculator",
    short: "Cash buffer from monthly spend",
    whatItDoes:
      "Estimates a practical cash buffer from essential monthly expenses and the number of months you want covered.",
    whoFor:
      "Households building or reviewing an emergency reserve separate from long-term equity risk.",
    inputs: [
      { name: "Essential monthly expenses", detail: "Must-pay monthly costs (₹)." },
      { name: "Months of cover", detail: "Often 3–12 months depending on income stability." },
    ],
    example: {
      setup: "₹40,000 essential monthly expenses × 6 months of cover.",
      result: "Target emergency fund of ₹2,40,000 — keep it liquid and separate from long-term investments.",
    },
    faqs: [
      {
        question: "Where should I keep an emergency fund?",
        answer:
          "In liquid, low-volatility options you can access quickly. Exact products depend on your banking and cash-flow setup.",
      },
      {
        question: "Is six months enough?",
        answer:
          "Many households target 3–12 months. Dual-income stability, job risk, and dependents all matter.",
      },
      {
        question: "Should equity SIPs fund emergencies?",
        answer:
          "Emergency money is usually kept outside long-term market risk so a downturn does not force a sale.",
      },
    ],
  },
  {
    id: "swp",
    title: "SWP Calculator",
    short: "Systematic withdrawal sustainability",
    whatItDoes:
      "Models systematic monthly withdrawals from a corpus under an assumed return, showing ending corpus, total withdrawn, and approximate months until depletion.",
    whoFor:
      "Retirees and NRIs exploring systematic withdrawal plans (SWP) as a cash-flow planning lens.",
    inputs: [
      { name: "Starting corpus", detail: "Portfolio value at the start of withdrawals (₹)." },
      { name: "Monthly withdrawal", detail: "Amount you plan to withdraw each month (₹)." },
      { name: "Assumed annual return & tenure", detail: "Growth assumption and planning horizon." },
    ],
    example: {
      setup: "₹50 lakh corpus, ₹25,000 monthly withdrawal, 7% assumed return, 20-year horizon.",
      result:
        "Illustrative ending corpus, total withdrawn, and whether the corpus may last beyond the model horizon.",
    },
    faqs: [
      {
        question: "Does this model sequence-of-returns risk fully?",
        answer:
          "No. Actual year-by-year returns can deplete a corpus faster or slower than a smooth assumed rate.",
      },
      {
        question: "Is SWP the same as a pension?",
        answer:
          "No. SWP is a withdrawal method from investments. Sustainability depends on return, spending, and longevity.",
      },
      {
        question: "Are withdrawals tax-free?",
        answer:
          "Tax treatment depends on product and holding period. This calculator does not apply tax.",
      },
    ],
  },
  {
    id: "cagr-xirr",
    title: "CAGR & XIRR Calculator",
    short: "Return consistency across periods",
    whatItDoes:
      "CAGR shows the constant annual growth rate between a start and end value. A simplified XIRR view uses one outflow and one inflow for education. Irregular cash flows need dated cash-flow XIRR in a detailed review.",
    whoFor:
      "Investors comparing fund or portfolio performance across different periods.",
    inputs: [
      { name: "CAGR: beginning value, ending value, years", detail: "Start value, end value, and holding period." },
      { name: "Simplified XIRR: invested amount, final value, years", detail: "Single cash-flow pair for an illustrative annualised rate." },
    ],
    example: {
      setup: "₹1,00,000 grows to ₹2,50,000 over 5 years.",
      result:
        "Illustrative CAGR is about 20.1% annualised. The simplified XIRR block uses the same idea for a single investment and redemption pair.",
    },
    faqs: [
      {
        question: "Is this calculator’s XIRR the same as Excel XIRR?",
        answer:
          "Only for a single investment and a single redemption. Multiple dated cash flows need a full XIRR engine.",
      },
      {
        question: "Why can CAGR and personal return differ?",
        answer:
          "Your personal return depends on when you added or withdrew money. CAGR between two portfolio snapshots can hide that.",
      },
      {
        question: "Does higher CAGR mean a better fund for me?",
        answer:
          "Not by itself. Risk, consistency, costs, and suitability matter more than a single historical CAGR.",
      },
    ],
  },
  {
    id: "emi-vs-invest",
    title: "EMI vs Investment Calculator",
    short: "Debt repayment vs investing trade-off",
    whatItDoes:
      "Compares the interest cost of a loan EMI path with the illustrative future value if the same EMI amount were invested as a SIP at an assumed return.",
    whoFor:
      "Borrowers weighing prepayment versus investing surplus cash, as a trade-off lens only.",
    inputs: [
      { name: "Loan principal, rate, tenure", detail: "Defines EMI and total interest." },
      { name: "Assumed investment return", detail: "Rate used if the EMI amount were invested instead." },
    ],
    example: {
      setup: "₹20 lakh loan at 9% for 15 years; assumed investment return 10%.",
      result:
        "Shows monthly EMI, total interest, and illustrative SIP future value if that EMI were invested — liquidity, tax, and risk still differ.",
    },
    faqs: [
      {
        question: "Should I always invest if assumed return beats the loan rate?",
        answer:
          "Not automatically. Guaranteed loan savings differ from uncertain market returns. Behaviour and emergency buffers matter.",
      },
      {
        question: "Does this include tax benefits on home loans?",
        answer:
          "No. Tax effects can change the comparison and need a case-specific review.",
      },
      {
        question: "Is this advice to prepay or not?",
        answer:
          "No. It is an educational trade-off tool, not a recommendation.",
      },
    ],
  },
];

export function getWealthToolSeo(id) {
  return WEALTH_TOOL_SEO.find((tool) => tool.id === id) || null;
}

export function getAllWealthToolIds() {
  return WEALTH_TOOL_SEO.map((tool) => tool.id);
}
