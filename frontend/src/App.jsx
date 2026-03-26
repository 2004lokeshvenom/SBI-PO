import { useState, useEffect, useCallback, useRef } from 'react'

const SUBJECTS = {
  qa: { label: 'Quantitative Aptitude', color: '#3b82f6', bg: '#1e3a5f', icon: '📐' },
  reasoning: { label: 'Reasoning', color: '#a855f7', bg: '#3b1f5e', icon: '🧠' },
  english: { label: 'English', color: '#22c55e', bg: '#1a3a2a', icon: '📝' },
  banking: { label: 'Banking / GK Awareness', color: '#ef4444', bg: '#3d1f1f', icon: '🏦' },
  computer: { label: 'Computer', color: '#f59e0b', bg: '#3a2a10', icon: '💻' },
  mains_di: { label: 'Data Analysis & Interpretation', color: '#06b6d4', bg: '#0f2f38', icon: '📊' },
  mains_r: { label: 'Reasoning – Mains', color: '#c084fc', bg: '#2d1b45', icon: '🔍' },
  mains_e: { label: 'English – Mains', color: '#4ade80', bg: '#1a3322', icon: '✍️' },
  descriptive: { label: 'Descriptive Paper', color: '#fb923c', bg: '#3d2010', icon: '🖊️' },
  interview: { label: 'Interview Prep', color: '#f472b6', bg: '#3d1530', icon: '🎤' },
}

const SYLLABUS = [
  {
    subject: 'Quantitative Aptitude',
    key: 'qa',
    icon: '📐',
    color: '#3b82f6',
    topics: [
      'Number Systems',
      'Simplification / Approximation',
      'Surds & Indices',
      'Percentage',
      'Ratio & Proportion',
      'Profit & Loss',
      'Simple Interest',
      'Compound Interest',
      'Time & Work',
      'Pipe & Cistern',
      'Time, Speed & Distance',
      'Boats & Streams',
      'Mixtures & Alligations',
      'Sequence & Series',
      'Quadratic Equation',
      'Permutation & Combination',
      'Probability',
      'Mensuration – 2D',
      'Mensuration – Cylinder, Cone, Sphere',
      'Data Interpretation',
    ],
  },
  {
    subject: 'Reasoning (Prelims)',
    key: 'reasoning',
    icon: '🧠',
    color: '#a855f7',
    topics: [
      'Alphanumeric Series',
      'Alphabet Test',
      'Ranking & Order',
      'Directions',
      'Blood Relations',
      'Coding-Decoding',
      'Coded Inequalities',
      'Syllogism',
      'Input-Output',
      'Tabulation',
      'Data Sufficiency',
      'Seating Arrangement',
      'Puzzle',
      'Logical Reasoning',
    ],
  },
  {
    subject: 'English (Prelims)',
    key: 'english',
    icon: '📝',
    color: '#22c55e',
    topics: [
      'Tenses Rules',
      'Vocabulary',
      'Fill in the Blanks',
      'Double Fillers',
      'Sentence Completion',
      'Sentence Improvement',
      'Word Usage',
      'Word Association',
      'Pair Formation',
      'Multiple Meaning / Error Spotting',
      'Cloze Test',
      'Para Jumbles',
      'Puzzles & Sentence Rearrangement',
      'Paragraph Completion',
      'Reading Comprehension',
      'Inequalities',
    ],
  },
  {
    subject: 'Data Analysis & Interpretation',
    key: 'mains_di',
    icon: '📊',
    color: '#06b6d4',
    topics: [
      'Bar Graph',
      'Line Graph',
      'Pie Charts',
      'Tabular Graph',
      'Charts & Tables',
      'Radar Graph',
      'Caselet DI',
      'Missing Case DI',
      'Double Line Up',
      'Probability (DI)',
      'Permutation and Combination (DI)',
      'Data Sufficiency',
    ],
  },
  {
    subject: 'Reasoning (Mains)',
    key: 'mains_r',
    icon: '🔍',
    color: '#c084fc',
    topics: [
      'Verbal Reasoning',
      'Syllogism',
      'Seating Arrangement & Puzzles',
      'Double Lineup',
      'Scheduling',
      'Input Output',
      'Blood Relations',
      'Directions and Distances',
      'Ordering and Ranking',
      'Data Sufficiency',
      'Coding and Decoding',
      'Code Inequalities',
      'Course of Action',
      'Critical Reasoning',
      'Analytical and Decision Making',
    ],
  },
  {
    subject: 'English (Mains)',
    key: 'mains_e',
    icon: '✍️',
    color: '#4ade80',
    topics: [
      'Reading Comprehension',
      'Grammar',
      'Verbal Ability',
      'Vocabulary',
      'Sentence Improvement',
      'Word Association',
      'Para Jumbles',
      'Error Spotting',
      'Cloze Test',
      'Fill in the Blanks',
    ],
  },
  {
    subject: 'General / Economy / Banking Awareness',
    key: 'banking',
    icon: '🏦',
    color: '#ef4444',
    topics: [
      'Current Affairs',
      'Financial Awareness',
      'General Knowledge',
      'Static Awareness',
      'Banking Terminologies',
      'Banking Awareness',
      'Principles of Insurance',
      'RBI & Monetary Policy',
      'Government Schemes',
      'International Organisations',
    ],
  },
  {
    subject: 'Computer',
    key: 'computer',
    icon: '💻',
    color: '#f59e0b',
    topics: [
      'Computer Fundamentals / Terminologies',
      'Computer Hardware',
      'Computer Software',
      'Operating System',
      'Memory',
      'Number System (Binary/Hex)',
      'Basic Logic Gates',
      'Networking',
      'Internet',
      'Microsoft Office',
      'Computer Abbreviations',
      'Keyboard Shortcuts',
    ],
  },
  {
    subject: 'Descriptive Paper',
    key: 'descriptive',
    icon: '🖊️',
    color: '#fb923c',
    topics: [
      'Essay Writing — Banking & Economy',
      'Essay Writing — Social Issues',
      'Formal Letter Writing',
      'Informal Letter Writing',
      'Précis Writing',
    ],
  },
  {
    subject: 'Interview',
    key: 'interview',
    icon: '🎤',
    color: '#f472b6',
    topics: [
      'Why Banking / Why SBI?',
      'About Yourself',
      'Current Affairs Q&A',
      'Banking Knowledge',
      'SBI Products & Schemes',
      'HR Questions',
      'Communication & Body Language',
    ],
  },
]

const schedule = [
  {
    month: 1,
    label: 'Month 1',
    theme: 'FOUNDATION — Building Blocks',
    color: '#6366f1',
    summary: 'Absolute basics that every other topic depends on. No shortcuts, understand deeply.',
    weeks: [
      {
        week: 1,
        theme: 'Number & Alphabet Roots',
        dailyQ: 30,
        weekQ: 210,
        mock: null,
        note: 'Pure concept week — no timed pressure. Build understanding, not speed.',
        subjects: [
          {
            key: 'qa',
            topics: ['Number Systems (integers, HCF, LCM, fractions)', 'Vedic Maths & Mental Calculation Tricks', 'Divisibility Rules'],
            why: 'Root of ALL QA. Every topic from simplification to DI uses number sense.',
          },
          {
            key: 'reasoning',
            topics: ['Alphabet Test (letter positions A=1 to Z=26)', 'Alphanumeric Series (letter+number pattern)'],
            why: 'Simplest reasoning — trains the brain to spot patterns quickly.',
          },
          {
            key: 'english',
            topics: ['All 12 Tenses (structure + usage)', 'Parts of Speech (noun, verb, adjective, adverb, preposition)'],
            why: 'Grammar is the skeleton of English. Every other English topic stands on tenses.',
          },
          {
            key: 'computer',
            topics: ['Computer Fundamentals & Terminologies', 'Computer Hardware (CPU, RAM, HDD, motherboard)'],
            why: 'Start from what a computer IS before learning software, OS, networks.',
          },
        ],
      },
      {
        week: 2,
        theme: 'Algebra Base + Spatial Logic',
        dailyQ: 40,
        weekQ: 280,
        mock: { type: 'Sectional Quiz', label: 'Reasoning Basics', questions: 50, duration: '30 min', tag: 'quiz' },
        note: 'Vocabulary starts now — learn 20 new words every single day throughout all 5 months.',
        subjects: [
          {
            key: 'qa',
            topics: ['Surds & Indices (laws of exponents, simplification)', 'BODMAS & Order of Operations'],
            why: 'Surds/Indices are needed BEFORE Simplification. Core algebra block.',
          },
          {
            key: 'reasoning',
            topics: ['Ranking & Order', 'Directions — basic (N/S/E/W turns)'],
            why: 'Ranking builds basic logic. Directions build spatial thinking used in puzzles.',
          },
          {
            key: 'english',
            topics: ['Vocabulary: 20 words/day (synonyms, antonyms)', 'Word Association — grouping words by meaning'],
            why: 'Vocabulary takes weeks to build — start now. 20 words/day = 600+ words in a month.',
          },
          {
            key: 'computer',
            topics: ['Computer Software (system vs application)', 'Number System (Binary, Octal, Hex conversions)'],
            why: 'CS Number System ≠ QA Number System. Binary/hex asked directly in Mains.',
          },
        ],
      },
      {
        week: 3,
        theme: 'First Application Layer',
        dailyQ: 50,
        weekQ: 350,
        mock: { type: 'Sectional Quiz', label: 'QA Basics', questions: 50, duration: '30 min', tag: 'quiz' },
        note: "You're now applying foundational knowledge for the first time. Expect mistakes — they're learning.",
        subjects: [
          {
            key: 'qa',
            topics: ['Simplification & Approximation (BODMAS + Surds applied)', 'Fractions & Decimals speed tricks'],
            why: 'Simplification directly uses Number Systems + Surds. Now ready to apply them fast.',
          },
          {
            key: 'reasoning',
            topics: ['Directions — advanced (multi-step, shadow problems)', 'Blood Relations (family tree method)'],
            why: 'Multi-step directions use spatial memory. Blood Relations trains relationship logic.',
          },
          {
            key: 'english',
            topics: ['Fill in the Blanks — Single (grammar-based)', 'Pair Formation (match word pairs by meaning)'],
            why: 'First grammar application. Tests vocabulary + tense knowledge learned in Weeks 1-2.',
          },
          {
            key: 'computer',
            topics: ['Basic Logic Gates (AND, OR, NOT, NAND, NOR)', 'Computer Memory (RAM, ROM, Cache, Virtual)'],
            why: 'Logic gates connect to binary number system. Memory types are direct exam questions.',
          },
        ],
      },
      {
        week: 4,
        theme: 'Percentage — The Master Concept',
        dailyQ: 50,
        weekQ: 350,
        mock: { type: 'Mini Prelims Mock', label: 'All 3 Prelims Subjects', questions: 60, duration: '35 min', tag: 'prelims' },
        note: 'Percentage is the PARENT of Profit/Loss, SI/CI, and Data Interpretation. Master it completely.',
        subjects: [
          {
            key: 'qa',
            topics: ['Percentage (all types, increase/decrease, successive %)', 'Fraction ↔ Percentage conversions (memorise table)'],
            why: 'P% is parent of Profit/Loss, SI/CI, DI. Learn percentage deeply — it multiplies your skills.',
          },
          {
            key: 'reasoning',
            topics: ['Coding-Decoding (letter coding, number coding, symbol)', 'Coded Inequalities (A>B, B≤C type chains)'],
            why: 'Coding builds on alphabet/number patterns from Week 1. Inequalities use coding logic.',
          },
          {
            key: 'english',
            topics: ['Double Fillers (two blanks, grammatically consistent)', 'Sentence Completion (choose correct ending)'],
            why: 'Double fillers need both vocabulary and grammar — tests Week 1-3 learning together.',
          },
          {
            key: 'computer',
            topics: ['Operating System (types, functions, process management)', 'Networking basics (LAN, WAN, MAN, protocols)'],
            why: 'OS before Internet — understand how system works before communication between systems.',
          },
        ],
      },
    ],
  },
  {
    month: 2,
    label: 'Month 2',
    theme: 'CORE CONCEPTS — Profit, Interest, Logic Chains',
    color: '#0891b2',
    summary: 'Build on Month 1 foundations. Every topic here uses a previous topic as a parent.',
    weeks: [
      {
        week: 5,
        theme: 'Ratio — The Chain Multiplier',
        dailyQ: 60,
        weekQ: 420,
        mock: { type: 'Sectional Mock', label: 'Reasoning (Weeks 1-5)', questions: 75, duration: '45 min', tag: 'quiz' },
        note: 'Ratio is the parent of Mixtures, Work, Speed-Distance. Internalize it before those topics.',
        subjects: [
          {
            key: 'qa',
            topics: ['Ratio & Proportion (all types, continued ratio)', 'Partnership (profit sharing using ratio)'],
            why: 'Ratio is parent of Mixtures, Time-Work, Speed-Distance. Learn it deeply now.',
          },
          {
            key: 'reasoning',
            topics: ['Syllogism (Venn diagram approach, all + some)', 'Data Sufficiency — basic (2 statements)'],
            why: 'Syllogism is deductive logic foundation. DS tests problem-solving efficiency.',
          },
          {
            key: 'english',
            topics: ['Sentence Improvement (choose grammatically correct version)', 'Word Usage (choose correct form of word in context)'],
            why: 'Builds on grammar from Month 1. Fix incorrect constructions.',
          },
          {
            key: 'banking',
            topics: [
              'Banking Terminologies (CRR, SLR, Repo, Reverse Repo, MSF, Bank Rate)',
              'Types of Banks (Commercial, Cooperative, RRB, Payments Bank)',
            ],
            why: 'Banking terms are asked directly in Mains. Know every term precisely.',
          },
        ],
      },
      {
        week: 6,
        theme: 'Profit, Loss & Business Maths',
        dailyQ: 75,
        weekQ: 525,
        mock: { type: 'Sectional Mock', label: 'QA (Weeks 1-6)', questions: 75, duration: '45 min', tag: 'quiz' },
        note: 'Profit & Loss applies percentage + ratio together. Observe how concepts connect.',
        subjects: [
          {
            key: 'qa',
            topics: ['Profit & Loss (CP, SP, profit%, loss%, discount)', 'Marked Price, Successive Discounts, False Weighing'],
            why: 'Directly applies percentage + ratio. High-scoring, very formulaic.',
          },
          {
            key: 'reasoning',
            topics: ['Input-Output (basic — shifting, reversing steps)', 'Tabulation (reading data from tables, comparative logic)'],
            why: 'Input-Output tests sequential pattern logic. Tabulation reads structured data.',
          },
          {
            key: 'english',
            topics: ['Multiple Meaning / Error Spotting (phrase & clause level)', 'Sentence Rearrangement within a sentence (phrase-level)'],
            why: 'Phrase-level errors test advanced grammar understanding.',
          },
          {
            key: 'banking',
            topics: ['RBI — Functions, roles, Monetary Policy Committee', 'Government Schemes (PM Jan Dhan, Mudra, Stand-Up India)'],
            why: 'RBI + govt schemes are heavily tested. Every scheme name + objective needed.',
          },
          {
            key: 'computer',
            topics: [
              'MS Office — Word, Excel, PowerPoint (key features & shortcuts)',
              'Computer Abbreviations (50+ most common: CPU, HTTP, RAM, SQL...)',
            ],
            why: 'Abbreviations = easy marks. MS Office features asked in practical format.',
          },
        ],
      },
      {
        week: 7,
        theme: 'Simple & Compound Interest',
        dailyQ: 75,
        weekQ: 525,
        mock: { type: 'Sectional Mock', label: 'English (Weeks 1-7)', questions: 75, duration: '45 min', tag: 'quiz' },
        note: 'Always learn SI before CI — CI formula is derived from SI concept. Learn in this order.',
        subjects: [
          {
            key: 'qa',
            topics: ['Simple Interest (P×R×T/100, variations)', 'Compound Interest (quarterly, half-yearly, annual shortcuts, effective rate)'],
            why: 'SI uses percentage directly. CI builds on SI — never learn CI first.',
          },
          {
            key: 'reasoning',
            topics: ['Seating Arrangement: Linear — Single Row', 'Seating Arrangement: Linear — Double Row (facing each other)'],
            why: 'Start simpler (1 row) before circular or box. Each type adds 1 layer of complexity.',
          },
          {
            key: 'english',
            topics: ['Cloze Test — Grammar-based (fill with correct tense/preposition)', 'Cloze Test — Vocabulary-based (choose best-fitting word)'],
            why: 'Cloze tests both skills from Month 1 together: grammar + vocabulary.',
          },
          {
            key: 'banking',
            topics: [
              'Financial Awareness: Budget terms (fiscal deficit, GDP, inflation, CPI, WPI)',
              'Capital Markets: SEBI, BSE, NSE, types of shares/bonds',
            ],
            why: 'Economy awareness = 30-40% of Banking Awareness section.',
          },
          {
            key: 'computer',
            topics: ['Internet (protocols: HTTP, FTP, SMTP, IP; WWW, browser)', 'Keyboard Shortcuts (Ctrl+A to Z, function keys F1-F12)'],
            why: 'Shortcuts are tested directly. Internet protocols are common fill-in-the-blank Qs.',
          },
        ],
      },
      {
        week: 8,
        theme: 'Time & Work + FIRST FULL MOCK',
        dailyQ: 100,
        weekQ: 700,
        mock: { type: '⭐ FULL PRELIMS MOCK TEST 1', label: 'QA + Reasoning + English', questions: 100, duration: '60 min', tag: 'full' },
        note: 'After this mock, spend 2 hours on analysis. Where did you lose time? Maintain an error log.',
        subjects: [
          {
            key: 'qa',
            topics: ['Time & Work (LCM method, efficiency method)', 'Pipe & Cistern (inlet/outlet logic — same as T&W)'],
            why: 'Uses ratio + LCM from Month 1. Pipe & Cistern IS Time & Work, just renamed.',
          },
          {
            key: 'reasoning',
            topics: [
              'Seating Arrangement: Circular (same direction, opposite direction)',
              'Puzzle — Single Variable (5-6 persons, 1 attribute like floor/month)',
            ],
            why: 'Circular is harder than linear. Single-variable puzzle = gateway to complex puzzles.',
          },
          {
            key: 'english',
            topics: [
              'Para Jumbles (identify opening sentence, conclusion, logical flow)',
              'Puzzles & Sentence Rearrangement (arrange 5-6 sentences coherently)',
            ],
            why: 'Para Jumbles test understanding of paragraph cohesion and coherence.',
          },
          {
            key: 'banking',
            topics: [
              'Principles of Insurance (IRDAI, life vs general, types of policies)',
              'International Organisations (IMF, World Bank, ADB, WTO, BRICS roles)',
            ],
            why: 'Insurance section has 1-2 direct questions. Intl orgs asked in static awareness.',
          },
        ],
      },
    ],
  },
  {
    month: 3,
    label: 'Month 3',
    theme: 'INTERMEDIATE — Speed, Puzzles & RC',
    color: '#059669',
    summary: 'Apply everything learned. Increase speed. Prelims-level difficulty reached by Month end.',
    weeks: [
      {
        week: 9,
        theme: 'Speed-Distance + Advanced Reasoning',
        dailyQ: 100,
        weekQ: 700,
        mock: { type: 'Sectional Mock', label: 'Reasoning — Full Prelims Level', questions: 100, duration: '55 min', tag: 'quiz' },
        note: 'Boats & Streams is Time-Distance in disguise. Always map new problems to formulas you already know.',
        subjects: [
          {
            key: 'qa',
            topics: [
              'Time, Speed & Distance (average speed, relative speed, trains)',
              'Boats & Streams (upstream/downstream = Speed ± Stream formula)',
            ],
            why: 'Uses ratio + time-work. Boats/streams = speed ± stream. Same concept, new words.',
          },
          {
            key: 'reasoning',
            topics: [
              'Input-Output: Advanced (letters+numbers combined, step-wise complex)',
              'Logical Reasoning (Statement-Assumption, Inference, Argument evaluation)',
            ],
            why: 'Advanced IO has complex mixed patterns. Logical reasoning tests critical thinking.',
          },
          {
            key: 'english',
            topics: [
              'Paragraph Completion (choose best sentence to end a paragraph)',
              'Reading Comprehension: Factual Passages (400-500 words, direct answers)',
            ],
            why: 'RC starts here — begin with factual (easy) before inference-based (hard).',
          },
          {
            key: 'banking',
            topics: [
              'Static Awareness: Capitals, currencies, headquarters of banks/orgs',
              'Important Committees & Reports in Banking (Narasimham, Malegam, Urjit Patel)',
            ],
            why: 'Static GK needs memorization. Spread across weeks — 10 facts per day minimum.',
          },
        ],
      },
      {
        week: 10,
        theme: 'Mixtures + Arrangement Mastery',
        dailyQ: 100,
        weekQ: 700,
        mock: { type: '⭐ FULL PRELIMS MOCK TEST 2', label: 'QA + Reasoning + English', questions: 100, duration: '60 min', tag: 'full' },
        note: 'By now mock scores should be 45-55/100. Anything below 40 means Week 1-4 needs re-revision.',
        subjects: [
          {
            key: 'qa',
            topics: ['Mixtures & Alligations (rule of alligation, mean price method)', 'Replacement method in mixtures (successive dilution)'],
            why: 'Uses ratio + percentage + average. Alligation is a ratio shortcut — very fast to solve.',
          },
          {
            key: 'reasoning',
            topics: ['Seating Arrangement: Multi-row + Box-based puzzles', 'Seating Arrangement: Floor-based + Building puzzles'],
            why: 'Box/floor adds a new dimension to arrangements. Needed for Mains-level difficulty.',
          },
          {
            key: 'english',
            topics: [
              'Reading Comprehension: Inference-based passages (read between lines)',
              'Vocabulary in RC (replace underlined word, find best synonym in context)',
            ],
            why: 'Inference RC is harder — tests understanding beyond surface facts.',
          },
          {
            key: 'banking',
            topics: [
              'Awards & Honours (Padma, Nobel, Bharat Ratna, Booker, Pulitzer)',
              'Sports current affairs (recent tournaments, Indian achievers)',
            ],
            why: 'Awards + Sports = consistent 2-3 questions in awareness section every year.',
          },
        ],
      },
      {
        week: 11,
        theme: 'Series + Tabulation + Deep RC',
        dailyQ: 100,
        weekQ: 700,
        mock: { type: 'Sectional Mock', label: 'QA + English Combined', questions: 100, duration: '55 min', tag: 'quiz' },
        note: 'RC practice: read editorial from The Hindu every morning. Builds speed and comprehension naturally.',
        subjects: [
          {
            key: 'qa',
            topics: ['Sequence & Series (arithmetic, geometric, wrong number, mixed)', 'Missing Number Series (find the pattern, find the blank)'],
            why: 'Sequence and series tests pattern recognition + number sense built over 11 weeks.',
          },
          {
            key: 'reasoning',
            topics: ['Tabulation (reasoning based on given data tables)', 'Data Sufficiency — Advanced (3-statement type)'],
            why: 'Tabulation = reasoning from structured data tables. DS tests logical efficiency.',
          },
          {
            key: 'english',
            topics: ['RC: Practice 2 passages daily (one factual, one inference)', 'Identifying Tone, Theme & Title of passage'],
            why: 'Tone/theme identification = Mains English skill. Practice now — builds over weeks.',
          },
          {
            key: 'banking',
            topics: [
              'Books & Authors (recent notable books, especially by Indian authors/leaders)',
              'Indian Economy: GDP components, Five Year Plans, NITI Aayog, Economic Survey',
            ],
            why: 'Economy knowledge helps in both Banking Awareness AND interviews.',
          },
        ],
      },
      {
        week: 12,
        theme: 'Quadratic Equations + Complex Puzzles',
        dailyQ: 125,
        weekQ: 875,
        mock: { type: '⭐ FULL PRELIMS MOCK TEST 3', label: 'QA + Reasoning + English', questions: 100, duration: '60 min', tag: 'full' },
        note: 'Target mock score now: 55-65/100. Analyze every wrong answer — note topic and reason for error.',
        subjects: [
          {
            key: 'qa',
            topics: ['Quadratic Equations (factoring, discriminant, root comparison)', 'Quantity I vs Quantity II (compare expressions)'],
            why: 'Uses algebra + surds from Month 1. High scoring — 5 questions, same pattern always.',
          },
          {
            key: 'reasoning',
            topics: ['Puzzle: 2 Variables (person + floor, person + month + color)', 'Puzzle: 3 Variables (complex — 6+ persons, 3 attributes)'],
            why: 'Multi-variable puzzles are the hardest in Prelims. Build layer by layer.',
          },
          {
            key: 'english',
            topics: [
              'RC: Critical Reasoning questions (strengthen/weaken argument)',
              'Sentence Correction + Improvement — Advanced (idiomatic errors)',
            ],
            why: 'Critical RC is a Mains English skill. Sentence correction = all grammar applied.',
          },
          {
            key: 'banking',
            topics: ['Current Affairs: Last 3 months intensive revision', 'Banking sector news (recent bank mergers, digital banking, UPI updates)'],
            why: 'Current affairs for Prelims = last 3-6 months. Keep a monthly capsule diary.',
          },
        ],
      },
    ],
  },
  {
    month: 4,
    label: 'Month 4',
    theme: 'ADVANCED PRELIMS + MAINS SUBJECTS LAUNCH',
    color: '#d97706',
    summary: 'Prelims syllabus complete. Mains-specific topics begin. DI, Mains Reasoning, Computer done.',
    weeks: [
      {
        week: 13,
        theme: 'Probability + DI Begins + Mains Intro',
        dailyQ: 125,
        weekQ: 875,
        mock: { type: '⭐ FULL PRELIMS MOCK TEST 4', label: 'QA + Reasoning + English', questions: 100, duration: '60 min', tag: 'full' },
        note: 'P&C must come before Probability since probability uses combinations. Never reverse this order.',
        subjects: [
          {
            key: 'qa',
            topics: ['Permutation & Combination (nPr, nCr, arrangements, selections)', 'Probability (basic events, conditional, complementary)'],
            why: 'P&C uses factorial from Number Systems. Probability uses P&C — learn in this sequence.',
          },
          {
            key: 'mains_r',
            topics: ['Verbal Reasoning: Statement — Course of Action', 'Critical Reasoning: Strengthen / Weaken arguments'],
            why: 'Mains Reasoning has critical thinking questions NOT in Prelims. Introduce now.',
          },
          {
            key: 'mains_di',
            topics: ['Bar Graph DI (single bar, stacked, grouped)', 'Line Graph DI (single line, multi-line comparison)'],
            why: 'Simplest DI types — easy to read visually. Foundation before complex DI formats.',
          },
          {
            key: 'banking',
            topics: ['Current Affairs: Build daily 30-min reading habit', 'Banking Awareness revision: full Month 2 topics + RBI policies'],
            why: 'Current affairs is a daily discipline. Reinforce banking awareness revision here.',
          },
        ],
      },
      {
        week: 14,
        theme: 'Mensuration + Advanced Puzzles + Table/Pie DI',
        dailyQ: 125,
        weekQ: 875,
        mock: { type: 'Sectional Mock', label: 'Mains DI (Bar+Line+Pie+Table)', questions: 60, duration: '50 min', tag: 'quiz' },
        note: "Learn 2D mensuration formulas first, then 3D. 3D shapes are 2D shapes 'revolved' — connect concepts.",
        subjects: [
          {
            key: 'qa',
            topics: [
              'Mensuration 2D (area, perimeter — triangle, circle, trapezium)',
              'Mensuration 3D (cylinder, cone, sphere — volume & surface area)',
            ],
            why: 'Geometry is a standalone topic. 3D uses 2D formulas as base — learn in order.',
          },
          {
            key: 'mains_r',
            topics: ['Double Lineup puzzles (2 sets of parallel attribute matching)', 'Scheduling problems (person + day + time attribute mapping)'],
            why: 'Double lineup and scheduling are Mains-exclusive puzzle types — complex multi-attribute.',
          },
          {
            key: 'mains_di',
            topics: ['Pie Chart DI (percentage + central angle based)', 'Tabular DI (multi-row, multi-column, ratio/percentage mixed)'],
            why: 'Pie charts use percentage skills. Tables are the most data-heavy DI format in Mains.',
          },
          {
            key: 'mains_e',
            topics: [
              'Advanced Grammar: Subject-Verb Agreement, Misplaced Modifiers',
              'Error Detection — Phrase level (identify which part has error)',
            ],
            why: 'Mains English has harder, subtler grammar questions than Prelims.',
          },
        ],
      },
      {
        week: 15,
        theme: 'Full DI (Prelims) + Mains DI Advanced',
        dailyQ: 150,
        weekQ: 1050,
        mock: { type: '⭐ FULL PRELIMS MOCK TEST 5', label: 'FINAL Prelims Mock', questions: 100, duration: '60 min', tag: 'full' },
        note: 'Last Prelims-focused mock. Target 65+/100. Below 60 = review error log from all previous mocks.',
        subjects: [
          {
            key: 'qa',
            topics: [
              'DI: All types — Bar, Line, Pie, Table, Mixed (Prelims Level)',
              'DI: Approximation in DI (speed calculation under time pressure)',
            ],
            why: 'All QA topics done. DI applies everything. Most important topic for score maximization.',
          },
          {
            key: 'mains_r',
            topics: ['Seating Arrangement — Mains Level (circular + linear + conditions)', 'Analytical Reasoning & Decision Making (scenario-based)'],
            why: 'Mains puzzles have more constraints. Decision making tests real-world logical judgment.',
          },
          {
            key: 'mains_di',
            topics: ['Missing Case DI (find the missing cell value by back-calculation)', 'Double Line Up DI (two-variable parallel table)'],
            why: 'Missing DI needs back-calculation — unique skill. Double Line Up = 2-layer table.',
          },
          {
            key: 'mains_e',
            topics: [
              'RC Passages (600-800 words — economy/banking/policy themes)',
              'Vocabulary in Context (replace underlined word — choose nearest in meaning)',
            ],
            why: 'Mains RC is longer, on complex themes. Start practicing now, 2 passages/day.',
          },
        ],
      },
      {
        week: 16,
        theme: 'Caselet DI + Advanced Mains Reasoning',
        dailyQ: 150,
        weekQ: 1050,
        mock: { type: '⭐ FULL MAINS MOCK TEST 1', label: 'All Mains Subjects', questions: 155, duration: '180 min', tag: 'full' },
        note: 'First Mains mock will be tough. Score 90-110/155 is good at this stage. Focus on time management.',
        subjects: [
          {
            key: 'mains_di',
            topics: [
              'Caselet DI (paragraph-form data — convert text to table first)',
              'Radar/Spider Graph DI',
              'Probability in DI context',
              'Permutation & Combination in DI sets',
            ],
            why: 'Caselet DI is hardest — data is in text, not visual. Always draw a table first.',
          },
          {
            key: 'mains_r',
            topics: [
              'Code Inequalities — Extended chains (Mains level)',
              'Input-Output: Mains patterns (letter+number combined, alternating rules)',
              'Data Sufficiency — Mains (3-statement type)',
            ],
            why: 'Mains versions of these topics have more complex patterns than Prelims versions.',
          },
          {
            key: 'mains_e',
            topics: [
              'Cloze Test (banking/economy theme, advanced vocabulary required)',
              'Para Jumbles — 6 sentences (complex logical ordering)',
              'Sentence Improvement (idiomatic phrases, preposition errors)',
            ],
            why: 'Mains English Cloze and Para Jumbles are on complex, specific themes.',
          },
          {
            key: 'banking',
            topics: ['Comprehensive Banking Awareness revision (all months)', 'Financial Awareness full revision', 'Current Affairs last 4 months'],
            why: 'Banking Awareness = 40 questions in Mains. Thorough revision is non-negotiable.',
          },
        ],
      },
    ],
  },
  {
    month: 5,
    label: 'Month 5',
    theme: 'MAINS MASTERY + DESCRIPTIVE + INTERVIEW',
    color: '#dc2626',
    summary: 'Tighten Mains performance, complete Descriptive skills, and begin Interview preparation.',
    weeks: [
      {
        week: 17,
        theme: 'Mains DI Mastery + Full English Mains',
        dailyQ: 175,
        weekQ: 1225,
        mock: { type: '⭐ FULL MAINS MOCK TEST 2', label: 'All Mains Subjects', questions: 155, duration: '180 min', tag: 'full' },
        note: 'Compare Mock 2 score vs Mock 1. No improvement = revisit weakest section urgently.',
        subjects: [
          {
            key: 'mains_di',
            topics: [
              'Full DI revision — all 12 types timed (35 Q in 45 min practice)',
              'Data Sufficiency full revision',
              'DI Mixed Sets (2 types combined in one set)',
            ],
            why: 'Simulate exact exam pressure for DI — speed + accuracy balance.',
          },
          {
            key: 'mains_r',
            topics: [
              'Verbal Reasoning (Inference, Cause & Effect, Course of Action)',
              'Critical Reasoning — complete module',
              'All Mains Puzzle types — timed practice (1 set in 8 min)',
            ],
            why: 'Critical reasoning + complex puzzles together are the toughest part of Mains Reasoning.',
          },
          {
            key: 'mains_e',
            topics: [
              'Fill in the Blanks: Connectors, conjunctions, prepositions',
              'Word Association (advanced — idioms, phrases)',
              'Verbal Ability: Summary of passage (main idea in 2-3 sentences)',
            ],
            why: 'Verbal Ability = summarizing passages — Mains-exclusive. A unique but scoring skill.',
          },
          {
            key: 'banking',
            topics: ['Banking Awareness: Mock tests (40 Q in 35 min — timed)', 'Current Affairs: Daily intensive (must read 2 articles/day)'],
            why: 'Banking Awareness timed practice helps manage the section under exam conditions.',
          },
        ],
      },
      {
        week: 18,
        theme: 'Descriptive Paper + Critical Reasoning',
        dailyQ: 150,
        weekQ: 1050,
        mock: { type: 'Sectional Mock', label: 'Mains Reasoning — Full', questions: 50, duration: '60 min', tag: 'quiz' },
        note: "Write 1 essay + 1 letter every day this week. Actually write — don't just read about writing.",
        subjects: [
          {
            key: 'descriptive',
            topics: [
              'Essay Writing — Topics: Digital Banking, Financial Inclusion in India',
              'Essay Writing — Topics: Economic Reforms, Cybersecurity & Data Privacy',
              'Letter: Formal Complaint to Bank Manager',
              'Letter: Job Application / Letter to RBI Governor',
            ],
            why: 'Practice 1 essay + 1 letter daily. Structure: Intro (3 lines) + Body (3 paras) + Conclusion (2 lines).',
          },
          {
            key: 'mains_r',
            topics: ['Analytical Reasoning — full revision', 'Decision Making: Scenario-based complex judgment problems'],
            why: 'Wrap up Mains Reasoning. Decision Making tests practical problem-solving under constraints.',
          },
          {
            key: 'banking',
            topics: [
              'SBI-specific: History, products, subsidiaries, schemes, digital banking',
              'Static Awareness: Final comprehensive list revision',
            ],
            why: 'SBI-specific knowledge matters for BOTH Banking Awareness (Mains) and Interview.',
          },
          {
            key: 'computer',
            topics: ['Full Computer revision: All topics quick-pass', 'Computer Mock: 30 questions in 25 minutes (timed)'],
            why: 'Computer in Mains is 45 marks combined with Reasoning. Quick revision locks in easy marks.',
          },
        ],
      },
      {
        week: 19,
        theme: 'Full Revision + Weak Area Targeting',
        dailyQ: 200,
        weekQ: 1400,
        mock: { type: '⭐ FULL MAINS MOCK TEST 3', label: 'All Mains Subjects', questions: 155, duration: '180 min', tag: 'full' },
        note: 'This week is ERROR-LOG driven. Only study what your mocks say is weak. Do NOT study new topics.',
        subjects: [
          {
            key: 'qa',
            topics: ['Error-log driven QA revision (bottom 3 weak topics from mocks)', '100 QA questions/day — only weak topics + DI speed practice'],
            why: 'Error log from mocks shows exactly where marks are being lost. Fix those only.',
          },
          {
            key: 'reasoning',
            topics: ['Puzzles + Seating: 2 full sets/day timed (aim: solve each in 8 min)', 'Mains Reasoning weak topics from mock analysis'],
            why: 'Reasoning is most time-sensitive. Practice for speed, not just accuracy.',
          },
          {
            key: 'mains_e',
            topics: [
              'RC: 3 passages/day (1 easy + 1 medium + 1 hard)',
              'All grammar rules — 1-hour quick revision',
              'Vocabulary final list revision (target: 600+ words seen)',
            ],
            why: 'RC is highest weightage in English section — maximize accuracy here.',
          },
          {
            key: 'banking',
            topics: [
              '6-month current affairs comprehensive revision',
              'Banking Awareness mock: Full 40Q tests daily',
              'Monthly banking capsule revision',
            ],
            why: 'Current affairs = time-bound. 6-month window of news = what you must know.',
          },
        ],
      },
      {
        week: 20,
        theme: 'Final Mocks + Descriptive + Interview Begins',
        dailyQ: 150,
        weekQ: 1050,
        mock: { type: '⭐ FULL MAINS MOCK TEST 4 + Descriptive', label: 'All Mains + Descriptive', questions: 155, duration: '210 min', tag: 'full' },
        note: '2 days before exam: no heavy studying. Light revision, rest well, stay calm.',
        subjects: [
          {
            key: 'mains_di',
            topics: ['Mock analysis: All 4 Mains mocks error pattern identification', 'Final DI speed round (35 Q in 40 min)'],
            why: 'Mock analysis is more valuable than new study at this stage.',
          },
          {
            key: 'descriptive',
            topics: [
              'Full Descriptive Paper timed practice: 1 Essay + 1 Letter in 30 min (×2 papers)',
              'Review previous essays for vocabulary, structure, grammar',
            ],
            why: 'Descriptive = 50 marks. 2-3 full timed practices essential for time management.',
          },
          {
            key: 'interview',
            topics: [
              'Why Banking? Why SBI? (prepare 3-4 min structured answer)',
              'About yourself (academic + professional + strengths)',
              'SBI products, subsidiaries, recent news, digital banking',
              'HR questions: Leadership, teamwork, failure experience',
            ],
            why: 'Interview tests personality + knowledge. Prepare answers, not scripts.',
          },
          {
            key: 'banking',
            topics: ['Last 2 weeks of current affairs (very recent news)', 'Banking sector news: last 1 month very specifically'],
            why: 'Panelists often ask about events from the previous week — stay updated till interview day.',
          },
        ],
      },
      {
        week: '21-22',
        theme: 'Interview Preparation — Bonus Weeks',
        dailyQ: 50,
        weekQ: 350,
        mock: { type: 'Mock Interview', label: 'Interview Simulation (Record Yourself)', questions: null, duration: '30 min each', tag: 'interview' },
        note: 'Record your mock interview answers. Watch them back. Eliminate filler words. Practice STAR method.',
        subjects: [
          {
            key: 'interview',
            topics: [
              'Banking Knowledge Q&A (current monetary policy, recent budget, key RBI decisions)',
              'About your state/city economic significance',
              'Why PO role? Career path from PO to senior manager',
            ],
            why: 'Interviewers test depth of banking knowledge — not just surface terms.',
          },
          {
            key: 'interview',
            topics: [
              'HR & Personality: Strengths/weaknesses, 5-year vision, failure + lesson',
              'Leadership & Teamwork scenarios (use STAR method)',
              'Conflict resolution, stress handling situational questions',
            ],
            why: 'HR questions test self-awareness and communication. Genuine answers beat rehearsed ones.',
          },
          {
            key: 'interview',
            topics: [
              'Communication: Record 5 mock interviews, watch for posture, clarity, pace',
              'Public speaking: Eliminate filler words, maintain eye contact habit',
            ],
            why: 'Panel judges communication quality as much as content. Confidence + clarity = selection.',
          },
          {
            key: 'banking',
            topics: [
              'Top 100 Current Affairs Q&A rapid revision',
              'Very latest banking news (week before interview)',
              'Regional/State economic news relevant to your home state',
            ],
            why: 'Panel often asks state-specific economic questions — know your region.',
          },
        ],
      },
    ],
  },
]

const mockColors = {
  quiz: { bg: '#1e3a2a', border: '#22c55e', label: '#4ade80', icon: '📋' },
  prelims: { bg: '#1e1e3a', border: '#6366f1', label: '#a5b4fc', icon: '📝' },
  full: { bg: '#3a1a1a', border: '#ef4444', label: '#fca5a5', icon: '⭐' },
  interview: { bg: '#3a1a30', border: '#f472b6', label: '#f9a8d4', icon: '🎤' },
}

function Checkbox({ checked, onChange, color, size = 18 }) {
  // Slightly increased default size to 18px for better mobile tapping
  return (
    <div
      onClick={(e) => {
        e.stopPropagation()
        onChange(!checked)
      }}
      style={{
        width: size,
        height: size,
        borderRadius: 4,
        border: `2px solid ${checked ? color : '#334155'}`,
        background: checked ? color : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        transition: 'all 0.15s',
        cursor: 'pointer',
      }}>
      {checked && <span style={{ color: '#000', fontSize: size * 0.7, lineHeight: 1, fontWeight: 900 }}>✓</span>}
    </div>
  )
}

function ProgressBar({ value, max, color, height = 4 }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0
  return (
    <div style={{ background: '#1e293b', borderRadius: height, height, overflow: 'hidden', flex: 1 }}>
      <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: height, transition: 'width 0.4s' }} />
    </div>
  )
}

export default function App() {
  const [activeTab, setActiveTab] = useState('schedule')
  const [activeMonth, setActiveMonth] = useState(0)
  const [expandedWeeks, setExpandedWeeks] = useState({})
  const [expandedSubjects, setExpandedSubjects] = useState({})
  const [checks, setChecks] = useState({})
  const [loaded, setLoaded] = useState(false)

  const apiBase = (import.meta?.env?.VITE_API_BASE_URL || 'http://localhost:5050').replace(/\/$/, '')
  const saveTimerRef = useRef(null)
  const lastChecksRef = useRef({})

 useEffect(() => {
   // Load the shared progress record on startup.
   ;(async () => {
     setLoaded(false)
     try {
       const r = await fetch(`${apiBase}/api/progress`, {
         method: 'GET',
       })
       if (!r.ok) {
         console.error('Failed to fetch progress:', r.status, r.statusText)
         return
       }
       const data = await r.json()
       setChecks(data?.checks || {})

       // FIX: Initialize the ref with the fetched data so it isn't empty on close
       lastChecksRef.current = data?.checks || {}

       console.log('Progress loaded:', data?.checks ? Object.keys(data.checks).length : 0, 'items')
     } catch (err) {
       console.error('Error loading progress:', err)
     } finally {
       setLoaded(true)
     }
   })()
 }, [apiBase])

  useEffect(() => {
    const handler = () => {
      try {
        const checksToSave = lastChecksRef.current || {}
        const payload = JSON.stringify({ checks: checksToSave })

        if (navigator.sendBeacon) {
          // FIX: Send as a JSON Blob instead of FormData so express.json() can read it
          const blob = new Blob([payload], { type: 'application/json' })
          navigator.sendBeacon(`${apiBase}/api/progress`, blob)
        } else {
          // Fallback for older browsers
          fetch(`${apiBase}/api/progress`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payload,
            keepalive: true,
          }).catch((err) => console.error('Failed to save progress on unload:', err))
        }
      } catch (err) {
        console.error('Error in beforeunload handler:', err)
      }
    }

    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [apiBase])

  const persist = useCallback(
    (next) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
      saveTimerRef.current = setTimeout(async () => {
        try {
          const response = await fetch(`${apiBase}/api/progress`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ checks: next }),
          })
          
          if (!response.ok) {
            console.error('Save failed with status:', response.status, response.statusText)
            return
          }
          
          const result = await response.json()
          console.log('Progress saved:', Object.keys(next || {}).length, 'items')
          // Verify the checks were saved correctly
          if (result?.checks) {
            // Optionally verify by comparing keys
            const savedKeys = Object.keys(result.checks || {})
            const sentKeys = Object.keys(next || {})
            if (savedKeys.length !== sentKeys.length) {
              console.warn('Save count mismatch:', savedKeys.length, 'saved vs', sentKeys.length, 'sent')
            }
          }
        } catch (err) {
          console.error('Error saving progress:', err)
        }
      }, 300)
    },
    [apiBase],
  )

  const setCheck = (id, field, val) =>
    setChecks((prev) => {
      const n = { ...prev, [id]: { ...(prev[id] || {}), [field]: val } }
      lastChecksRef.current = n
      persist(n)
      return n
    })

  const gc = (id, f) => checks[id]?.[f] || false

  // global stats from SYLLABUS
  const gStats = () => {
    let studied = 0,
      revised = 0,
      mocked = 0,
      total = 0
    SYLLABUS.forEach((s) =>
      s.topics.forEach((_, i) => {
        const id = `syl-${s.key}-${i}`
        total++
        if (gc(id, 'studied')) studied++
        if (gc(id, 'revised')) revised++
        if (gc(id, 'mock')) mocked++
      }),
    )
    return { studied, revised, mocked, total }
  }

  const topicId = (mi, wi, si, ti) => `sch-${mi}-${wi}-${si}-${ti}`

  const weekProg = (week, mi, wi) => {
    let done = 0,
      total = 0
    week.subjects.forEach((s, si) =>
      s.topics.forEach((_, ti) => {
        total++
        if (gc(topicId(mi, wi, si, ti), 'studied')) done++
      }),
    )
    return { done, total }
  }

  const cur = schedule[activeMonth]
  const gs = gStats()

  if (!loaded)
    return (
      <div
        style={{
          background: '#0a0a0f',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#475569',
          fontSize: 14,
        }}>
        Loading your progress…
      </div>
    )

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', color: '#e2e8f0', fontFamily: "'Segoe UI',system-ui,sans-serif" }}>
      {/* ── HEADER ── */}
      <div style={{ background: 'linear-gradient(135deg,#1e1b4b,#0f172a,#1a0a2e)', padding: '24px 16px 18px', borderBottom: '1px solid #1e293b' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <span style={{ fontSize: 28 }}>🎯</span>
            <div>
              <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.3px' }}>SBI PO — 5-Month Study Schedule</h1>
              <p style={{ margin: '4px 0 0', fontSize: 11, color: '#94a3b8', lineHeight: 1.4 }}>
                Building-Blocks Order • Prelims + Mains + Descriptive + Interview • Progress auto-saved
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {[
              { l: 'Studied', v: gs.studied, c: '#22c55e', i: '✅' },
              { l: 'Revised', v: gs.revised, c: '#f59e0b', i: '🔄' },
              { l: 'Mock Done', v: gs.mocked, c: '#a855f7', i: '📋' },
            ].map((s, i) => (
              <div
                key={i}
                style={{ background: '#0f172a', border: `1px solid ${s.c}33`, borderRadius: 12, padding: '10px 14px', flex: 1, minWidth: 100 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 11, color: s.c, fontWeight: 600 }}>
                    {s.i} {s.l}
                  </span>
                  <span style={{ fontSize: 12, color: s.c, fontWeight: 700 }}>
                    {s.v}/{gs.total}
                  </span>
                </div>
                <ProgressBar value={s.v} max={gs.total} color={s.c} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN TABS ── */}
      <div style={{ background: '#080c14', borderBottom: '1px solid #1e293b', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', padding: '0 12px', overflowX: 'auto' }}>
          {[
            { id: 'schedule', label: '📅 Schedule' },
            { id: 'syllabus', label: '📚 Syllabus Tracker' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '14px 20px',
                cursor: 'pointer',
                color: activeTab === t.id ? '#6366f1' : '#475569',
                borderBottom: activeTab === t.id ? '3px solid #6366f1' : '3px solid transparent',
                fontWeight: activeTab === t.id ? 700 : 500,
                fontSize: 14,
                whiteSpace: 'nowrap',
              }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ════════════════════════════
          SYLLABUS TRACKER TAB
      ════════════════════════════ */}
      {activeTab === 'syllabus' && (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '16px 14px' }}>
          <div style={{ background: '#0f172a', borderRadius: 12, padding: '14px 16px', marginBottom: 16, border: '1px solid #1e293b' }}>
            <p style={{ margin: 0, fontSize: 12, color: '#94a3b8', lineHeight: 1.6 }}>
              Tick <span style={{ color: '#22c55e', fontWeight: 700 }}>✅ Studied</span> after first learning a topic &nbsp;•&nbsp;
              <span style={{ color: '#f59e0b', fontWeight: 700 }}>🔄 Revised</span> after revision &nbsp;•&nbsp;
              <span style={{ color: '#a855f7', fontWeight: 700 }}>📋 Mock</span> after attempting questions on it. All ticks are saved automatically.
            </p>
          </div>

          {SYLLABUS.map((sec, si) => {
            const sStudied = sec.topics.filter((_, ti) => gc(`syl-${sec.key}-${ti}`, 'studied')).length
            const sRevised = sec.topics.filter((_, ti) => gc(`syl-${sec.key}-${ti}`, 'revised')).length
            const sMocked = sec.topics.filter((_, ti) => gc(`syl-${sec.key}-${ti}`, 'mock')).length
            const allDone = sStudied === sec.topics.length

            return (
              <div
                key={si}
                style={{ marginBottom: 16, background: '#0d1117', border: `1px solid ${sec.color}28`, borderRadius: 14, overflow: 'hidden' }}>
                {/* Section header */}
                <div style={{ padding: '14px 16px', background: `${sec.color}0e`, borderBottom: `1px solid ${sec.color}1a` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <span style={{ fontSize: 20 }}>{sec.icon}</span>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: sec.color }}>{sec.subject}</span>
                      <span style={{ fontSize: 11, color: '#64748b', marginLeft: 8 }}>{sec.topics.length} topics</span>
                    </div>
                    {allDone && (
                      <span
                        style={{
                          fontSize: 10,
                          background: '#22c55e1a',
                          color: '#4ade80',
                          borderRadius: 6,
                          padding: '4px 8px',
                          border: '1px solid #22c55e33',
                        }}>
                        All Studied ✅
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {[
                      { l: 'Studied', v: sStudied, c: '#22c55e' },
                      { l: 'Revised', v: sRevised, c: '#f59e0b' },
                      { l: 'Mock', v: sMocked, c: '#a855f7' },
                    ].map((r, ri) => (
                      <div key={ri} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 10, color: r.c, width: 45, flexShrink: 0 }}>{r.l}</span>
                        <ProgressBar value={r.v} max={sec.topics.length} color={r.c} height={4} />
                        <span style={{ fontSize: 10, color: r.c, width: 35, textAlign: 'right', flexShrink: 0 }}>
                          {r.v}/{sec.topics.length}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Topics */}
                <div style={{ padding: '10px 16px 14px' }}>
                  {/* header row */}
                  <div style={{ display: 'flex', alignItems: 'center', paddingBottom: 8, borderBottom: '1px solid #1e293b', marginBottom: 6 }}>
                    <div style={{ flex: 1, fontSize: 10, color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                      Topic
                    </div>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {[
                        { l: '✅ Study', c: '#22c55e' },
                        { l: '🔄 Revise', c: '#f59e0b' },
                        { l: '📋 Mock', c: '#a855f7' },
                      ].map((h, hi) => (
                        <span key={hi} style={{ fontSize: 10, color: h.c, width: 55, textAlign: 'center', fontWeight: 600 }}>
                          {h.l}
                        </span>
                      ))}
                    </div>
                  </div>

                  {sec.topics.map((topic, ti) => {
                    const id = `syl-${sec.key}-${ti}`
                    const studied = gc(id, 'studied'),
                      revised = gc(id, 'revised'),
                      mocked = gc(id, 'mock')
                    const complete = studied && revised && mocked
                    return (
                      <div
                        key={ti}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '10px 0',
                          borderBottom: ti < sec.topics.length - 1 ? '1px solid #0f172a' : 'none',
                          background: complete ? `${sec.color}07` : 'transparent',
                          borderRadius: 6,
                        }}>
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, paddingRight: 8 }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: studied ? sec.color : '#1e293b', flexShrink: 0 }} />
                          <span style={{ fontSize: 12, color: complete ? sec.color : studied ? '#cbd5e1' : '#94a3b8', lineHeight: 1.4 }}>
                            {topic}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: 4 }}>
                          {[
                            [studied, 'studied', '#22c55e'],
                            [revised, 'revised', '#f59e0b'],
                            [mocked, 'mock', '#a855f7'],
                          ].map(([val, field, col], ci) => (
                            <div key={ci} style={{ width: 55, display: 'flex', justifyContent: 'center' }}>
                              <Checkbox checked={val} onChange={(v) => setCheck(id, field, v)} color={col} size={18} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* ════════════════════════════
          SCHEDULE TAB
      ════════════════════════════ */}
      {activeTab === 'schedule' && (
        <>
          {/* Month sub-tabs */}
          <div style={{ background: '#080c14', borderBottom: '1px solid #0f172a' }}>
            {/* Added styling for smoother horizontal scrolling on mobile */}
            <div
              style={{
                maxWidth: 900,
                margin: '0 auto',
                display: 'flex',
                overflowX: 'auto',
                padding: '0 12px',
                scrollbarWidth: 'none',
                WebkitOverflowScrolling: 'touch',
              }}>
              {schedule.map((m, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveMonth(i)
                    setExpandedWeeks({})
                    setExpandedSubjects({})
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '14px 18px',
                    cursor: 'pointer',
                    color: activeMonth === i ? m.color : '#64748b',
                    borderBottom: activeMonth === i ? `3px solid ${m.color}` : '3px solid transparent',
                    fontWeight: activeMonth === i ? 700 : 500,
                    fontSize: 13,
                    whiteSpace: 'nowrap',
                  }}>
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ maxWidth: 900, margin: '0 auto', padding: '16px 14px' }}>
            {/* Month banner */}
            <div style={{ background: `${cur.color}0f`, border: `1px solid ${cur.color}28`, borderRadius: 12, padding: '16px', marginBottom: 20 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 5, height: 36, background: cur.color, borderRadius: 3, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 11, color: cur.color, fontWeight: 700, letterSpacing: 0.8, textTransform: 'uppercase' }}>{cur.label}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', marginTop: 2 }}>{cur.theme}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4, lineHeight: 1.4 }}>{cur.summary}</div>
                </div>
              </div>
            </div>

            {cur.weeks.map((week, wi) => {
              const wk = `${activeMonth}-${wi}`
              const isExp = expandedWeeks[wk]
              const { done, total } = weekProg(week, activeMonth, wi)

              return (
                <div key={wi} style={{ marginBottom: 14, background: '#0d1117', border: '1px solid #1e293b', borderRadius: 12, overflow: 'hidden' }}>
                  {/* Week header */}
                  <button
                    onClick={() => setExpandedWeeks((p) => ({ ...p, [wk]: !p[wk] }))}
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      padding: '16px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                    }}>
                    <div
                      style={{
                        background: cur.color + '22',
                        color: cur.color,
                        borderRadius: 8,
                        padding: '4px 10px',
                        fontSize: 11,
                        fontWeight: 700,
                        flexShrink: 0,
                        border: `1px solid ${cur.color}44`,
                      }}>
                      WK {week.week}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#f1f5f9' }}>{week.theme}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                        <ProgressBar value={done} max={total} color={cur.color} height={4} />
                        <span style={{ fontSize: 11, color: cur.color, flexShrink: 0, fontWeight: 700 }}>
                          {done}/{total} studied
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: 10, marginTop: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 11, color: '#64748b' }}>📊 {week.dailyQ} Q/day</span>
                        {week.mock && (
                          <span style={{ fontSize: 11, color: mockColors[week.mock.tag]?.label }}>
                            {mockColors[week.mock.tag]?.icon} {week.mock.type}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      style={{
                        color: '#475569',
                        fontSize: 12,
                        transform: isExp ? 'rotate(180deg)' : 'rotate(0)',
                        transition: 'transform .2s',
                        flexShrink: 0,
                      }}>
                      ▼
                    </span>
                  </button>

                  {isExp && (
                    <div style={{ borderTop: '1px solid #1e293b', padding: '16px 14px' }}>
                      {week.note && (
                        <div
                          style={{
                            background: '#1e293b',
                            borderLeft: `3px solid ${cur.color}`,
                            borderRadius: '0 8px 8px 0',
                            padding: '10px 14px',
                            marginBottom: 16,
                            fontSize: 11,
                            color: '#cbd5e1',
                            fontStyle: 'italic',
                            lineHeight: 1.5,
                          }}>
                          💡 {week.note}
                        </div>
                      )}

                      {/* Subjects */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {week.subjects.map((subj, si) => {
                          const meta = SUBJECTS[subj.key] || SUBJECTS.qa
                          const sk = `${wk}-${si}`
                          const sExp = expandedSubjects[sk]
                          const sDone = subj.topics.filter((_, ti) => gc(topicId(activeMonth, wi, si, ti), 'studied')).length

                          return (
                            <div
                              key={si}
                              style={{ background: meta.bg + '88', border: `1px solid ${meta.color}28`, borderRadius: 10, overflow: 'hidden' }}>
                              <button
                                onClick={() => setExpandedSubjects((p) => ({ ...p, [sk]: !p[sk] }))}
                                style={{
                                  width: '100%',
                                  background: 'transparent',
                                  border: 'none',
                                  padding: '12px 14px',
                                  cursor: 'pointer',
                                  textAlign: 'left',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 10,
                                }}>
                                <span style={{ fontSize: 16 }}>{meta.icon}</span>
                                <div style={{ flex: 1 }}>
                                  <div style={{ fontSize: 13, fontWeight: 600, color: meta.color }}>{meta.label}</div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5 }}>
                                    <ProgressBar value={sDone} max={subj.topics.length} color={meta.color} height={3} />
                                    <span style={{ fontSize: 11, color: meta.color, flexShrink: 0 }}>
                                      {sDone}/{subj.topics.length}
                                    </span>
                                  </div>
                                </div>
                                <span
                                  style={{
                                    color: '#475569',
                                    fontSize: 11,
                                    transform: sExp ? 'rotate(180deg)' : 'rotate(0)',
                                    transition: 'transform .2s',
                                  }}>
                                  ▼
                                </span>
                              </button>

                              {sExp && (
                                <div style={{ borderTop: `1px solid ${meta.color}18`, padding: '14px 14px' }}>
                                  {/* column headers */}
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      paddingBottom: 8,
                                      borderBottom: `1px solid ${meta.color}12`,
                                      marginBottom: 8,
                                    }}>
                                    <div style={{ flex: 1, fontSize: 10, color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Topic</div>
                                    <div style={{ display: 'flex', gap: 0 }}>
                                      {[{ l: '✅ Study', c: '#22c55e' }].map((h, hi) => (
                                        <span key={hi} style={{ fontSize: 10, color: h.c, width: 60, textAlign: 'center', fontWeight: 600 }}>
                                          {h.l}
                                        </span>
                                      ))}
                                    </div>
                                  </div>

                                  {subj.topics.map((t, ti) => {
                                    const id = topicId(activeMonth, wi, si, ti)
                                    const studied = gc(id, 'studied')

                                    return (
                                      <div
                                        key={ti}
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          padding: '10px 0',
                                          borderBottom: ti < subj.topics.length - 1 ? `1px solid ${meta.color}0e` : 'none',
                                        }}>
                                        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', gap: 8, paddingRight: 8 }}>
                                          <div
                                            style={{
                                              width: 6,
                                              height: 6,
                                              borderRadius: '50%',
                                              background: studied ? meta.color : '#1e293b',
                                              flexShrink: 0,
                                              marginTop: 6,
                                            }}
                                          />
                                          <span style={{ fontSize: 12, color: studied ? '#cbd5e1' : '#94a3b8', lineHeight: 1.5 }}>{t}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: 0, flexShrink: 0 }}>
                                          {[[studied, 'studied', '#22c55e']].map(([val, field, col], ci) => (
                                            <div key={ci} style={{ width: 60, display: 'flex', justifyContent: 'center' }}>
                                              <Checkbox checked={val} onChange={(v) => setCheck(id, field, v)} color={col} size={18} />
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )
                                  })}

                                  {/* Why */}
                                  <div
                                    style={{ background: '#0a0a0f', borderRadius: 8, padding: '10px 12px', marginTop: 14, display: 'flex', gap: 8 }}>
                                    <span style={{ fontSize: 12, flexShrink: 0 }}>🔗</span>
                                    <span style={{ fontSize: 11, color: '#94a3b8', fontStyle: 'italic', lineHeight: 1.5 }}>{subj.why}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>

                      {/* Mock test card */}
                      {week.mock &&
                        (() => {
                          const mid = `mock-${activeMonth}-${wi}`
                          const done = gc(mid, 'mock')
                          const mc = mockColors[week.mock.tag]
                          return (
                            <div
                              style={{
                                marginTop: 16,
                                background: mc?.bg || '#1a1a2e',
                                border: `1px solid ${mc?.border || '#6366f1'}`,
                                borderRadius: 10,
                                padding: '14px',
                              }}>
                              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                                <div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                                    <span style={{ fontSize: 14 }}>{mc?.icon}</span>
                                    <span style={{ fontSize: 12, fontWeight: 700, color: mc?.label || '#a5b4fc' }}>WEEKEND: {week.mock.type}</span>
                                  </div>
                                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                                    <span style={{ fontSize: 11, color: '#94a3b8' }}>📚 {week.mock.label}</span>
                                    {week.mock.questions && <span style={{ fontSize: 11, color: '#94a3b8' }}>❓ {week.mock.questions} Q</span>}
                                    <span style={{ fontSize: 11, color: '#94a3b8' }}>⏱ {week.mock.duration}</span>
                                  </div>
                                </div>
                                <div
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setCheck(mid, 'mock', !done)
                                  }}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    background: done ? `${mc?.border}22` : '#0f172a',
                                    border: `1px solid ${done ? mc?.border : '#1e293b'}`,
                                    borderRadius: 8,
                                    padding: '8px 12px',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <Checkbox checked={done} onChange={(v) => setCheck(mid, 'mock', v)} color={mc?.label || '#a5b4fc'} size={16} />
                                  <span style={{ fontSize: 11, color: done ? mc?.label : '#94a3b8', fontWeight: done ? 700 : 400 }}>
                                    {done ? 'Completed ✓' : 'Mark as Done'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          )
                        })()}

                      <div style={{ marginTop: 12, background: '#0a0a0f', borderRadius: 8, padding: '10px 14px' }}>
                        <span style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>📈 TARGET: </span>
                        <span style={{ fontSize: 11, color: '#94a3b8' }}>
                          {week.dailyQ} Q/day · {week.weekQ} Q/week
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}

            <div style={{ textAlign: 'center', padding: '12px 0 24px', color: '#64748b', fontSize: 11 }}>
              Tap week → expand subjects → tick ✅ Studied per topic
            </div>
          </div>
        </>
      )}

      {/* Footer */}
      <div style={{ background: '#080c14', borderTop: '1px solid #1e293b', padding: '14px 16px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            ['✅', 'Studied', '#22c55e'],
            ['🔄', 'Revised', '#f59e0b'],
            ['📋', 'Mock Done', '#a855f7'],
          ].map(([i, l, c]) => (
            <span key={l} style={{ fontSize: 11, color: c }}>
              {i} {l}
            </span>
          ))}
          <span style={{ fontSize: 11, color: '#64748b' }}>• Progress auto-saved •</span>
          <span style={{ fontSize: 11, color: '#64748b' }}>🔗 = Why this order?</span>
        </div>
      </div>
    </div>
  )
}
