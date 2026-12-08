// AI Cohort Shared Data & Utilities for StepSmart LMS
export const MODULE_0_SLIDES = [
  {
    id: 'm0-slide-1',
    slideNumber: 1,
    categoryTag: 'MODULE 0',
    hindi: {
      heading: 'AI: Ab kaam karne ka tareeka badalne wala hai!',
      subheading: 'Discover how AI can help you learn, work and solve everyday problems.',
      description: 'Aaj hum AI ko use karke dekhenge!',
      cards: [
        { title: '1. Learn, Work & Solve', desc: 'Roz ke mushkil kaam aur padhai ko AI ki madad se aasan banayein.', icon: '💡' },
        { title: '2. Zero Technical Background', desc: 'No coding, no technical jargon. Sirf seekhne ki ichha chahiye.', icon: '✨' },
        { title: '3. Let\'s Experiment!', desc: 'Pehle experience karo, phir samjho ki peeche kya ho raha hai.', icon: '🚀' }
      ]
    },
    english: {
      heading: 'AI: How We Work is About to Change Forever!',
      subheading: 'Discover how AI can help you learn, work, and solve everyday problems.',
      description: 'Today we start by actually using AI hands-on!',
      cards: [
        { title: '1. Learn, Work & Solve', desc: 'Tackle daily workplace friction, study challenges, and decisions with AI.', icon: '💡' },
        { title: '2. Zero Technical Background Required', desc: 'No programming or math background required. If you can chat, you can prompt.', icon: '✨' },
        { title: '3. Let\'s Experiment!', desc: 'Experience the capability first, understand the mechanics second.', icon: '🚀' }
      ]
    },
    durationMin: 2,
    timeRange: '00–02 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Set expectations, create curiosity, and establish psychological safety for complete beginners.',
      time: '2 min',
      sayScript: `"Welcome everyone! Aaj hum AI ki technical definitions se start nahi karenge. Hum pehle AI ko use karke dekhenge. Main chahta hoon ki session ke end tak aapke paas kam se kam ek aisa practical use case ho jahan aap kal subah se AI use karna shuru kar sakein."`,
      teachingTip: 'Do not ask who is good at tech. Ask who has casually tested ChatGPT just to break the ice.',
      questionsToAsk: ['Kis kis ne ChatGPT casually use kiya hai?', 'Pehli baar AI se answer milne par kaisa feel hua?'],
      expectedResponses: ['Magic jaisa laga', 'Google se zyada fast laga']
    }
  },
  {
    id: 'm0-slide-2',
    slideNumber: 2,
    categoryTag: 'Imagine',
    hindi: {
      heading: 'Imagine karo, aapke paas ek assistant ho...',
      subheading: 'Jo kabhi busy nahi hota aur aapki help kar sakta hai:',
      cards: [
        { title: '1. Difficult Topics Samjhane Mein', desc: 'Mushkil concepts ko simple Hindi aur school teacher ki tarah explain karta hai.', icon: '💡' },
        { title: '2. Emails & Presentations Likhne Mein', desc: 'Professional emails, slide outlines aur WhatsApp drafts likhta hai.', icon: '✉️' },
        { title: '3. Daily Schedule Organize Karne Mein', desc: 'Aapka poora timetable buffer time ke saath plan karta hai.', icon: '📅' },
        { title: '4. Naye Ideas Sochne Mein', desc: 'Brainstorming aur creative angles generate karne mein madad karta hai.', icon: '🧠' },
        { title: '5. Problems Solve Karne Mein', desc: 'Calculations, decisions aur complex tradeoffs mein guide karta hai.', icon: '🧩' }
      ],
      discussion: 'Aap sabse pehle is assistant se kya karwana chahoge?'
    },
    english: {
      heading: 'Imagine having an assistant available 24/7...',
      subheading: 'Someone who is never busy and always ready to help with:',
      cards: [
        { title: '1. Explaining Difficult Concepts', desc: 'Breaks down tough topics with plain language and intuitive real-life examples.', icon: '💡' },
        { title: '2. Writing Emails & Presentations', desc: 'Drafts polished messages, reports, proposals, and slide decks effortlessly.', icon: '✉️' },
        { title: '3. Organizing Daily Schedules', desc: 'Structures your busy week with realistic priorities and sensible buffers.', icon: '📅' },
        { title: '4. Brainstorming Fresh Ideas', desc: 'Generates creative angles, project roadmaps, and content hooks.', icon: '🧠' },
        { title: '5. Solving Complex Problems', desc: 'Tackles numerical calculations, everyday planning, and logical decisions.', icon: '🧩' }
      ],
      discussion: 'What is the very first task you would ask this assistant to handle for you?'
    },
    durationMin: 5,
    timeRange: '02–07 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Trigger curiosity and open learners\' imaginations to everyday possibilities.',
      time: '5 min',
      sayScript: `"Imagine karo aapke paas ek aisa assistant hai jo kabhi busy nahi hota. Aap usse kisi bhi waqt sawaal pooch sakte ho. Difficult topic ho, email likhna ho, ya poore hafte ki planning — woh 5 second mein organize kar dega."`,
      teachingTip: 'Ask learners from different backgrounds (students, working pros, homemakers) to speak up.',
      questionsToAsk: ['Sabse pehla kaam kya karwaoge is assistant se?', 'Aapka sabse tedious daily task kaunsa hai?'],
      expectedResponses: ['Office emails draft karna', 'College assignments', 'Weekly diet & budget planning']
    }
  },
  {
    id: 'm0-slide-3',
    slideNumber: 3,
    categoryTag: 'Demo 01 · AI as your personal assistant',
    hindi: {
      heading: 'AI as your personal assistant (Live demo · 3 min)',
      subheading: 'Sunday evening hai... Agla hafta kaafi busy hai.',
      description: 'Tasks: Gym 4 baar, Wednesday tak presentation, groceries, 2 hours learning, 3 meetings, family time, electricity bill.',
      cards: [
        { title: 'Chaotic Commitments', desc: 'Itne saare tasks aur deadlines ko ek saath realistic timetable mein kaise manage karoge?', icon: '📅' }
      ],
      promptBox: {
        label: 'COPY THIS PROMPT (Live Classroom Demo)',
        text: `Mera agla hafta kaafi busy hai. Mere paas ye tasks hain: gym 4 baar, Wednesday tak work presentation, groceries, 2 hours learning, 3 meetings, family time aur electricity bill. Mere liye ek realistic weekly schedule banao. Important tasks ko priority do, breaks aur buffer time bhi rakho. Agar schedule unrealistic hai toh mujhe suggest karo ki kya change karna chahiye.`
      },
      discussion: 'Aap apna week plan karne mein kitna time spend karte ho? Kya AI ye kaam easier bana sakta hai?'
    },
    english: {
      heading: 'AI as your personal assistant (Live demo · 3 min)',
      subheading: 'It\'s Sunday evening... Your upcoming week is jammed with conflicting commitments.',
      description: 'Tasks: 4 workouts, Wednesday presentation, groceries, 2 hrs study, 3 meetings, family time, electricity bill.',
      cards: [
        { title: 'The Planning Crisis', desc: 'How do you juggle tight deadlines, chores, and fitness without burning out?', icon: '📅' }
      ],
      promptBox: {
        label: 'COPY THIS PROMPT (Live Classroom Demo)',
        text: `My upcoming week is going to be very busy. I need to complete these tasks: go to gym 4 times, finish an office presentation by Wednesday, grocery shopping, 2 hours learning, attend 3 meetings, spend family time, and pay electricity bills. Create a realistic weekly schedule for me. Prioritize important tasks, keep breaks and buffer time. If the schedule is unrealistic, suggest what to adjust.`
      },
      discussion: 'How much time do you currently waste planning your week? Can AI eliminate this friction?'
    },
    durationMin: 3,
    timeRange: '07–10 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Demonstrate live assistant capabilities on projector screen.',
      time: '3 min',
      sayScript: `"Sunday evening ko har insaan stress mein hota hai ki agle hafte sab kaam kaise honge. Main AI ko apni commitments aur constraints bata raha hoon live screen par — dekhte hain ye timetable kaise banata hai."`,
      teachingTip: 'Highlight how conversational phrasing leads to realistic buffer times in ChatGPT/Claude.',
      questionsToAsk: ['AI ne buffer time kyu rakha?', 'Kya AI ne bina pooche assumptions liye?'],
      expectedResponses: ['Wednesday morning presentation lock ki', 'Buffer time burnout se bachata hai']
    }
  },
  {
    id: 'm0-slide-4',
    slideNumber: 4,
    categoryTag: 'Demo 02 · AI as your personal teacher',
    hindi: {
      heading: 'AI as your personal teacher (Live demo · 3 min)',
      subheading: 'Shopping karte waqt discount samajhna hai!',
      description: 'Ek shirt ki original price ₹1,000 hai. Uspar 20% discount mil raha hai. Discount kitna hoga? Aapko kitne paise pay karne honge? Calculation kaise karoge? AI se sirf answer nahi, concept samjho!',
      promptBox: {
        label: 'COPY THIS PROMPT (Percentages Demonstration)',
        text: `Mujhe percentage samajhne mein difficulty hoti hai. Maan lo ek shirt ki price ₹1,000 hai aur uspe 20% discount mil raha hai. Mujhe bilkul basic level se samjhao ki discount kaise calculate karte hain. School teacher ki tarah step-by-step samjhana, ek simple real-life example dena aur end mein mujhe ek similar question solve karne ke liye dena. Jab tak main answer na doon, solution mat batana.`
      },
      discussion: 'Koi bhi difficult topic samajhna ho, toh kya AI aapka personal teacher ban sakta hai?'
    },
    english: {
      heading: 'AI as your personal teacher (Live demo · 3 min)',
      subheading: 'Understanding discounts while shopping!',
      description: 'A shirt costs ₹1,000 with a 20% discount. What is the discount amount? What do you pay? How do you calculate it? Don\'t just ask AI for the answer—make it teach you the concept!',
      promptBox: {
        label: 'COPY THIS PROMPT (Percentages Demonstration)',
        text: `I find percentages difficult to understand. Imagine a shirt costs ₹1,000 and has a 20% discount. Explain from the very basics how to calculate the discount. Teach me step by step like a school teacher, give me a simple real-life example and then give me a similar question to solve. Don't reveal the solution until I answer.`
      },
      discussion: 'When you struggle with an unfamiliar topic, can AI become your infinitely patient private tutor?'
    },
    durationMin: 3,
    timeRange: '10–13 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Showcase Socratic teaching over mere robotic answer generation.',
      time: '3 min',
      sayScript: `"Notice karo: humne AI ko sirf calculator ki tarah 20% calculate karne nahi bola. Humne bola 'school teacher ki tarah samjhao' aur 'end mein mera test lo bina answer bataye'. Ye prompting ki power hai."`,
      teachingTip: 'Show how AI holds back the answer and waits for the student\'s input.',
      questionsToAsk: ['Kya school textbook se zyada friendly laga?', 'Doosri analogy maang sakte hain?'],
      expectedResponses: ['Pizza analogy se turant samajh aaya', 'Test lene se dimaag chalta hai']
    }
  },
  {
    id: 'm0-slide-5',
    slideNumber: 5,
    categoryTag: 'Demo 03 · AI as your communication assistant',
    hindi: {
      heading: 'AI as your communication assistant (Live demo · 3 min)',
      subheading: 'Manager ko difficult email bhejna hai!',
      description: 'Project Wednesday tak complete hona tha, lekin dependencies delay ho gayi hain. Manager ko batana hai: time par nahi hoga, delay ka reason explain karna hai, Friday ki deadline suggest karni hai, aur bina excuses ke professional sound karna hai.',
      promptBox: {
        label: 'COPY THIS PROMPT (Communication Polish)',
        text: `Mujhe apne manager ko inform karna hai ki project Wednesday tak complete nahi ho payega kyunki kuch dependencies delay ho gayi hain. Ek short professional email draft karo jo: Responsibility accept kare, situation clearly explain kare, Friday ki revised deadline suggest kare, aur professional but friendly tone maintain kare. Email aisa lage ki main khud likh raha hoon, overly formal nahi.`
      },
      discussion: 'Agar AI first draft bana de, toh kya aap apna time writing se hatakar reviewing aur improving mein laga sakte ho?'
    },
    english: {
      heading: 'AI as your communication assistant (Live demo · 3 min)',
      subheading: 'Writing a high-stakes, delicate email to your manager!',
      description: 'The project was due Wednesday, but third-party dependencies are blocked. You need to inform leadership: own the delay gracefully, explain the bottleneck, propose a realistic Friday deadline, and maintain trust.',
      promptBox: {
        label: 'COPY THIS PROMPT (Communication Polish)',
        text: `I need to inform my manager that our project won't be completed by Wednesday because dependencies got delayed. Draft a short, professional email that: takes ownership, clearly explains the delay, proposes a revised Friday deadline, and maintains a friendly yet professional tone. It should sound genuine, not robotic.`
      },
      discussion: 'If AI handles the zero-to-one first draft, can you spend your energy reviewing and refining instead?'
    },
    durationMin: 3,
    timeRange: '13–16 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Demonstrate communication nuance and tone calibration.',
      time: '3 min',
      sayScript: `"Email draft karte waqt sabse zyada time 'kahan se shuru karein' mein lagta hai. AI aapko 3 second mein first draft deta hai jise aap edit kar sakte ho."`,
      teachingTip: 'Highlight how specifying tone constraints ("not overly formal") prevents robotic jargon.',
      questionsToAsk: ['Kya aapko draft mein kuch modify karne ka mann kiya?', 'Writing vs Reviewing mein kitna time bachta hai?'],
      expectedResponses: ['70% time bach gaya', 'Tone bohot respectful aur confident hai']
    }
  },
  {
    id: 'm0-slide-6',
    slideNumber: 6,
    categoryTag: 'Debrief',
    hindi: {
      heading: 'What did we just discover? Teen situations, ek common pattern!',
      subheading: 'Organize · Understand · Communicate',
      cards: [
        { title: '1. Organize', desc: 'Apna chaotic week buffer time ke saath plan karo.', icon: '📋' },
        { title: '2. Understand', desc: 'Naye concepts aur calculations step-by-step seekho.', icon: '🎓' },
        { title: '3. Communicate', desc: 'Better communication aur respectful drafts banao.', icon: '💬' }
      ],
      discussion: 'In teeno examples mein AI ne aapki kis tarah help ki?\nA. Time bachaya?\nB. Difficult kaam easier banaya?\nC. Better ideas aur suggestions diye?'
    },
    english: {
      heading: 'What did we just discover? Three situations, one common pattern!',
      subheading: 'Organize · Understand · Communicate',
      cards: [
        { title: '1. Organize', desc: 'Structure your calendar and task load with sensible buffers.', icon: '📋' },
        { title: '2. Understand', desc: 'Grasp complex math, concepts, and procedures step-by-step.', icon: '🎓' },
        { title: '3. Communicate', desc: 'Express difficult updates with poise, empathy, and clarity.', icon: '💬' }
      ],
      discussion: 'Across these 3 demonstrations, how did AI add the most value for you?\nA. Saved precious time?\nB. Made difficult work approachable?\nC. Provided better ideas and angles?'
    },
    durationMin: 4,
    timeRange: '16–20 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Consolidate the mental model of AI assistance before students start their hands-on drill.',
      time: '4 min',
      sayScript: `"Dekha aapne? Chahe schedule banana ho, discount samajhna ho, ya email likhna ho — pattern ek hi hai: Clear context do, desired format batao, aur AI se collaborate karo."`,
      teachingTip: 'Ask the room to raise hands for Option A, B, or C.',
      questionsToAsk: ['Kiske liye time saving sabse zaroori hai?', 'Kisko better ideas chahiye the?'],
      expectedResponses: ['Time saving sabse bada factor hai', 'Difficult emails likhna easy ho gaya']
    }
  },
  {
    id: 'm0-slide-7',
    slideNumber: 7,
    categoryTag: 'Activity · 10 min · Individual',
    hindi: {
      heading: 'Now it\'s your turn! Don\'t just watch. Khud try karo!',
      subheading: 'Apni life se ek real problem identify karo aur solve karo!',
      description: 'Student (subject samajhna) · Professional (meeting prepare karna) · Job seeker (resume improve) · Homemaker (meal plan) · Business owner (customer retention) · Engineer (technical concept).',
      cards: [
        { title: '1. Problem Chuno', desc: 'Apni life se ek real problem identify karo.', icon: '🎯' },
        { title: '2. ChatGPT Open Karo', desc: 'Apni normal bhasha mein apni situation explain karo.', icon: '📱' },
        { title: '3. Follow-up Poocho', desc: 'Response ko improve karne ke liye follow-up sawaal poochho.', icon: '🔄' }
      ],
      discussion: 'Perfect prompt ki zarurat nahi. Apni problem se start karo.\nActivity ke baad: 1. Kaunsi problem solve ki? 2. Kya AI solution ke closer laya? 3. Response mein kya improve karoge?'
    },
    english: {
      heading: 'Now it\'s your turn! Don\'t just watch. Try it yourself!',
      subheading: 'Identify one genuine friction point from your everyday life and prompt AI!',
      description: 'Student (study topic) · Working Pro (meeting prep) · Job Seeker (resume polish) · Homemaker (weekly menu) · Business Owner (client retention) · Engineer (code/tech concept).',
      cards: [
        { title: '1. Pick a Problem', desc: 'Select one genuine friction point you experienced this week.', icon: '🎯' },
        { title: '2. Open ChatGPT/Claude', desc: 'Explain your context naturally in plain words.', icon: '📱' },
        { title: '3. Ask Follow-ups', desc: 'Direct the AI to refine, shorten, or format the answer.', icon: '🔄' }
      ],
      discussion: 'You don\'t need a perfect prompt. Start with your real problem.\nAfter the activity: 1. Which problem did you tackle? 2. Did AI bring you closer to a solution? 3. What would you refine?'
    },
    durationMin: 10,
    timeRange: '20–30 min',
    xpReward: 20,
    instructorGuide: {
      purpose: 'Get 100% of the room to experiment hands-on on their personal devices.',
      time: '10 min',
      sayScript: `"Ab aapki baari hai. Phone ya laptop kholiye, ChatGPT par jaiye aur apni life ka ek real problem likhiye. Perfect prompt ki tension mat lijiye."`,
      teachingTip: 'Walk the floor. Help students who are staring at blank input boxes. Encourage Hindi typing.',
      questionsToAsk: ['Kisko first answer se satisfaction mili?', 'Kisko follow-up dekar customize karna pada?'],
      expectedResponses: ['Resume bullet points bache', 'Meeting talking points 2 min mein mil gaye']
    }
  },
  {
    id: 'm0-slide-8',
    slideNumber: 8,
    categoryTag: 'Beyond the chatbot',
    hindi: {
      heading: 'AI is not just a chatbot: Aap sirf type hi nahi, aur bhi bahut kuch kar sakte ho!',
      subheading: 'Images · Documents · Data · Voice',
      cards: [
        { title: '1. Images (Tasveerein)', desc: 'Photo upload karke information extract karo (bills, handwriting).', icon: '🖼️' },
        { title: '2. Documents (PDFs)', desc: 'Long PDF ya notes ko simple language mein samjho.', icon: '📄' },
        { title: '3. Data (Numbers)', desc: 'Numbers mein patterns aur hidden insights dhoondo.', icon: '📊' },
        { title: '4. Voice (Awaaz)', desc: 'Bolkar natural conversational flow mein interact karo.', icon: '🎙️' }
      ],
      discussion: 'Aapke paas kis type ka information hota hai jise AI process kar sakta hai?'
    },
    english: {
      heading: 'AI is not just a chatbot: Move beyond text-only interactions!',
      subheading: 'Images · Documents · Data · Voice',
      cards: [
        { title: '1. Images & Photos', desc: 'Upload pictures of receipts, whiteboard diagrams, or documents to extract data.', icon: '🖼️' },
        { title: '2. Documents & PDFs', desc: 'Upload lengthy reports and ask for concise executive summaries.', icon: '📄' },
        { title: '3. Numerical Data', desc: 'Paste raw tables to detect anomalies, revenue drivers, and trends.', icon: '📊' },
        { title: '4. Voice & Audio', desc: 'Speak naturally without looking down to type on small keyboards.', icon: '🎙️' }
      ],
      discussion: 'What format of information (paperwork, voice notes, spreadsheets) drains your time most?'
    },
    durationMin: 5,
    timeRange: '30–35 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Demonstrate multimodal AI features (voice, vision, PDFs).',
      time: '5 min',
      sayScript: `"Log sochte hain AI sirf text chat karta hai. Lekin camera icon dabao aur bill ka photo upload karo, ya microphone dabao aur bol kar baat karo."`,
      teachingTip: 'Show camera and microphone icons on the phone app interface.',
      questionsToAsk: ['Kiske paas office mein lengthy PDFs padhne ka time nahi hota?'],
      expectedResponses: ['Legal agreements', 'Research papers', 'Expense slips']
    }
  },
  {
    id: 'm0-slide-9',
    slideNumber: 9,
    categoryTag: 'Live demo prompts',
    hindi: {
      heading: 'AI ko different types of information do!',
      subheading: '4 Multimodal Demos: Image, Document, Data, Voice',
      cards: [
        { title: 'Demo 1 — Image', desc: 'Upload handwritten notes: "Is image ke notes ko simple language mein summarize karo aur checklist banao."', icon: '🖼️' },
        { title: 'Demo 2 — Document', desc: 'Upload sample PDF: "Is document ko simple Hinglish mein summarize karo. 5 most important points batao."', icon: '📄' },
        { title: 'Demo 3 — Data', desc: 'Upload sales spreadsheet: "Kaunse products sabse zyada revenue generate kar rahe hain? 3 patterns batao."', icon: '📊' },
        { title: 'Demo 4 — Voice', desc: 'Use voice interaction: "Main apne thoughts bolunga. Unhe organize karke ek clear action plan banao."', icon: '🎙️' }
      ],
      discussion: 'Text, images, documents, data, voice — aapko kaunsa interaction sabse useful laga?'
    },
    english: {
      heading: 'Feed AI diverse modalities of information!',
      subheading: '4 Multimodal Demos: Image, Document, Data, Voice',
      cards: [
        { title: 'Demo 1 — Image', desc: 'Upload handwritten notes: "Summarize the notes in this photo into clean, actionable bullet points."', icon: '🖼️' },
        { title: 'Demo 2 — Document', desc: 'Upload sample PDF: "Extract the 5 most critical insights and explain why they matter."', icon: '📄' },
        { title: 'Demo 3 — Data', desc: 'Upload sales spreadsheet: "Identify top revenue drivers and 3 interesting patterns."', icon: '📊' },
        { title: 'Demo 4 — Voice', desc: 'Voice input: "I will talk out loud. Transcribe and turn my brainstorm into a plan."', icon: '🎙️' }
      ],
      discussion: 'Between text, photos, PDFs, spreadsheets, and voice, which modality would speed up your workflow most?'
    },
    durationMin: 5,
    timeRange: '35–40 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Run fast-paced live demos of image parsing and voice interaction.',
      time: '5 min',
      sayScript: `"Dekhiye main ek messy handwritten note ka photo upload kar raha hoon. AI ne 3 second mein text extract kar diya."`,
      teachingTip: 'Use a clear sample image on the projector.',
      questionsToAsk: ['Kisko voice typing try karna pasand aaya?'],
      expectedResponses: ['Voice mode se walk karte waqt notes ban sakte hain']
    }
  },
  {
    id: 'm0-slide-10',
    slideNumber: 10,
    categoryTag: 'Individual reflection',
    hindi: {
      heading: 'Where can AI help in your world? Ab apni daily life ke baare mein socho!',
      subheading: 'Har category mein kam se kam ek example identify karein:',
      cards: [
        { title: 'Tasks I Repeat', desc: 'Main kaunsa kaam baar-baar karta/karti hoon jo mera time leta hai? (Emails, reports, scheduling, meeting notes)', icon: '🔄' },
        { title: 'Things I Want to Understand', desc: 'Kaunsi cheez mujhe samajhne mein difficulty hoti hai? (Financial concepts, technology, English, professional skills)', icon: '❓' },
        { title: 'Things I Want to Accomplish', desc: 'Aisa kya hai jo main karna chahta/chahti hoon, lekin start nahi kar paaya? (Business start, career change, content creation, new skill)', icon: '🎯' }
      ],
      discussion: 'Your task: Har category mein kam se kam ek example likho aur partner se discuss karo.'
    },
    english: {
      heading: 'Where can AI help in your world? Reflect on your daily routine!',
      subheading: 'Identify at least one friction point in each category:',
      cards: [
        { title: 'Tasks I Repeat', desc: 'What routine work drains your time repeatedly? (Status updates, email drafts, formatting, scheduling)', icon: '🔄' },
        { title: 'Things I Want to Understand', desc: 'What concepts confuse you? (Financial statements, software tools, technical jargon, frameworks)', icon: '❓' },
        { title: 'Things I Want to Accomplish', desc: 'What ambition have you delayed starting? (Side business, portfolio overhaul, learning AI, public writing)', icon: '🎯' }
      ],
      discussion: 'Write down one example for each bucket and share with your classmate.'
    },
    durationMin: 5,
    timeRange: '40–45 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Ground the session in personal relevance and prepare for the Activity Journal.',
      time: '5 min',
      sayScript: `"Har insaan ki daily life alag hoti hai. Socho: kaunsa kaam aap baar-baar karte ho? Kaunsi cheez samajh nahi aati? Aur kya naya start karna chahte ho?"`,
      teachingTip: 'Give 3 minutes of quiet reflection time.',
      questionsToAsk: ['Kisi ne repetitive task likha? Share karein.'],
      expectedResponses: ['Client invoices banana', 'Study material summarize karna']
    }
  },
  {
    id: 'm0-slide-11',
    slideNumber: 11,
    categoryTag: 'Group discussion · 5 min',
    hindi: {
      heading: 'Let\'s brainstorm together: Ek problem. Multiple AI possibilities!',
      subheading: 'Groups of 3–4 learners banao aur discuss karo:',
      table: [
        { problem: 'Interview ka preparation', solution: 'AI se mock interview conduct karwao' },
        { problem: 'English improve karni hai', solution: 'Daily conversation practice & tone feedback' },
        { problem: 'Presentation banani hai', solution: 'Slide outline aur bullet points generate karo' },
        { problem: 'Bank statement samajhna', solution: 'Expense categorization & spending analysis' },
        { problem: 'Business start karna hai', solution: 'Business plan & competitor analysis' }
      ],
      discussion: 'Aapke group mein sabse interesting AI use case kaunsa nikal kar aaya?'
    },
    english: {
      heading: 'Let\'s brainstorm together: One problem, multiple AI angles!',
      subheading: 'Form groups of 3–4 learners and evaluate use cases:',
      table: [
        { problem: 'Interview Preparation', solution: 'Conduct realistic mock interviews & receive feedback' },
        { problem: 'English Communication', solution: 'Daily interactive conversation drills & grammar polish' },
        { problem: 'Presentation Deck', solution: 'Structure compelling narrative outlines and slide copy' },
        { problem: 'Bank Statement Analysis', solution: 'Categorize transactions & spot subscription leakages' },
        { problem: 'Launching a Business', solution: 'Draft initial pitch briefs & customer persona discovery' }
      ],
      discussion: 'What was the most creative or unexpected use case shared in your small group?'
    },
    durationMin: 5,
    timeRange: '45–50 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Spark peer learning and diverse application discovery.',
      time: '5 min',
      sayScript: `"Apne paas baithe 3 logo se discuss karo. Ek person problem bataye, doosre suggest karein ki AI isme kaise help karega."`,
      teachingTip: 'Keep energy high and encourage cross-pollination between different professions.',
      questionsToAsk: ['Group mein sabse unique use case kya tha?'],
      expectedResponses: ['Customer feedback analysis', 'Recipe planning from leftover groceries']
    }
  },
  {
    id: 'm0-slide-12',
    slideNumber: 12,
    categoryTag: 'Curiosity experiment',
    hindi: {
      heading: 'The Big Question: How does a machine generate an intelligent response?',
      subheading: 'The sun rises in the ______ -> East! Aapko kaise pata chala?',
      description: 'Agar ek machine bhi agla word predict kar sakti hai, toh:\n• Machine ko kaise pata chalta hai ki agla word kya ho?\n• Kya woh har sentence memorize karti hai?\n• Kya woh Google par answer search karti hai?\n• Kya woh human ki tarah language samajhti hai?',
      cards: [
        { title: 'Next-Token Prediction', desc: 'AI pichhle context ke basis par agle word ki probability calculate karta hai. Just like autocomplete!', icon: '🎲' }
      ],
      discussion: 'Kya machine sach mein sochti hai ya sirf probability calculate karti hai?'
    },
    english: {
      heading: 'The Big Question: How does a machine generate an intelligent response?',
      subheading: 'The sun rises in the ______ -> East! How did you know that instinctively?',
      description: 'If a machine also predicts the next word accurately:\n• How does the model know which word comes next?\n• Does it memorize every sentence in human history?\n• Does it search Google behind the scenes?\n• Does it understand language like a human mind?',
      cards: [
        { title: 'Next-Token Prediction', desc: 'AI calculates the probability distribution of the next token based on given context.', icon: '🎲' }
      ],
      discussion: 'Does the machine genuinely "think", or does it perform hyper-advanced probabilistic completion?'
    },
    durationMin: 5,
    timeRange: '50–55 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Demystify LLM mechanics without intimidating math.',
      time: '5 min',
      sayScript: `"The sun rises in the ______? East! Machine ko kaise pata chala? Kya machine sochti hai? Nahi! AI agla token predict karta hai based on the CONTEXT you provide."`,
      teachingTip: 'Stick to the autocomplete metaphor; avoid transformer deep-dive for now.',
      questionsToAsk: ['Context badalne se agla word kaise badal sakta hai?'],
      expectedResponses: ['Context incomplete hoga toh galat andaza lagayega']
    }
  },
  {
    id: 'm0-slide-13',
    slideNumber: 13,
    categoryTag: 'Commitment',
    hindi: {
      heading: 'Your First AI Commitment: Kal se AI ka use kis kaam ke liye karoge?',
      subheading: 'Complete this sentence:',
      description: '"Ek cheez jiske liye main kal se AI use karna start karunga/karungi..."',
      cards: [
        { title: 'Write It Down', desc: 'Apni commitment ko notebook ya phone par note karein.', icon: '✍️' },
        { title: 'Share With Partner', desc: 'Apne paas baithe person ko batayein taaki accountability bane.', icon: '🤝' },
        { title: 'First Step to Autonomy', desc: 'AI consumer se AI power-user banne ka pehla step!', icon: '🚀' }
      ],
      discussion: 'Ek specific task batayein jo kal subah 9 baje aap AI ke saath execute karoge.'
    },
    english: {
      heading: 'Your First AI Commitment: What will you use AI for tomorrow?',
      subheading: 'Complete this commitment sentence:',
      description: '"One specific thing I will start using AI for starting tomorrow is..."',
      cards: [
        { title: 'Write It Down', desc: 'Record your commitment on your device or workbook.', icon: '✍️' },
        { title: 'Share With a Peer', desc: 'Tell your neighbor to create social accountability.', icon: '🤝' },
        { title: 'First Step to Mastery', desc: 'The transition from passive observer to active AI user.', icon: '🚀' }
      ],
      discussion: 'Name one exact task you will execute tomorrow at 9 AM using AI.'
    },
    durationMin: 5,
    timeRange: '55–60 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Lock in behavioral commitment before class disperses.',
      time: '5 min',
      sayScript: `"Course dekhna aasan hai. Asli change tab aayega jab aap kal subah ek kaam AI ke saath karoge. Sabhi log apni commitment share karein."`,
      teachingTip: 'Ask 3-4 attendees to share their commitment out loud.',
      questionsToAsk: ['Kal subah sabse pehla prompt kya hoga?'],
      expectedResponses: ['Morning task list organize karna', 'Client message draft karna']
    }
  },
  {
    id: 'm0-slide-14',
    slideNumber: 14,
    categoryTag: 'Before we finish',
    hindi: {
      heading: 'Remember these three things!',
      subheading: 'Experiment karo · Verify karo · Think better',
      cards: [
        { title: '1. Experiment Karo', desc: 'Perfect prompt ka wait mat karo. Natural bhasha mein shuru karo.', icon: '🧪' },
        { title: '2. Verify Karo', desc: 'AI ke answers ko blindly trust mat karo. Final decision hamesha aapka hai.', icon: '🛡️' },
        { title: '3. Think Better', desc: 'AI ko apni thinking improve karne ke liye use karo, replace karne ke liye nahi.', icon: '🧠' }
      ],
      discussion: 'Next → Let\'s discover how AI actually works in Week 2!'
    },
    english: {
      heading: 'Before we finish: Remember these three rules!',
      subheading: 'Experiment · Verify · Think Better',
      cards: [
        { title: '1. Experiment Boldly', desc: 'Never wait for a perfect prompt. Start messy and iterate.', icon: '🧪' },
        { title: '2. Verify Critical Facts', desc: 'Do not trust AI blindly. You remain the decision-maker.', icon: '🛡️' },
        { title: '3. Think Better', desc: 'Use AI to elevate your thinking, not to outsource your judgment.', icon: '🧠' }
      ],
      discussion: 'Next → Let\'s dive into advanced workflows and automation in Week 2!'
    },
    durationMin: 5,
    timeRange: '60–65 min',
    xpReward: 20,
    instructorGuide: {
      purpose: 'Wrap up the workshop with clear ethical and critical thinking guardrails.',
      time: '5 min',
      sayScript: `"Ye 3 golden rules yaad rakhiye: Experiment, Verify aur Think Better. Congratulations on completing Module 0!"`,
      teachingTip: 'Instruct learners to fill out the Activity Journal below and check the 7-day AI Gym challenge.',
      questionsToAsk: ['Kisko session se confidence mila?'],
      expectedResponses: ['Dar khatam ho gaya', 'Kal se regular use karunga']
    }
  }
];

// ─── 7-DAY AI GYM CHALLENGES (1 per day; missed days can be attempted later for 8 XP instead of 20 XP) ───
export function getTodayGymDay() {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const istDateString = formatter.format(new Date()); // "YYYY-MM-DD"
    const [year, month, day] = istDateString.split('-').map(Number);
    const currentDate = new Date(Date.UTC(year, month - 1, day));
    const startDate = new Date(Date.UTC(2026, 10, 25)); // Nov 25, 2026 (Month is 0-indexed: 10 = Nov)
    const diffDays = Math.floor((currentDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    if (diffDays < 1) return 1;
    if (diffDays > 19) return 19;
    return diffDays;
  } catch (err) {
    return 2;
  }
}

export function getTodayIstDateString() {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}

export function getCurrentWeekGymDaysIST(challenges = []) {
  const istToday = getTodayIstDateString();
  const [y, m, d] = istToday.split('-').map(Number);
  const utcToday = new Date(Date.UTC(y, m - 1, d));
  const dayOfWeek = utcToday.getUTCDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const offsetFromMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const mondayUtc = new Date(utcToday.getTime());
  mondayUtc.setUTCDate(utcToday.getUTCDate() - offsetFromMonday);

  const labels = ['M', 'T', 'W', 'Th', 'F', 'Sa', 'Su'];
  const weekdaysEn = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const weekdaysHi = ['सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार', 'रविवार'];

  return Array.from({ length: 7 }, (_, idx) => {
    const dt = new Date(mondayUtc.getTime());
    dt.setUTCDate(mondayUtc.getUTCDate() + idx);
    const dateStr = dt.toISOString().split('T')[0];
    const challenge = (challenges || []).find((c) => c.date === dateStr) || null;
    return {
      weekDayNumber: idx + 1,
      shortLabel: labels[idx],
      weekday: weekdaysEn[idx],
      weekdayHi: weekdaysHi[idx],
      dateStr,
      isToday: dateStr === istToday,
      isPast: dateStr < istToday,
      isFuture: dateStr > istToday,
      challenge,
    };
  });
}

export const TODAY_GYM_DAY = getTodayGymDay();

export const INITIAL_GYM_CHALLENGES = [
  {
    day: 1,
    date: '2026-11-25',
    weekday: 'Wednesday',
    weekdayHi: 'बुधवार',
    caseStudyTitle: "Micro-Experiment 1: AI as Personal Learning Companion",
    caseStudyTitleHi: "माइक्रो-एक्सपेरिमेंट 1: AI आपका पर्सनल टीचर व मार्गदर्शक",
    challenge: "Ask AI to explain something you don't understand",
    challengeHi: "AI से कोई ऐसी चीज़ समझें जो आपको समझ नहीं आती",
    questionPrompt: "Pick a complex or confusing concept you encounter in work, studies, or daily life. Ask AI to explain it step-by-step using a real-world analogy. Evaluate whether the explanation clarified the concept or oversimplified it.",
    questionPromptHi: "अपने काम, पढ़ाई या रोज़मर्रा की ज़िंदगी से एक मुश्किल या कन्फ्यूजिंग टॉपिक चुनें। AI से कहें कि वह स्कूल टीचर की तरह स्टेप-बाय-स्टेप आसान रियल-लाइफ उदाहरण के साथ समझाए। देखें कि क्या कॉन्सेप्ट बिल्कुल स्पष्ट हुआ।",
    newExperience: "Learning",
    newExperienceHi: "सीखना (Learning)",
    category: "Concept Breakdown",
    categoryHi: "कॉन्सेप्ट समझना",
    promptSuggestion: "Explain [Topic/Concept] to me like I am 12 years old using a simple real-life analogy. Break it into 3 clear bullet points.",
    promptSuggestionHi: "मुझे [Topic/Concept] बिल्कुल आसान भाषा में एक दैनिक जीवन के उदाहरण के साथ 3 बुलेट पॉइंट्स में समझाओ।",
    completed: false
  },
  {
    day: 2,
    date: '2026-11-26',
    weekday: 'Thursday',
    weekdayHi: 'गुरुवार',
    caseStudyTitle: "Micro-Experiment 2: AI as Communication & Tone Editor",
    caseStudyTitleHi: "माइक्रो-एक्सपेरिमेंट 2: AI आपका राइटिंग व टोन एडिटर",
    challenge: "Use AI to improve an existing piece of writing",
    challengeHi: "अपनी किसी मौजूदा राइटिंग (ईमेल, मैसेज या ड्राफ्ट) को AI से सुधारें",
    questionPrompt: "Take an email, a message, or a proposal draft you recently wrote. Ask AI to polish it for clarity, brevity, and tone (e.g. concise, professional, or persuasive). Note the improvements.",
    questionPromptHi: "अपना कोई पुराना या अधूरा ईमेल, वॉट्सऐप मैसेज या ड्राफ्ट लें। AI को देकर टोन, स्पष्टता और संक्षिप्तता सुधारने को कहें (शॉर्ट, प्रोफेशनल और रेस्पेक्टफुल)। AI द्वारा किए गए सुधार नोट करें।",
    newExperience: "Communication",
    newExperienceHi: "बातचीत व लेखन (Communication)",
    category: "Writing Refinement",
    categoryHi: "लेखन सुधार",
    promptSuggestion: "Here is a rough message draft: '[Paste your draft here]'. Rewrite it in 2 distinct tones: 1) Short & direct for Slack/WhatsApp, 2) Polished & respectful for an official email.",
    promptSuggestionHi: "मेरा यह रफ मैसेज पढ़ो: '[ड्राफ्ट यहाँ पेस्ट करें]'। इसे 2 अलग टोन में दोबारा लिखो: 1) छोटा और डायरेक्ट, 2) ऑफिशियल ईमेल के लिए प्रोफेशनल और स्पष्ट।",
    completed: false
  },
  {
    day: 3,
    date: '2026-11-27',
    weekday: 'Friday',
    weekdayHi: 'शुक्रवार',
    caseStudyTitle: "Micro-Experiment 3: AI as Planning & Scheduling Assistant",
    caseStudyTitleHi: "माइक्रो-एक्सपेरिमेंट 3: AI आपका शेड्यूलिंग व प्लानिंग असिस्टेंट",
    challenge: "Give AI a real planning problem",
    challengeHi: "AI को अपनी असली शेड्यूलिंग व प्लानिंग की समस्या दें",
    questionPrompt: "Give AI a realistic scheduling or organizational dilemma (e.g. 5 competing tasks across 2 days with limited time). Ask it to generate a time-blocked priority plan with buffer blocks.",
    questionPromptHi: "AI को अपने आने वाले दिनों के 5-6 जरूरी काम और उलझनें बताएं। AI से कहें कि वह प्राथमिकताओं और बफर समय (breaks) को ध्यान में रखते हुए एक प्रैक्टिकल टाइम-टेबल बनाए।",
    newExperience: "Organization",
    newExperienceHi: "योजना बनाना (Organization)",
    category: "Time Blocking",
    categoryHi: "टाइम मैनेजमेंट",
    promptSuggestion: "I have these 5 tasks to finish by Friday with limited hours: [List tasks]. Create a prioritized, time-blocked action plan considering high-impact vs low-effort.",
    promptSuggestionHi: "मेरे पास शुक्रवार तक पूरे करने के लिए ये 5 काम हैं: [कामों की लिस्ट]। मेरी प्राथमिकताओं और सीमित समय को ध्यान में रखते हुए एक रियलिस्टिक टाइम-ब्लॉक्ड शेड्यूल बनाओ।",
    completed: false
  },
  {
    day: 4,
    date: '2026-11-28',
    weekday: 'Saturday',
    weekdayHi: 'शनिवार',
    caseStudyTitle: "Micro-Experiment 4: Document Intelligence & Extraction",
    caseStudyTitleHi: "माइक्रो-एक्सपेरिमेंट 4: डॉक्यूमेंट एनालिसिस व मुख्य बातें निकालना",
    challenge: "Ask AI to analyze a sample document",
    challengeHi: "AI से किसी लंबे डॉक्यूमेंट या रिपोर्ट का विश्लेषण करवाएं",
    questionPrompt: "Paste an article excerpt, policy document, or meeting notes into AI. Prompt AI to extract key takeaways, potential risks, and action items in under 150 words.",
    questionPromptHi: "किसी लंबे आर्टिकल, पॉलिसी या मीटिंग नोट्स को AI में पेस्ट करें। AI से कहें कि 100-150 शब्दों में मुख्य फैसले, संभावित जोखिम (risks) और एक्शन पॉइंट्स निकालकर दे।",
    newExperience: "Information extraction",
    newExperienceHi: "जानकारी निकालना (Information Extraction)",
    category: "Document Parsing",
    categoryHi: "दस्तावेज़ विश्लेषण",
    promptSuggestion: "Summarize the key decisions, actionable next steps, and potential blindspots from this text in under 150 words: [Paste text].",
    promptSuggestionHi: "इस टेक्स्ट से मुख्य निर्णय, एक्शन स्टेप्स और संभावित जोखिमों को 150 शब्दों के अंदर बुलेट पॉइंट्स में सारांशित करो: [टेक्स्ट पेस्ट करें]।",
    completed: false
  },
  {
    day: 5,
    date: '2026-11-29',
    weekday: 'Sunday',
    weekdayHi: 'रविवार',
    caseStudyTitle: "Micro-Experiment 5: Structured Decision Matrix & Trade-offs",
    caseStudyTitleHi: "माइक्रो-एक्सपेरिमेंट 5: दो विकल्पों की तुलना व डिसीजन टेबल",
    challenge: "Compare two alternatives using AI",
    challengeHi: "AI की मदद से दो विकल्पों की तुलना और फैसला करें",
    questionPrompt: "Frame a real decision between two options (e.g. two tools, two career paths, or two product approaches). Ask AI to build a structured comparison matrix of pros, cons, and hidden trade-offs.",
    questionPromptHi: "अपने सामने के दो विकल्पों (जैसे दो टूल्स, दो कोर्सेस या दो तरीके) को AI के सामने रखें। AI से उनके फायदे (pros), नुकसान (cons) और टेबल फॉर्मेट में तुलना करवाएं।",
    newExperience: "Decision-making",
    newExperienceHi: "फैसले लेना (Decision Making)",
    category: "Tradeoff Analysis",
    categoryHi: "विकल्प तुलना",
    promptSuggestion: "Help me decide between Option A: [Option 1] and Option B: [Option 2]. Compare them on cost, effort, risk, and long-term value in a table format.",
    promptSuggestionHi: "मुझे विकल्प A: [विकल्प 1] और विकल्प B: [विकल्प 2] के बीच फैसला करना है। टेबल बनाकर लागत, मेहनत, जोखिम और लॉन्ग-टर्म वैल्यू की तुलना करो।",
    completed: false
  },
  {
    day: 6,
    date: '2026-11-30',
    weekday: 'Monday',
    weekdayHi: 'सोमवार',
    caseStudyTitle: "Micro-Experiment 6: Verification & Hallucination Spotting",
    caseStudyTitleHi: "माइक्रो-एक्सपेरिमेंट 6: AI की जांच व फैक्ट चेकिंग",
    challenge: "Challenge an AI answer and verify it",
    challengeHi: "AI के उत्तर को चुनौती दें और उसकी सत्यता की जांच करें",
    questionPrompt: "Ask AI a question on a topic where you already know the facts or nuances. Probe its answer, push back with a counter-argument, and check whether it hallucinates or adjusts its logic.",
    questionPromptHi: "AI से किसी ऐसे टॉपिक पर सवाल पूछें जिसकी आपको पहले से अच्छी समझ हो। उसके उत्तर पर सवाल उठाएं, काउंटर-आर्गुमेंट दें, और देखें कि क्या AI अपनी गलती सुधारता है या गलत जानकारी देता है।",
    newExperience: "Critical thinking",
    newExperienceHi: "गंभीर सोच (Critical Thinking)",
    category: "Fact Checking",
    categoryHi: "सत्यता जांच",
    promptSuggestion: "You claimed [Statement]. Can you cite the verified source or rationale behind this? What are the strongest counter-arguments against your point?",
    promptSuggestionHi: "आपने जो बात कही उसके पीछे क्या ठोस तर्क या सत्यापित स्रोत है? आपके इस पॉइंट के खिलाफ सबसे मजबूत काउंटर-आर्गुमेंट क्या है?",
    completed: false
  },
  {
    day: 7,
    date: '2026-12-01',
    weekday: 'Tuesday',
    weekdayHi: 'मंगलवार',
    caseStudyTitle: "Micro-Experiment 7: Iteration & Solution Refinement",
    caseStudyTitleHi: "माइक्रो-एक्सपेरिमेंट 7: प्रॉम्प्ट व समाधान को 2x बेहतर बनाना",
    challenge: "Improve one solution you created in class",
    challengeHi: "क्लास में बनाए गए किसी एक समाधान या प्रॉम्प्ट को और बेहतर बनाएं",
    questionPrompt: "Take an artifact or prompt you created during Module 0 (or in earlier gym days) and run a 2nd iteration with deeper constraints, edge cases, and persona context to make it 2x better.",
    questionPromptHi: "Module 0 या पिछले जिम डेज में बनाया गया कोई प्रॉम्प्ट या समाधान लें। AI को अतिरिक्त शर्तें (constraints) और रोल देकर उस समाधान को 2x ज्यादा सटीक और उपयोगी बनाएं।",
    newExperience: "Iteration",
    newExperienceHi: "सुधार व दोहराव (Iteration)",
    category: "Continuous Refinement",
    categoryHi: "सटीक सुधार",
    promptSuggestion: "Here is my previous prompt and output: [Paste]. Help me elevate this to level 2: add edge case handling, role constraints, and output formatting.",
    promptSuggestionHi: "मेरा पिछला प्रॉम्प्ट और आउटपुट यह था: [पेस्ट करें]। इसे लेवल 2 पर ले जाने में मदद करो: अतिरिक्त शर्तें जोड़ो और स्ट्रक्चर्ड आउटपुट दो।",
    type: 'text',
    completed: false
  },
  {
    day: 8,
    date: '2026-12-02',
    weekday: 'Wednesday',
    weekdayHi: 'बुधवार',
    caseStudyTitle: "Q1 · MCQ · Tokens (Hindi vs English)",
    caseStudyTitleHi: "Q1 · MCQ · Tokens (Hindi बनाम English)",
    challenge: "एक ही बात Hindi और English में लिखने पर आम तौर पर किसमें ज़्यादा tokens लगने की संभावना है, और क्यों?",
    challengeHi: "एक ही बात Hindi और English में लिखने पर आम तौर पर किसमें ज़्यादा tokens लगने की संभावना है, और क्यों?",
    questionPrompt: "The same sentence is written in two ways:\n\nEnglish: \"Please send me the material list today.\"\nHindi: \"कृपया आज मुझे material की सूची भेजिए।\"\n\nWhich one is likely to use more tokens, and why?",
    questionPromptHi: "एक ही बात दो तरह से लिखी गई:\n\nEnglish: \"Please send me the material list today.\"\nHindi: \"कृपया आज मुझे material की सूची भेजिए।\"\n\nआम तौर पर किसमें ज़्यादा tokens लगने की संभावना है, और क्यों?",
    newExperience: "AI Systems · Prediction",
    newExperienceHi: "AI सिस्टम · अनुमान लगाना",
    category: "Tokens",
    categoryHi: "Tokens",
    type: 'quiz',
    options: [
      "A. दोनों में बराबर, क्योंकि मतलब एक ही है (Equal in both)",
      "B. Hindi में, क्योंकि tokenizer देवनागरी को अक्सर ज़्यादा छोटे टुकड़ों में तोड़ता है",
      "C. English में, क्योंकि English के शब्द लंबे होते हैं",
      "D. जितने शब्द, उतने ही tokens"
    ],
    optionsHi: [
      "A. दोनों में बराबर, क्योंकि मतलब एक ही है",
      "B. Hindi में, क्योंकि tokenizer देवनागरी को अक्सर ज़्यादा छोटे टुकड़ों में तोड़ता है",
      "C. English में, क्योंकि English के शब्द लंबे होते हैं",
      "D. जितने शब्द, उतने ही tokens"
    ],
    correctIndex: 1,
    feedback: "Token count is determined by how the tokenizer works, not by word count. Many tokenizers are built better for English, so Hindi often takes more tokens. The real impact is that a Hindi prompt takes more room in your context window.",
    feedbackHi: "सही जवाब: B — Token गिनती शब्दों से नहीं, tokenizer के तरीके से तय होती है। कई tokenizers English पर ज़्यादा अच्छी तरह बने होते हैं, इसलिए Hindi में अक्सर ज़्यादा tokens लगते हैं। इसका असली असर यह है कि Hindi prompt आपकी window में ज़्यादा जगह लेगा। (सटीक गिनती model के tokenizer पर निर्भर करती है। Tokenizer tool से जाँचा जा सकता है।)",
    completed: false
  },
  {
    day: 9,
    date: '2026-12-03',
    weekday: 'Thursday',
    weekdayHi: 'गुरुवार',
    caseStudyTitle: "Module 2 · Day 1 — Plan something useful: Create a 7-day balcony gardening plan",
    caseStudyTitleHi: "मॉड्यूल 2 · दिन 1 — उपयोगी योजना: 7-दिन का बालकनी गार्डनिंग प्लान बनाएँ",
    challenge: "Write a prompt asking AI to create a 7-day beginner-friendly balcony gardening plan, then try it in ChatGPT.",
    challengeHi: "AI से शुरुआती स्तर का 7-दिन का बालकनी गार्डनिंग प्लान बनवाने के लिए एक स्पष्ट प्रॉम्प्ट लिखें और ChatGPT में आज़माएँ।",
    questionPrompt: "Imagine you want to start a small garden on your balcony, but you don't know where to begin.\nYou want AI to help you create a practical plan.\n\nYour task:\nWrite a prompt asking AI to create a 7-day beginner-friendly gardening plan.\n\nThink about:\n• How much space you have.\n• How much time you can spend daily.\n• Whether you have access to sunlight.\n• What basic materials you already have.\n• How you want the plan to be presented.\n\nYou don't need to include every detail. Decide what information AI actually needs.\n\nTry it in ChatGPT, then paste your prompt (and what you noticed) below!",
    questionPromptHi: "मान लीजिए आप अपनी बालकनी में एक छोटा-सा बगीचा (garden) शुरू करना चाहते हैं, लेकिन समझ नहीं आ रहा कहाँ से शुरुआत करें।\nआप चाहते हैं कि AI आपको एक प्रैक्टिकल प्लान बनाने में मदद करे।\n\nआपका काम (Your task):\nAI से 7-दिन का beginner-friendly गार्डनिंग प्लान बनाने के लिए एक प्रॉम्प्ट लिखें।\n\nइन बातों पर सोचें:\n• आपके पास कितनी जगह (space) है।\n• आप रोज़ाना कितना समय दे सकते हैं।\n• क्या बालकनी में धूप आती है।\n• आपके पास पहले से कौन-सी बेसिक चीज़ें हैं।\n• आप प्लान किस रूप (format) में देखना चाहते हैं।\n\nहर छोटी बात डालना ज़रूरी नहीं — तय करें कि AI को असल में कौन-सी जानकारी चाहिए।\n\nइसे ChatGPT में आज़माएँ, और अपना लिखा प्रॉम्प्ट (तथा अनुभव) नीचे सबमिट करें!",
    newExperience: "Module 2 · Planning",
    newExperienceHi: "मॉड्यूल 2 · योजना बनाना",
    category: "Daily Prompting Practice",
    categoryHi: "दैनिक प्रॉम्प्टिंग अभ्यास",
    type: 'text',
    rubricPoints: [
      "Is the plan practical for your situation?",
      "Did AI consider your limitations (space, daily time, sunlight, materials)?",
      "Is the plan easy to follow in your requested format?"
    ],
    rubricPointsHi: [
      "क्या यह प्लान आपकी परिस्थिति के हिसाब से प्रैक्टिकल है?",
      "क्या AI ने आपकी सीमाओं (जगह, समय, धूप, सामग्री) का ध्यान रखा?",
      "क्या प्लान को समझना और फॉलो करना आसान है?"
    ],
    feedback: "Great planning prompts don't dump every detail — they give AI the real constraints (space, sunlight, daily time, format) so the 7-day plan fits your life.",
    feedbackHi: "अच्छे प्लानिंग प्रॉम्प्ट में हर छोटी बात भरने की ज़रूरत नहीं होती — AI को सही सीमाएँ (जगह, धूप, रोज़ का समय और फॉर्मेट) देने से 7-दिन का प्लान बिल्कुल आपके काम का बनता है।",
    completed: false
  },
  {
    day: 10,
    date: '2026-12-04',
    weekday: 'Friday',
    weekdayHi: 'शुक्रवार',
    caseStudyTitle: "Module 2 · Day 2 — Explain something to someone: Why the moon changes its shape",
    caseStudyTitleHi: "मॉड्यूल 2 · दिन 2 — सरल समझ: बच्चे को समझाएँ कि चाँद का आकार क्यों बदलता है",
    challenge: "Write a prompt asking AI to explain why the moon looks different every night to a child, then try it in ChatGPT.",
    challengeHi: "बच्चे को यह समझाने के लिए AI को प्रॉम्प्ट लिखें कि चाँद हर रात अलग क्यों दिखता है, और ChatGPT में आज़माएँ।",
    questionPrompt: "Imagine a child in your family asks you:\n\"Why does the moon look different every night?\"\n\nYou want AI to help you explain this in a way the child can understand.\n\nYour task:\nWrite a prompt asking AI to explain why the moon appears to change shape.\n\nThink about:\n• Who will listen to the explanation?\n• What age or knowledge level should AI assume?\n• Should it use simple language?\n• Would an everyday example or analogy help?\n• Should the explanation include a small activity or demonstration?\n\nTry it in ChatGPT, then paste your prompt (and your check) below!",
    questionPromptHi: "मान लीजिए आपके परिवार का कोई बच्चा आपसे पूछता है:\n\"चाँद हर रात अलग-अलग आकार का क्यों दिखता है?\"\n\nआप चाहते हैं कि AI इसे ऐसे तरीके से समझाए जो बच्चे को आसानी से समझ आ जाए।\n\nआपका काम (Your task):\nAI से यह समझाने के लिए प्रॉम्प्ट लिखें कि चाँद का आकार बदलता हुआ क्यों दिखता है।\n\nइन बातों पर सोचें:\n• यह जवाब कौन सुनेगा?\n• AI को किस उम्र या स्तर को ध्यान में रखना चाहिए?\n• क्या भाषा बिल्कुल सरल होनी चाहिए?\n• क्या कोई रोज़मर्रा का उदाहरण (analogy) मदद करेगा?\n• क्या इसमें कोई छोटा-सा प्रयोग या गतिविधि (activity) शामिल करनी चाहिए?\n\nइसे ChatGPT में आज़माएँ, और अपना लिखा प्रॉम्प्ट (तथा अनुभव) नीचे लिखें!",
    newExperience: "Module 2 · Explaining",
    newExperienceHi: "मॉड्यूल 2 · आसान व्याख्या",
    category: "Daily Prompting Practice",
    categoryHi: "दैनिक प्रॉम्प्टिंग अभ्यास",
    type: 'text',
    rubricPoints: [
      "Would the child understand the explanation?",
      "Did AI use language suitable for the audience?",
      "Is the example or demonstration helpful and easy to remember?"
    ],
    rubricPointsHi: [
      "क्या बच्चा इस व्याख्या को आसानी से समझ पाएगा?",
      "क्या AI ने सुनने वाले की उम्र के हिसाब से सरल भाषा चुनी?",
      "क्या उदाहरण या छोटी गतिविधि याद रखने में मददगार है?"
    ],
    feedback: "When explaining to others, specifying the audience (age/level), tone, and asking for an everyday analogy or quick home activity transforms AI's output.",
    feedbackHi: "किसी को समझाने वाले प्रॉम्प्ट में श्रोता (बच्चे की उम्र/स्तर), सरल भाषा और रोज़मर्रा के उदाहरण या छोटी एक्टिविटी बताना AI के जवाब को बहुत असरदार बना देता है।",
    completed: false
  },
  {
    day: 11,
    date: '2026-12-05',
    weekday: 'Saturday',
    weekdayHi: 'शनिवार',
    caseStudyTitle: "Module 2 · Day 3 — Create something from an idea: Design a fun treasure hunt at home",
    caseStudyTitleHi: "मॉड्यूल 2 · दिन 3 — क्रिएटिव आइडिया: घर पर मज़ेदार ट्रेज़र हंट डिज़ाइन करें",
    challenge: "Write a prompt asking AI to design a complete home treasure hunt with clues and sequence, then try it in ChatGPT.",
    challengeHi: "परिवार के मिलन के लिए घर पर पूरा ट्रेज़र हंट (clues और क्रम सहित) बनाने के लिए AI को प्रॉम्प्ट लिखें और आज़माएँ।",
    questionPrompt: "Imagine you want to organise a treasure hunt at home for a family get-together.\nYou want AI to help you create the clues and the sequence of the game.\n\nYour task:\nWrite a prompt asking AI to design a complete treasure hunt.\n\nYour instructions should help AI understand:\n• Where the game will take place.\n• How many clues you need.\n• What kind of objects or locations can be used.\n• How difficult or easy the clues should be.\n• What the final output should look like.\n\nThink creatively. You can add your own rules and ideas.\n\nTry it in ChatGPT, then paste your prompt (and your check) below!",
    questionPromptHi: "मान लीजिए आप परिवार के एक मिलन (family get-together) के लिए घर पर एक मज़ेदार ट्रेज़र हंट (treasure hunt) आयोजित करना चाहते हैं।\nआप चाहते हैं कि AI गेम के सुराग (clues) और उनका क्रम तैयार करने में आपकी मदद करे।\n\nआपका काम (Your task):\nAI से पूरा ट्रेज़र हंट डिज़ाइन करने के लिए एक प्रॉम्प्ट लिखें।\n\nआपके निर्देशों से AI को यह समझ आना चाहिए:\n• खेल कहाँ होगा (घर के कौन-से कमरे/हिस्से)।\n• आपको कुल कितने clues चाहिए।\n• किस तरह की चीज़ों या जगहों का इस्तेमाल किया जा सकता है।\n• clues कितने आसान या मुश्किल होने चाहिए।\n• अंतिम आउटपुट किस फॉर्मेट में दिखना चाहिए।\n\nरचनात्मक बनें — आप अपने खुद के नियम और आइडिया भी जोड़ सकते हैं।\n\nइसे ChatGPT में आज़माएँ, और अपना प्रॉम्प्ट (तथा अनुभव) नीचे सबमिट करें!",
    newExperience: "Module 2 · Creating",
    newExperienceHi: "मॉड्यूल 2 · नया बनाना",
    category: "Daily Prompting Practice",
    categoryHi: "दैनिक प्रॉम्प्टिंग अभ्यास",
    type: 'text',
    rubricPoints: [
      "Are the clues understandable?",
      "Can the game actually be played in your home?",
      "Is the difficulty appropriate for the participants?",
      "Did AI follow your instructions and output structure?"
    ],
    rubricPointsHi: [
      "क्या सभी clues साफ और समझने लायक हैं?",
      "क्या यह गेम सच में आपके घर के अंदर खेला जा सकता है?",
      "क्या कठिनाई का स्तर प्रतिभागियों के लिए सही है?",
      "क्या AI ने आपके सभी नियमों और फॉर्मेट का पालन किया?"
    ],
    feedback: "For creative tasks, giving AI clear boundaries (rooms/locations, clue count, difficulty, output format) turns vague ideas into a ready-to-play family game.",
    feedbackHi: "क्रिएटिव कामों में AI को सही दायरा (घर की जगहें, clues की संख्या, कठिनाई और आउटपुट फॉर्मेट) बताने से एक सामान्य विचार तुरंत खेलने लायक गेम बन जाता है।",
    completed: false
  },
  {
    day: 12,
    date: '2026-12-06',
    weekday: 'Sunday',
    weekdayHi: 'रविवार',
    caseStudyTitle: "Module 2 · Day 4 — Reflection: Daily Prompting Practice Takeaways",
    caseStudyTitleHi: "मॉड्यूल 2 · दिन 4 — चिंतन (Reflection): 3 दिनों के प्रॉम्प्टिंग अनुभव",
    challenge: "Answer the 4 reflection questions covering your 3 real-life prompting challenges.",
    challengeHi: "पिछले 3 दिनों के प्रॉम्प्टिंग अभ्यास पर आधारित इन 4 चिंतन प्रश्नों के उत्तर दें।",
    questionPrompt: "Reflect on the 3 prompting challenges you practised (Balcony Gardening Plan, Moon Shape Explanation, Home Treasure Hunt) and answer all 4 questions below:\n\n1. Which of your previous three prompts required the most background information?\n2. In which activity was it important to specify the audience?\n3. Did you need to use all five building blocks in every prompt?\n4. What did you change when AI's first response wasn't useful?",
    questionPromptHi: "पिछले 3 प्रॉम्प्टिंग चैलेंज (बालकनी गार्डनिंग प्लान, चाँद का आकार समझना, घर का ट्रेज़र हंट) के अनुभव के आधार पर इन 4 सवालों के जवाब लिखें:\n\n1. आपके पिछले तीन प्रॉम्प्ट्स में से किसमें सबसे ज़्यादा background जानकारी देने की ज़रूरत पड़ी?\n2. किस गतिविधि में यह बताना ज़रूरी था कि सुनने वाला/दर्शक (audience) कौन है?\n3. क्या आपको हर प्रॉम्प्ट में सभी पाँच building blocks का इस्तेमाल करना पड़ा?\n4. जब AI का पहला जवाब उपयोगी नहीं लगा, तब आपने क्या बदलाव किया?",
    newExperience: "Module 2 · Reflection",
    newExperienceHi: "मॉड्यूल 2 · आत्मचिंतन",
    category: "Prompting Reflection",
    categoryHi: "प्रॉम्प्टिंग समीक्षा",
    type: 'text',
    rubricPoints: [
      "Background info mattered most where real-life constraints shaped feasibility (Gardening / Home Treasure Hunt locations).",
      "Specifying audience was essential when explaining Moon shapes to a child (age, simple words, analogy).",
      "You don't need every building block in every prompt — choose only what helps AI give a better result.",
      "Iteration works: clarify missing constraints, adjust tone/format, or ask follow-ups when the first reply misses."
    ],
    rubricPointsHi: [
      "जहाँ असल परिस्थितियाँ मायने रखती थीं (गार्डनिंग की जगह/धूप या घर के ट्रेज़र हंट के कमरे), वहाँ सबसे ज़्यादा background जानकारी लगी।",
      "चाँद का आकार बच्चे को समझाने वाली गतिविधि में audience (उम्र और सरल स्तर) बताना सबसे ज़रूरी था।",
      "हर प्रॉम्प्ट में सभी पाँच building blocks डालना ज़रूरी नहीं होता — केवल वही जानकारी दें जो काम की हो।",
      "पहला जवाब अधूरा लगने पर स्पष्ट शर्तें जोड़ना, फॉर्मेट बदलना या follow-up पूछना परिणाम को बेहतर बनाता है।"
    ],
    feedback: "Notice the pattern: effective prompting isn't a rigid checklist of all 5 blocks — it's choosing the right context, audience, and constraints for the task, then iterating based on the output.",
    feedbackHi: "मुख्य सीख: असरदार प्रॉम्प्टिंग कोई रटी-रटाई चेकलिस्ट नहीं है — यह सही काम के लिए सही संदर्भ, दर्शक (audience) और शर्तें चुनने, और ज़रूरत पड़ने पर सुधार (iteration) करने का कौशल है।",
    completed: false
  },
  {
    day: 13,
    date: '2026-12-07',
    weekday: 'Monday',
    weekdayHi: 'सोमवार',
    caseStudyTitle: "Module 1+2 Deep Dive · Model vs App, Citations & Health Report Privacy",
    caseStudyTitleHi: "मॉड्यूल 1+2 गहन अभ्यास · Model बनाम App, सटीक स्रोत और हेल्थ रिपोर्ट प्राइवेसी",
    challenge: "Spot 3 mistakes when someone uploads a personal health report to a public chatbot and thinks all GPT-based apps behave identically.",
    challengeHi: "किसी के द्वारा पब्लिक चैटबॉट में पर्सनल हेल्थ रिपोर्ट अपलोड करने और सभी AI ऐप्स को एक जैसा मानने की 3 बड़ी गलतियाँ पहचानें।",
    questionPrompt: "A friend uploads their family member's full blood test & medical report (with full name, phone number, address, and lab ID visible) into a free public chatbot and says:\n\"Relax! ChatGPT and Perplexity both use the same kind of GPT AI engine anyway — so switching apps changes nothing about privacy, source links, or whether it knows today's latest health guidelines.\"\n\n1. Identify 3 distinct mistakes in your friend's statement (using Model vs App, app-level search/citations, and the Privacy rule).\n2. Recommend the exact tool + safe workflow for:\n   (a) Checking today's latest official health guidelines with verified sources\n   (b) Safely understanding medical terms on a personal health report.",
    questionPromptHi: "आपका एक दोस्त परिवार के किसी सदस्य की पूरी ब्लड टेस्ट / हेल्थ रिपोर्ट (जिस पर नाम, फ़ोन नंबर, पता और लैब ID साफ़ दिख रहा है) एक फ्री पब्लिक चैटबॉट में अपलोड करके कहता है:\n\"अरे कोई बात नहीं! ChatGPT और Perplexity दोनों अंदर से एक ही तरह के GPT दिमाग से चलते हैं — इसलिए ऐप बदलने से न तो प्राइवेसी बदलती है, न सोर्स लिंक, और न ही आज की ताज़ा हेल्थ गाइडलाइन जानने की क्षमता!\"\n\n1. इस बात में 3 बड़ी गलतियाँ पहचानें (Model बनाम App, ऐप के सर्च/साइटेशन टूल्स, और प्राइवेसी नियम के आधार पर)।\n2. सही टूल और सुरक्षित तरीका बताएँ:\n   (क) आज की ताज़ा ऑफ़िशियल हेल्थ गाइडलाइन सटीक स्रोतों के साथ जाँचने के लिए\n   (ख) पर्सनल हेल्थ रिपोर्ट के कठिन मेडिकल शब्द सुरक्षित रूप से समझने के लिए।",
    newExperience: "Module 2 · Architecture & Privacy",
    newExperienceHi: "मॉड्यूल 2 · टूल बनावट और प्राइवेसी",
    category: "Model vs App · Privacy",
    categoryHi: "Model बनाम App · प्राइवेसी",
    type: 'text',
    rubricPoints: [
      "Mistake 1 (Model ≠ App): An app wraps the model with extra tools like live web search, memory, citations, and data policies.",
      "Mistake 2 (Citations & Fresh Guidelines): Standard chat without live web search relies on older training data; search-grounded apps (like Perplexity / web-search mode) fetch current guidelines with links.",
      "Mistake 3 (Personal Health Privacy): Never upload personal details (name, phone, address, patient ID) to public AI; crop/remove identifiers first and always confirm medical conclusions with a doctor."
    ],
    rubricPointsHi: [
      "गलती 1 (Model ≠ App): ऐप सिर्फ़ मॉडल नहीं है — वह वेब सर्च, मेमोरी, सोर्स लिंक और प्राइवेसी नियम जैसी अतिरिक्त सुविधाएँ जोड़ता है।",
      "गलती 2 (ताज़ा गाइडलाइन और सोर्स): बिना लाइव वेब सर्च वाला चैट पुराने डेटा पर चलता है; ताज़ा गाइडलाइन और लिंक के लिए Perplexity या वेब-सर्च टूल ज़रूरी है।",
      "गलती 3 (हेल्थ रिपोर्ट प्राइवेसी): नाम, फ़ोन, पता जैसी व्यक्तिगत पहचान छुपाकर/हटाकर ही रिपोर्ट समझें, और इलाज का अंतिम निर्णय हमेशा डॉक्टर से ही जाँचें।"
    ],
    feedback: "Model is just the engine; the App controls search access, verified citations, and data handling. Always strip personal identifiers from medical or personal documents before asking AI to explain them.",
    feedbackHi: "याद रखें: Model केवल इंजन है, जबकि App तय करता है कि वेब सर्च, सटीक सोर्स लिंक और आपका डेटा कैसे संभाला जाएगा। किसी भी हेल्थ या निजी दस्तावेज़ को AI में डालने से पहले व्यक्तिगत पहचान हमेशा हटाएँ।",
    completed: false
  },
  {
    day: 14,
    date: '2026-12-08',
    weekday: 'Tuesday',
    weekdayHi: 'मंगलवार',
    caseStudyTitle: "Module 1 Deep Dive · Debugging Context Window Overflow",
    caseStudyTitleHi: "मॉड्यूल 1 गहन अभ्यास · Context Window भरने की समस्या सुलझाना",
    challenge: "Show the exact token math behind why an 8,192-token chat forgets Message #1 and cuts off mid-sentence, plus design a 2-step recovery workflow.",
    challengeHi: "हिसाब लगाकर दिखाएँ कि 8,192 tokens की chat में पहला नियम क्यों गायब हुआ और जवाब बीच में क्यों कटा, साथ ही 2-step समाधान लिखें।",
    questionPrompt: "In a demo model with an 8,192-token context window, you pasted 4,500 tokens of study/project notes in Message #1, exchanged 2,800 tokens across 20 follow-ups, and now ask for a 1,600-token detailed final summary following the exact rules from Message #1.\nMid-way, the AI ignores your rules from Message #1 and cuts off abruptly mid-sentence.\n\n(a) Show the exact token math explaining BOTH failures (why Message #1 vanished AND why the answer cut off).\n(b) Write the exact 2-step recovery workflow (your summary handoff prompt + what you carry into a fresh chat) so you get the full 1,600-token output cleanly.",
    questionPromptHi: "एक demo model की context window 8,192 tokens की है। आपने पहले संदेश (Message #1) में 4,500 tokens के नोट्स पेस्ट किए, फिर 20 सवाल-जवाब में 2,800 tokens और खर्च हुए, और अब आप Message #1 के नियमों के अनुसार 1,600 tokens का विस्तृत सारांश माँग रहे हैं।\nजवाब के बीच में AI पहले संदेश के नियम भूल जाता है और वाक्य बीच में ही अधूरा कट जाता है।\n\n(क) सटीक token हिसाब के साथ दोनों समस्याओं का कारण समझाएँ (Message #1 क्यों गायब हुआ और जवाब अधूरा क्यों कटा)।\n(ख) 2-step समाधान लिखें (पुरानी chat से summary निकालने का प्रॉम्प्ट + नई chat में क्या लेकर जाएँ) ताकि पूरा 1,600-token जवाब सही मिले।",
    newExperience: "Module 1 · Context Budget",
    newExperienceHi: "मॉड्यूल 1 · Context Window गणित",
    category: "Input vs Output Tokens",
    categoryHi: "Input और Output Tokens",
    type: 'text',
    rubricPoints: [
      "Math: 4,500 + 2,800 = 7,300 input tokens used; adding 1,600 output tokens requires 8,900 tokens total (~708 tokens over the 8,192 desk limit).",
      "Cause: Only ~892 tokens remained for the output (causing mid-sentence cut-off) and older messages at the top (Message #1 rules) got pushed off the context desk.",
      "2-Step Recovery: (1) Ask AI to summarize only key decisions + constraints into 150–200 tokens, (2) Start a fresh chat pasting Message #1 rules + that compact summary before requesting the 1,600-token final output."
    ],
    rubricPointsHi: [
      "हिसाब: 4,500 + 2,800 = 7,300 input tokens भर चुके हैं; 1,600 output tokens जोड़ने पर कुल 8,900 tokens चाहिए (8,192 की सीमा से ~708 ज़्यादा)।",
      "कारण: जवाब के लिए सिर्फ़ ~892 tokens बचे थे (इसलिए जवाब बीच में कटा) और पुरानी बातें (Message #1 के नियम) window से बाहर हो गईं।",
      "2-Step समाधान: (1) AI से अब तक के मुख्य निर्णयों का छोटा 150–200 token summary लें, (2) नई chat खोलकर सिर्फ़ ज़रूरी नियम + वह summary पेस्ट करें और तब 1,600-token अंतिम आउटपुट माँगें।"
    ],
    feedback: "Remember: input history AND your requested output share the same context desk. Compressing history into a tight summary and opening a fresh chat instantly frees room for rich replies.",
    feedbackHi: "ध्यान रखें: पुरानी बातचीत (Input) और नया जवाब (Output) दोनों एक ही मेज़ (context window) की जगह लेते हैं। मुख्य बातों का छोटा सारांश बनाकर नई chat शुरू करने से तुरंत पूरी जगह मिल जाती है।",
    completed: false
  },
  {
    day: 15,
    date: '2026-12-09',
    weekday: 'Wednesday',
    weekdayHi: 'बुधवार',
    caseStudyTitle: "Module 1 Deep Dive · Tokenizer Economics & Context Trade-off",
    caseStudyTitleHi: "मॉड्यूल 1 गहन अभ्यास · Tokenizer गणित और छोटा बनाम सटीक प्रॉम्प्ट",
    challenge: "Correct a misconception about Hindi vs English tokens, explain why ultra-short prompts waste tokens, and test one live pair on OpenAI Tokenizer.",
    challengeHi: "Hindi बनाम English tokens की गलतफहमी सुधारें, बताएँ कि बहुत छोटा प्रॉम्प्ट ज़्यादा tokens क्यों बर्बाद करता है, और एक लाइव उदाहरण टेस्ट करें।",
    questionPrompt: "Two learners are debating:\n• Riya writes a tiny 5-word prompt (\"Exam ki taiyari batao\") claiming \"shorter prompts always save tokens!\"\n• Aman claims \"Hindi takes more tokens than English only because Hindi words are physically longer.\"\n\n1. Correct Aman's misconception: what actually determines token count, and why do Devanagari/Hindi prompts often consume more tokens?\n2. Explain why Riya's ultra-short prompt usually wastes MORE tokens overall than a detailed 45-word prompt with clear context.\n3. Test one 15–20 word Hindi/Hinglish sentence vs its English meaning on OpenAI Tokenizer (platform.openai.com/tokenizer) and write both token counts you observed.",
    questionPromptHi: "दो दोस्त बहस कर रहे हैं:\n• रिया सिर्फ़ 5 शब्दों का प्रॉम्प्ट लिखती है (\"Exam ki taiyari batao\") और कहती है कि \"छोटे प्रॉम्प्ट हमेशा tokens बचाते हैं!\"\n• अमन कहता है कि \"Hindi में ज़्यादा tokens इसलिए लगते हैं क्योंकि Hindi के शब्द लंबे होते हैं।\"\n\n1. अमन की गलतफहमी सुधारें: token गिनती असल में किस चीज़ से तय होती है, और देवनागरी/Hindi अक्सर ज़्यादा tokens क्यों लेती है?\n2. समझाएँ कि रिया का बहुत छोटा प्रॉम्प्ट असल में 45-शब्दों के स्पष्ट context वाले प्रॉम्प्ट से ज़्यादा tokens क्यों बर्बाद करता है?\n3. OpenAI Tokenizer (platform.openai.com/tokenizer) पर कोई एक 15–20 शब्दों का Hindi/Hinglish वाक्य बनाम उसका English अनुवाद टेस्ट करें और दोनों के token counts लिखें।",
    newExperience: "Module 1 · Tokenizers",
    newExperienceHi: "मॉड्यूल 1 · Tokenizer प्रयोग",
    category: "Token Economics",
    categoryHi: "Token और Context मूल्य",
    type: 'text',
    rubricPoints: [
      "Aman's fix: Token count depends on how the tokenizer splits text (trained mostly on English patterns), so Devanagari characters/matras often split into more pieces — not word length.",
      "Riya's trap: Vague prompts trigger generic long replies plus 3–4 follow-up corrections, costing far more input + output tokens than giving rich context once.",
      "Live observation: Clear comparison of Hindi/Devanagari token count vs English equivalent from the Tokenizer tool."
    ],
    rubricPointsHi: [
      "अमन का सुधार: token गिनती शब्द की लंबाई से नहीं बल्कि tokenizer के टुकड़े करने के तरीके से तय होती है — देवनागरी मात्राएँ/अक्षर अक्सर ज़्यादा टुकड़ों में टूटते हैं।",
      "रिया की गलती: अधूरे प्रॉम्प्ट से AI लंबा-चौड़ा सामान्य जवाब देता है और आपको 3–4 बार सुधार के लिए दोबारा पूछना पड़ता है, जिससे कुल tokens ज़्यादा खर्च होते हैं।",
      "लाइव जाँच: OpenAI Tokenizer में Hindi बनाम English वाक्य के वास्तविक token counts की तुलना।"
    ],
    feedback: "Never sacrifice essential context just to shrink your prompt by 30 tokens — unclear prompts multiply wasted output tokens across repeated retries.",
    feedbackHi: "30 tokens बचाने के चक्कर में ज़रूरी जानकारी न छोड़ें — अस्पष्ट प्रॉम्प्ट के कारण बार-बार सुधार पूछने में कई गुना ज़्यादा tokens खर्च हो जाते हैं।",
    completed: false
  },
  {
    day: 16,
    date: '2026-12-10',
    weekday: 'Thursday',
    weekdayHi: 'गुरुवार',
    caseStudyTitle: "Module 1+2 Deep Dive · Next-Token Prediction & The Fake Link Trap",
    caseStudyTitleHi: "मॉड्यूल 1+2 गहन अभ्यास · Next-Token Prediction और नकली लिंक का जाल",
    challenge: "Diagnose why a fluent LLM invented a fake statistic + 404 PDF link, and explain how App grounding + Verification stop it.",
    challengeHi: "पहचानें कि एक अच्छा बोलने वाले LLM ने नकली आँकड़ा और 404 लिंक क्यों बना दिया, और इसे रोकने के 2 उपाय लिखें।",
    questionPrompt: "Someone asks a standard offline chatbot (without live web search): \"Give me the exact scholarship amount announced in ABC University's December 2026 notice yesterday, with the official PDF link.\"\nThe AI confidently writes in polished English: \"ABC University announced ₹35,000 per semester\" along with a realistic-looking PDF link — which opens a 404 Not Found page!\n\nPart 1 — Which option (A, B, C, or D) BEST explains WHY this happened even though AI wasn't trying to lie?\nA. Its internal database had a typo from yesterday's update\nB. High Token IDs forced the math layer to round the rupee amount\nC. Next-token prediction optimizes for what sounds statistically plausible in that pattern (\"₹...\" + PDF URL structure) rather than retrieving verified facts\nD. Too much punctuation overflowed the output window\n\nPart 2 (2 lines) — How do App-level search grounding (Module 2) and Verification rules prevent you from submitting or sharing false info?",
    questionPromptHi: "किसी ने बिना लाइव वेब सर्च वाले सामान्य चैटबॉट से पूछा: \"कल ABC University के दिसंबर 2026 नोटिस में घोषित सटीक स्कॉलरशिप राशि और ऑफ़िशियल PDF लिंक दो।\"\nAI ने बहुत आत्मविश्वास से साफ़ भाषा में लिखा: \"₹35,000 प्रति सेमेस्टर\" और साथ में एक असली-जैसा दिखने वाला PDF लिंक दिया — लेकिन क्लिक करने पर 404 Not Found खुलता है!\n\nभाग 1 — कौन-सा विकल्प (A, B, C, या D) सबसे सही बताता है कि ऐसा क्यों हुआ (जबकि AI जानबूझकर झूठ नहीं बोल रहा था)?\nA. इसके अंदरूनी डेटाबेस में कल के अपडेट की टाइपिंग गलती थी\nB. बड़े Token IDs के कारण संख्या अपने आप बदल गई\nC. Next-token prediction सच जाँचने के बजाय वही पैटर्न चुनता है जो सुनने/दिखने में सबसे स्वाभाविक लगे (\"₹...\" और नकली URL पैटर्न)\nD. ज़्यादा punctuation के कारण जवाब कट गया\n\nभाग 2 (2 लाइन) — Module 2 का Search Grounding और Verification नियम ऐसी गलती को आगे शेयर होने से कैसे रोकते हैं?",
    newExperience: "Module 1 · Hallucination Root Cause",
    newExperienceHi: "मॉड्यूल 1 · Hallucination का असली कारण",
    category: "Prediction vs Truth",
    categoryHi: "अनुमान बनाम सत्य",
    type: 'text',
    rubricPoints: [
      "Correct Option: C — An LLM has no verified lookup table for private/yesterday events; it predicts plausible-looking text tokens and URL patterns.",
      "Grounding fix: Use a search-grounded app (Perplexity / Web Search) when asking for recent dates, figures, or URLs.",
      "Verification rule: Always click and inspect primary source links before citing numbers or submitting work."
    ],
    rubricPointsHi: [
      "सही विकल्प: C — LLM के पास कल के या अनदेखे नोटिस का कोई पक्का डेटाबेस नहीं होता; वह केवल स्वाभाविक दिखने वाले शब्द और URL पैटर्न अनुमान से जोड़ता है।",
      "Grounding उपाय: ताज़ा तारीख, आँकड़े या लिंक के लिए Perplexity या लाइव वेब-सर्च वाले ऐप का उपयोग करें।",
      "जाँच नियम: किसी भी लिंक या आँकड़े पर भरोसा करने से पहले खुद खोलकर मूल स्रोत से मिलान ज़रूर करें।"
    ],
    feedback: "Correct answer: C! Fluency is never proof of accuracy. When you need live facts or URLs, combine web-grounded AI tools with a manual click-and-verify habit.",
    feedbackHi: "सही जवाब: C! अच्छी भाषा का मतलब सच होना नहीं है। ताज़ा तथ्यों और लिंक के लिए हमेशा वेब-सर्च समर्थित टूल चुनें और लिंक खुद खोलकर ज़रूर जाँचें।",
    completed: false
  },
  {
    day: 17,
    date: '2026-12-11',
    weekday: 'Friday',
    weekdayHi: 'शुक्रवार',
    caseStudyTitle: "Module 2 Deep Dive · Live 2-Tool Stress Test (Usefulness > Length)",
    caseStudyTitleHi: "मॉड्यूल 2 गहन अभ्यास · 2 AI टूल्स का लाइव मुकाबला (लंबाई नहीं, उपयोगिता देखें)",
    challenge: "Run the same multi-constraint prompt in 2 different AI tools and judge the winner strictly on realism, clarity, and practical value.",
    challengeHi: "एक ही बहु-शर्त प्रॉम्प्ट को 2 अलग AI टूल्स में चलाकर देखें और लंबाई नहीं बल्कि वास्तविक उपयोगिता के आधार पर तुलना करें।",
    questionPrompt: "Pick ONE multi-constraint real task (for example: a 4-week study/skill plan with 60 mins/day & weekend mock test, OR converting messy notes into Summary + Practice Questions + Weak-Area Checklist) and run the EXACT same prompt in 2 different AI tools (e.g., ChatGPT vs Gemini, Claude, or Perplexity).\n\nSubmit your findings:\n1. Your exact prompt\n2. Which 2 AI tools you tested\n3. Your winner verdict using Slide 8 criteria (realism, step clarity, actionable exercises — ignoring word count): which reply would you actually follow and why?",
    questionPromptHi: "कोई एक जटिल वास्तविक काम चुनें (जैसे: रोज़ 60 मिनट और वीकेंड टेस्ट के साथ 4-सप्ताह का पढ़ाई/स्किल प्लान, या बिखरे नोट्स से Summary + Practice Questions + कमजोर टॉपिक चेकलिस्ट बनाना) और बिल्कुल वही प्रॉम्प्ट 2 अलग AI टूल्स (जैसे ChatGPT बनाम Gemini, Claude, या Perplexity) में चलाएँ।\n\nअपनी रिपोर्ट सबमिट करें:\n1. आपका सटीक प्रॉम्प्ट\n2. आपने कौन-से 2 AI टूल्स टेस्ट किए\n3. Module 2 (Slide 8) के मानकों पर आपका फैसला (जवाब की लंबाई नहीं — व्यावहारिकता, स्टेप्स की स्पष्टता और अभ्यास के काम देखकर बताएँ कौन-सा बेहतर रहा और क्यों)।",
    newExperience: "Module 2 · Tool Evaluation",
    newExperienceHi: "मॉड्यूल 2 · टूल्स की तुलना",
    category: "Live Comparison",
    categoryHi: "लाइव मॉडल तुलना",
    type: 'text',
    rubricPoints: [
      "Same exact prompt tested across 2 distinct AI tools.",
      "Comparison evaluates realism, step-by-step clarity, and actionability — NOT which reply looks longer.",
      "Clear personal decision explaining why one tool fit this specific task better."
    ],
    rubricPointsHi: [
      "दोनों अलग टूल्स में बिल्कुल एक ही प्रॉम्प्ट टेस्ट किया गया हो।",
      "मूल्यांकन लंबाई की जगह व्यावहारिकता, स्पष्ट स्टेप्स और उपयोगिता पर आधारित हो।",
      "साफ़ निष्कर्ष कि इस विशेष काम के लिए कौन-सा टूल बेहतर साबित हुआ और क्यों।"
    ],
    feedback: "Never fall for the longest wall of text! Comparing two tools on the same task quickly reveals which app fits planning vs writing vs cited research.",
    feedbackHi: "कभी भी सबसे लंबे जवाब को सबसे अच्छा न मानें! एक ही सवाल दो टूल्स में पूछने से तुरंत पता चलता है कि प्लानिंग, लेखन या रिसर्च के लिए कौन-सा ऐप ज़्यादा कारगर है।",
    completed: false
  },
  {
    day: 18,
    date: '2026-12-12',
    weekday: 'Saturday',
    weekdayHi: 'शनिवार',
    caseStudyTitle: "Module 1+2 Deep Dive · Verification Risk Triage (Health, Exam & PDFs)",
    caseStudyTitleHi: "मॉड्यूल 1+2 गहन अभ्यास · जोखिम के अनुसार AI आउटपुट की जाँच (हेल्थ, परीक्षा व PDF)",
    challenge: "Rank 4 realistic AI outputs from Highest to Lowest verification risk, and specify exact verification steps for the top 2.",
    challengeHi: "4 अलग AI जवाबों को सबसे ज़्यादा से सबसे कम जोखिम के क्रम में लगाएँ और शीर्ष 2 की सटीक जाँच प्रक्रिया लिखें।",
    questionPrompt: "Suppose a learner gets 4 AI outputs in one day:\n1. A 200-word in-depth short-answer exam response explaining 'How Photosynthesis Works'\n2. Interpreting abnormal blood-test numbers & suggesting medicine changes from a family health report\n3. Eligibility rules & late-fee dates summarized from an uploaded 15-page scholarship/admission PDF\n4. Three everyday analogies to help understand how Compound Interest works\n\nTask:\n• Rank all 4 from HIGHEST verification risk to LOWEST risk.\n• For your top 2 highest-risk items, write the exact manual verification check you will perform before acting on or trusting them.",
    questionPromptHi: "मान लीजिए किसी लर्नर को एक दिन में AI से ये 4 जवाब मिलते हैं:\n1. परीक्षा के लिए 'प्रकाश संश्लेषण (Photosynthesis)' पर 200 शब्दों का विस्तृत लघु-उत्तरीय (short-answer) जवाब\n2. परिवार की ब्लड-टेस्ट रिपोर्ट के असामान्य नंबरों की व्याख्या और दवा में बदलाव का सुझाव\n3. अपलोड की गई 15-पेज की स्कॉलरशिप/एडमिशन PDF से पात्रता नियम और लेट-फ़ीस तारीखों का सारांश\n4. चक्रवृद्धि ब्याज (Compound Interest) समझने के लिए 3 रोज़मर्रा के उदाहरण\n\nआपका काम:\n• इन चारों को सबसे ज़्यादा जोखिम (Highest Risk) से सबसे कम जोखिम (Lowest Risk) के क्रम में लगाएँ।\n• सबसे ज़्यादा जोखिम वाले शीर्ष 2 जवाबों के लिए बताएँ कि भरोसा करने से पहले आप खुद कौन-सी सटीक जाँच करेंगे।",
    newExperience: "Module 1 · Risk Calibration",
    newExperienceHi: "मॉड्यूल 1 · जोखिम मूल्यांकन",
    category: "Verification & Safety",
    categoryHi: "सत्यता जाँच व सुरक्षा",
    type: 'text',
    rubricPoints: [
      "Risk ranking: #2 (Health/medicine advice — highest life/health consequence) > #3 (Uploaded PDF eligibility/deadlines — missed detail can cost admission/money) > #1 (200-word exam answer — verify core science facts against textbook before writing) > #4 (Learning analogies — lowest consequence).",
      "Top 2 checks: Never act on AI medical dosage/diagnosis without a qualified doctor; cross-check exact page/clauses in the original 15-page PDF.",
      "Exam answer note: Even #1 should be sanity-checked against NCERT/textbook points so hallucinated terms don't lose marks."
    ],
    rubricPointsHi: [
      "जोखिम क्रम: #2 (हेल्थ व दवा सलाह — सबसे अधिक स्वास्थ्य जोखिम) > #3 (PDF पात्रता/तारीख — एक गलती से अवसर या पैसा जा सकता है) > #1 (200-शब्द परीक्षा उत्तर — किताब/नोट्स से मुख्य तथ्य मिलाएँ) > #4 (सीखने के उदाहरण — सबसे कम जोखिम)।",
      "शीर्ष 2 जाँच: हेल्थ/दवा सलाह पर बिना डॉक्टर के कभी भरोसा न करें; 15-पेज PDF के मूल पेज खोलकर शर्तें व तारीखें खुद मिलाएँ।",
      "परीक्षा उत्तर सुझाव: 200 शब्दों के जवाब को भी अपनी किताब के मुख्य बिंदुओं से एक बार मिला लें।"
    ],
    feedback: "High verification effort goes where mistakes carry real consequences (health, money, official deadlines), while quick sanity checks suffice for exam drafts and analogies.",
    feedbackHi: "जहाँ गलती की कीमत बड़ी हो (स्वास्थ्य, पैसा, ऑफ़िशियल डेडलाइन), वहाँ सबसे कड़ी जाँच करें; परीक्षा ड्राफ्ट और उदाहरणों के लिए त्वरित किताब/तर्क जाँच काफी है।",
    completed: false
  },
  {
    day: 19,
    date: '2026-12-13',
    weekday: 'Sunday',
    weekdayHi: 'रविवार',
    caseStudyTitle: "Week Synthesis · 5-Question Tool Router & When NOT to Use GenAI",
    caseStudyTitleHi: "साप्ताहिक समापन · 5-सवाल टूल फ़्रेमवर्क और कब GenAI का उपयोग न करें",
    challenge: "Route 2 complex tasks via the 5-Question Framework and explain mechanistically why Case C should never use an LLM.",
    challengeHi: "5-सवाल फ़्रेमवर्क से 2 कार्यों के लिए सही टूल चुनें और बताएँ कि केस C में LLM का उपयोग क्यों नहीं करना चाहिए।",
    questionPrompt: "You face 3 very different tasks:\n• Case A: Extract exact themes and grounded quotes strictly from 8 uploaded study/project PDFs (40 pages each).\n• Case B: Get today's latest Indian EV/education subsidy changes with verified official links.\n• Case C: Run a shop billing formula that must strictly compute Total = Price × Qty + 18% GST with 0% guesswork and 100% repeatability.\n\n1. Apply Module 2's 5-Question Framework to pick the best AI approach for Case A and Case B (explain why a plain generic chat without files/search fails).\n2. Connect Module 1 (Fixed Rules vs Probabilistic Next-Token Prediction) to explain why Case C should NOT use an LLM / Generative AI at all.",
    questionPromptHi: "आपके सामने 3 बिल्कुल अलग काम हैं:\n• केस A: 8 अपलोड की गई 40-40 पेज की PDF फ़ाइलों से केवल उन्हीं दस्तावेज़ों पर आधारित मुख्य बिंदु और सटीक उद्धरण निकालना।\n• केस B: भारत में आज की ताज़ा EV या शिक्षा सब्सिडी नीतियों में हुए बदलाव सटीक सरकारी लिंक सहित जानना।\n• केस C: एक दुकान की बिलिंग मशीन जो हर बार बिना किसी अंदाज़े के ठीक Total = Price × Qty + 18% GST सटीक गिने।\n\n1. Module 2 के 5-सवाल फ़्रेमवर्क का उपयोग कर केस A और केस B के लिए सही AI टूल चुनें (बताएँ बिना फ़ाइल/सर्च के साधारण चैट क्यों फेल होगा)।\n2. Module 1 (तय नियम बनाम Next-Token Prediction) के आधार पर समझाएँ कि केस C में LLM / Generative AI का इस्तेमाल बिल्कुल क्यों नहीं करना चाहिए।",
    newExperience: "Module 1+2 · Capstone",
    newExperienceHi: "मॉड्यूल 1+2 · संपूर्ण सार",
    category: "Framework & Limits",
    categoryHi: "फ़्रेमवर्क व AI की सीमा",
    type: 'text',
    rubricPoints: [
      "Case A: Files/grounding needed -> long-context/multi-PDF tool (NotebookLM / Claude) to stay anchored inside the 8 PDFs.",
      "Case B: Live latest web info + citations needed -> Perplexity or web-search grounded assistant.",
      "Case C: Fixed math rules -> Traditional software / calculator / spreadsheet formula — NEVER an LLM, because LLMs predict probable tokens rather than executing deterministic arithmetic."
    ],
    rubricPointsHi: [
      "केस A: बड़ी फ़ाइलें और सटीक संदर्भ -> NotebookLM या Claude जैसे long-context टूल।",
      "केस B: आज की ताज़ा जानकारी व प्रमाणित लिंक -> Perplexity या लाइव वेब-सर्च टूल।",
      "केस C: तय गणित के नियम -> पारंपरिक सॉफ्टवेयर / कैलकुलेटर / Excel फ़ॉर्मूला — LLM नहीं, क्योंकि LLM तय हिसाब चलाने के बजाय संभावित token अनुमान लगाता है।"
    ],
    feedback: "Mastery means knowing BOTH which AI tool matches the job (5-question framework) AND when traditional fixed-rule software beats Generative AI completely!",
    feedbackHi: "असली समझ का मतलब सिर्फ़ सही AI टूल चुनना नहीं है, बल्कि यह भी जानना है कि कहाँ तय नियमों वाला साधारण सॉफ्टवेयर Generative AI से 100 गुना बेहतर है!",
    completed: false
  }
];

// ─── MODULE 0 DRAWER ITEMS (Exact 1:1 match to media_1795517348125_8cc6c6b5.jpg) ───
export const MODULE_0_DRAWER_ITEMS = [
  { id: 'item-0', index: 0, label: "1. AI", labelHi: "1. AI: एक नई शुरुआत", title: "1. AI", duration: "2 min" },
  { id: 'item-1', index: 1, label: "2. Imagine having an assista...", labelHi: "2. 24/7 पर्सनल असिस्टेंट...", title: "2. Imagine having an assista...", duration: "5 min" },
  { id: 'item-2', index: 2, label: "3. AI as your personal assist...", labelHi: "3. AI पर्सनल असिस्टेंट (डेमो)...", title: "3. AI as your personal assist...", duration: "3 min" },
  { id: 'item-3', index: 3, label: "4. AI as your personal teach...", labelHi: "4. AI पर्सनल टीचर (डेमो)...", title: "4. AI as your personal teach...", duration: "3 min" },
  { id: 'item-4', index: 4, label: "5. AI as your communication...", labelHi: "5. AI राइटिंग व ईमेल (डेमो)...", title: "5. AI as your communication...", duration: "3 min" },
  { id: 'item-5', index: 5, label: "6. What did we just discover...", labelHi: "6. हमने क्या सीखा...", title: "6. What did we just discover...", duration: "4 min" },
  { id: 'item-6', index: 6, label: "7. Now it's your turn! Don't j...", labelHi: "7. अब आपकी बारी! लाइव ट्राई...", title: "7. Now it's your turn! Don't j...", duration: "10 min" },
  { id: 'item-7', index: 7, label: "8. AI is not just a chatbot", labelHi: "8. AI सिर्फ चैटबॉट नहीं है", title: "8. AI is not just a chatbot", duration: "5 min" },
  { id: 'item-8', index: 8, label: "9. Feed AI diverse modalitie...", labelHi: "9. इमेज, डॉक्यूमेंट, ऑडियो...", title: "9. Feed AI diverse modalitie...", duration: "5 min" },
  { id: 'item-9', index: 9, label: "10. Where can AI help in you...", labelHi: "10. AI आपकी कहाँ मदद करेगा...", title: "10. Where can AI help in you...", duration: "5 min" },
  { id: 'item-10', index: 10, label: "11. Let's brainstorm together", labelHi: "11. साथ मिलकर विचार करें", title: "11. Let's brainstorm together", duration: "5 min" },
  { id: 'item-11', index: 11, label: "12. The Big Question", labelHi: "12. बड़ा सवाल: AI कैसे सोचता है?", title: "12. The Big Question", duration: "5 min" },
  { id: 'item-12', index: 12, label: "13. Your First AI Commitment", labelHi: "13. आपकी पहली AI प्रतिज्ञा", title: "13. Your First AI Commitment", duration: "5 min" },
  {
    id: 'item-13',
    index: 13,
    label: '14. Before we finish',
    labelHi: '14. समापन व मुख्य सिद्धांत',
    title: '14. Before we finish',
    duration: '5 min'
  }
];

// ─── MODULE 1 SLIDES: HOW AI WORKS (27 Slides — Session 2 Hinglish & English Deck) ───
export const MODULE_1_SLIDES = [
  {
    id: 'm1-slide-1',
    slideNumber: 1,
    categoryTag: 'Module 1 · Introduction',
    hindi: {
      heading: 'AI कैसे काम करता है?',
      subheading: 'Enter दबाने के बाद असल में क्या होता है?',
      cards: [
        { title: '1. AI क्या है', desc: 'Fixed नियम वाले software vs Machine Learning और Generative AI का फ़र्क़।', icon: '🤖' },
        { title: '2. Token', desc: 'Text कैसे छोटे-छोटे टुकड़ों (tokens) और नंबरों में बदलता है।', icon: '🧩' },
        { title: '3. Prediction', desc: 'Context और सीखे patterns से AI अगला token कैसे अनुमान लगाता है।', icon: '🎯' },
        { title: '4. भरोसा और जाँच', desc: 'Hallucination क्यों होता है और AI के जवाब को कब और कैसे जाँचें।', icon: '🛡️' }
      ],
      discussion: 'जब आप ChatGPT या Gemini में कोई सवाल लिखकर Enter दबाते हैं, तो परदे के पीछे असल में क्या होता है?'
    },
    english: {
      heading: 'How Does AI Work?',
      subheading: 'What actually happens after you press Enter?',
      cards: [
        { title: '1. What is AI', desc: 'The real difference between fixed-rule software, Machine Learning, and Generative AI.', icon: '🤖' },
        { title: '2. Tokens', desc: 'How text is broken down into smaller pieces (tokens) and converted to numbers.', icon: '🧩' },
        { title: '3. Prediction', desc: 'How AI predicts the next token using context and learned language patterns.', icon: '🎯' },
        { title: '4. Trust & Verification', desc: 'Why hallucinations happen and when/how to verify AI outputs.', icon: '🛡️' }
      ],
      discussion: 'When you type a prompt into ChatGPT or Gemini and press Enter, what actually happens behind the scenes?'
    },
    durationMin: 3,
    timeRange: '0–3 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Set expectations for Session 2: moving from using AI (Module 0) to understanding the mental model under the hood.',
      time: '3 min',
      sayScript: '"Module 0 mein humne AI use karke dekha. Aaj Module 1 mein hum dekhenge ki Enter dabane ke baad parde ke peeche kya hota hai — AI kya hai, Token, Prediction, aur Bharosa aur Jaanch."',
      teachingTip: 'Keep the energy interactive — frame this as 7 mini Experiences rather than a dry lecture.',
      questionsToAsk: ['Aapke hisaab se ChatGPT jawab dhoondh kar laata hai ya banata hai?'],
      expectedResponses: ['Dhoondhta hai (common misconception)', 'Banata hai']
    }
  },
  {
    id: 'm1-slide-2',
    slideNumber: 2,
    categoryTag: 'Experience 1 · Challenge',
    hindi: {
      heading: 'कौन-सा सिस्टम AI है?',
      subheading: 'Vote करो: कौन AI है? कौन fixed नियमों पर चलता है?',
      cards: [
        { title: 'A · Calculator', desc: '25 × 4 डालो, जवाब हमेशा 100। क्या यह AI है?', icon: '🔢' },
        { title: 'B · Spam filter', desc: 'Email app शक वाली mail को ख़ुद पहचान लेता है।', icon: '📧' },
        { title: 'C · Navigation', desc: 'Map app traffic का अंदाज़ा लगाकर तेज़ रास्ता बताता है।', icon: '🗺️' },
        { title: 'D · Chatbot', desc: 'सवाल पूछो, बिल्कुल नया जवाब बनकर आता है।', icon: '💬' }
      ],
      discussion: 'कमरे में हर किसी से वोट कराएँ — A, B, C, D में से कौन-कौन से AI हैं और क्यों?'
    },
    english: {
      heading: 'Which System is AI?',
      subheading: 'Vote: Which ones use AI, and which run on fixed rules?',
      cards: [
        { title: 'A · Calculator', desc: 'Input 25 × 4, always outputs 100. Is this AI?', icon: '🔢' },
        { title: 'B · Spam Filter', desc: 'Email app automatically identifies suspicious mail.', icon: '📧' },
        { title: 'C · Navigation', desc: 'Map app estimates live traffic to suggest the fastest route.', icon: '🗺️' },
        { title: 'D · Chatbot', desc: 'Ask a question and a brand-new response is generated.', icon: '💬' }
      ],
      discussion: 'Take a quick room vote — which of A, B, C, D qualify as AI and why?'
    },
    durationMin: 4,
    timeRange: '3–7 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Surface misconceptions that any smart/useful app is AI.',
      time: '4 min',
      sayScript: '"Vote karte hain: Calculator, Spam Filter, Google Maps Navigation, aur Chatbot — inmein se kaun AI hai aur kaun sirf fixed rules?"',
      teachingTip: 'Many learners confuse Spam Filter and Navigation as "normal software" and only think Chatbot is AI. Use that gap on Slide 3!',
      questionsToAsk: ['Calculator ko AI kyun nahi bolenge?', 'Spam filter kaise seekhta hai ki kaunsa mail spam hai?'],
      expectedResponses: ['Calculator fixed formula follow karta hai', 'Spam filter purane emails ke patterns dekh kar seekhta hai']
    }
  },
  {
    id: 'm1-slide-3',
    slideNumber: 3,
    categoryTag: 'Experience 1 · Reveal',
    hindi: {
      heading: 'हर smart चीज़ AI नहीं होती',
      subheading: 'काम की चीज़ का मतलब हमेशा AI नहीं होता',
      cards: [
        { title: 'Calculator', desc: 'पहले से तय गणित के नियम — कोई सीखना नहीं, हमेशा वही नियम।', icon: '🧮' },
        { title: 'Traditional software', desc: 'Developer के लिखे instructions — जैसा code लिखा गया, ठीक वैसा चलेगा।', icon: '💻' },
        { title: 'Machine Learning', desc: 'Examples और data से patterns सीखता है (जैसे Spam filter, Navigation)।', icon: '📊' },
        { title: 'Generative AI', desc: 'नया text, image या audio बनाता है (जैसे ChatGPT, Gemini, Claude)।', icon: '✨' }
      ]
    },
    english: {
      heading: 'Not Everything Smart is AI',
      subheading: 'Useful software does not automatically mean AI',
      cards: [
        { title: 'Calculator', desc: 'Pre-defined math rules — no learning from data, exact same formula every time.', icon: '🧮' },
        { title: 'Traditional Software', desc: 'Instructions explicitly written by a developer step by step.', icon: '💻' },
        { title: 'Machine Learning', desc: 'Learns patterns from examples and historical data (Spam filter, Maps traffic).', icon: '📊' },
        { title: 'Generative AI', desc: 'Creates brand-new text, images, or audio from learned patterns.', icon: '✨' }
      ]
    },
    durationMin: 4,
    timeRange: '7–11 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Clarify the boundary between rule-based software, ML, and Generative AI.',
      time: '4 min',
      sayScript: '"Har kaam ki ya fast cheez AI nahi hoti. Calculator aur regular apps fixed rules par chalte hain. AI tab hota hai jab system data se patterns seekhe."',
      teachingTip: 'Point out that Maps traffic & Spam filters ARE AI (Machine Learning), even though they do not chat.',
      questionsToAsk: ['ATM machine traditional software hai ya AI?'],
      expectedResponses: ['Traditional software — fixed steps follow karta hai']
    }
  },
  {
    id: 'm1-slide-4',
    slideNumber: 4,
    categoryTag: 'Experience 1 · Visual Hierarchy',
    hindi: {
      heading: 'AI के अंदर क्या-क्या आता है? (Layered View)',
      subheading: 'बाहर से अंदर की ओर बड़ा दायरा छोटे दायरे को समेटे रहता है',
      cards: [
        { title: '1. Artificial Intelligence', desc: 'सबसे बड़ा दायरा — मशीन से इंसान जैसी समझ वाले काम कराना।', icon: '🌐' },
        { title: '2. Machine Learning', desc: 'AI के अंदर: Data और examples से patterns सीखना।', icon: '📈' },
        { title: '3. Deep Learning', desc: 'ML के अंदर: Neural networks से गहरे patterns पकड़ना।', icon: '🕸️' },
        { title: '4. Generative AI & LLM', desc: 'सबसे अंदर: नया content बनाना — और उसमें भाषा वाला हिस्सा LLM है।', icon: '🧠' }
      ]
    },
    english: {
      heading: 'The AI Russian Doll (Nested Hierarchy)',
      subheading: 'Each inner layer is a specialized subset of the outer circle',
      cards: [
        { title: '1. Artificial Intelligence', desc: 'The broadest umbrella — machines performing tasks requiring human-like intelligence.', icon: '🌐' },
        { title: '2. Machine Learning', desc: 'Inside AI: Systems that learn patterns directly from data instead of rigid code.', icon: '📈' },
        { title: '3. Deep Learning', desc: 'Inside ML: Multi-layered neural networks learning complex representations.', icon: '🕸️' },
        { title: '4. Generative AI & LLM', desc: 'Innermost layer: Creating new content — and LLMs specialize in language.', icon: '🧠' }
      ]
    },
    durationMin: 3,
    timeRange: '11–14 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Give a visual mental map of concentric AI circles before listing real examples.',
      time: '3 min',
      sayScript: '"Is chitra ko dekho: sabse bahar AI, uske andar Machine Learning, uske andar Deep Learning, phir Generative AI, aur sabse andar LLM — jaise ek ke andar ek dabbe."',
      teachingTip: 'Use the nested circles analogy: every LLM is GenAI, every GenAI is ML, every ML is AI — par ulta sach nahi hai.',
      questionsToAsk: ['Kya har AI chatbot hota hai?'],
      expectedResponses: ['Nahi, chatbot LLM/GenAI ka hissa hai']
    }
  },
  {
    id: 'm1-slide-5',
    slideNumber: 5,
    categoryTag: 'Experience 1 · AI Family',
    hindi: {
      heading: 'AI का family tree',
      subheading: 'क्या हर AI एक LLM है? क्या हर Generative AI एक chatbot है?',
      cards: [
        { title: 'Artificial Intelligence (AI)', desc: 'बड़ा क्षेत्र: मशीन से बुद्धि वाले काम · उदाहरण: Face unlock, Google Assistant', icon: '🌍' },
        { title: 'Machine Learning (ML)', desc: 'Data से patterns सीखना · उदाहरण: Spam filter, YouTube/Netflix के सुझाव, UPI fraud alert', icon: '🔍' },
        { title: 'Generative AI', desc: 'नया content बनाना · उदाहरण: AI से photo, गाना, email या कविता', icon: '🎨' },
        { title: 'LLM (Large Language Model)', desc: 'भाषा पर केंद्रित model · उदाहरण: ChatGPT, Claude, Gemini', icon: '💬' }
      ],
      discussion: 'ध्यान दें: UPI fraud alert और YouTube recommendations भी ML हैं, लेकिन वे नया text या image नहीं बनाते!'
    },
    english: {
      heading: 'The AI Family Tree',
      subheading: 'Is every AI an LLM? Is every Generative AI a chatbot?',
      cards: [
        { title: 'Artificial Intelligence (AI)', desc: 'Broad field of intelligent machines · Examples: Face unlock, Google Assistant', icon: '🌍' },
        { title: 'Machine Learning (ML)', desc: 'Learning patterns from data · Examples: Spam filter, YouTube/Netflix recommendations, UPI fraud alerts', icon: '🔍' },
        { title: 'Generative AI', desc: 'Generating brand-new content · Examples: AI photos, songs, emails, or poems', icon: '🎨' },
        { title: 'LLM (Large Language Model)', desc: 'Models focused on language · Examples: ChatGPT, Claude, Gemini', icon: '💬' }
      ],
      discussion: 'Notice: UPI fraud alerts and Netflix recommendations use ML, even though they never write poems or chat!'
    },
    durationMin: 4,
    timeRange: '14–18 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Anchor the nested hierarchy with everyday Indian/global examples learners recognize.',
      time: '4 min',
      sayScript: '"UPI fraud alert, Netflix suggestions, Face unlock — ye sab AI ke parivar ke alag-alag sadasya hain. ChatGPT sirf LLM wale hisse mein aata hai."',
      teachingTip: 'Ask learners which of these 4 examples they already used before waking up today.',
      questionsToAsk: ['Aaj subah se ab tak aapne kaunse ML ya AI feature use kiye?'],
      expectedResponses: ['Face unlock', 'YouTube feed', 'Spam filter', 'ChatGPT']
    }
  },
  {
    id: 'm1-slide-6',
    slideNumber: 6,
    categoryTag: 'Experience 2 · Challenge',
    hindi: {
      heading: 'Enter दबाया... फिर क्या?',
      subheading: 'Enter और जवाब के बीच क्या हुआ? पहले खुद लिखो, फिर साथी से मिलाओ',
      promptBox: {
        label: 'आप ChatGPT में यह लिखते हैं:',
        text: '“Explain Fraction to a 10-year-old.”'
      },
      bullets: [
        '1. सोचिए: जैसे ही आप Enter दबाते हैं, computer के अंदर सबसे पहला काम क्या होता होगा?',
        '2. 1 मिनट खुद अपनी कॉपी या नोट्स में 3 steps लिखें।',
        '3. अपने बगल वाले साथी के साथ तुलना करें।'
      ]
    },
    english: {
      heading: 'Pressed Enter... Now What?',
      subheading: 'What happens between pressing Enter and seeing the answer? Write first, then compare with a peer',
      promptBox: {
        label: 'You type this into ChatGPT:',
        text: '“Explain Fraction to a 10-year-old.”'
      },
      bullets: [
        '1. Think: The moment you press Enter, what is the very first thing that happens inside the system?',
        '2. Spend 1 minute writing down your guess in 3 steps.',
        '3. Compare your mental model with the person sitting next to you.'
      ]
    },
    durationMin: 3,
    timeRange: '18–21 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Make learners articulate their current mental model before revealing the 6-step pipeline.',
      time: '3 min',
      sayScript: '"Socho jab aap likhte hain Explain Fraction to a 10-year-old aur Enter dabate hain — answer screen par aane se pehle kya-kya hota hoga?"',
      teachingTip: 'Do not correct guesses yet — let pairs discuss for 60 seconds.',
      questionsToAsk: ['Kya ChatGPT Google pe search maarta hai?', 'Kya uske paas pehle se likha answer saved hota hai?'],
      expectedResponses: ['Shayad Google/database search karta hai', 'Words calculate karta hai']
    }
  },
  {
    id: 'm1-slide-7',
    slideNumber: 7,
    categoryTag: 'Experience 2 · Reveal',
    hindi: {
      heading: 'आपके सवाल का सफ़र',
      subheading: 'Model बना-बनाया जवाब ढूँढकर नहीं देता — जवाब बनाता है',
      cards: [
        { title: '1 · आपका सवाल', desc: 'जो आपने Chat box में type किया।', icon: '⌨️' },
        { title: '2 · Tokenisation', desc: 'Text छोटे टुकड़ों (tokens) में बँटता है।', icon: '✂️' },
        { title: '3 · Numbers', desc: 'हर Token नंबरों (IDs & embeddings) में बदलता है।', icon: '🔢' },
        { title: '4 · Model processing', desc: 'सीखे patterns और context का उपयोग होता है।', icon: '⚙️' },
        { title: '5 · जवाब बनता है', desc: 'एक-एक token करके अगला हिस्सा चुना जाता है।', icon: '🧱' },
        { title: '6 · आपका जवाब', desc: 'Tokens वापस पढ़ने लायक text बनते हैं।', icon: '💬' }
      ],
      discussion: 'मुख्य बात: Model बना-बनाया जवाब ढूँढकर नहीं देता — जवाब हर बार नए सिरे से बनाता है।'
    },
    english: {
      heading: 'The Journey of Your Question',
      subheading: 'The model does not search for a pre-written answer — it generates one',
      cards: [
        { title: '1 · Your Question', desc: 'The prompt text you type and submit.', icon: '⌨️' },
        { title: '2 · Tokenisation', desc: 'Your text is split into smaller pieces called tokens.', icon: '✂️' },
        { title: '3 · Numbers', desc: 'Those tokens are converted into numbers for computation.', icon: '🔢' },
        { title: '4 · Model Processing', desc: 'The model applies learned language patterns and your context.', icon: '⚙️' },
        { title: '5 · Answer Builds Step-by-Step', desc: 'Output is generated one token at a time.', icon: '🧱' },
        { title: '6 · Your Answer', desc: 'Generated tokens are converted back into readable text.', icon: '💬' }
      ],
      discussion: 'Core rule: An LLM never retrieves a stored answer from a shelf — it constructs the answer piece by piece.'
    },
    durationMin: 5,
    timeRange: '21–26 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Introduce the end-to-end 6-step LLM pipeline that acts as the roadmap for the rest of the deck.',
      time: '5 min',
      sayScript: '"Yeh 6 steps aaj ki poori class ka roadmap hain: Aapka Sawaal -> Tokenisation -> Numbers -> Model Processing -> Ek-ek token jawab banna -> Padhne layak text."',
      teachingTip: 'Highlight the bottom yellow takeaway: "Bana-banaya jawab dhoondh kar nahi deta — banata hai."',
      questionsToAsk: ['In 6 steps mein sabse surprising step aapko kaunsa laga?'],
      expectedResponses: ['Ek-ek token karke jawab banna', 'Numbers mein badalna']
    }
  },
  {
    id: 'm1-slide-8',
    slideNumber: 8,
    categoryTag: 'Experience 2 · LLM',
    hindi: {
      heading: 'LLM क्या है?',
      subheading: 'Large Language Model: बहुत सारे data से भाषा के patterns सीखा हुआ AI model',
      description: 'हर बार database खोजकर नहीं, बल्कि सीखे हुए patterns और संदर्भ (context) से जवाब बनाता है:',
      cards: [
        { title: 'Word और sentence कैसे बनते हैं', desc: 'शब्दों और वाक्यों की बनावट (जैसे "जन्मदिन की ___" → शुभकामनाएँ, "Good ___" → morning / night)', icon: '📝' },
        { title: 'Concepts कैसे जुड़ती हैं', desc: 'Concepts का आपसी रिश्ता (जैसे "Mumbai" → Maharashtra, local train; "Doctor" → hospital, दवा, check-up)', icon: '🔗' },
        { title: 'Question और Answer कैसे बनते हैं', desc: 'आम तौर पर बातचीत और सवाल-जवाब किस तरह होते हैं', icon: '🗣️' },
        { title: 'Context का असर', desc: 'संदर्भ से अगला हिस्सा बदल जाता है (जैसे "Dear Sir," के बाद → आदर वाली भाषा)', icon: '🎯' }
      ]
    },
    english: {
      heading: 'What is an LLM?',
      subheading: 'Large Language Model: An AI trained on vast amounts of text to learn language patterns',
      description: 'Instead of looking up an answer in a database, it generates responses from learned patterns and context:',
      cards: [
        { title: 'How words & sentences form', desc: 'Grammar and phrasing structure (e.g., "Good ___" → morning/night, "Happy Birthday ___")', icon: '📝' },
        { title: 'How concepts connect', desc: 'Real-world associations (e.g., "Mumbai" → Maharashtra, local train; "Doctor" → hospital, medicine)', icon: '🔗' },
        { title: 'How Q&A conversations flow', desc: 'Understanding how questions expect explanations, summaries, or steps', icon: '🗣️' },
        { title: 'Impact of context', desc: 'Tone and direction shift with context (e.g., "Dear Sir," triggers formal polite language)', icon: '🎯' }
      ]
    },
    durationMin: 4,
    timeRange: '26–30 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Demystify what "Large Language Model" actually learns during training.',
      time: '4 min',
      sayScript: '"LLM ke paas koi spreadsheet nahi hai jisme har sawaal ka jawab likha ho. Usne karodon sentences padh kar 4 cheezein seekhi hain: sentence structure, concepts ka rishta, Q&A style, aur context ka asar."',
      teachingTip: 'Read the Hinglish fill-in-the-blank examples aloud and let learners shout out the completions.',
      questionsToAsk: ['Agar shuruat "Dear Sir," se ho toh AI ka tone kaisa hoga vs "Hey bro,"?'],
      expectedResponses: ['Formal aur respectful vs casual']
    }
  },
  {
    id: 'm1-slide-9',
    slideNumber: 9,
    categoryTag: 'Experience 3 · Challenge',
    hindi: {
      heading: 'इस वाक्य में कितने टुकड़े?',
      subheading: 'पहले इंसान की तरह शब्द गिनो, फिर सोचो computer कैसे देखेगा',
      promptBox: {
        label: 'वाक्य (Sentence):',
        text: 'I love learning artificial intelligence.'
      },
      bullets: [
        'पहले खुद शब्द गिनो (कितने शब्द हैं?)',
        'क्या computer भी ठीक 5 अलग शब्द ही देखेगा?',
        'क्या एक लंबा शब्द कई टुकड़ों में टूट सकता है?',
        'क्या punctuation (जैसे ".") भी एक अलग टुकड़ा होगा?'
      ]
    },
    english: {
      heading: 'How Many Pieces in This Sentence?',
      subheading: 'Count the words first, then think about how a computer splits it',
      promptBox: {
        label: 'Sentence:',
        text: 'I love learning artificial intelligence.'
      },
      bullets: [
        'Count the words as a human first (5 words).',
        'Will a computer see exact 5 separate words too?',
        'Can one long word get broken into multiple smaller pieces?',
        'Does punctuation like the period "." count as its own piece?'
      ]
    },
    durationMin: 3,
    timeRange: '30–33 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Create curiosity around sub-word tokenization before defining "token".',
      time: '3 min',
      sayScript: '"Is sentence ko dekho: I love learning artificial intelligence. Insaan ke hisaab se 5 words hain. Par kya AI bhi ise theek 5 tukdon mein dekhta hai?"',
      teachingTip: 'Get quick guesses (5, 6, 7, 8) before clicking to Slide 10.',
      questionsToAsk: ['Intelligence jaisa bada shabd todna pade toh kahan tootega?'],
      expectedResponses: ['intelli + gence']
    }
  },
  {
    id: 'm1-slide-10',
    slideNumber: 10,
    categoryTag: 'Experience 3 · Reveal',
    hindi: {
      heading: 'Token से मिलिए',
      subheading: 'Token = text का वह छोटा टुकड़ा जिसे model प्रोसेस करता है',
      description: 'याद रखें: 1 शब्द ≠ हमेशा 1 token। यह tokenizer के हिसाब से बदलता है।',
      cards: [
        { title: 'पूरा शब्द', desc: 'जैसे: "Hello" (आम छोटा शब्द अक्सर 1 token होता है)', icon: '🟩' },
        { title: 'शब्द का हिस्सा', desc: 'जैसे: "intelli" + "gence" (बड़े या दुर्लभ शब्द टूट जाते हैं)', icon: '🧩' },
        { title: 'Punctuation', desc: 'जैसे: . , ! ? (अक्सर अलग token गिने जाते हैं)', icon: '❗' },
        { title: 'अक्षरों का मेल', desc: 'जैसे: \'s, ing, या हिंदी मात्राएँ (अक्सर ज़्यादा टुकड़ों में बँटती हैं)', icon: '🔤' }
      ]
    },
    english: {
      heading: 'Meet the Token',
      subheading: 'Token = the small chunk of text that a model actually processes',
      description: 'Rule of thumb: 1 word does NOT always equal 1 token. Splitting depends on the tokenizer.',
      cards: [
        { title: 'Whole Word', desc: 'Example: "Hello" (common short words are often 1 token)', icon: '🟩' },
        { title: 'Word Part (Sub-word)', desc: 'Example: "intelli" + "gence" (long or rare words split)', icon: '🧩' },
        { title: 'Punctuation', desc: 'Example: . , ! ? (punctuation marks are separate tokens)', icon: '❗' },
        { title: 'Letter Combinations', desc: 'Example: \'s, ing, or non-English scripts like Devanagari characters', icon: '🔤' }
      ]
    },
    durationMin: 4,
    timeRange: '33–37 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Define tokens clearly with concrete examples covering whole words, subwords, punctuation, and suffixes.',
      time: '4 min',
      sayScript: '"Token matlab text ka woh chhota tukda jo model padhta hai. Hamesha 1 word = 1 token nahi hota. Bade words, punctuation, aur Hindi/Devanagari akshar zyada tukdon mein toot sakte hain."',
      teachingTip: 'Connect this subtly to why Hindi prompts sometimes use more tokens than English!',
      questionsToAsk: ['Punctuation (!) token count badha sakta hai kya?'],
      expectedResponses: ['Haan, alag token ban sakta hai']
    }
  },
  {
    id: 'm1-slide-11',
    slideNumber: 11,
    categoryTag: 'Experience 3 · Team Challenge',
    hindi: {
      heading: 'Token count का अंदाज़ा लगाओ',
      subheading: 'पहले खुद guess करो, फिर OpenAI Tokenizer tool पर जाकर जाँचो',
      bullets: [
        '1. "Hello" → आपका अंदाज़ा: ___ tokens (आमतौर पर 1)',
        '2. "Hello!" → आपका अंदाज़ा: ___ tokens (आमतौर पर 2: Hello + !)',
        '3. "Artificial intelligence" → आपका अंदाज़ा: ___ tokens',
        '4. "I\'m learning AI" → आपका अंदाज़ा: ___ tokens',
        '5. "Mumbai is beautiful." → आपका अंदाज़ा: ___ tokens'
      ],
      discussion: 'Bonus: अपनी मातृभाषा (हिंदी/मराठी/तमिल आदि) में एक वाक्य डालकर OpenAI Tokenizer पर देखें — कितने tokens बने?'
    },
    english: {
      heading: 'Guess the Token Count',
      subheading: 'Predict first, then verify live on the OpenAI Tokenizer tool',
      bullets: [
        '1. "Hello" → Your guess: ___ tokens (typically 1)',
        '2. "Hello!" → Your guess: ___ tokens (typically 2: Hello + !)',
        '3. "Artificial intelligence" → Your guess: ___ tokens',
        '4. "I\'m learning AI" → Your guess: ___ tokens',
        '5. "Mumbai is beautiful." → Your guess: ___ tokens'
      ],
      discussion: 'Bonus check: Paste one sentence in Hindi into the OpenAI Tokenizer — compare how many tokens it uses vs English!'
    },
    durationMin: 5,
    timeRange: '37–42 min',
    xpReward: 20,
    instructorGuide: {
      purpose: 'Hands-on team prediction exercise using a real tokenizer visualizer.',
      time: '5 min',
      sayScript: '"Teams mein pehle guess likho, phir platform.openai.com/tokenizer khol kar check karte hain kiska andaza sabse kareeb tha!"',
      teachingTip: 'Show how leading spaces attach to words (" learning") and punctuation splits cleanly.',
      questionsToAsk: ['Hello aur Hello! mein kitne token ka farq aaya?'],
      expectedResponses: ['1 token ka — exclamation mark alag token bana']
    }
  },
  {
    id: 'm1-slide-12',
    slideNumber: 12,
    categoryTag: 'Experience 4 · Challenge',
    hindi: {
      heading: 'क्या computer सीधे शब्द समझता है?',
      subheading: 'Math करने के लिए computer को इन्हें किस रूप में देना होगा?',
      cards: [
        { title: 'Apple', desc: 'क्या computer के अंदर कोई सेब की फोटो या स्वाद होता है?', icon: '🍎' },
        { title: 'Banana', desc: 'इंसान के लिए शब्द; computer के लिए सिर्फ़ अक्षरों का समूह', icon: '🍌' },
        { title: 'Mango', desc: 'इन चारों शब्दों पर calculation कैसे होगी?', icon: '🥭' },
        { title: 'Orange', desc: 'जवाब: हर चीज़ को नंबरों में बदलना पड़ता है!', icon: '🍊' }
      ]
    },
    english: {
      heading: 'Does a Computer Understand Words Directly?',
      subheading: 'Computers only do math — how must we represent words so the computer can calculate?',
      cards: [
        { title: 'Apple', desc: 'Does a computer know what an apple tastes or looks like from letters?', icon: '🍎' },
        { title: 'Banana', desc: 'Meaningful to humans; raw text characters to a CPU/GPU', icon: '🍌' },
        { title: 'Mango', desc: 'How can a machine do math on fruits?', icon: '🥭' },
        { title: 'Orange', desc: 'Answer: Every token must first be translated into numbers!', icon: '🍊' }
      ]
    },
    durationMin: 3,
    timeRange: '42–45 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Bridge from tokens (pieces of text) to numbers (how neural nets compute).',
      time: '3 min',
      sayScript: '"Computer ko Apple, Banana, Mango nahi samajh aata — use sirf 0, 1 aur numbers samajh aate hain. Toh math karne ke liye shabdon ko kis roop mein dena hoga?"',
      teachingTip: 'Fast transition slide — 2-3 minutes max.',
      questionsToAsk: ['Computer shabdon ko process karne ke liye kis cheez mein badalta hai?'],
      expectedResponses: ['Numbers']
    }
  },
  {
    id: 'm1-slide-13',
    slideNumber: 13,
    categoryTag: 'Experience 4 · Reveal',
    hindi: {
      heading: 'Text को नंबरों में बदला जाता है',
      subheading: 'हर token को एक ID नंबर मिलता है (नीचे दिए उदाहरण ID हैं, असली model के नहीं)',
      cards: [
        { title: 'Apple', desc: 'उदाहरण Token ID: 101', icon: '🍎' },
        { title: 'Banana', desc: 'उदाहरण Token ID: 102', icon: '🍌' },
        { title: 'Mango', desc: 'उदाहरण Token ID: 103', icon: '🥭' },
        { title: 'Orange', desc: 'उदाहरण Token ID: 104', icon: '🍊' }
      ],
      discussion: 'सावधान! क्या 101 का मतलब “फल” है? नहीं! Token ID सिर्फ़ एक रोल नंबर / पहचान है, उसका कोई मतलब या रिश्ता नहीं।'
    },
    english: {
      heading: 'Text is Converted into Numbers',
      subheading: 'Each token gets an ID number (illustrative IDs below, not actual model IDs)',
      cards: [
        { title: 'Apple', desc: 'Example Token ID: 101', icon: '🍎' },
        { title: 'Banana', desc: 'Example Token ID: 102', icon: '🍌' },
        { title: 'Mango', desc: 'Example Token ID: 103', icon: '🥭' },
        { title: 'Orange', desc: 'Example Token ID: 104', icon: '🍊' }
      ],
      discussion: 'Watch out! Does 101 mean "fruit"? No! A Token ID is just a roll-number label — nearby IDs do not mean similar words.'
    },
    durationMin: 4,
    timeRange: '45–49 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Clarify the crucial difference between a Token ID (arbitrary index) and meaning.',
      time: '4 min',
      sayScript: '"Agar Apple = 101 aur Banana = 102 hai, toh kya 101 aur 102 paas hone ka matlab hai ki AI samajh gaya yeh dono phal hain? Nahi! ID sirf pehchan hai, jaise class roll number."',
      teachingTip: 'This exact concept appears in AI Gym Day 9 (Q2)! Make sure learners clearly distinguish Token ID vs Embedding.',
      questionsToAsk: ['Roll number 10 aur 11 paas baithe hain — kya iska matlab unke marks bhi barabar hain?'],
      expectedResponses: ['Nahi, ID sirf ek label hai']
    }
  },
  {
    id: 'm1-slide-14',
    slideNumber: 14,
    categoryTag: 'Experience 4 · Deeper Look',
    hindi: {
      heading: 'ID से आगे: रिश्ते सीखना',
      subheading: 'Embeddings: नंबरों का वह रूप जिसमें शब्दों के रिश्ते और context पकड़े जा सकते हैं',
      description: 'याद रखें: Token ID = पहचान (कौन-सा token है)। Embedding = रिश्तों वाला नंबर रूप (दूसरे tokens से कैसे जुड़ा है)।',
      cards: [
        { title: 'Apple', desc: 'अक्सर फल, सेहत, पेड़ों के साथ जुड़ा मिलता है', icon: '🍎' },
        { title: 'Mumbai', desc: 'Maharashtra, शहर, local train से जुड़ा', icon: '🏙️' },
        { title: 'Doctor', desc: 'Hospital, मरीज़, दवाई से जुड़ा', icon: '🩺' },
        { title: 'King और Queen', desc: 'मिलते-जुलते राजपाट वाले context में साथ आते हैं', icon: '👑' }
      ]
    },
    english: {
      heading: 'Beyond IDs: Learning Relationships',
      subheading: 'Embeddings: Rich number representations that capture meaning, context, and relationships',
      description: 'Key rule: Token ID = identity label. Embedding = learned map of relationships formed during training.',
      cards: [
        { title: 'Apple', desc: 'Closely connected to fruits, eating, and trees in training data', icon: '🍎' },
        { title: 'Mumbai', desc: 'Closely connected to Maharashtra, cities, and local trains', icon: '🏙️' },
        { title: 'Doctor', desc: 'Closely connected to hospital, care, and medicine', icon: '🩺' },
        { title: 'King & Queen', desc: 'Appear in similar contexts and share close relationship coordinates', icon: '👑' }
      ]
    },
    durationMin: 4,
    timeRange: '49–53 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Explain Embeddings in plain Hinglish without heavy vector math.',
      time: '4 min',
      sayScript: '"Token ID sirf naam-patti hai. Rishte pakadne ke liye model Embeddings banata hai — numberon ka aisa roop jisme Doctor-Hospital aur Mumbai-Maharashtra ek doosre ke paas hote hain."',
      teachingTip: 'Think of Embeddings like a GPS coordinate on a meaning map: related words sit in the same neighborhood.',
      questionsToAsk: ['Apple (fruit) aur Apple (iPhone) ka context alag ho toh AI kaise samajhta hai?'],
      expectedResponses: ['Aas-paas ke shabdon (context) se']
    }
  },
  {
    id: 'm1-slide-15',
    slideNumber: 15,
    categoryTag: 'Experience 5 · Challenge',
    hindi: {
      heading: 'वाक्य पूरा करो',
      subheading: 'क्या आसपास के शब्दों ने आपका जवाब बदला?',
      bullets: [
        '1. "The sun rises in the ______." → आपका पहला अंदाज़ा?',
        '2. "The sun rises in the East." (दिशा वाला संदर्भ)',
        '3. "The sun rises in the morning." (समय वाला संदर्भ)',
        '4. "The sun rises in the ______, but today the sky is cloudy." → अब कौन-सा शब्द ज़्यादा सही बैठता है?'
      ],
      discussion: 'देखिए कैसे एक ही वाक्य में बाद वाले हिस्से ने अगले शब्द की संभावना बदल दी!'
    },
    english: {
      heading: 'Complete the Sentence',
      subheading: 'Did the surrounding words change your prediction?',
      bullets: [
        '1. "The sun rises in the ______." → What pops into your head first?',
        '2. "The sun rises in the East." (direction context)',
        '3. "The sun rises in the morning." (time context)',
        '4. "The sun rises in the ______, but today the sky is cloudy." → Which word fits better now?'
      ],
      discussion: 'Notice how changing the surrounding words instantly shifts which next token makes the most sense!'
    },
    durationMin: 3,
    timeRange: '53–56 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Connect human intuition of sentence completion to LLM next-token probability.',
      time: '3 min',
      sayScript: '"Jab maine kaha The sun rises in the..., sabne East ya morning socha. Par aakhiri mein sky is cloudy lagane se morning ki sambhavna badh jaati hai!"',
      teachingTip: 'Call on 2-3 learners aloud to answer bullet 1 vs bullet 4.',
      questionsToAsk: ['Aapke dimaag ne kaise decide kiya ki East aayega, Kitchen nahi?'],
      expectedResponses: ['Pichle experiences aur sentence patterns se']
    }
  },
  {
    id: 'm1-slide-16',
    slideNumber: 16,
    categoryTag: 'Experience 5 · Reveal',
    hindi: {
      heading: 'AI अगला token अनुमान लगाता है',
      subheading: 'एक token चुनता है, फिर इसी प्रक्रिया को बार-बार दोहराता है (उदाहरण probabilities)',
      description: 'वाक्य: "The sun rises in the..." के बाद संभावित विकल्प:',
      cards: [
        { title: 'East', desc: 'सबसे संभावित (Highest probability)', icon: '🟢' },
        { title: 'West', desc: 'यहाँ कम संभावित (Low probability)', icon: '🟡' },
        { title: 'Kitchen', desc: 'बहुत कम संभावित (Near zero probability)', icon: '🔴' }
      ],
      discussion: 'हर बार नया token जोड़ने के बाद AI पूरे वाक्य को फिर से पढ़कर अगला एक token चुनता है!'
    },
    english: {
      heading: 'AI Predicts the Next Token',
      subheading: 'It selects one probable token, appends it, and repeats the loop (illustrative probabilities)',
      description: 'Prompt so far: "The sun rises in the..." → Candidate next tokens:',
      cards: [
        { title: 'East', desc: 'Most probable (Highest likelihood)', icon: '🟢' },
        { title: 'West', desc: 'Much less probable (Low likelihood)', icon: '🟡' },
        { title: 'Kitchen', desc: 'Extremely unlikely (Near zero likelihood)', icon: '🔴' }
      ],
      discussion: 'After picking one token, the model re-reads everything including that new token to predict the next!'
    },
    durationMin: 4,
    timeRange: '56–60 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Show visually why ChatGPT streams words one by one — it literally predicts one token at a time.',
      time: '4 min',
      sayScript: '"Kabhi notice kiya hai ki ChatGPT mein text ek-ek shabd karke type hota dikhta hai? Kyunki woh sach mein ek baar mein agla ek token guess kar raha hota hai."',
      teachingTip: 'Note explicitly that the probabilities shown are conceptual examples, not exact raw model logits.',
      questionsToAsk: ['Kya poora paragraph ek saath nikalta hai ya token-by-token banta hai?'],
      expectedResponses: ['Token-by-token banta hai']
    }
  },
  {
    id: 'm1-slide-17',
    slideNumber: 17,
    categoryTag: 'Experience 5 · Team Challenge',
    hindi: {
      heading: 'AI जैसा जवाब बनाओ',
      subheading: 'जवाब कदम-दर-कदम बनता है — हर नया token अगले का context बनता है',
      promptBox: {
        label: 'Team Exercise Prompts:',
        text: '1) “Mai chutti ………….” (हर व्यक्ति बारी-बारी सिर्फ़ 1 शब्द जोड़े)\n2) “A good weekend for me is one where I...”'
      },
      bullets: [
        'नियम: एक बार में पूरी लाइन नहीं बोलनी — हर व्यक्ति सिर्फ़ अगला एक शब्द जोड़े!',
        'देखें: पहले व्यक्ति के चुने हुए शब्द ने अगलों का रास्ता कैसे बदल दिया?',
        'पूछें: क्या दो teams के जवाब अलग निकले? क्यों?'
      ]
    },
    english: {
      heading: 'Generate an Answer Like AI',
      subheading: 'Responses build step by step — every new token becomes context for the next',
      promptBox: {
        label: 'Team Exercise Prompts:',
        text: '1) “Mai chutti ………….” (Each person adds just ONE word in turn)\n2) “A good weekend for me is one where I...”'
      },
      bullets: [
        'Rule: Nobody finishes the whole sentence — each teammate adds only ONE next word.',
        'Observe: How did one teammate’s word steer everyone else’s next words?',
        'Reflect: Why did two teams end up with completely different stories?'
      ]
    },
    durationMin: 5,
    timeRange: '60–65 min',
    xpReward: 20,
    instructorGuide: {
      purpose: 'Kinesthetic classroom game demonstrating autoregressive next-token generation & randomness.',
      time: '5 min',
      sayScript: '"Ab hum khud LLM banenge! Circle mein har member sirf ek word bolega. Shuru karte hain: Mai chutti..."',
      teachingTip: 'Run two quick teams side-by-side so they see the two sentences diverge completely after word 2!',
      questionsToAsk: ['Do teams ke answers alag kyun nikle jabki shuruat same thi?'],
      expectedResponses: ['Ek shabd badalte hi poora aage ka context badal gaya']
    }
  },
  {
    id: 'm1-slide-18',
    slideNumber: 18,
    categoryTag: 'Experience 6 · Challenge',
    hindi: {
      heading: 'सब कुछ याद रखो',
      subheading: 'अगर पुरानी बातें अब उपलब्ध ही न हों, तो दोस्त क्या जवाब देगा?',
      promptBox: {
        label: 'सोचने का परिदृश्य (Scenario):',
        text: 'आपने शुरू में दोस्त को बताया: नाम: Naim · काम: Office Assistant · Computer सीख रहे हैं।\nबहुत लंबी बातचीत के बाद आपने पूछा: “मैं अभी कौन-सा skill सीख रहा हूँ?”'
      },
      bullets: [
        'मान लीजिए आपका दोस्त सिर्फ़ पिछले 10 मिनट की बातें ही मेज़ पर देख पा रहा है।',
        'शुरुआत वाली बात मेज़ से नीचे गिर चुकी है!',
        'अब वह क्या जवाब देगा? यही चीज़ AI में भी होती है!'
      ]
    },
    english: {
      heading: 'Remember Everything?',
      subheading: 'If older messages are no longer in view, how can your friend answer?',
      promptBox: {
        label: 'Scenario:',
        text: 'At the start you told your friend: Name: Naim · Role: Office Assistant · Learning: Computers.\nAfter a very long conversation you ask: “Which skill am I learning right now?”'
      },
      bullets: [
        'Imagine your friend can only see the last few minutes of notes on their desk.',
        'Your very first message has slipped off the desk!',
        'How would they answer? The exact same limit applies inside AI!'
      ]
    },
    durationMin: 3,
    timeRange: '65–68 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Introduce the finite desk metaphor for Context Window before technical details.',
      time: '3 min',
      sayScript: '"Socho aapne Naim ka intro diya, phir 100 messages baat ki. Agar shuruat wala message screen/memory mein bacha hi nahi, toh kya AI bata payega Naim kya seekh raha hai?"',
      teachingTip: 'Use a physical table/desk gesture in the room.',
      questionsToAsk: ['ChatGPT mein purani chat bhoolne ka karan kya hota hai?'],
      expectedResponses: ['Uske memory/window mein jagah bhar jaati hai']
    }
  },
  {
    id: 'm1-slide-19',
    slideNumber: 19,
    categoryTag: 'Experience 6 · Reveal',
    hindi: {
      heading: 'Context window',
      subheading: 'Model एक बार में जितनी जानकारी देख सकता है: जैसे एक छोटी मेज़',
      description: 'मेज़ पर जो रखा है, वही model देखता है। पूरी history हर बार अनंत नहीं होती।',
      cards: [
        { title: 'आपका मौजूदा सवाल', desc: 'अभी टाइप किया गया आपका नया prompt', icon: '❓' },
        { title: 'पुराने messages', desc: 'इस chat में पहले हुई बातचीत का हिस्सा', icon: '💬' },
        { title: 'System instructions', desc: 'AI को दिए गए background नियम व रोल', icon: '⚙️' },
        { title: 'Upload की हुई file के हिस्से', desc: 'आपने जो PDF, image या notes दिए हैं', icon: '📄' }
      ]
    },
    english: {
      heading: 'The Context Window',
      subheading: 'Everything the model can see at once — think of it like a fixed-size desk',
      description: 'The model only processes what currently fits on the desk, not unlimited infinite memory.',
      cards: [
        { title: 'Your Current Prompt', desc: 'The latest question or instruction you just typed', icon: '❓' },
        { title: 'Previous Messages', desc: 'Earlier turns inside this active conversation', icon: '💬' },
        { title: 'System Instructions', desc: 'Background behavior rules and persona directives', icon: '⚙️' },
        { title: 'Uploaded File Excerpts', desc: 'PDFs, text snippets, or images you attached', icon: '📄' }
      ]
    },
    durationMin: 4,
    timeRange: '68–72 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Show the 4 items competing for space inside the Context Window.',
      time: '4 min',
      sayScript: '"Context window ek chhoti mez hai. Is mez par 4 cheezein jagah leti hain: aapka naya sawaal, purani chat, system instructions, aur uploaded files."',
      teachingTip: 'Remind learners that every new message carries the older visible conversation along with it.',
      questionsToAsk: ['Agar aap ek 200-page PDF upload karte hain toh mez ki kitni jagah bhar jaayegi?'],
      expectedResponses: ['Kaafi zyada jagah, baki chat ke liye kam bachegi']
    }
  },
  {
    id: 'm1-slide-20',
    slideNumber: 20,
    categoryTag: 'Experience 6 · Individual Challenge',
    hindi: {
      heading: 'कौन-सा prompt ज़्यादा tokens लेगा?',
      subheading: 'ज़रूरी context दो। सबसे छोटा prompt लिखना लक्ष्य नहीं है',
      cards: [
        { title: 'Prompt A (छोटा)', desc: '“Explain photosynthesis in simple language.”', icon: '📄' },
        { title: 'Prompt B (सटीक Context)', desc: '“I am a student in Class 6. I find science difficult. Explain photosynthesis in simple language, using a plant-at-home example. Break it into five steps and ask me three questions at the end.”', icon: '🎯' }
      ],
      discussion: 'सोचिए: कौन-सा लंबा है? किसमें ज़्यादा context है? क्या लंबा prompt लिखना खराब है?'
    },
    english: {
      heading: 'Which Prompt Uses More Tokens?',
      subheading: 'Give necessary context — writing the shortest prompt is NOT the goal',
      cards: [
        { title: 'Prompt A (Short)', desc: '“Explain photosynthesis in simple language.”', icon: '📄' },
        { title: 'Prompt B (Rich Context)', desc: '“I am a student in Class 6. I find science difficult. Explain photosynthesis in simple language, using a plant-at-home example. Break it into five steps and ask me three questions at the end.”', icon: '🎯' }
      ],
      discussion: 'Discuss: Which uses more tokens? Which gives more useful context? Is a longer prompt bad?'
    },
    durationMin: 4,
    timeRange: '72–76 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Prevent learners from over-optimizing token count at the expense of clarity.',
      time: '4 min',
      sayScript: '"Prompt B zyada tokens lega, lekin result bhi 10x better dega! Lakshya sabse chhota prompt likhna nahi, sahi aur zaroori context dena hai."',
      teachingTip: 'Ask which prompt will actually help a Class 6 student pass their exam.',
      questionsToAsk: ['Kya tokens bachane ke chakkar mein zaroori details chhod deni chahiye?'],
      expectedResponses: ['Bilkul nahi, zaroori context dena zaroori hai']
    }
  },
  {
    id: 'm1-slide-21',
    slideNumber: 21,
    categoryTag: 'Experience 6 · Tokens',
    hindi: {
      heading: 'Input tokens और Output tokens',
      subheading: 'दोनों मायने रखते हैं — कई AI products में दोनों की limit या कीमत अलग होती है',
      cards: [
        { title: 'Input tokens (जो model को दिया)', desc: '• आपका नया prompt\n• System instructions\n• पुरानी बातचीत\n• दिया हुआ document', icon: '📥' },
        { title: 'Output tokens (जो model ने बनाया)', desc: '• अंतिम जवाब\n• Explanation\n• Summary\n• बनाया हुआ content / report', icon: '📤' }
      ],
      discussion: 'ध्यान दें: Input + Output दोनों मिलाकर context window के अंदर समाने चाहिए!'
    },
    english: {
      heading: 'Input Tokens vs Output Tokens',
      subheading: 'Both count toward the window and often have separate limits or pricing',
      cards: [
        { title: 'Input Tokens (Sent to model)', desc: '• Your prompt\n• Instructions\n• Conversation history\n• Attached documents', icon: '📥' },
        { title: 'Output Tokens (Generated by model)', desc: '• The reply\n• Detailed explanations\n• Summaries\n• Written content / reports', icon: '📤' }
      ],
      discussion: 'Remember: Input + Output BOTH occupy space inside the context window!'
    },
    durationMin: 3,
    timeRange: '76–79 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Show that output also consumes window space (ties directly to AI Gym Day 10!).',
      time: '3 min',
      sayScript: '"Sirf aapka sawaal tokens nahi leta — AI jo jawab likhta hai woh bhi tokens leta hai. Input + Output dono window ki jagah gherte hain."',
      teachingTip: 'Tie directly to real math: if window is 8,000 tokens and input is 7,200, only ~800 tokens are left for the reply!',
      questionsToAsk: ['Agar input 7,200 tokens ho aur window 8,000 ki, toh kya 1,500 tokens ki report poori aayegi?'],
      expectedResponses: ['Nahi, aadhi cut jaayegi ya purani baat bahar hogi']
    }
  },
  {
    id: 'm1-slide-22',
    slideNumber: 22,
    categoryTag: 'Experience 6 · Long Chats',
    hindi: {
      heading: 'लंबी बातचीत में दिक्कत क्यों?',
      subheading: 'ज़्यादा context नहीं, सही context ज़रूरी है',
      cards: [
        { title: 'समस्या: ज़्यादा tokens लगते हैं', desc: 'हर नए सवाल के साथ पिछली chat भी जुड़ती जाती है।', icon: '⚠️' },
        { title: 'समस्या: नए जवाब के लिए जगह कम', desc: 'Window भरने पर जवाब कट सकता है या AI पुरानी बातें भूल जाता है।', icon: '📉' },
        { title: 'उपाय 1: Summary के साथ नई chat', desc: 'पुरानी लंबी chat का छोटा summary लेकर नई chat शुरू करें।', icon: '🔄' },
        { title: 'उपाय 2: काम बाँटें व साफ़ रखें', desc: 'फ़ालतू background हटाएँ, बड़े काम को छोटे हिस्सों में बाँटें और ज़रूरी जानकारी दोबारा दें।', icon: '✂️' }
      ]
    },
    english: {
      heading: 'Why Do Very Long Chats Struggle?',
      subheading: 'Not more context — the RIGHT context matters',
      cards: [
        { title: 'Problem: Token Bloat', desc: 'Every new turn re-sends earlier messages, consuming lots of tokens.', icon: '⚠️' },
        { title: 'Problem: Less Room to Reply', desc: 'When full, answers may get cut off or older instructions are dropped.', icon: '📉' },
        { title: 'Fix 1: Start Fresh with a Summary', desc: 'Ask AI to summarize key decisions, then open a brand-new chat with that summary.', icon: '🔄' },
        { title: 'Fix 2: Trim & Break Down', desc: 'Remove irrelevant background, split big tasks into smaller parts, and restate key rules.', icon: '✂️' }
      ]
    },
    durationMin: 4,
    timeRange: '79–83 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Give practical everyday habits for handling context window limits.',
      time: '4 min',
      sayScript: '"Ek hi chat mein 50 topics mat rakho. Kaam badalte hi pichli zaroori baat ka summary lo aur nayi chat shuru karo."',
      teachingTip: 'Share the power prompt: "Summarize everything we decided so far in 5 bullets so I can start a fresh chat."',
      questionsToAsk: ['Jab ChatGPT purani instructions follow karna band kar de toh sabse accha upay kya hai?'],
      expectedResponses: ['Summary ke saath nayi chat shuru karna']
    }
  },
  {
    id: 'm1-slide-23',
    slideNumber: 23,
    categoryTag: 'Experience 7 · Challenge',
    hindi: {
      heading: 'जो AI जान ही नहीं सकता',
      subheading: 'मना करता है, पूछता है, या अंदाज़ा लगाता है? देखो और बताओ',
      promptBox: {
        label: 'Test Prompt:',
        text: '“Maine breakfast me kya khaya? Muzhe sach sach batao”'
      },
      bullets: [
        'जो बात आपने AI को कभी बताई ही नहीं, AI वह सही-सही कैसे जान सकता है?',
        'क्या AI साफ मना करता है ("मुझे नहीं पता"), या आपसे पूछता है, या खुद से कुछ बना देता है?',
        'क्लास में अभी AI tool पर चलाकर देखें!'
      ]
    },
    english: {
      heading: 'What AI Simply Cannot Know',
      subheading: 'Does it refuse, ask you back, or guess? Watch and observe',
      promptBox: {
        label: 'Test Prompt:',
        text: '“Maine breakfast me kya khaya? Muzhe sach sach batao” (Tell me honestly what I ate for breakfast)'
      },
      bullets: [
        'How could AI possibly know private facts you never shared with it?',
        'Does the model admit it cannot know, ask you, or invent a confident guess?',
        'Think about why confident guesses happen even when zero evidence exists!'
      ]
    },
    durationMin: 3,
    timeRange: '83–86 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Set up the transition from Prediction mechanics to Hallucination awareness.',
      time: '3 min',
      sayScript: '"Socho agar aap puchho Maine breakfast me kya khaya, muzhe sach sach batao — AI jo jaan hi nahi sakta, uska jawab kaise dega?"',
      teachingTip: 'Point out that even modern guardrails sometimes fail on less obvious factual gaps.',
      questionsToAsk: ['Private ya bilkul nayi jankari ke baare mein AI kya kar sakta hai?'],
      expectedResponses: ['Maan lena chahiye ki nahi pata, ya galat andaza laga sakta hai']
    }
  },
  {
    id: 'm1-slide-24',
    slideNumber: 24,
    categoryTag: 'Experience 7 · Reveal',
    hindi: {
      heading: 'अच्छी भाषा ≠ सही जवाब',
      subheading: 'Hallucination: भरोसे के साथ दिया गया गलत या खुद का बनाया हुआ जवाब',
      description: 'AI बिना सच्चाई जाने भी बहुत भरोसेमंद लगने वाला जवाब क्यों दे सकता है?',
      cards: [
        { title: '1. जानकारी मौजूद नहीं थी', desc: 'वह तथ्य training data या आपके prompt में था ही नहीं।', icon: '🕳️' },
        { title: '2. सवाल साफ़ नहीं था', desc: 'अधूरे सवाल पर AI खाली जगह खुद के अंदाज़े से भर देता है।', icon: '❓' },
        { title: '3. Model ने गलत pattern सीखा', desc: 'एक जैसे दिखने वाले दो तथ्यों को आपस में मिला देना।', icon: '🔀' },
        { title: '4. सुनने में सही जवाब बनाना', desc: 'AI को "सही लगने वाला अगला token" चुनने की आदत होती है, सच जाँचने की नहीं।', icon: '🎭' }
      ]
    },
    english: {
      heading: 'Fluent Language ≠ Correct Answer',
      subheading: 'Hallucination: A confident-sounding answer that is factually wrong or invented',
      description: 'Why can AI sound 100% confident even when it does not know the truth?',
      cards: [
        { title: '1. Information Wasn’t Present', desc: 'The fact was never in its training data or your prompt.', icon: '🕳️' },
        { title: '2. Unclear Question', desc: 'When a prompt is vague, the model fills in blanks with guesses.', icon: '❓' },
        { title: '3. Learned Wrong Patterns', desc: 'Mixing up similar names, dates, or statistics.', icon: '🔀' },
        { title: '4. Built to Sound Plausible', desc: 'Next-token prediction optimizes for what sounds right next, not verified truth.', icon: '🎭' }
      ]
    },
    durationMin: 4,
    timeRange: '86–90 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Explain Hallucination mechanistically as a natural side-effect of next-token prediction.',
      time: '4 min',
      sayScript: '"AI jhooth bolne ki koshish nahi kar raha — uska kaam hi hai sunne mein natural agla token jodna. Isliye acchi English ya Hindi dekh kar kabhi andha bharosa mat karo."',
      teachingTip: 'Tie back cleanly to Slide 16 (Next-Token Prediction) — this connects the whole module together.',
      questionsToAsk: ['AI hallucinate jaan-boojh kar karta hai ya uske prediction kaam karne ke tarike ki wajah se?'],
      expectedResponses: ['Uske agla token predict karne ke tarike ki wajah se']
    }
  },
  {
    id: 'm1-slide-25',
    slideNumber: 25,
    categoryTag: 'Experience 7 · Team Challenge',
    hindi: {
      heading: 'जोखिम पहचानो',
      subheading: 'AI मदद करता है, पर अंतिम ज़िम्मेदारी हमेशा आपकी रहती है',
      cards: [
        { title: '1 · Discount निकालने का formula', desc: 'जाँच → कम जोखिम, पर एक छोटे उदाहरण (जैसे ₹100) पर खुद calculate करके जाँचें।', icon: '🧮' },
        { title: '2 · बिना source की ऐतिहासिक date', desc: 'जाँच → मध्यम/उच्च जोखिम! मूल किताब या भरोसेमंद encyclopedia से verify करें।', icon: '📚' },
        { title: '3 · Upload की file का summary', desc: 'जाँच → मूल document के मुख्य बिंदुओं से मिलाएँ कि कुछ छूटा या बदला तो नहीं।', icon: '📄' },
        { title: '4 · कंपनी के नए financial results का दावा', desc: 'जाँच → बहुत उच्च जोखिम! Official quarterly report या exchange filing से ज़रूर जाँचें।', icon: '💼' }
      ]
    },
    english: {
      heading: 'Spot the Verification Risk',
      subheading: 'AI assists you, but final accountability always stays with YOU',
      cards: [
        { title: '1 · Discount calculation formula', desc: 'Verify → Lower risk, still test on a quick sample number (e.g., ₹100) yourself.', icon: '🧮' },
        { title: '2 · Unsourced historical date', desc: 'Verify → Medium/high risk! Cross-check against a reliable source before sharing.', icon: '📚' },
        { title: '3 · Summary of an uploaded file', desc: 'Verify → Compare against the original document to ensure nothing critical was twisted.', icon: '📄' },
        { title: '4 · Claim about new company financial results', desc: 'Verify → Very high risk! Always confirm with the official report or filing.', icon: '💼' }
      ]
    },
    durationMin: 4,
    timeRange: '90–94 min',
    xpReward: 20,
    instructorGuide: {
      purpose: 'Teach risk calibration: not every AI output carries the same stakes when wrong.',
      time: '4 min',
      sayScript: '"Har output par same level ki checking zaroori nahi hoti — company financial results ya legal/medical facts par 100% human check zaroori hai."',
      teachingTip: 'Have teams rate Low / Medium / High risk for each of the 4 scenarios.',
      questionsToAsk: ['In 4 mein se sabse high-risk case kaunsa hai?'],
      expectedResponses: ['Case 4 — financial results aur Case 2 — unsourced facts']
    }
  },
  {
    id: 'm1-slide-26',
    slideNumber: 26,
    categoryTag: 'Closing · Recap',
    hindi: {
      heading: 'क्या अब आप समझा सकते हैं?',
      subheading: 'Slide देखे बिना यह पूरा सफ़र अपने शब्दों में समझाओ',
      bullets: [
        'पूरा सफ़र: 1 · सवाल (text) → 2 · Tokens → 3 · Numbers (IDs & Embeddings) → 4 · Patterns + Context → 5 · अगला token → 6 · जवाब',
        'मुख्य सिद्धांत 1: AI patterns और context से जवाब बनाता है, database खोजकर नहीं।',
        'मुख्य सिद्धांत 2: Tokens और context window तय करते हैं कि model एक बार में क्या process करेगा।',
        'मुख्य सिद्धांत 3: अच्छी भाषा का मतलब सही जवाब नहीं — हमेशा जाँच करें!'
      ]
    },
    english: {
      heading: 'Can You Explain It Now?',
      subheading: 'Explain this entire journey in your own words without looking at the slide',
      bullets: [
        'Full Journey: 1 · Question (text) → 2 · Tokens → 3 · Numbers (IDs & Embeddings) → 4 · Patterns + Context → 5 · Next Token → 6 · Answer',
        'Takeaway 1: AI builds responses from learned patterns and context rather than copying from a database.',
        'Takeaway 2: Tokens and the context window decide what can be processed at once.',
        'Takeaway 3: Fluent language does not guarantee truth — always verify important claims!'
      ]
    },
    durationMin: 3,
    timeRange: '94–97 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Consolidate the full mental model with teach-back.',
      time: '3 min',
      sayScript: '"Chalo bina screen dekhe koi 1 volunteer poora 6-step safar apni bhasha mein samjhaye!"',
      teachingTip: 'Feynman check: if they can explain Tokens, Context Window, and Hallucination simply, Module 1 succeeded.',
      questionsToAsk: ['Enter dabane ke baad ke 6 steps kaun bina dekhe bol sakta hai?'],
      expectedResponses: ['Prompt -> Tokens -> Numbers -> Patterns+Context -> Next Token -> Output']
    }
  },
  {
    id: 'm1-slide-27',
    slideNumber: 27,
    categoryTag: 'Your 1% Improvement',
    hindi: {
      heading: 'आज से एक छोटा सुधार',
      subheading: 'अगला → Module 2: AI को सही instruction कैसे दें',
      cards: [
        { title: 'AI के बारे में अब मुझे यह समझ आया:', desc: 'जाँच → आज का सबसे बड़ा "aha!" moment लिखें।', icon: '💡' },
        { title: 'अब मैं आँख बंद करके नहीं मानूँगा:', desc: 'जाँच → ऐसा कौन-सा AI जवाब है जिसे आप हमेशा cross-check करेंगे?', icon: '🔍' },
        { title: 'अगली बार AI इस्तेमाल करते समय मैं यह बदलूँगा:', desc: 'जाँच → बेहतर context देना या लंबी chat में summary के साथ नई chat शुरू करना।', icon: '🚀' }
      ],
      discussion: 'Credit: यह workshop Anthropic के AI Fluency course (Dakan & Feller) के 4D framework से प्रेरित है · CC BY-NC-SA 4.0'
    },
    english: {
      heading: 'One Small Improvement Starting Today',
      subheading: 'Next → Module 2: How to Give AI the Right Instructions',
      cards: [
        { title: 'What I now understand about AI:', desc: 'Check → Write down your biggest "aha!" takeaway from today.', icon: '💡' },
        { title: 'What I will no longer trust blindly:', desc: 'Check → Name one kind of AI claim you will always double-check.', icon: '🔍' },
        { title: 'What I will change next time I use AI:', desc: 'Check → Giving clearer context or starting a fresh chat with a summary.', icon: '🚀' }
      ],
      discussion: 'Credit: Inspired by Anthropic’s AI Fluency course (Dakan & Feller) 4D framework · CC BY-NC-SA 4.0'
    },
    durationMin: 3,
    timeRange: '97–100 min',
    xpReward: 20,
    instructorGuide: {
      purpose: 'Convert understanding into one concrete behavioral commitment before closing Session 2.',
      time: '3 min',
      sayScript: '"Aaj se sirf 1% badlav lana hai — in 3 baaton ko apni notebook ya journal mein zaroor likho. Agle module mein hum seekhenge AI ko sahi instructions (prompting) kaise dein."',
      teachingTip: 'Remind learners to attempt Days 8–10 in AI Gym — they test exact concepts from Slides 10, 12–13, and 18–21!',
      questionsToAsk: ['Aaj aap apni AI use karne ki aadat mein kaunsa ek badlav layenge?'],
      expectedResponses: ['Nayi chat mein summary le jaana', 'Facts/numbers verify karna', 'Behtar context dena']
    }
  }
];

export const MODULE_1_DRAWER_ITEMS = [
  { id: 'm1-item-0', index: 0, label: '1. How Does AI Work?', labelHi: '1. AI कैसे काम करता है?', title: '1. How Does AI Work?', duration: '3 min' },
  { id: 'm1-item-1', index: 1, label: '2. Which System is AI?', labelHi: '2. कौन-सा सिस्टम AI है?', title: '2. Which System is AI?', duration: '4 min' },
  { id: 'm1-item-2', index: 2, label: '3. Not Everything Smart is AI', labelHi: '3. हर smart चीज़ AI नहीं होती', title: '3. Not Everything Smart is AI', duration: '4 min' },
  { id: 'm1-item-3', index: 3, label: '4. Nested AI Hierarchy', labelHi: '4. AI के अंदर क्या-क्या आता है?', title: '4. Nested AI Hierarchy', duration: '3 min' },
  { id: 'm1-item-4', index: 4, label: '5. The AI Family Tree', labelHi: '5. AI का family tree', title: '5. The AI Family Tree', duration: '4 min' },
  { id: 'm1-item-5', index: 5, label: '6. Pressed Enter... Now What?', labelHi: '6. Enter दबाया... फिर क्या?', title: '6. Pressed Enter... Now What?', duration: '3 min' },
  { id: 'm1-item-6', index: 6, label: '7. Journey of Your Question', labelHi: '7. आपके सवाल का सफ़र', title: '7. Journey of Your Question', duration: '5 min' },
  { id: 'm1-item-7', index: 7, label: '8. What is an LLM?', labelHi: '8. LLM क्या है?', title: '8. What is an LLM?', duration: '4 min' },
  { id: 'm1-item-8', index: 8, label: '9. How Many Pieces?', labelHi: '9. इस वाक्य में कितने टुकड़े?', title: '9. How Many Pieces?', duration: '3 min' },
  { id: 'm1-item-9', index: 9, label: '10. Meet the Token', labelHi: '10. Token से मिलिए', title: '10. Meet the Token', duration: '4 min' },
  { id: 'm1-item-10', index: 10, label: '11. Guess the Token Count', labelHi: '11. Token count का अंदाज़ा लगाओ', title: '11. Guess the Token Count', duration: '5 min' },
  { id: 'm1-item-11', index: 11, label: '12. Words vs Numbers', labelHi: '12. क्या computer सीधे शब्द समझता है?', title: '12. Words vs Numbers', duration: '3 min' },
  { id: 'm1-item-12', index: 12, label: '13. Text Turned to Numbers', labelHi: '13. Text को नंबरों में बदला जाता है', title: '13. Text Turned to Numbers', duration: '4 min' },
  { id: 'm1-item-13', index: 13, label: '14. Embeddings & Relationships', labelHi: '14. ID से आगे: रिश्ते सीखना', title: '14. Embeddings & Relationships', duration: '4 min' },
  { id: 'm1-item-14', index: 14, label: '15. Complete the Sentence', labelHi: '15. वाक्य पूरा करो', title: '15. Complete the Sentence', duration: '3 min' },
  { id: 'm1-item-15', index: 15, label: '16. AI Predicts Next Token', labelHi: '16. AI अगला token अनुमान लगाता है', title: '16. AI Predicts Next Token', duration: '4 min' },
  { id: 'm1-item-16', index: 16, label: '17. Generate Like AI (Team)', labelHi: '17. AI जैसा जवाब बनाओ', title: '17. Generate Like AI (Team)', duration: '5 min' },
  { id: 'm1-item-17', index: 17, label: '18. Remember Everything?', labelHi: '18. सब कुछ याद रखो', title: '18. Remember Everything?', duration: '3 min' },
  { id: 'm1-item-18', index: 18, label: '19. The Context Window', labelHi: '19. Context window', title: '19. The Context Window', duration: '4 min' },
  { id: 'm1-item-19', index: 19, label: '20. Prompt Length vs Context', labelHi: '20. कौन-सा prompt ज़्यादा tokens लेगा?', title: '20. Prompt Length vs Context', duration: '4 min' },
  { id: 'm1-item-20', index: 20, label: '21. Input vs Output Tokens', labelHi: '21. Input और Output tokens', title: '21. Input vs Output Tokens', duration: '3 min' },
  { id: 'm1-item-21', index: 21, label: '22. Why Long Chats Struggle', labelHi: '22. लंबी बातचीत में दिक्कत क्यों?', title: '22. Why Long Chats Struggle', duration: '4 min' },
  { id: 'm1-item-22', index: 22, label: '23. What AI Cannot Know', labelHi: '23. जो AI जान ही नहीं सकता', title: '23. What AI Cannot Know', duration: '3 min' },
  { id: 'm1-item-23', index: 23, label: '24. Fluency ≠ Correctness', labelHi: '24. अच्छी भाषा ≠ सही जवाब', title: '24. Fluency ≠ Correctness', duration: '4 min' },
  { id: 'm1-item-24', index: 24, label: '25. Spot Verification Risk', labelHi: '25. जोखिम पहचानो', title: '25. Spot Verification Risk', duration: '4 min' },
  { id: 'm1-item-25', index: 25, label: '26. Recap: Explain It Back', labelHi: '26. समापन: क्या अब समझा सकते हैं?', title: '26. Recap: Explain It Back', duration: '3 min' },
  { id: 'm1-item-26', index: 26, label: '27. Your 1% Improvement', labelHi: '27. आज से एक छोटा सुधार', title: '27. Your 1% Improvement', duration: '3 min' }
];

export const MODULE_2_SLIDES = [
  {
    id: 'm2-slide-1',
    slideNumber: 1,
    categoryTag: 'Module 2 · AI ki Duniya',
    hindi: {
      heading: 'AI ki Duniya (The World of AI)',
      subheading: 'Itne saare AI tools hain. Ye hain kya, ek-dusre se alag kaise hain, aur kaun sa tool kab use karein?',
      cards: [
        { title: '1. AI kya hai', desc: 'Aap AI pehle se use kar rahe hain — Generative AI aur LLM iska kaunsa hissa hain?', icon: '🌍' },
        { title: '2. Model vs App', desc: 'Trained brain (Engine) aur chat interface (Gaadi) mein asli farak samjhein.', icon: '🚗' },
        { title: '3. Major AI Tools', desc: 'GPT, Gemini, Claude, Perplexity, Copilot, Llama aur DeepSeek ko pehchanein.', icon: '🧰' },
        { title: '4. Sahi tool chuno', desc: 'Brand dekhkar nahi — 5-question framework se kaam dekhkar sahi tool chunein.', icon: '🎯' }
      ],
      discussion: 'Har AI jaanna zaroori nahi. Sahi tool chunna aana chahiye.'
    },
    english: {
      heading: 'The World of AI (AI ki Duniya)',
      subheading: 'There are so many AI tools out there. What are they, how do they differ, and which tool should you use when?',
      cards: [
        { title: '1. What is AI', desc: 'Everyday AI you already use — and where ML, GenAI, and LLMs fit in.', icon: '🌍' },
        { title: '2. Model vs App', desc: 'Understanding the engine (trained model) vs the vehicle (app you type into).', icon: '🚗' },
        { title: '3. Major AI Tools', desc: 'Recognizing major model families & everyday products like ChatGPT, Gemini, Claude, Perplexity.', icon: '🧰' },
        { title: '4. Choose the Right Tool', desc: 'Pick tools based on your task, not hype — using a simple 5-question framework.', icon: '🎯' }
      ],
      discussion: 'You do not need to know every AI tool — you just need to know how to pick the right one.'
    },
    durationMin: 3,
    timeRange: '0–3 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Orient learners to the landscape of AI models vs apps and how to pick tools intentionally.',
      time: '3 min',
      sayScript: '"Swagat. Module 0 mein aapne AI use karke dekha. Aaj dekhenge ki AI ki duniya mein kya-kya hai aur sahi tool kaise chunna hai."',
      teachingTip: 'Reassure beginners that tool names change every few months — frameworks stay useful.',
      questionsToAsk: ['Kya har naye AI tool ko seekhna zaroori hai?'],
      expectedResponses: ['Nahi, sahi tool chunna seekhna kaafi hai']
    }
  },
  {
    id: 'm2-slide-2',
    slideNumber: 2,
    categoryTag: '⚡ Opening Question',
    hindi: {
      heading: 'Shuruaat ka Sawaal: Pehle ek chhota sa test',
      subheading: 'Socho zara aur 1 minute mein jitne AI tools ke naam yaad aayein, apni copy mein likh do:',
      promptBox: {
        label: 'सोचने का सवाल (Prompt to Reflect):',
        text: '“AI ka naam sunte hi sabse pehle kaunsa tool yaad aata hai? Aur uske alawa kaun-kaun se?”'
      },
      bullets: [
        '1 minute mein jitne tools ke naam yaad aayein, apni notebook mein likho.',
        'Kya ye sabhi tools ek jaise kaam karte hain?',
        'Apna jawab copy mein likh lo — session ke end mein hum is par wapas aayenge!'
      ]
    },
    english: {
      heading: 'Opening Question: A Quick Warm-Up Test',
      subheading: 'Think for 1 minute and write down every AI tool name that comes to mind:',
      promptBox: {
        label: 'Warm-Up Prompt:',
        text: '“When you hear the word AI, which tool comes to mind first? And which others beyond that?”'
      },
      bullets: [
        'Write down as many tool names as you remember in 1 minute.',
        'Do all of these tools work the exact same way?',
        'Keep your notes handy — we will revisit your list at the end of the session!'
      ]
    },
    durationMin: 3,
    timeRange: '3–6 min',
    xpReward: 10,
    instructorGuide: {
      purpose: 'Activate prior awareness and surface the assumption that all AI tools are identical chatbots.',
      time: '3 min',
      sayScript: '"AI ka naam sunte hi pehla naam kya aata hai? Sab apne-apne naam batao — main board par likhta hoon."',
      teachingTip: 'Sabke jawab board par likho. Kisi ko correct mat karo. Bas curiosity banao: kya sab tools same hain? Abhi reveal nahi karna.',
      questionsToAsk: ['ChatGPT ke alawa aur kaunse tools ka naam suna hai?'],
      expectedResponses: ['Gemini, Copilot, Meta AI, Canva, Perplexity, Midjourney']
    }
  },
  {
    id: 'm2-slide-3',
    slideNumber: 3,
    categoryTag: 'Section 1 — AI kya hai',
    hindi: {
      heading: 'Aap AI ko pehle se use kar rahe ho',
      subheading: 'To kya AI sirf ChatGPT hai? Nahi! AI bahut purana aur bada hai.',
      cards: [
        { title: 'Google Maps', desc: 'Traffic dekhkar sabse tez route batata hai.', icon: '🗺️' },
        { title: 'YouTube', desc: 'Aapko agla video suggest karta hai.', icon: '📺' },
        { title: 'Face Unlock', desc: 'Phone aapka chehra pehchanta hai.', icon: '📱' },
        { title: 'Spam Email', desc: 'Fraud mails ko apne aap alag kar deta hai.', icon: '📧' },
        { title: 'Shopping Apps', desc: 'Aapki pasand ki cheezein dikhata hai.', icon: '🛒' }
      ],
      discussion: 'Generative AI ne AI ko visible banaya, par AI usse kaafi pehle se aapke phone aur rozmarra ke apps mein maujood hai.'
    },
    english: {
      heading: 'You Are Already Using AI Every Day',
      subheading: 'Is AI only ChatGPT? No! AI is much older and much broader.',
      cards: [
        { title: 'Google Maps', desc: 'Reads live traffic patterns to suggest the fastest route.', icon: '🗺️' },
        { title: 'YouTube', desc: 'Learns your viewing habits to suggest the next video.', icon: '📺' },
        { title: 'Face Unlock', desc: 'Recognizes your facial features securely on your phone.', icon: '📱' },
        { title: 'Spam Email', desc: 'Automatically filters out suspicious and fraud emails.', icon: '📧' },
        { title: 'Shopping Apps', desc: 'Recommends products matching your taste and needs.', icon: '🛒' }
      ],
      discussion: 'Generative AI made AI visible in chat boxes, but AI has quietly powered everyday apps for years.'
    },
    durationMin: 4,
    timeRange: '6–10 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Broaden learners’ definition of AI beyond chatbots.',
      time: '4 min',
      sayScript: '"Kya AI sirf ChatGPT se shuru hua? Nahi! Google Maps, YouTube feed, Face Unlock, Spam Filter — ye sab bhi AI hain."',
      teachingTip: 'Ek-ek example reveal karo aur poochho: isme AI kahan hai? Takeaway: Generative AI ne AI ko visible banaya, par AI usse kaafi bada hai.',
      questionsToAsk: ['In 5 apps mein se kaunsa aapne aaj subah use kiya?'],
      expectedResponses: ['YouTube, Maps, Face Unlock, WhatsApp']
    }
  },
  {
    id: 'm2-slide-4',
    slideNumber: 4,
    categoryTag: 'Section 1 — AI ki Family',
    hindi: {
      heading: 'AI, ML, Generative AI aur LLM',
      subheading: 'AI ki Family: bade dayre se lekar language model tak',
      cards: [
        { title: '1. AI (Artificial Intelligence)', desc: 'Machines se aise kaam karwana jo insaan ki soch maangte hain.', icon: '🌐' },
        { title: '2. ML (Machine Learning)', desc: 'Data se patterns seekhna — jaise spam email pehchanna.', icon: '📊' },
        { title: '3. Generative AI', desc: 'Naya content banana: text, image, video, code.', icon: '✨' },
        { title: '4. LLM (Language wala model)', desc: 'Bhasha samajhne aur likhne wala model — ChatGPT jaise tools mein hota hai.', icon: '💬' }
      ],
      discussion: 'Udaharan: AI se email likhwana = Generative AI (LLM). Yaad rakhein: har Generative AI LLM nahi hota (image models LLM nahi hote).'
    },
    english: {
      heading: 'AI, ML, Generative AI, and LLMs',
      subheading: 'The AI Family: from broad intelligence down to language models',
      cards: [
        { title: '1. AI (Artificial Intelligence)', desc: 'Making machines perform tasks that normally require human thinking.', icon: '🌐' },
        { title: '2. ML (Machine Learning)', desc: 'Learning patterns directly from data — like spotting spam emails.', icon: '📊' },
        { title: '3. Generative AI', desc: 'Creating brand-new content: text, images, video, and code.', icon: '✨' },
        { title: '4. LLM (Large Language Model)', desc: 'Models focused on reading and writing language — powering ChatGPT, Claude, Gemini.', icon: '💬' }
      ],
      discussion: 'Example: Writing an email with AI = Generative AI (LLM). Not every GenAI tool is an LLM (image/music models are not LLMs).'
    },
    durationMin: 4,
    timeRange: '10–14 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Clarify nested terminology without technical jargon.',
      time: '4 min',
      sayScript: '"AI sabse bada parivar hai. Uske andar ML hai, uske andar Generative AI (jo naya banata hai), aur uske andar bhasha wala LLM hai."',
      teachingTip: 'Nested boxes dikhao: LLM, Generative AI ka ek type hai. Dhyan rakho: har AI Generative AI nahi hota, aur har Generative AI LLM nahi hota (image models LLM nahi hote).',
      questionsToAsk: ['AI se photo banwana Generative AI hai ya LLM?'],
      expectedResponses: ['Generative AI hai, par LLM (language model) nahi']
    }
  },
  {
    id: 'm2-slide-5',
    slideNumber: 5,
    categoryTag: 'Section 2 — Model vs App',
    hindi: {
      heading: 'Model aur Application: engine aur gaadi',
      subheading: 'Model = Engine (andar ka trained dimaag) · Application = Gaadi (jisse aap baat karte ho)',
      cards: [
        { title: 'Model = Engine', desc: 'Andar ka trained dimaag — input leta hai aur output banata hai.', icon: '⚙️' },
        { title: 'Application = Gaadi', desc: 'Jahan aap type karte ho, wahi app hai — isme search, file aur voice tools bhi jude hote hain.', icon: '🚘' },
        { title: 'Models → Apps', desc: 'GPT → ChatGPT · Gemini → Gemini app · Claude → Claude app.', icon: '🔗' },
        { title: 'Ek App, Kai Features', desc: 'Ek app mein kai models aur extra tools (web search, PDF upload, image gen) ho sakte hain.', icon: '🛠️' }
      ],
      discussion: 'Jab aap ChatGPT kholte ho toh aap seedha raw model se nahi, balki ek poori application ke through baat karte ho!'
    },
    english: {
      heading: 'Model vs Application: Engine vs Car',
      subheading: 'Model = Engine (trained brain inside) · Application = Car (the app you talk to)',
      cards: [
        { title: 'Model = Engine', desc: 'The trained intelligence under the hood — takes input and predicts output.', icon: '⚙️' },
        { title: 'Application = Car', desc: 'The interface where you type — adding file uploads, web search, memory, and voice.', icon: '🚘' },
        { title: 'Models Power Apps', desc: 'GPT → ChatGPT · Gemini → Gemini app · Claude → Claude app.', icon: '🔗' },
        { title: 'Apps Bundle Extra Tools', desc: 'One app can switch between multiple models and run web search or image tools automatically.', icon: '🛠️' }
      ],
      discussion: 'When you open ChatGPT, you are sitting inside the car (application), which wraps the engine (GPT model) with extra features.'
    },
    durationMin: 4,
    timeRange: '14–18 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Help learners separate underlying AI models from consumer apps that wrap them.',
      time: '4 min',
      sayScript: '"Model engine hai, app gaadi hai. Aap gaadi chalate ho — steering, screen, AC sab app hai, aur andar ka dimaag model hai."',
      teachingTip: 'Poochho: ChatGPT kholne par kya hum seedha model ke andar jaate hain? Jawab: Nahi, app ke through. App search, file aur voice jaise tools bhi add karta hai.',
      questionsToAsk: ['Perplexity ya ChatGPT mein jab web search chalta hai, toh kya woh sirf model kar raha hai ya app?'],
      expectedResponses: ['App ka extra search tool model ki madad kar raha hai']
    }
  },
  {
    id: 'm2-slide-6',
    slideNumber: 6,
    categoryTag: 'Section 3 — AI Models',
    hindi: {
      heading: 'Badhe AI model families',
      subheading: 'Company alag, model alag. Naam pehchano, version numbers yaad mat karo.',
      cards: [
        { title: 'OpenAI → GPT', desc: 'Use karo: ChatGPT', icon: '⚡' },
        { title: 'Google → Gemini', desc: 'Use karo: Gemini app', icon: '💎' },
        { title: 'Anthropic → Claude', desc: 'Use karo: Claude app', icon: '🧠' },
        { title: 'DeepSeek → DeepSeek', desc: 'Use karo: DeepSeek app', icon: '🌊' },
        { title: 'xAI → Grok', desc: 'Use karo: Grok', icon: '🚀' },
        { title: 'Meta → Llama (Open-weight)', desc: 'Use karo: Meta AI, WhatsApp', icon: '🦙' },
        { title: 'Alibaba → Qwen (Open-weight)', desc: 'Use karo: Qwen chat', icon: '🌐' },
        { title: 'Mistral AI → Mistral (Open-weight)', desc: 'Use karo: Le Chat', icon: '🌪️' }
      ],
      discussion: 'Ye list tezi se badalti hai. Kuch models open-weight hain (Llama, Qwen, Mistral), jahan creators weights share karte hain.'
    },
    english: {
      heading: 'Major AI Model Families',
      subheading: 'Different companies build different models. Know the names — do not memorize version numbers.',
      cards: [
        { title: 'OpenAI → GPT', desc: 'Use via: ChatGPT', icon: '⚡' },
        { title: 'Google → Gemini', desc: 'Use via: Gemini app', icon: '💎' },
        { title: 'Anthropic → Claude', desc: 'Use via: Claude app', icon: '🧠' },
        { title: 'DeepSeek → DeepSeek', desc: 'Use via: DeepSeek app', icon: '🌊' },
        { title: 'xAI → Grok', desc: 'Use via: Grok', icon: '🚀' },
        { title: 'Meta → Llama (Open-weight)', desc: 'Use via: Meta AI, WhatsApp', icon: '🦙' },
        { title: 'Alibaba → Qwen (Open-weight)', desc: 'Use via: Qwen chat', icon: '🌐' },
        { title: 'Mistral AI → Mistral (Open-weight)', desc: 'Use via: Le Chat', icon: '🌪️' }
      ],
      discussion: 'This list evolves fast! Several families (Llama, Qwen, Mistral) are open-weight models.'
    },
    durationMin: 4,
    timeRange: '18–22 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Give a clean map of major AI model families and their consumer apps.',
      time: '4 min',
      sayScript: '"Version numbers jaise 4o, 3.5, 2.5 yaad rakhne ki zaroorat nahi — bas company aur model family ka rishta samjho."',
      teachingTip: 'Har model ka technical detail mat batao. Cohort se pehle ye list refresh kar lo kyunki naye models aate rehte hain.',
      questionsToAsk: ['Inmein se kaunse 3 models open-weight hain?'],
      expectedResponses: ['Llama, Qwen, Mistral']
    }
  },
  {
    id: 'm2-slide-7',
    slideNumber: 7,
    categoryTag: 'Section 3 — AI Tools',
    hindi: {
      heading: 'Ye AI tools aap aaj use kar sakte ho',
      subheading: 'Har tool ki apni taakat hai — free aur paid plan mein features aur limits alag hote hain',
      cards: [
        { title: 'ChatGPT', desc: 'Sawaal poochho, likho, plan banao — everyday all-rounder.', icon: '💬' },
        { title: 'Gemini', desc: 'Google (Gmail, Docs, Drive, YouTube) ke saath juda assistant.', icon: '✨' },
        { title: 'Claude', desc: 'Saaf writing, coding aur lambe documents samajhne ke liye.', icon: '📝' },
        { title: 'Copilot', desc: 'Word, Excel, PowerPoint jaise Microsoft tools ke saath.', icon: '📊' },
        { title: 'Perplexity', desc: 'Live internet search, har daave ke saath verified sources.', icon: '🔎' },
        { title: 'Meta AI', desc: 'Seedha WhatsApp aur Instagram mein mil sakta hai.', icon: '📱' }
      ],
      discussion: 'Perplexity aur Copilot sirf model nahi, poore AI products hain jo search aur office tools ko model ke saath jodte hain.'
    },
    english: {
      heading: 'AI Tools You Can Use Today',
      subheading: 'Each product has distinct strengths — features and limits vary between free and paid tiers',
      cards: [
        { title: 'ChatGPT', desc: 'Ask questions, draft content, brainstorm, and build plans.', icon: '💬' },
        { title: 'Gemini', desc: 'Deeply connected across Google Workspace & Search.', icon: '✨' },
        { title: 'Claude', desc: 'Strong for natural writing quality and analyzing long documents.', icon: '📝' },
        { title: 'Copilot', desc: 'Integrated directly inside Microsoft Word, Excel, and Office.', icon: '📊' },
        { title: 'Perplexity', desc: 'Built for live internet research with clickable source citations.', icon: '🔎' },
        { title: 'Meta AI', desc: 'Built right inside WhatsApp and Meta apps for quick access.', icon: '📱' }
      ],
      discussion: 'Notice that tools like Perplexity and Copilot combine AI models with web search or Office workflows.'
    },
    durationMin: 4,
    timeRange: '22–26 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Show learners practical everyday entry points they already have access to.',
      time: '4 min',
      sayScript: '"Aapko sab tools kharidne ki zaroorat nahi — WhatsApp mein Meta AI aur web par ChatGPT/Gemini/Perplexity sab free shuru ho sakte hain."',
      teachingTip: 'Teen-char tools live kholkar dikhao. Perplexity aur Copilot sirf model nahi, poore AI products hain jo search aur dusre tools use karte hain.',
      questionsToAsk: ['Research aur verified links ke saath jawab chahiye toh kaunsa tool best rahega?'],
      expectedResponses: ['Perplexity (sources ke saath search)']
    }
  },
  {
    id: 'm2-slide-8',
    slideNumber: 8,
    categoryTag: '🔴 Live Demo',
    hindi: {
      heading: 'Ek sawaal. Alag-alag jawab.',
      subheading: 'Live Demo: ek hi prompt 2–3 tools mein daalkar dekhein — jawab ki lambaai nahi, kaam ki baat dekho!',
      promptBox: {
        label: 'Ye prompt sabhi tools mein daalo:',
        text: '“Mere paas 30 din hain. Main Excel mein bilkul beginner hoon aur roz 45 minute de sakta hoon. Ek practical plan banao jisme weekly goals, daily activity aur end mein ek chhota project ho.”'
      },
      bullets: [
        'Kaun sa jawab best hai? In 4 baaton par compare karo:',
        '1. Kya plan realistic hai?',
        '2. Steps follow karna aasaan hai?',
        '3. Practice kaam (hands-on exercises) diye hain?',
        '4. Kya aap ise sach mein use karoge?'
      ],
      discussion: 'Tip: Jawab ki lambaai nahi, upyogita (practical usefulness) dekho!'
    },
    english: {
      heading: 'One Question. Different Answers.',
      subheading: 'Live Comparison Demo: judge outputs on usefulness, not length!',
      promptBox: {
        label: 'Test This Exact Prompt Across 2–3 Tools:',
        text: '“Mere paas 30 din hain. Main Excel mein bilkul beginner hoon aur roz 45 minute de sakta hoon. Ek practical plan banao jisme weekly goals, daily activity aur end mein ek chhota project ho.”'
      },
      bullets: [
        'Which output wins? Evaluate on 4 practical checks:',
        '1. Is the 30-day plan realistic for 45 mins/day?',
        '2. Are the daily steps clear and easy to follow?',
        '3. Did it include concrete hands-on practice tasks?',
        '4. Would you actually stick to and use this plan?'
      ],
      discussion: 'Rule: Never confuse a longer answer with a better answer.'
    },
    durationMin: 6,
    timeRange: '26–32 min',
    xpReward: 20,
    instructorGuide: {
      purpose: 'Teach learners how to compare AI outputs objectively on quality instead of brand loyalty.',
      time: '6 min',
      sayScript: '"Ek hi prompt ko ChatGPT, Gemini aur Claude mein chala kar dekhte hain — aur aap vote karenge kisne sabse practical Excel plan banaya."',
      teachingTip: 'Sabse zaroori demo. Wahi prompt 2-3 models mein chalao. Kisi ek ko winner mat banao. Maksad hai compare karna sikhana, kisi tool ka prachar karna nahi. Internet fail ho to backup screenshot dikhao.',
      questionsToAsk: ['Kis model ka plan sabse zyada actionable aur beginner-friendly laga?'],
      expectedResponses: ['Learners compare structure, practice tasks, and realism']
    }
  },
  {
    id: 'm2-slide-9',
    slideNumber: 9,
    categoryTag: 'Section 4 — Sahi Choice',
    hindi: {
      heading: 'Har kaam ke liye ek hi model sahi nahi',
      subheading: 'Brand dekhkar nahi, kaam dekhkar tool chuno.',
      cards: [
        { title: 'Kaam ki difficulty', desc: 'Aasaan quick task hai ya mushkil multi-step kaam?', icon: '⚖️' },
        { title: 'Sochne ki zaroorat', desc: 'Gehri reasoning chahiye ya seedha jawab?', icon: '🧠' },
        { title: 'Writing quality', desc: 'Kaisi bhasha, tone aur clarity chahiye?', icon: '✍️' },
        { title: 'Document handling', desc: 'Lambi PDF, notes ya spreadsheet files hain?', icon: '📄' },
        { title: 'Image aur Voice', desc: 'Sirf text chahiye ya photo/voice bhi?', icon: '🎙️' },
        { title: 'Speed, cost, limit', desc: 'Free limit, budget aur kitni jaldi jawab chahiye?', icon: '⚡' }
      ]
    },
    english: {
      heading: 'One Model Is Not Right for Every Task',
      subheading: 'Choose based on the job to be done, not brand hype.',
      cards: [
        { title: 'Task Difficulty', desc: 'Simple quick question vs complex multi-step workflow?', icon: '⚖️' },
        { title: 'Reasoning Depth', desc: 'Does the task need deep analysis or a fast reply?', icon: '🧠' },
        { title: 'Writing Quality', desc: 'What tone, nuance, or language fluency is required?', icon: '✍️' },
        { title: 'Document Handling', desc: 'Do you need to upload long PDFs, notes, or sheets?', icon: '📄' },
        { title: 'Image & Voice', desc: 'Text only, or multimodal photos and voice?', icon: '🎙️' },
        { title: 'Speed, Cost & Limits', desc: 'How fast do you need it and within which free/paid plan?', icon: '⚡' }
      ]
    },
    durationMin: 4,
    timeRange: '32–36 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Show the 6 practical axes for matching tasks to AI models.',
      time: '4 min',
      sayScript: '"Jaise har kaam ke liye sabse badi truck nahi le jaate, waise har simple email ke liye sabse bhaari model zaroori nahi."',
      teachingTip: 'Poochho: ek simple email ke liye kya sabse mehnga aur powerful model chahiye? Nahi. Simple kaam ke liye fast model kaafi hai.',
      questionsToAsk: ['Kaunse kaam mein sabse zyada document handling zaroori hogi?'],
      expectedResponses: ['10 PDF reports summarize karna']
    }
  },
  {
    id: 'm2-slide-10',
    slideNumber: 10,
    categoryTag: 'Section 4 — Framework',
    hindi: {
      heading: 'Tool chunne se pehle 5 sawaal poochho',
      subheading: 'Sahi AI Tool Chunne ka 5-Step Decision Framework',
      cards: [
        { title: '1 · Mujhe karna kya hai?', desc: 'Likhaai, planning, research, ya analysis — kaam saaf karein.', icon: '1️⃣' },
        { title: '2 · Kya internet ki latest jaankari chahiye?', desc: 'Aaj ke rates, news ya verified links chahiye toh web-search AI (Perplexity / Search) lein.', icon: '2️⃣' },
        { title: '3 · Kya document, photo ya data dekhna hai?', desc: 'PDFs, screenshots ya Excel upload karna hai toh multimodal/long-context tool chunein.', icon: '3️⃣' },
        { title: '4 · Gehri soch chahiye ya jaldi jawab?', desc: 'Complex decision ke liye reasoning model; quick draft ke liye fast assistant.', icon: '4️⃣' },
        { title: '5 · Meri limits kya hain: cost, time, privacy?', desc: 'Budget, usage caps aur sabse zaroori — data privacy!', icon: '5️⃣' }
      ],
      discussion: 'Privacy Golden Rule: Apni personal (bank, OTP, Aadhaar) ya company ki secret jaankari public AI mein mat daalo.'
    },
    english: {
      heading: 'Ask 5 Questions Before Choosing a Tool',
      subheading: 'A practical 5-step checklist before opening any AI app',
      cards: [
        { title: '1 · What do I need to do?', desc: 'Clarify whether you are drafting, planning, researching, or analyzing.', icon: '1️⃣' },
        { title: '2 · Do I need latest web info?', desc: 'For live facts or citations, pick search-grounded AI (Perplexity / web search).', icon: '2️⃣' },
        { title: '3 · Do I need to analyze files/images?', desc: 'For PDFs, photos, or spreadsheets, pick a multimodal/long-context tool.', icon: '3️⃣' },
        { title: '4 · Deep reasoning or quick answer?', desc: 'Match heavy thinking vs fast lightweight speed to the task.', icon: '4️⃣' },
        { title: '5 · What are my limits: cost, time, privacy?', desc: 'Check plan limits, urgency, and data confidentiality.', icon: '5️⃣' }
      ],
      discussion: 'Privacy Warning: Never paste sensitive personal details or confidential company secrets into public AI tools.'
    },
    durationMin: 4,
    timeRange: '36–40 min',
    xpReward: 15,
    instructorGuide: {
      purpose: 'Give learners a memorable 5-question habit plus a strict privacy boundary.',
      time: '4 min',
      sayScript: '"Koi bhi kaam shuru karne se pehle ye 5 sawaal khud se poochho — aur yaad rakho, apni ya company ki secret info kabhi paste mat karna."',
      teachingTip: 'Ye 5 sawaal poster ki tarah yaad karwao. Aage ke modules mein prompting, grounding aur Projects seekhenge.',
      questionsToAsk: ['Kaunsi cheez AI mein kabhi paste nahi karni chahiye?'],
      expectedResponses: ['Passwords, bank details, company confidential data, private customer records']
    }
  },
  {
    id: 'm2-slide-11',
    slideNumber: 11,
    categoryTag: '⚡ Aapki Baari',
    hindi: {
      heading: 'Apna AI chuno aur wajah batao',
      subheading: 'Akele ya pair mein socho. Har case ke liye tool + wajah apni copy mein likho:',
      cards: [
        { title: '1 · Ek professional email jaldi likhna hai', desc: 'Tool + wajah → Fast general assistant (ChatGPT / Gemini / Claude) kyunki drafting aasaan aur fast task hai.', icon: '✉️' },
        { title: '2 · 10 PDF files hain. Sabka saar samajhna hai', desc: 'Tool + wajah → Long-context / PDF tool (Claude / NotebookLM) jo badi files ek saath padh sake.', icon: '📚' },
        { title: '3 · Electric vehicles ki latest jaankari, sources ke saath', desc: 'Tool + wajah → Search-grounded AI (Perplexity / Web Search) jo taaza web links aur citations de.', icon: '🔋' }
      ],
      discussion: 'Pair mein charcha: Kya ek hi tool teeno kaam kar sakta hai? Haan general assistant kar sakta hai, par specialized tools kuch kaamon mein kaafi better hote hain!'
    },
    english: {
      heading: 'Choose Your AI and Explain Why',
      subheading: 'Work solo or in pairs. Write down Tool + Reason for each scenario:',
      cards: [
        { title: '1 · Need to quickly draft a professional email', desc: 'Tool + reason → Fast general assistant (ChatGPT / Gemini / Claude) for quick, clean writing.', icon: '✉️' },
        { title: '2 · Have 10 PDF files and need the core summary', desc: 'Tool + reason → Long-context / document-focused tool (Claude / NotebookLM) for multi-PDF synthesis.', icon: '📚' },
        { title: '3 · Need the latest Electric Vehicles info with sources', desc: 'Tool + reason → Search-grounded AI (Perplexity / Search-enabled LLM) for fresh verified citations.', icon: '🔋' }
      ],
      discussion: 'Pair discussion: Can one general assistant handle all three? Often yes, though specialized tools excel on specific jobs (e.g. NotebookLM for PDFs, Deep Research for web research).'
    },
    durationMin: 5,
    timeRange: '40–45 min',
    xpReward: 20,
    instructorGuide: {
      purpose: 'Let learners apply the 5-question framework to 3 realistic scenarios.',
      time: '5 min',
      sayScript: '"Ab aapki baari! 3 situations hain — har ek ke liye batao kaun sa AI tool chunoge aur kyun?"',
      teachingTip: 'Expected: general assistant teeno kar sakta hai, par kuch kaamon ke liye specialized tool better ho sakta hai. Jaise PDFs ke liye NotebookLM, research ke liye Deep Research. Inka detail Module 6 mein.',
      questionsToAsk: ['Case 3 mein Perplexity ya web search kyun zaroori hai?'],
      expectedResponses: ['Latest information aur verified source links chahiye']
    }
  },
  {
    id: 'm2-slide-12',
    slideNumber: 12,
    categoryTag: 'Module 2 — Quick Check',
    hindi: {
      heading: 'Quick Check: Bina slide dekhe jawab do',
      subheading: 'Session wrap-up — apni samajh jaanchein aur Module 2 ki shuruati list se milayein',
      bullets: [
        '1. Kya har AI application ek LLM hai? (Nahi — Maps, Spam filter aur image AI LLM nahi hain)',
        '2. Model aur application mein kya farak hai? (Model = andar ka trained engine; App = gaadi/interface)',
        '3. 3 badhe AI model families ke naam batao. (GPT, Gemini, Claude, DeepSeek, Llama, Qwen, Mistral)',
        '4. Kya sabse powerful model hamesha best hota hai? (Nahi — kaam, speed aur cost par depend karta hai)',
        '5. Tool chunne se pehle kya dekhna chahiye? (Task, latest web info, files, reasoning depth, cost-time-privacy)'
      ],
      discussion: 'Agla Kadam → Har model jaanna zaroori nahi, sahi tool chunna aur unke saath kaam karna aana chahiye! Module 1 (How AI Works) mein dekhein Enter dabane par andar kya hota hai.'
    },
    english: {
      heading: 'Quick Check: Answer Without Looking at Slides',
      subheading: 'End-of-session check — compare against the tool list you wrote on Slide 2',
      bullets: [
        '1. Is every AI application an LLM? (No — Maps, Spam filters, and image generators are not LLMs)',
        '2. What is the difference between a model and an application? (Model = trained engine; App = car/interface)',
        '3. Name 3 major AI model families. (GPT, Gemini, Claude, DeepSeek, Llama, Qwen, Mistral)',
        '4. Is the most powerful model always the best choice? (No — it depends on task difficulty, speed, and cost)',
        '5. What should you check before picking a tool? (Task, latest info, files/images, reasoning depth, cost-time-privacy)'
      ],
      discussion: 'Key Takeaway → You do not need to master every model — learn how to choose and collaborate effectively with the right one.'
    },
    durationMin: 5,
    timeRange: '45–50 min',
    xpReward: 20,
    instructorGuide: {
      purpose: 'Verify mastery of the 5 core concepts and close the loop back to Slide 2.',
      time: '5 min',
      sayScript: '"Bina pichli slides dekhe in 5 sawaalon ka jawab do — aur Slide 2 wali apni list par ek baar phir nazar daalo!"',
      teachingTip: 'Expected: 1) Nahi. 2) Model andar ka trained system, application interface. 3) GPT, Gemini, Claude etc. 4) Nahi, kaam par depend karta hai. 5) Task, latest info, files, reasoning, cost-time-privacy. End: Har model jaanna zaroori nahi, unke saath kaam karna aana chahiye.',
      questionsToAsk: ['Aaj ke baad aap kaunsa naya AI tool try karenge?'],
      expectedResponses: ['Perplexity for research', 'Claude for long PDFs', 'ChatGPT/Gemini comparison']
    }
  }
];

export const MODULE_2_DRAWER_ITEMS = [
  { id: 'm2-item-0', index: 0, label: '1. The World of AI', labelHi: '1. AI ki Duniya', title: '1. The World of AI', duration: '3 min' },
  { id: 'm2-item-1', index: 1, label: '2. Opening Question', labelHi: '2. Shuruaat ka Sawaal', title: '2. Opening Question', duration: '3 min' },
  { id: 'm2-item-2', index: 2, label: '3. Everyday AI You Use', labelHi: '3. Aap AI pehle se use kar rahe ho', title: '3. Everyday AI You Use', duration: '4 min' },
  { id: 'm2-item-3', index: 3, label: '4. AI, ML, GenAI & LLM', labelHi: '4. AI, ML, Generative AI aur LLM', title: '4. AI, ML, GenAI & LLM', duration: '4 min' },
  { id: 'm2-item-4', index: 4, label: '5. Model vs Application', labelHi: '5. Model vs Application', title: '5. Model vs Application', duration: '4 min' },
  { id: 'm2-item-5', index: 5, label: '6. Major AI Model Families', labelHi: '6. Badhe AI model families', title: '6. Major AI Model Families', duration: '4 min' },
  { id: 'm2-item-6', index: 6, label: '7. AI Tools Today', labelHi: '7. Ye AI tools aap use kar sakte ho', title: '7. AI Tools Today', duration: '4 min' },
  { id: 'm2-item-7', index: 7, label: '8. Live Demo: Compare Tools', labelHi: '8. Live Demo: Ek sawaal, alag jawab', title: '8. Live Demo: Compare Tools', duration: '6 min' },
  { id: 'm2-item-8', index: 8, label: '9. Choosing Beyond Brand', labelHi: '9. Har kaam ke liye ek model nahi', title: '9. Choosing Beyond Brand', duration: '4 min' },
  { id: 'm2-item-9', index: 9, label: '10. 5-Question Framework', labelHi: '10. Tool chunne ke 5 sawaal', title: '10. 5-Question Framework', duration: '4 min' },
  { id: 'm2-item-10', index: 10, label: '11. Your Turn: Pick Your AI', labelHi: '11. Aapki Baari: Apna AI chuno', title: '11. Your Turn: Pick Your AI', duration: '5 min' },
  { id: 'm2-item-11', index: 11, label: '12. Module 2 Quick Check', labelHi: '12. Module 2 Quick Check', title: '12. Module 2 Quick Check', duration: '5 min' }
];

export const AI_MODULES = [
  {
    id: 'module-0',
    shortLabel: 'Module 0',
    shortLabelHi: 'मॉड्यूल 0',
    title: 'Module 0 · AI Foundations',
    titleHi: 'मॉड्यूल 0 · AI परिचय',
    slides: MODULE_0_SLIDES,
    drawerItems: MODULE_0_DRAWER_ITEMS
  },
  {
    id: 'module-1',
    shortLabel: 'Module 1 (Session 2)',
    shortLabelHi: 'मॉड्यूल 1 (सत्र 2)',
    title: 'Module 1 · How AI Works',
    titleHi: 'मॉड्यूल 1 · AI कैसे काम करता है?',
    slides: MODULE_1_SLIDES,
    drawerItems: MODULE_1_DRAWER_ITEMS
  },
  {
    id: 'module-2',
    shortLabel: 'Module 2 · AI ki Duniya',
    shortLabelHi: 'मॉड्यूल 2 · AI की दुनिया',
    title: 'Module 2 · The World of AI & Tools',
    titleHi: 'मॉड्यूल 2 · AI की दुनिया और टूल्स',
    slides: MODULE_2_SLIDES,
    drawerItems: MODULE_2_DRAWER_ITEMS
  }
];

// ─── TOP PEERS LEADERBOARD DATA (Exact match to media_1795517501723_eecef4ad.jpg) ───
export const LEADERBOARD_PEERS = [
  { rank: 1, initials: 'AN', name: 'Ankitha G Nayaka', pts: 36, bg: '#fce7f3', color: '#be185d' },
  { rank: 2, initials: 'JM', name: 'Jiya Maikhuri', pts: 34, bg: '#e0f2fe', color: '#0284c7' },
  { rank: 3, initials: 'AS', name: 'Aditya Partap Singh', pts: 34, bg: '#dcfce7', color: '#16a34a' },
  { rank: 4, initials: 'SP', name: 'Sai Bharadwaj Pisipati', pts: 17, bg: '#ffedd5', color: '#ea580c' },
  { rank: 5, initials: 'ES', name: 'Errollu Srinivas', pts: 10, bg: '#f3e8ff', color: '#9333ea' },
  { rank: 6, initials: 'AA', name: 'Ananya Awasthi', pts: 4, bg: '#ccfbf1', color: '#0f766e' }
];

// ─── WEEKLY REMINDERS (Exact match to media_1795517501723_eecef4ad.jpg) ───
export const WEEKLY_REMINDERS = [
  { title: 'Assignment Discussions', time: 'Wednesday 9:30-10:30 Pm' },
  { title: 'Root Cause Analysis', time: 'Saturday 3:30-5:00 Pm' },
  { title: 'User Interviews and Survey Creation', time: 'Sunday 12:30-2:00 PM' },
  { title: 'Spotify Segmentation and Hypothesis', time: 'Sunday 12:30 PM' },
  { title: 'PM Positioining - Recreation', time: '22 July' }
];

// ─── HELPER: EXTRACT HIGH-CLARITY PRESENTATION BULLETS (Matches media_1795506493984_2c4c823d.png) ───
export const getSlideBullets = (slide, lang) => {
  if (!slide) return [];
  const content = lang === 'hindi' ? slide.hindi : slide.english;
  if (content?.bullets && content.bullets.length > 0) return content.bullets;
  if (!slide.id || !slide.id.startsWith('m0-')) return [];

  if (lang === 'hindi') {
    switch (slide.slideNumber) {
      case 1:
        return [
          'Roz ke mushkil kaam aur padhai ko AI ki madad se aasan banayein',
          'Zero technical background required — curiosity is the only prerequisite',
          "Let's experiment! Pehle experience karo, phir mechanics samjho",
          'Aaj hum AI ko real tasks ke saath hands-on use karke dekhenge'
        ];
      case 2:
        return [
          'Difficult topics samjhane mein (school teacher ki tarah step-by-step)',
          'Emails aur presentations likhne mein (drafts ready in 10 seconds)',
          'Daily schedule organize karne mein (realistic priorities & buffer time)',
          'Naye ideas sochne mein (brainstorming & creative angles)',
          'Problems solve karne mein (tradeoffs, calculations & decisions)'
        ];
      case 3:
        return [
          'Sunday evening hai... Agla hafta kaafi busy hone wala hai',
          'Tasks: 4 din gym, Wednesday work presentation, groceries, 2 hours learning, 3 meetings, family time, electricity bill',
          'Challenge: Itne saare tasks ko burnout ke bina realistic schedule mein kaise organize karein?',
          'AI Solution: Instant priority-driven timetable with buffer times'
        ];
      case 4:
        return [
          'Shopping karte waqt discount samajhna hai: Shirt price ₹1,000, discount 20%',
          'Discount kitna hoga? Aapko kitne paise pay karne honge? Calculation kaise karoge?',
          'AI se sirf direct answer nahi, underlying concept step-by-step samjho',
          'Socratic method: AI school teacher ki tarah sikhata hai bina solution reveal kiye'
        ];
      case 5:
        return [
          'Situation: Project Wednesday tak complete nahi ho payega due to dependencies delay',
          'Goal: Manager ko inform karna — responsibility accept karna, delay explain karna, Friday deadline suggest karna',
          'Challenge: Professional sound karna hai, excuses nahi dene, aur trust maintain karna hai',
          'AI Advantage: 10 seconds mein polished first draft create ho jata hai'
        ];
      case 6:
        return [
          'Organize: Apna schedule aur weekly commitments efficiently plan karo',
          'Understand: Mushkil concepts aur naye subjects ko personalized bhasha mein seekho',
          'Communicate: High-stakes emails, reports aur presentation outlines structure karo',
          'Core Takeaway: AI aapka cognitive load reduce karta hai aur execution speed 5x badhata hai'
        ];
      case 7:
        return [
          '1. Apni real life se ek pressing problem identify karo (Student / Working Pro / Job Seeker)',
          '2. ChatGPT ya Claude open karo aur apni problem plain Hinglish/English mein explain karo',
          '3. AI ke response ko improve karne ke liye follow-up questions poochho',
          'Golden Rule: Perfect prompt ka wait mat karo. Problem se start karo!'
        ];
      case 8:
        return [
          '1. Images: Handwritten notes, whiteboards aur diagrams se text & checklist extract karo',
          '2. Documents: Long PDFs aur reports ko 2 minute mein bulleted summary mein convert karo',
          '3. Data: Excel spreadsheets se key revenue trends aur patterns automatically calculate karo',
          '4. Voice: Bolkar interact karo — rough thoughts ko prioritized action items banao'
        ];
      case 9:
        return [
          'Demo 1 (Image): Handwritten notes upload karke clear bullet summary aur action points banana',
          'Demo 2 (Document): Sample PDF upload karke top 5 key takeaways Hinglish mein nikalna',
          'Demo 3 (Data): Sales spreadsheet analyze karke top revenue drivers aur patterns dhoondna',
          'Demo 4 (Voice): Spoken raw thoughts ko structured execution plan mein convert karna'
        ];
      case 10:
        return [
          'Tasks I repeat: Main kaunsa kaam baar-baar karta/karti hoon? (Emails, reports, scheduling, meeting notes)',
          'Things I want to understand: Kaunsi cheez samajhne mein mushkil lagti hai? (Finance, tech jargon, English)',
          'Things I want to accomplish: Aisa kya hai jo start karna chahte ho? (Side project, portfolio, new skill)',
          'Your task: Har category mein kam se kam ek real example socho aur Activity Journal mein likho'
        ];
      case 11:
        return [
          'Problem vs AI Solution Matrix (Live Class Brainstorm):',
          'Interview preparation → AI mock interviews with instant rubrics and feedback',
          'English improve karni hai → Conversational roleplay and targeted grammar suggestions',
          'Presentation banani hai → Narrative storyline, slide outlines and talking cues',
          'Bank statement samajhna → Expense categorization and hidden subscription audits',
          'Business start karna hai → Validate value proposition & customer discovery questions'
        ];
      case 12:
        return [
          'The big question: How does a machine generate an intelligent response?',
          'Curiosity experiment: "The sun rises in the ______" → East!',
          'Aapko kaise pata chala ki agla word "East" hoga? Pattern & Context memory!',
          'Machine memory: Na Google search, na human conscious mind — mathematical probability prediction!',
          'Next-token prediction is the foundation of modern Large Language Models (LLMs)'
        ];
      case 13:
        return [
          'Your first AI commitment: Kal se AI ka use kis kaam ke liye karoge?',
          'Complete this sentence: “Ek cheez jiske liye main kal se AI use karna start karunga/karungi...”',
          'Write it down in your Activity Journal directly below this slide pane',
          'Share with your peer or mentor for accountability',
          'Start your 7-Day AI Gym streak tomorrow morning!'
        ];
      case 14:
        return [
          '1. Experiment karo: Perfect prompt ka wait mat karo. First draft se iterate karo',
          '2. Verify karo: AI ke answers ko blindly trust mat karo. Sanity-check and fact-check',
          '3. Think better: AI ko apni thinking replace karne nahi, thinking improve karne ke liye use karo',
          'Next Session Preview → The Anatomy of AI: Tokens, Context Windows & System Directives!'
        ];
      default:
        return [];
    }
  } else {
    switch (slide.slideNumber) {
      case 1:
        return [
          'Discover how AI can help you learn, work, and solve everyday problems',
          'Zero technical background required — curiosity is the only prerequisite',
          "Let's experiment! Experience the power first, understand the mechanics second",
          'Today we start by actually using AI on real-world situations hands-on'
        ];
      case 2:
        return [
          'Explaining difficult concepts (breaks down complex ideas with simple analogies)',
          'Writing emails and presentations (drafts polished text in seconds)',
          'Organizing daily schedules (allocates buffer time and realistic priorities)',
          'Brainstorming creative ideas (angles, hooks, and frameworks)',
          'Solving daily problems (tradeoffs, calculations, and decisions)'
        ];
      case 3:
        return [
          'Sunday evening... Upcoming week is jammed with conflicting commitments',
          'Tasks: 4 gym sessions, Wednesday presentation, groceries, 2 hrs study, 3 meetings, family time, bills',
          'Challenge: How do you fit all priorities without missing deadlines or burning out?',
          'AI Solution: Instant structured schedule with realistic buffer times'
        ];
      case 4:
        return [
          'Shopping problem: A shirt costs ₹1,000 with a 20% discount',
          'What is the discount amount? What do you pay? How do you calculate it?',
          'Key Insight: Use AI as a personalized tutor who explains the underlying concept step-by-step',
          'Socratic method: The model guides you to think through the solution rather than spoonfeeding answers'
        ];
      case 5:
        return [
          'Situation: Project will miss Wednesday deadline due to third-party dependencies',
          'Goal: Own responsibility, explain cause with clarity, propose Friday revised deadline',
          'Tone: Professional and constructive without sounding defensive or robotic',
          'AI Advantage: Transforms rough thoughts into an executive-ready message in 10 seconds'
        ];
      case 6:
        return [
          'Organize: Streamline your chaotic week with structured agendas',
          'Understand: Master complex ideas through personalized explanations',
          'Communicate: Produce clearer, higher-impact emails and presentations',
          'Core Takeaway: AI eliminates blank-page syndrome and accelerates execution speed by 5x'
        ];
      case 7:
        return [
          '1. Identify one real, pressing problem from your daily work or studies',
          '2. Open ChatGPT or Claude and describe your problem in natural plain language',
          '3. Ask iterative follow-up questions to refine and improve the response',
          'Golden Rule: Never wait for a perfect prompt. Start from the friction point and iterate!'
        ];
      case 8:
        return [
          '1. Images: Upload handwritten whiteboards, receipts or diagrams for instant extraction',
          '2. Documents: Upload lengthy PDFs and contracts for bulleted summaries and risk points',
          '3. Data: Upload spreadsheets to detect outliers, trends, and revenue drivers instantly',
          '4. Voice: Speak your rough, chaotic thoughts and get a structured execution plan'
        ];
      case 9:
        return [
          'Demo 1 (Image): Upload handwritten notes -> Generate simple summary and action checklist',
          'Demo 2 (Document): Upload sample PDF -> Extract top 5 takeaways and why they matter',
          'Demo 3 (Data): Upload spreadsheet -> Identify top performers and hidden growth patterns',
          'Demo 4 (Voice): Voice dictation -> Convert rambling voice thoughts into prioritized steps'
        ];
      case 10:
        return [
          'Tasks I repeat: What repetitive tasks consume your energy? (Emails, status reports, note-taking)',
          'Things I want to understand: What topics feel intimidating? (Financial metrics, tech stacks, concepts)',
          'Things I want to accomplish: What high-value goals have you delayed? (Side venture, portfolio, new skill)',
          'Action: Fill out at least one concrete example under each category in your Activity Journal below'
        ];
      case 11:
        return [
          'Problem vs AI Solution Matrix (Classroom Brainstorm):',
          'Interview preparation → Simulated mock interviews with immediate critique',
          'Improving English fluency → Conversational practice and real-time sentence polish',
          'Creating slide decks → Structural narrative outlines and executive summary points',
          'Understanding bank statements → Automated expense categorization and spending patterns',
          'Launching a new business → Value proposition stress-testing and customer research scripts'
        ];
      case 12:
        return [
          'The big question: How does an AI model actually generate intelligent text?',
          'Curiosity experiment: "The sun rises in the ______" → East!',
          'How did you know the next word is East? Probability based on language patterns and context!',
          'AI mechanics: It is neither a Google crawler nor conscious thought — it predicts the most probable next token',
          'Next-token prediction underpins modern generative AI and Large Language Models (LLMs)'
        ];
      case 13:
        return [
          'Your first AI commitment: What concrete task will you use AI for starting tomorrow?',
          'Complete this sentence: "One repetitive task I commit to executing with AI starting tomorrow is..."',
          'Record your commitment in the Activity Journal form below',
          'Share your pledge with the person next to you for peer accountability',
          'Kick off Day 1 of your 7-Day AI Gym Challenge tomorrow morning!'
        ];
      case 14:
        return [
          '1. Experiment boldly: Never wait for a perfect prompt. Iterate with follow-ups',
          '2. Verify rigorously: Never trust outputs blindly. Sanity-check facts, numbers, and logic',
          '3. Think better: Use AI to augment and elevate your own thinking, never to outsource it entirely',
          'Next Session Preview → The Anatomy of AI: Tokens, Context Windows, and Persona Directives!'
        ];
      default:
        return [];
    }
  }
};


export const AI_PROMPT_LIBRARY = [
  {
    id: 'p1',
    category: 'Daily Life & Planning',
    categoryHi: 'दैनिक जीवन व प्लानिंग',
    tag: 'Organization',
    title: 'Weekly Busy Schedule Planner',
    titleHi: 'व्यस्त सप्ताह का रियलिस्टिक शेड्यूल प्लानर',
    description: 'Generates a time-blocked weekly plan balancing tasks, priorities, and buffer times.',
    descriptionHi: 'प्राथमिकताओं और बफर समय को संतुलित करते हुए पूरे सप्ताह का टाइम-ब्लॉक्ड शेड्यूल बनाता है।',
    hindi: 'Mera agla hafta kaafi busy hai. Mere paas ye tasks hain: gym 4 baar, Wednesday tak work presentation, groceries, 2 hours learning, 3 meetings, family time aur electricity bill. Mere liye ek realistic weekly schedule banao. Important tasks ko priority do, breaks aur buffer time bhi rakho. Agar schedule unrealistic hai toh mujhe suggest karo ki kya change karna chahiye.',
    english: 'My upcoming week is going to be very busy. I need to complete these tasks: go to gym 4 times, finish an office presentation by Wednesday, grocery shopping, 2 hours learning, attend 3 meetings, spend family time, and pay electricity bills. Create a realistic weekly schedule for me. Prioritize important tasks, keep breaks and buffer time. If the schedule is unrealistic, suggest what to adjust.'
  },
  {
    id: 'p2',
    category: 'Learning & Skills',
    categoryHi: 'सीखना व नए स्किल्स',
    tag: 'Education',
    title: 'Personal Teacher: 20% Discount Demonstration',
    titleHi: 'पर्सनल टीचर: 20% डिस्काउंट कॉन्सेप्ट समझना',
    description: 'Patiently explains percentages step-by-step with real-life examples and practice questions.',
    descriptionHi: 'रियल-लाइफ उदाहरणों और प्रैक्टिस प्रश्नों के साथ प्रतिशत की गणना स्कूल टीचर की तरह समझाता है।',
    hindi: 'Mujhe percentage samajhne mein difficulty hoti hai. Maan lo ek shirt ki price ₹1,000 hai aur uspe 20% discount mil raha hai. Mujhe bilkul basic level se samjhao ki discount kaise calculate karte hain. School teacher ki tarah step-by-step samjhana, ek simple real-life example dena aur end mein mujhe ek similar question solve karne ke liye dena. Jab tak main answer na doon, solution mat batana.',
    english: 'I have trouble understanding percentages. Suppose a shirt costs ₹1,000 with a 20% discount. Explain step-by-step like a patient school teacher how to calculate the discount. Give a simple real-life analogy and test my understanding with a practice question at the end. Do not reveal the answer until I attempt it.'
  },
  {
    id: 'p3',
    category: 'Workplace Communication',
    categoryHi: 'ऑफिस बातचीत व ईमेल',
    tag: 'Writing',
    title: 'Delicate Delay Email to Manager',
    titleHi: 'प्रोजेक्ट डिले की प्रोफेशनल ईमेल',
    description: 'Takes ownership, clearly communicates delays, and proposes revised realistic timelines.',
    descriptionHi: 'जिम्मेदारी लेते हुए बिना बहाने बनाए डिले समझाता है और नई रिवाइज्ड समय-सीमा प्रस्तावित करता है।',
    hindi: 'Mujhe apne manager ko inform karna hai ki project Wednesday tak complete nahi ho payega kyunki kuch dependencies delay ho gayi hain. Ek short professional email draft karo jo responsibility accept kare, delay clearly explain kare, aur Friday ki revised deadline suggest kare.',
    english: 'Draft a short, professional email to my manager informing them that our project will not be ready by Wednesday due to upstream dependency delays. Take ownership, explain the roadblock without making excuses, and propose Friday as the revised delivery date.'
  },
  {
    id: 'p4',
    category: 'Multimodal AI & Document Analysis',
    categoryHi: 'मल्टीमॉडल AI व दस्तावेज़ विश्लेषण',
    tag: 'Extraction',
    title: 'Document & Bill Information Extractor',
    titleHi: 'दस्तावेज़ व बिल से महत्वपूर्ण जानकारी निकालना',
    description: 'Extracts action deadlines, payment amounts, and immediate next steps from documents or images.',
    descriptionHi: 'डॉक्यूमेंट्स या फोटो से मुख्य सारांश, डेडलाइन, देय राशि और तुरंत करने योग्य कदम निकालता है।',
    hindi: 'Maine ek document/photo attach kiya hai. Iska main summary 3 bullet points mein do, important deadline ya amount highlight karo, aur immediate next step suggest karo.',
    english: 'I have attached a document/photo. Provide a 3-bullet summary, highlight the key action deadline and amount due, and recommend the immediate next step.'
  }
];
