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

// ─── WEEKLY REMINDERS (Exact match to media_1795517501723_eecef4ad.jpg) ───
export const WEEKLY_REMINDERS = [
  { title: 'Assignment Discussions', time: 'Wednesday 9:30-10:30 Pm' },
  { title: 'Root Cause Analysis', time: 'Saturday 3:30-5:00 Pm' },
  { title: 'User Interviews and Survey Creation', time: 'Sunday 12:30-2:00 PM' },
  { title: 'Spotify Segmentation and Hypothesis', time: 'Sunday 12:30 PM' },
  { title: 'PM Positioining - Recreation', time: '22 July' }
];
