export type SolvedCaseCategory = 'Product RCA' | 'Product Strategy' | 'Product Design' | 'Metrics & Growth';

export interface SolvedCaseDialogueTurn {
  speaker: 'INTERVIEWER' | 'YOU';
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
  closingNote?: string;
}

export interface SolvedCaseTable {
  id: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface SolvedCaseIssueTree {
  title: string;
  leftColumn: {
    heading: string;
    items: string[];
  };
  rightColumn: {
    heading: string;
    items: string[];
  };
  crossCuttingCuts: string;
  keyLine: string;
}

export interface SolvedCaseMatrixQuadrant {
  title: string;
  subtitle: string;
  tone: 'quick-win' | 'strategic' | 'low-priority' | 'defer';
  items: string[];
}

export interface SolvedCaseExperimentCard {
  number: string;
  title: string;
  fields: Array<{
    label: string;
    value: string;
  }>;
}

export interface SolvedCaseLeadershipPitch {
  intro: string;
  whatIFound: string;
  recommendations: Array<{
    title: string;
    detail: string;
  }>;
  howWellMeasure: string;
  theShift: string;
}

export interface SolvedCaseStage {
  number: number;
  title: string;
  anchorId: string;
  turns: SolvedCaseDialogueTurn[];
  issueTree?: SolvedCaseIssueTree;
  tables?: SolvedCaseTable[];
  matrix?: {
    quadrants: SolvedCaseMatrixQuadrant[];
    footnote: string;
  };
  experiments?: SolvedCaseExperimentCard[];
  pitch?: SolvedCaseLeadershipPitch;
}

export interface SolvedCaseFrameworkStep {
  number: string;
  title: string;
  description: string;
}

export interface SolvedCaseQuizItem {
  number: number;
  question: string;
  bestAnswer: string;
  why: string;
}

export interface SolvedCaseStudy {
  id: string;
  title: string;
  company: string;
  industry: string;
  category: SolvedCaseCategory;
  subtitle: string;
  metaPills: string[];
  readTime: string;
  stagesCount: number;
  summary: string;
  highlights: string[];
  simulatorPath?: string;
  caseBrief: {
    headline: string;
    context: string;
    role: string;
    mandate: string;
    coreQuestion: string;
    testedCol1: string[];
    testedCol2: string[];
  };
  stages: SolvedCaseStage[];
  reusableFramework: {
    title: string;
    steps: SolvedCaseFrameworkStep[];
  };
  testYourself: {
    title: string;
    items: SolvedCaseQuizItem[];
  };
  debriefQuestion: string;
  footerNote: string;
}

export const SOLVED_CASE_CATEGORIES: Array<'All Cases' | SolvedCaseCategory> = [
  'All Cases',
  'Product RCA',
];

export const SOLVED_CASE_STUDIES: SolvedCaseStudy[] = [
  {
    id: 'bluestone-product-rca',
    title: 'BlueStone: Product RCA',
    company: 'BlueStone',
    industry: 'Omnichannel Jewellery',
    category: 'Product RCA',
    subtitle: 'Revenue up 5%. Gross profit down 15%. Find the product-side root cause.',
    metaPills: ['PM-X', 'Solved case', 'PM interview', '11 stages', 'All figures illustrative'],
    readTime: '18 min read',
    stagesCount: 11,
    summary:
      'BlueStone revenue grew 5% (Rs 100 Cr to Rs 105 Cr) while gross profit fell 15% (Rs 20 Cr to Rs 17.1 Cr). Walk through all 11 interview stages to separate digital funnel friction from product mix and gold margin compression.',
    highlights: [
      '11-stage interviewer & candidate dialogue walkthrough',
      'Product RCA issue tree, funnel & category margin math',
      'Hypothesis-driven experiments, 5-min leadership pitch & 8-step framework',
    ],
    simulatorPath: '/bluestone-rca',
    caseBrief: {
      headline: 'Revenue grew 5%. Gross profit fell 15%.',
      context:
        'BlueStone is an online and offline jewellery retailer. Nobody has found the cause yet, and there have been no major redesigns.',
      role: 'Product Manager for digital commerce, covering the website and the mobile app.',
      mandate:
        'Find the product-related root causes, prioritise them, and recommend interventions that lift profit without hurting the customer experience.',
      coreQuestion:
        'Which product experiences, behaviours, features or operational capabilities are causing it, and what product intervention fixes it?',
      testedCol1: [
        'Product thinking and problem framing',
        'Metric decomposition',
        'Customer journey analysis',
        'Funnel and behavioural analytics',
      ],
      testedCol2: [
        'Product prioritisation',
        'Experimentation and A/B testing',
        'Cross-functional execution',
        'Business impact measurement',
      ],
    },
    stages: [
      {
        number: 1,
        title: 'CLARIFY THE PROBLEM',
        anchorId: 'stage-1',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['Revenue is up 5%, gross profit is down 15%. You are the PM. How do you approach this?'],
          },
          {
            speaker: 'YOU',
            paragraphs: ['Before I investigate, I clarify scope and what I own. Five questions:'],
            numbered: [
              'Is the decline across the whole business or mainly online?',
              'Are we looking at website, app and offline stores?',
              'Any major product changes: checkout redesign, pricing changes, new features?',
              'Has traffic gone up or down?',
              'Is the decline across all categories or specific ones?',
            ],
          },
          {
            speaker: 'INTERVIEWER',
            paragraphs: [
              "Whole business. You own the website and app. No major redesigns. We don't yet know why gross profit fell.",
            ],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              'The problem sits at business level, so I decompose gross profit first. Then I map product metrics to each component: acquisition, discovery, conversion, AOV, product mix, repeat purchase.',
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'BUILD THE PRODUCT RCA METRIC TREE',
        anchorId: 'stage-2',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['How do you break this down from a product perspective?'],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              'I will start from the business outcome and then translate it into business metrics.',
              'I will segment by category and channel, because averages hide changes in product mix. On the COGS side I will check unit costs and inventory adjustments with the business teams. That gives two investigation areas: customer-facing experience and product economics.',
            ],
          },
        ],
        issueTree: {
          title: 'Product RCA issue tree: Gross Profit -15%',
          leftColumn: {
            heading: '1. REVENUE (customer and product performance)',
            items: [
              '1.1 Acquisition: traffic, marketing channels, CAC',
              '1.2 Discovery: search success, product impressions, PDP views',
              '1.3 Conversion: add-to-cart rate, checkout conversion, payment success',
              '1.4 Basket value: items per order, ASP, upsell and cross-sell',
              '1.5 Retention: repeat purchase, customer lifetime value',
            ],
          },
          rightColumn: {
            heading: '2. COGS (product economics and operations)',
            items: [
              '2.1 Product mix: gold vs diamond, high vs low margin, category contribution',
              '2.2 Procurement: gold prices, supplier pricing, purchase timing',
              '2.3 Manufacturing: material wastage, production efficiency, labour costs',
              '2.4 Inventory: availability, stock-outs, ageing, write-downs',
            ],
          },
          crossCuttingCuts:
            'Internal vs external origin. Controllable vs influenceable vs uncontrollable. Customer segment and category. Website vs app vs offline.',
          keyLine:
            "Don't assume a conversion problem just because profit fell. It could be adverse product mix or higher raw material cost.",
        },
      },
      {
        number: 3,
        title: 'INVESTIGATE THE CUSTOMER JOURNEY',
        anchorId: 'stage-3',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['How do you check whether the digital product experience is contributing?'],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              'I will map the journey and compare conversion at every stage, current period vs previous: visit, discover, view product, add to cart, checkout, pay, receive, return.',
              'I will segment by:',
            ],
            bullets: [
              'New vs returning customers',
              'Gold vs diamond jewellery',
              'App vs website',
              'Paid vs organic traffic',
              'High-value vs low-value orders',
            ],
            closingNote: 'That tells me whether the problem sits in one segment, category or platform.',
          },
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['Add-to-cart rates have declined, what will you check?'],
          },
          {
            speaker: 'YOU',
            paragraphs: ['The product detail page and how customers decide. In jewellery, buyers need confidence in:'],
            bullets: [
              'Images and videos',
              'Gold purity and certification',
              'Diamond specifications',
              'Dimensions and weight',
              'Pricing transparency',
              'Reviews',
              'Return and exchange policy',
              'Delivery timelines',
            ],
            closingNote:
              "I'd use funnel drop-off data, session recordings, feedback and usability tests to find the why. I'd also check whether higher prices or shifting preferences explain it, before blaming usability.",
          },
        ],
        tables: [
          {
            id: 'stage-3-funnel',
            caption: 'Customer journey funnel metrics and potential friction points',
            headers: ['Funnel stage', 'Primary metrics', 'Potential issue'],
            rows: [
              ['Acquisition', 'Sessions, new users, traffic source', 'Low-quality traffic'],
              ['Discovery', 'Search success, CTR, product impressions', "Customers can't find relevant products"],
              ['Consideration', 'PDP views, image engagement, reviews, size selection', 'Insufficient product information'],
              ['Purchase intent', 'Add-to-cart rate, wishlist additions', 'Price or product mismatch'],
              ['Checkout', 'Checkout initiation, payment completion', 'Payment or checkout friction'],
              ['Post-purchase', 'Delivery, returns, repeat purchase, referrals', 'Poor experience or product mismatch'],
            ],
          },
        ],
      },
      {
        number: 4,
        title: 'SEPARATE PRODUCT-CONTROLLED FROM EXTERNAL FACTORS',
        anchorId: 'stage-4',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['How do you tell product problems from external market factors?'],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              'I will classify every candidate root cause by origin and controllability. A PM should not ship a feature to fix an external market problem when the real need is a pricing, merchandising or procurement decision.',
            ],
          },
        ],
        tables: [
          {
            id: 'stage-4-controllability',
            caption: 'Root cause classification by origin and controllability',
            headers: ['Root cause', 'Origin', 'Controllability'],
            rows: [
              ['Poor search relevance', 'Internal', 'Controllable'],
              ['Checkout friction', 'Internal', 'Controllable'],
              ['Inaccurate product information', 'Internal', 'Controllable'],
              ['Weak recommendation engine', 'Internal', 'Controllable'],
              ['Low stock availability', 'Internal / operational', 'Controllable or influenceable'],
              ['Higher gold prices', 'External', 'Uncontrollable'],
              ['Higher diamond prices', 'External', 'Uncontrollable'],
              ['Competitor promotions', 'External', 'Uncontrollable directly'],
              ['Customer preference changes', 'External', 'Uncontrollable directly'],
              ['Supplier delivery reliability', 'External', 'Influenceable'],
              ['Supplier pricing negotiations', 'Internal action', 'Influenceable outcome'],
            ],
          },
        ],
      },
      {
        number: 5,
        title: 'INVESTIGATE WITH DATA',
        anchorId: 'stage-5',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['What data would you request from the analytics team?'],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              'At least the previous and current financial year, daily or weekly where possible, in five groups. All of it cut by SKU, category, platform, customer type and location, so I can connect digital behaviour to financial results.',
            ],
          },
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['Here is the first data cut. What do you observe?'],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              'Traffic is up 10%, but conversion fell from 2.0% to 1.9%. Orders still rose because traffic growth outran the conversion drop. AOV is up slightly.',
              'So revenue growth is traffic-driven, not efficiency-driven. Next I check three things: is the extra traffic lower-intent, is conversion worse in specific categories, and is the AOV rise just price inflation rather than higher-margin products.',
            ],
          },
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['What would you investigate next?'],
          },
          {
            speaker: 'YOU',
            paragraphs: ['Break the funnel and category performance apart:'],
            numbered: [
              'Search-to-product-view conversion',
              'PDP-to-cart conversion',
              'Cart-to-checkout conversion',
              'Checkout-to-payment conversion',
              'Conversion by gold vs diamond',
              'Conversion by app vs website',
            ],
            closingNote: 'Compare new vs returning customers too. That isolates the exact stage where behaviour got worse.',
          },
        ],
        tables: [
          {
            id: 'stage-5-data-groups',
            caption: 'Five data groups requested from analytics',
            headers: ['Data group', 'Data required'],
            rows: [
              ['Customer acquisition', 'Sessions, traffic source, campaign performance'],
              ['Product discovery', 'Search queries, search exits, product impressions, CTR'],
              ['Conversion', 'PDP views, add-to-cart, checkout, purchases'],
              ['Customer behaviour', 'New vs repeat customers, returns, cancellation rates'],
              ['Product economics', 'ASP, units sold, category margin, unit COGS, inventory'],
            ],
          },
          {
            id: 'stage-5-first-cut',
            caption: 'First data cut: Year-over-year digital commerce performance',
            headers: ['Product metric', 'Previous year', 'Current year'],
            rows: [
              ['Website/app sessions', '10 lakh', '11 lakh'],
              ['Conversion rate', '2.0%', '1.9%'],
              ['Orders', '20,000', '20,900'],
              ['Average order value', 'Rs 50,000', 'Rs 50,240'],
              ['Revenue', 'Rs 100 Cr', 'Rs 105 Cr'],
            ],
          },
        ],
      },
      {
        number: 6,
        title: 'FIND THE PRODUCT-RELATED ROOT CAUSE',
        anchorId: 'stage-6',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['The funnel analysis shows this. What do you infer?'],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              'Conversion weakens at several stages. PDP views are up 10%, so discovery is probably not the main issue. Add-to-cart fell from 12% to 11%: customers see the product but intent drops. Checkout conversion fell from 70% to 68%: there is friction in the purchase step.',
              "I'd find the reasons before recommending a redesign. Candidates: pricing changes, availability, delivery charges and timelines, payment failures, product information quality, reviews. And whether the decline sits in particular categories.",
            ],
          },
          {
            speaker: 'INTERVIEWER',
            paragraphs: [
              "Say gold jewellery prices rose sharply, and customers keep viewing products but don't add to cart. What do you recommend?",
            ],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              "First, decide whether it's affordability, product relevance or usability. If it's affordability, I work with merchandising and pricing to improve the experience:",
            ],
            numbered: [
              'Clear pricing and gold-weight breakdowns',
              'Recommendations across price points',
              'Better discovery of lightweight jewellery',
              'Relevant alternative designs within budget',
              'Transparent making charges and payment options',
            ],
            closingNote:
              'I would not just add discounts. That cuts gross margin further. My goal is to lift conversion while protecting contribution margin.',
          },
        ],
        tables: [
          {
            id: 'stage-6-funnel',
            caption: 'Funnel stage comparison: Previous year vs Current year',
            headers: ['Metric', 'Previous year', 'Current year'],
            rows: [
              ['Product page views', '5 lakh', '5.5 lakh'],
              ['Add-to-cart rate', '12%', '11%'],
              ['Checkout conversion', '70%', '68%'],
              ['Purchase conversion from sessions', '2.0%', '1.9%'],
            ],
          },
        ],
      },
      {
        number: 7,
        title: 'INVESTIGATE PRODUCT MIX AND PROFITABILITY',
        anchorId: 'stage-7',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ["Suppose conversion isn't the biggest issue. What else explains the gross profit decline?"],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              "Product mix. A customer can complete a purchase, but the product may carry a lower margin than last year's. Shoppers may be shifting from diamond to gold, or from premium to lower-priced items. So I analyse revenue and gross profit by category, SKU and customer segment.",
            ],
          },
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['Here is the category data. What do you observe?'],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              'Gold revenue rose from Rs 60 Cr to Rs 75 Cr, while its margin fell from 22% to 14%. Diamond revenue fell from Rs 40 Cr to Rs 30 Cr, even though its margin improved from 17% to 22%.',
              "Gold is the largest contributor to the decline: -Rs 2.7 Cr. I'd check whether the gold margin drop is gold-price inflation, an inability to pass cost to customers, or product-level cost changes. And I'd ask why diamond sales fell.",
            ],
          },
          {
            speaker: 'INTERVIEWER',
            paragraphs: ["So you'd just push diamond sales to fix gross profit?"],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              "Not automatically. If customers are leaving diamond for affordability reasons, diamond promotions won't work. I'd study preferences, price points, search behaviour and competitor offers, then test whether better diamond discovery, recommendations and assortment lift profitable sales.",
              'The objective is not diamond revenue. It is sustainable gross profit with customer satisfaction intact.',
            ],
          },
        ],
        tables: [
          {
            id: 'stage-7-category-rev',
            caption: 'Category revenue and gross margin % (Previous vs Current)',
            headers: ['Category', 'Previous revenue', 'Current revenue', 'Previous GM', 'Current GM'],
            rows: [
              ['Gold', 'Rs 60 Cr', 'Rs 75 Cr', '22%', '14%'],
              ['Diamond', 'Rs 40 Cr', 'Rs 30 Cr', '17%', '22%'],
              ['Total', 'Rs 100 Cr', 'Rs 105 Cr', '-', '-'],
            ],
          },
          {
            id: 'stage-7-category-gp',
            caption: 'Gross profit by category (Rs Cr)',
            headers: ['Category', 'Previous GP', 'Current GP', 'Change'],
            rows: [
              ['Gold', '13.20', '10.50', '-2.70'],
              ['Diamond', '6.80', '6.60', '-0.20'],
              ['Total', '20.00', '17.10', '-2.90 (about -15%)'],
            ],
          },
        ],
      },
      {
        number: 8,
        title: 'PRIORITISE PRODUCT OPPORTUNITIES',
        anchorId: 'stage-8',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ["You've found several problems. How do you decide what to work on first?"],
          },
          {
            speaker: 'YOU',
            paragraphs: ['Impact vs effort, scored on five things:'],
            numbered: [
              'Expected gross profit impact',
              'Customer impact',
              'Confidence in the root cause',
              'Engineering and operational effort',
              'Time to realise the benefit',
            ],
            closingNote:
              'I also separate initiatives that fix controllable issues from those that only mitigate external factors.',
          },
        ],
        matrix: {
          quadrants: [
            {
              title: 'Quick wins',
              subtitle: 'High impact / low effort',
              tone: 'quick-win',
              items: [
                'Improve product information',
                'Fix payment failures',
                'Improve product recommendations',
              ],
            },
            {
              title: 'Strategic bets',
              subtitle: 'High impact / high effort',
              tone: 'strategic',
              items: [
                'Personalised recommendation engine',
                'Product assortment optimisation',
                'Advanced pricing intelligence',
              ],
            },
            {
              title: 'Low priority',
              subtitle: 'Low impact / low effort',
              tone: 'low-priority',
              items: ['Minor UI enhancements', 'Non-critical content changes'],
            },
            {
              title: 'Avoid or defer',
              subtitle: 'Low impact / high effort',
              tone: 'defer',
              items: [
                'Large redesign without validated user problems',
                'Complex features with limited business impact',
              ],
            },
          ],
          footnote: 'Validate the expected financial impact before committing engineering resources.',
        },
      },
      {
        number: 9,
        title: 'DESIGN SOLUTIONS AND EXPERIMENTS',
        anchorId: 'stage-9',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['How do you validate recommendations before rolling them out?'],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              'Hypothesis-driven experiments. For each initiative I define the customer problem, the hypothesis, the solution, the primary success metric, guardrail metrics and the experiment design.',
            ],
          },
        ],
        experiments: [
          {
            number: '01',
            title: 'Improve product discovery',
            fields: [
              {
                label: 'Customer problem',
                value: "Shoppers searching for jewellery don't find relevant products within budget.",
              },
              {
                label: 'Hypothesis',
                value: 'Better search relevance plus budget-based recommendations will lift engagement and add-to-cart rate.',
              },
              {
                label: 'Proposed feature',
                value: 'Budget filters, lightweight jewellery recommendations, better search ranking, similar product suggestions.',
              },
              {
                label: 'Experiment',
                value: 'A/B test: control keeps current search, treatment gets the improved experience.',
              },
              {
                label: 'Success metrics',
                value: 'Search-to-product-view rate, add-to-cart rate, purchase conversion, gross profit per session.',
              },
              {
                label: 'Guardrails',
                value: 'AOV, return rate, customer complaints, gross margin %.',
              },
            ],
          },
          {
            number: '02',
            title: 'Improve diamond category sales',
            fields: [
              {
                label: 'Customer problem',
                value: 'Diamond jewellery revenue has declined.',
              },
              {
                label: 'Hypothesis',
                value: 'Better discovery, transparent product information and relevant recommendations lift diamond engagement and profitable purchases.',
              },
              {
                label: 'Proposed feature',
                value: 'Certification details, better imagery, product comparison, personalised recommendations, budget filters.',
              },
              {
                label: 'Success metrics',
                value: 'Diamond PDP views, add-to-cart rate, diamond purchase conversion, diamond gross profit contribution.',
              },
              {
                label: 'Guardrails',
                value: 'Overall gross profit, returns and cancellations, customer satisfaction.',
              },
            ],
          },
          {
            number: '03',
            title: 'Reduce checkout abandonment',
            fields: [
              {
                label: 'Customer problem',
                value: "Customers add products to cart but don't complete the purchase.",
              },
              {
                label: 'Hypothesis',
                value: 'Simpler checkout and more reliable payments increase completed purchases.',
              },
              {
                label: 'Proposed feature',
                value: 'Simplified checkout, clearer delivery information, multiple payment options, payment failure recovery.',
              },
              {
                label: 'Success metrics',
                value: 'Checkout completion rate, payment success rate, incremental orders, incremental gross profit.',
              },
              {
                label: 'Guardrails',
                value: 'Fraud rate, refund rate, AOV, gross margin.',
              },
            ],
          },
        ],
      },
      {
        number: 10,
        title: 'METRICS TO TRACK',
        anchorId: 'stage-10',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ["How do you measure the roadmap's overall success?"],
          },
          {
            speaker: 'YOU',
            paragraphs: [
              'One North Star business outcome, supported by product and operational metrics. Primary outcome: gross profit from the digital commerce experience. Guardrail: gross margin %.',
            ],
          },
        ],
        tables: [
          {
            id: 'stage-10-kpis',
            caption: 'Roadmap KPI framework across funnel and operations',
            headers: ['Category', 'KPI'],
            rows: [
              ['North Star', 'Gross profit from digital commerce'],
              ['Acquisition', 'Qualified sessions'],
              ['Discovery', 'Search success rate, product CTR'],
              ['Engagement', 'PDP engagement'],
              ['Conversion', 'Add-to-cart and purchase conversion'],
              ['Basket value', 'AOV, items per order'],
              ['Product mix', 'Gross profit by category'],
              ['Retention', 'Repeat purchase rate'],
              ['Customer experience', 'NPS, returns, cancellations'],
              ['Operations', 'Product availability, stock-out rate'],
            ],
          },
        ],
      },
      {
        number: 11,
        title: 'THE FIVE-MINUTE LEADERSHIP PITCH',
        anchorId: 'stage-11',
        turns: [
          {
            speaker: 'INTERVIEWER',
            paragraphs: ['You have five minutes. Present your findings and recommendations to leadership.'],
          },
        ],
        pitch: {
          intro:
            'Gross profit is down 15% while revenue is up 5%. I treated this as both a profitability problem and a product performance problem.',
          whatIFound:
            'Traffic is up 10%, but purchase conversion fell from 2.0% to 1.9%, with weaker add-to-cart and checkout conversion. The bigger finding is product profitability: gold revenue rose but its margin fell from 22% to 14%, while diamond margin improved from 17% to 22% on lower revenue. Gold gross profit fell Rs 2.7 Cr, the largest contributor.',
          recommendations: [
            {
              title: 'Improve the digital experience.',
              detail: 'Optimise search, discovery and checkout to lift conversion without leaning on discounts.',
            },
            {
              title: 'Improve profitable product discovery.',
              detail:
                'Work with merchandising on recommendations and assortment, guided by customer preference and contribution margin.',
            },
            {
              title: 'Improve product economics and decision-making.',
              detail:
                'Build SKU-level profitability visibility, integrate inventory and procurement data, and work with procurement and finance on gold-price exposure.',
            },
          ],
          howWellMeasure:
            'Gross profit per session, conversion, category gross margin, AOV, return rate and inventory availability.',
          theShift: 'Stop optimising revenue and conversion in isolation. Optimise profitable customer transactions.',
        },
      },
    ],
    reusableFramework: {
      title: 'YOUR REUSABLE FRAMEWORK | THE 8-STEP PRODUCT RCA',
      steps: [
        {
          number: '01',
          title: 'Clarify the problem',
          description: 'Business outcome, affected product, customer segment, time period.',
        },
        {
          number: '02',
          title: 'Decompose the metric',
          description: 'Translate business outcomes into product and operational metrics.',
        },
        {
          number: '03',
          title: 'Map the customer journey',
          description: 'Acquisition, discovery, consideration, conversion, retention.',
        },
        {
          number: '04',
          title: 'Build the issue tree',
          description: 'Break the affected metric into measurable components.',
        },
        {
          number: '05',
          title: 'Investigate root causes',
          description: 'Funnel data, segmentation, customer feedback, operational data.',
        },
        {
          number: '06',
          title: 'Classify controllability',
          description: 'Internal, external, controllable, influenceable, uncontrollable.',
        },
        {
          number: '07',
          title: 'Prioritise and experiment',
          description: 'Impact, confidence, effort, customer value. Validate with tests.',
        },
        {
          number: '08',
          title: 'Recommend and measure',
          description: 'Roadmap, with product metrics tied to business outcomes.',
        },
      ],
    },
    testYourself: {
      title: 'TEST YOURSELF | ANSWER THESE BEFORE YOU READ THE KEY',
      items: [
        {
          number: 1,
          question: 'Traffic rises 20%, revenue only 5%. What do you investigate first?',
          bestAnswer: 'Decompose into conversion and AOV, then segment by channel.',
          why: 'Find where the growth leaks before spending more.',
        },
        {
          number: 2,
          question: 'Conversion improves 10%, but gross profit declines. Next step?',
          bestAnswer: 'Investigate margin, product mix, discounts and COGS.',
          why: 'Conversion is not profit.',
        },
        {
          number: 3,
          question: 'Gold prices rise sharply. What does the PM do?',
          bestAnswer: 'Partner with merchandising and finance on pricing, assortment and exposure.',
          why: "External doesn't mean ignorable. Work what you can influence.",
        },
        {
          number: 4,
          question: 'Search CTR rises, purchases stay flat. What could this mean?',
          bestAnswer: 'Customers engage with results but hit friction later, or have low purchase intent.',
          why: 'CTR measures clicks, not buying.',
        },
        {
          number: 5,
          question: 'Primary success metric for a profitability initiative?',
          bestAnswer: 'Gross profit per session, or incremental gross profit.',
          why: 'It ties the product change to the business outcome.',
        },
      ],
    },
    debriefQuestion:
      'If both of you are right (the discount test lifts conversion 15%, and gross profit per session falls) which would you ship, and what would you change before the next test?',
    footerNote:
      'Practise this case twice: once as a Business RCA, once as a Product RCA. All BlueStone figures are illustrative.',
  },
];
