import type { ComponentProps } from "react";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import type { Href } from "expo-router";

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

export const homeStats = {
  greeting: "Welcome back, Alex",
  headline: "Focus on today.",
  dailyGoal: 75,
  goalCopy: "Almost there.",
  dayStreak: 12,
  wordsLearned: 450,
  peakTag: "TODAY'S PEAK",
  peakTitle: "Mastering Idioms in Business",
  peakDescription: "15 minutes of useful speaking practice.",
};

export const modulesDashboard = {
  greeting: "Welcome back, Alex",
  headline: "Focus on today.",
  dailyGoal: 75,
  dailyGoalCopy: "Almost there.",
  peakEyebrow: "TODAY'S PEAK",
  peakTitle: "Mastering Idioms in Business",
  peakDescription: "15 minutes of useful speaking practice.",
  streakValue: "12",
  streakLabel: "Day Streak",
  wordValue: "450",
  wordLabel: "Words Learned",
};

export const dailyPlanStack = {
  date: "MARCH 14, 2024",
  title: "Your Daily\nFlow",
  tag: "SPEAKING",
  status: "NEXT UP",
  lessonTitle: "The Art of\nNegotiation",
  lessonCopy: "Practice key phrases for professional business meetings.",
  learners: "12 students practicing now",
  footerCards: [
    { id: "grammar", eyebrow: "GRAMMAR", title: "Modal Verbs", icon: "book-open-variant" as IconName },
    { id: "vocab", eyebrow: "VOCABULARY", title: "Modern Tech", icon: "cards-outline" as IconName },
  ],
};

export const continueLesson = {
  eyebrow: "CURRENT MODULE",
  title: "Present Perfect",
  description: "Mastering the connection between past and present through conversation.",
  progress: 70,
};

export const progressSnapshot = {
  eyebrow: "DAILY MOMENTUM",
  title: "Your Progress",
  streak: "5",
  xp: "240",
  weeklyGain: "+12%",
  days: [
    { id: "MON", value: 0.18, active: true },
    { id: "TUE", value: 0.42, active: true },
    { id: "WED", value: 0.58, active: true },
    { id: "THU", value: 0.48, active: true },
    { id: "FRI", value: 0.82, active: "strong" },
    { id: "SAT", value: 0.16, active: false },
    { id: "SUN", value: 0.1, active: false },
  ],
};

export const dailyFlowVariant = {
  greeting: "Welcome back",
  headline: "Daily Flow",
  resumeTag: "A2",
  resumeTitle: "Phrasal Verbs\nBasics",
  streakValue: "12",
  pointsValue: "840",
  upcoming: [
    { id: "accent", title: "Accent Perfect", subtitle: "5 mins", icon: "account-voice" as IconName },
    { id: "gatsby", title: "The Great Gatsby", subtitle: "Reading", icon: "book-open-variant" as IconName },
  ],
};

export const emptyHomeState = {
  title: "All caught up!",
  description: "You've mastered all your current goals. Time for a well-deserved break or a quick recap.",
};

export const aiRecommendation = {
  greeting: "Hello, Julian",
  streakCopy: "Day 12 of your streak",
  tag: "AI RECOMMENDATION",
  title: "Try Speaking\nPractice\nnext.",
  subtitle: "Based on your A2 level.",
  progressCards: [
    { id: "vocabulary", title: "VOCABULARY", value: "420/500", progress: 0.84, icon: "book-open-variant" as IconName },
    { id: "goal", title: "TODAY'S GOAL", value: "15m", progress: 0.6, icon: "timer-outline" as IconName },
  ],
  recentActivity: {
    title: "Grammar Basics",
    subtitle: "Completed 2 hours ago",
    icon: "book-open-page-variant-outline" as IconName,
  },
};

export const recentWords = {
  title: "Recent Words",
  subtitle: "You learned 5 new words today.",
  badgeTitle: "GROWTH STREAK",
  badgeCopy: "Your vocabulary is in the top 5%\nthis week.",
  badgeMeta: "+12 Words",
  items: [
    { id: "ephemeral", title: "Ephemeral", type: "ADJECTIVE", icon: "star-four-points" as IconName, state: "done" },
    { id: "resilience", title: "Resilience", type: "NOUN", icon: "star-four-points" as IconName, state: "done" },
    { id: "eloquent", title: "Eloquent", type: "ADJECTIVE", icon: "hand-pointing-right" as IconName, state: "menu", highlighted: true },
    { id: "cognitive", title: "Cognitive", type: "ADJECTIVE", icon: "head-cog-outline" as IconName, state: "done" },
    { id: "luminous", title: "Luminous", type: "ADJECTIVE", icon: "lightbulb-outline" as IconName, state: "done" },
  ],
};

export const notificationEntry = {
  title: "Recent Activity",
  badge: "2 NEW",
  items: [
    {
      id: "promotion",
      title: "League Promotion",
      subtitle: "You've moved up to the Emerald League!",
      icon: "trophy-outline" as IconName,
    },
    {
      id: "weekly",
      title: "Weekly Report",
      subtitle: "Your vocabulary increased by 14% this week.",
      icon: "hand-pointing-right" as IconName,
    },
  ],
  backgroundCards: [
    { id: "morning", title: "Morning Review", subtitle: "12 new phrasal verbs" },
    { id: "streak", title: "14", subtitle: "Day Streak" },
    { id: "xp", title: "2.4k", subtitle: "Exp Points" },
  ],
};

export const quickPracticeItems = [
  {
    id: "flashcards",
    eyebrow: "FLASHCARDS",
    title: "5-min Vocab",
    icon: "book-open-page-variant-outline" as IconName,
    route: "/practice/flashcards" as Href,
  },
  {
    id: "audio",
    eyebrow: "AUDIO",
    title: "Quick\nListening",
    icon: "headphones" as IconName,
    route: "/practice/listening-series" as Href,
  },
  {
    id: "rules",
    eyebrow: "RULES",
    title: "Grammar\nCheck",
    icon: "scale-balance" as IconName,
    route: "/practice/grammar-modules" as Href,
  },
  {
    id: "oral",
    eyebrow: "ORAL",
    title: "Speak Now",
    icon: "microphone-outline" as IconName,
    route: "/practice/speaking-intro" as Href,
  },
];

export const practiceExploreItems = [
  {
    id: "writing",
    title: "Writing Prompt",
    subtitle: "Describe your day and get started with a focused reflection.",
    icon: "pencil-outline" as IconName,
    route: "/practice/writing-prompt" as Href,
  },
  {
    id: "listening-question",
    title: "Listen & Identify",
    subtitle: "Choose the phrase that matches the audio clip accurately.",
    icon: "ear-hearing" as IconName,
    route: "/practice/listening-question" as Href,
  },
];

export const topicCards = [
  {
    id: "nature",
    title: "Nature",
    subtitle: "124 words",
    icon: "pine-tree" as IconName,
  },
  {
    id: "business",
    title: "Business",
    subtitle: "85% MASTERED",
    icon: "briefcase-outline" as IconName,
  },
  {
    id: "travel",
    title: "Travel",
    subtitle: "Fresh module",
    icon: "airplane-takeoff" as IconName,
  },
  {
    id: "cuisine",
    title: "Cuisine & Dining",
    subtitle: "Master the art of conversation over meals.",
    icon: "silverware-fork-knife" as IconName,
  },
  {
    id: "science",
    title: "Science",
    subtitle: "72 words",
    icon: "microscope" as IconName,
  },
  {
    id: "arts",
    title: "Fine Arts",
    subtitle: "49 words",
    icon: "palette-outline" as IconName,
  },
];

export const topicDetail = {
  title: "Nature",
  mastery: 65,
  learned: 13,
  total: 20,
  remaining: 7,
  words: [
    {
      id: "forest",
      word: "Forest",
      translation: "A large area full of trees",
      icon: "leaf" as IconName,
      mastered: true,
    },
    {
      id: "mountain",
      word: "Mountain",
      translation: "A very high hill",
      icon: "image-filter-hdr" as IconName,
      mastered: true,
    },
    {
      id: "rain",
      word: "Rain",
      translation: "Water that falls from the sky",
      icon: "water" as IconName,
    },
    {
      id: "lightning",
      word: "Lightning",
      translation: "A bright flash in the sky during a storm",
      icon: "lock-outline" as IconName,
      locked: true,
    },
    {
      id: "reef",
      word: "Reef",
      translation: "A line of rocks or coral in the sea",
      icon: "lock-outline" as IconName,
      locked: true,
    },
  ],
};

export const flashcardDeck = [
  {
    id: "ephemeral",
    label: "VOCABULARY",
    phonetic: "/əˈfem(ə)rəl/",
    word: "Ephemeral",
    definition: "Lasting for a short time.",
    example: "The beauty of the sunset was ephemeral, fading into darkness within minutes.",
    tags: ["transient", "fleeting", "momentary", "short-lived"],
  },
  {
    id: "luminous",
    label: "VOCABULARY",
    phonetic: "/ˈlo͞omənəs/",
    word: "Luminous",
    definition: "Emitting or reflecting a soft, radiant light.",
    example: "The luminous dial of the old watch glowed softly in the velvet darkness of the library.",
    tags: ["radiant", "glowing", "shining", "soft-lit"],
  },
];

export const wordSavedState = {
  word: "Ephemeral",
  collection: "Personal Bank",
  totalWords: 142,
  dailyGoal: 8,
  dailyGoalTarget: 10,
};

export const aiTutorActions = [
  {
    id: "session",
    title: "Start Session",
    subtitle: "Resume your last lesson",
    badge: "RECOMMENDED",
    icon: "message-outline" as IconName,
    route: "/ai/session" as Href,
    featured: true,
  },
  {
    id: "translate",
    title: "Translate",
    subtitle: "Real-time help",
    icon: "translate" as IconName,
    route: "/ai/translate" as Href,
  },
  {
    id: "review",
    title: "Review",
    subtitle: "Vocabulary drill",
    icon: "chart-line-variant" as IconName,
    route: "/ai/feedback-snapshot" as Href,
  },
];

export const aiSession = {
  title: "AI Session",
  subtitle:
    "Jump back into a guided lesson with prompts, corrections, and context-rich examples.",
  primary: {
    title: "Continue Lesson",
    subtitle: "Resume your current AI path",
    badge: "CONTINUE",
  },
  secondary: [
    {
      id: "warmup",
      title: "Speaking Warm-up",
      subtitle: "Quick pronunciation prep",
      icon: "translate" as IconName,
      route: "/practice/speaking-intro" as Href,
    },
    {
      id: "recall",
      title: "Vocabulary Recall",
      subtitle: "Review weak words in context",
      icon: "book-open-variant" as IconName,
      route: "/ai/history" as Href,
    },
  ],
  promptTip: 'Try: "Give me one easy reply."',
};

export const aiExamples = [
  {
    id: "luminous",
    focus: "VOCABULARY FOCUS",
    word: "Luminous",
    phonetic: "/ˈlo͞omənəs/",
    etymology: "From Latin lumen (light)",
    difficulty: "A2",
    example: "The luminous dial of the old watch glowed softly in the velvet darkness of the library.",
    translation: "The watch face glowed softly in the dark library.",
    nuance:
      "Bright is a common word for strong light. Luminous often suggests a softer light that seems to glow.",
  },
  {
    id: "resilience",
    focus: "WORD OF THE DAY",
    word: "Resilience",
    phonetic: "/rɪˈzɪl.i.əns/",
    etymology: "From Latin resilire (to bounce back)",
    difficulty: "A2",
    example: "His resilience in the face of adversity was truly inspiring to the entire team.",
    translation: "He stayed strong in a hard time.",
    nuance:
      "Resilience means you bounce back after a hard time.",
  },
];

export const aiTranslate = {
  title: "AI Translate",
  subtitle:
    "Translate with tone, context, and cleaner phrasing for messages or study notes.",
  primary: {
    title: "Translate Message",
    subtitle: "Get a natural version instantly",
    badge: "LIVE",
  },
  secondary: [
    {
      id: "formal",
      title: "Formal Rewrite",
      subtitle: "Polish it for work or study",
      icon: "translate" as IconName,
    },
    {
      id: "pronunciation",
      title: "Pronunciation Help",
      subtitle: "Hear it before you say it",
      icon: "book-open-variant" as IconName,
    },
  ],
  promptTip:
    "Paste a sentence and ask for a friendlier or more professional tone.",
};

export const aiFeedback = {
  title: "AI Feedback Snapshot",
  subtitle:
    "Your delivery is clear and understandable. The next improvement comes from smoother endings and more confident rhythm.",
  scores: [
    { id: "pronunciation", label: "Pronunciation", value: "88%" },
    { id: "fluency", label: "Fluency", value: "81%" },
    { id: "grammar", label: "Grammar", value: "92%" },
  ],
  wins: [
    "Strong vowel clarity on the first phrase.",
    "Natural sentence pacing through the middle.",
  ],
  nextSteps: [
    "Hold the last sound a bit longer.",
    "Pause slightly less between the article and noun.",
    "Repeat once at a slower speed, then once naturally.",
  ],
};

export const aiFeedbackSnapshot = {
  title: "AI Feedback",
  subtitle:
    "See what improved, what still needs work, and the next best action for your study flow.",
  primary: {
    title: "Session Score",
    subtitle: "Pronunciation 88% • Fluency 81%",
    badge: "UPDATED",
  },
  items: [
    {
      id: "well",
      title: "What Went Well",
      subtitle: "Clear vowels and stronger pacing",
      icon: "translate" as IconName,
    },
    {
      id: "focus",
      title: "Next Focus",
      subtitle: "Finish sentence endings more smoothly",
      icon: "book-open-variant" as IconName,
    },
  ],
  tip: "Biggest gain this week: more natural rhythm in short spoken answers.",
};

export const translationContext = {
  eyebrow: "LINGUISTIC INSIGHT",
  title: "Translation",
  sourceTag: "ENGLISH",
  sourceText: "Study buddy",
  sourceNote: "A friendly partner you learn with",
  targetTag: "ENGLISH",
  targetText: "Study buddy",
  contextTitle: "Usage Tip",
  contextBody:
    'Use it when you talk about someone who helps you practice, for example: "My classmate is my study buddy."',
  chips: ["STUDY", "Friends"],
};

export const roleplaySetup = {
  eyebrow: "PRACTICE MODE",
  title: "Choose your scenario",
  scenarios: [
    {
      id: "coffee",
      title: "Ordering coffee",
      subtitle: "Cafe setting • 5 mins",
      icon: "coffee-outline" as IconName,
      route: "/ai/roleplay-chat" as Href,
    },
    {
      id: "interview",
      title: "Job interview",
      subtitle: "Formal office • 15 mins",
      icon: "briefcase-outline" as IconName,
      route: "/ai/roleplay-chat" as Href,
    },
    {
      id: "airport",
      title: "Airport check-in",
      subtitle: "Terminal A • 10 mins",
      icon: "airplane-takeoff" as IconName,
      route: "/ai/roleplay-chat" as Href,
    },
  ],
  quote: '"The best way to learn a language is to live\nit."',
};

export const roleplayChat = {
  title: "Roleplay Session",
  timer: "08:42",
  scenario: "Ordering at a\nCoffee Shop",
  accent: "Hello!",
  assistantLabel: "CASHIER",
  assistantText: "Hello! Welcome to Bean House.\nAre you ready to order?",
  assistantNote: "Tip: Keep it short and clear.",
  userLabel: "YOU",
  userText: "Yes. A coffee, please.",
  quickReplies: ['"That is all, thank you."', '"How much is it?"', "Hint"],
};

export const aiSuggestions = {
  title: "Next Steps",
  subtitle: "Refining your mastery",
  cards: [
    {
      id: "tense",
      title: "Review past tense",
      subtitle: "Focus on irregular verb conjugations",
      icon: "history" as IconName,
      badges: ["GRAMMAR", "10 MIN"],
    },
    {
      id: "vocab",
      title: "Practice vocabulary",
      subtitle: "15 new words from today's session",
      icon: "book-open-variant" as IconName,
      progress: "75%",
    },
  ],
  note:
    "You're doing great! These suggestions are personalized based on your recent conversation.",
};

export const aiSaveResponse = {
  title: "Saved",
  subtitle: "The response has been safely\nstored in your notebook.",
  notebookLabel: "NOTEBOOK",
  notebookTitle: "Language Essentials",
};

export const aiHistory = {
  title: "History",
  subtitle: "Review your progress.",
  items: [
    {
      id: "lit",
      title: "Easy Reading",
      meta: "TODAY",
      subtitle: "Reading a short story with simple new words.",
      icon: "book-open-variant" as IconName,
      active: true,
    },
    {
      id: "grammar",
      title: "Grammar Focus",
      meta: "OCT 12",
      subtitle: "Perfecting the Subjunctive Mood in\ncontext.",
      icon: "translate" as IconName,
    },
    {
      id: "bistro",
      title: "At the Bistro",
      meta: "OCT 10",
      subtitle: "Roleplay: Ordering a three-course meal.",
      icon: "silverware-fork-knife" as IconName,
    },
    {
      id: "travel",
      title: "Travel Essentials",
      meta: "OCT 08",
      subtitle: "Directions and airport vocabulary.",
      icon: "airplane-takeoff" as IconName,
    },
  ],
};

export const nuanceAnalysis = {
  title: "Word Meaning",
  pair: ["Big", "Enormous"] as const,
  cards: [
    {
      id: "big",
      word: "Big",
      level: "A1",
      description:
        "Large in size, degree, or amount. General utility word for anything above average scale.",
      example: '"That is a big house."',
    },
    {
      id: "enormous",
      word: "Enormous",
      level: "B2",
      description:
        'Extraordinarily large in size or intensity. Implies a sense of awe or "beyond expectation."',
      example: '"The mountain was enormous."',
    },
  ],
  insightTitle: "The Scale Shift",
  insightLead: "Think of Big as a factual measurement.",
  insightBody:
    "Enormous adds an emotional weight. It suggests that the size is so significant it might be overwhelming or surprising.",
};

export const quizOverview = {
  title: "Choose Mode",
  subtitle: "Select a quiz type to start",
  modes: [
    {
      id: "quick",
      title: "Quick Quiz",
      subtitle: "5 MINUTES",
      icon: "lightning-bolt-outline" as IconName,
      route: "/practice/timed-quiz-question" as Href,
    },
    {
      id: "topic",
      title: "Topic Quiz",
      subtitle: "CUSTOM FOCUS",
      icon: "shape-outline" as IconName,
      route: "/practice/untimed-quiz-question" as Href,
    },
    {
      id: "ai",
      title: "AI Review",
      subtitle: "ADAPTIVE PATH",
      icon: "head-cog-outline" as IconName,
      route: "/practice/review-plan" as Href,
      featured: true,
    },
  ],
  dailyProgress: 65,
};

export const quizResult = {
  score: "9/10",
  time: "4:12",
  xp: "150",
  accuracy: "90%",
  title: "Strong Progress",
};

export const timedQuizQuestion = {
  title: "Select the correct verb form",
  eyebrow: "GRAMMAR FOCUS",
  prompt:
    "Complete the following sentence\nusing the most appropriate\nconjugation for formal dialogue:",
  sentence: '"Yesterday, after the rain had\nstopped, the gardener _______ the lilies."',
  options: ["Tended", "Was tending", "Had tended", "Will tend"],
  selected: "Was tending",
  timer: "00:30",
  progress: "QUESTION 08/12",
};

export const untimedQuizQuestion = {
  title: "Past Perfect",
  eyebrow: "CONCEPT FOCUS",
  lesson: "LESSON 14",
  progress: 75,
  sentence: "He ____ (finish) his work\nbefore the meeting.",
  options: [
    { id: "A", label: "had finished", correct: true },
    { id: "B", label: "has finished" },
    { id: "C", label: "finished" },
    { id: "D", label: "finishing" },
  ],
};

export const hintQuizState = {
  lesson: "LESSON 04",
  title: "Past Perfect Tense",
  subtitle: "Select the correct verb form for the context.",
  quote: '"By the time the train arrived,\nthey _________ for two\nhours."',
  options: ["had waited", "have waited", "waited"],
  hint:
    "Think about a completed action\nin the past before another past\naction.",
};

export const confidenceRating = {
  title: "How sure are you?",
  subtitle: "Rate your answer confidence",
  selected: 5,
  insightTitle: "Growth Insight",
  insightCopy: "Self-reflection speeds up retention by\n15%",
};

export const aiWeakAnalysis = {
  eyebrow: "DEEP ANALYSIS",
  title: "AI Insights",
  subtitle: "Personalized focus areas derived from your last 48\nhours of study.",
  cards: [
    {
      id: "verbs",
      title: "Difficulty with irregular verbs",
      subtitle: "Past participle forms of 'bring' and 'buy'\nare frequently swapped.",
      tag: "PATTERN DETECTED",
    },
    {
      id: "sincefor",
      title: "Confusion between Since/For",
      subtitle: "Errors occur when describing durations of\ntime vs. points in time.",
      tag: "TIMELINE ERROR",
    },
  ],
};

export const reviewPlan = {
  eyebrow: "CURATED FOR YOU",
  title: "Next Steps",
  subtitle: "Your personalized path to mastery is ready.\nFocus on these core areas today.",
  mastery: 64,
  items: [
    {
      id: "module4",
      title: "Review Module 4",
      subtitle: "Vocab & Syntax focus",
      icon: "book-open-variant" as IconName,
      done: false,
    },
    {
      id: "speak5",
      title: "Speak for 5 mins",
      subtitle: "Daily fluency drill",
      icon: "microphone-outline" as IconName,
      done: true,
    },
    {
      id: "tense",
      title: "Tense Drill",
      subtitle: "Perfecting past participles",
      icon: "sort-variant" as IconName,
      done: false,
    },
  ],
};

export const mistakeNotebook = {
  title: "Recent Slips",
  count: "3 ITEMS",
  cards: [
    {
      id: "grammar",
      tag: "Grammar",
      question: 'Choose the correct sentence for "I am reading."',
      wrong: "I am read",
      correct: "I am reading",
    },
    {
      id: "vocab",
      tag: "Vocabulary",
      question: 'Choose the correct sentence for "She eats an apple."',
      wrong: "She eat apple",
      correct: "She eats an apple",
    },
    {
      id: "particles",
      tag: "Particles",
      question: "Particle placement after the lesson",
      wrong: "Skipped review",
      correct: "Queued for retry",
    },
  ],
};

export const retakeQuiz = {
  title: "Try again?",
  subtitle: "Focus on your weak points.",
  badge: "PERSONALIZED REVIEW",
};

export const grammarModules = [
  {
    id: "articles",
    title: "Articles",
    subtitle: "A/AN • THE",
    icon: "alpha-a-box-outline" as IconName,
    route: "/practice/rule-summary" as Href,
  },
  {
    id: "prepositions",
    title: "Prepositions",
    subtitle: "Place, time & direction",
    icon: "map-marker-path" as IconName,
    route: "/practice/writing-prompt" as Href,
  },
  {
    id: "tenses",
    title: "Tenses",
    subtitle: "Master timelines & aspects",
    icon: "timeline-clock-outline" as IconName,
    route: "/practice/lesson-reader" as Href,
  },
];

export const lessonReader = {
  progress: 35,
  title: "Lesson: Present Perfect",
  eyebrow: "THE CONCEPT",
  headline: "Actions with a\nlasting bridge to now.",
  body:
    "We use the Present Perfect for actions that happened at an unspecified time or started in the past and continue today.",
  structureLabel: "STRUCTURE",
  structure: "Subject + Have/Has + Past\nParticiple",
  examplePrefix: '"I ',
  exampleHighlight: "have lived",
  exampleSuffix: ' here since 2010."',
  tags: ["Unspecified time", "Still true"],
};

export const ruleSummary = {
  title: "Rule Summary",
  eyebrow: "CORE RULE",
  headline: "The Present\nPerfect Tense",
  copy:
    "Connects the past to the present. Use it for actions that happened at an unspecified time or started in the past and continue now.",
  examples: [
    {
      id: "ongoing",
      label: "ONGOING ACTION",
      sentence: '"I have lived here since 2010."',
      icon: "check-circle" as IconName,
    },
    {
      id: "recent",
      label: "RECENT EXPERIENCE",
      sentence: '"She has already visited Paris."',
      icon: "history" as IconName,
    },
  ],
};

export const grammarPractice = {
  title: "Practice",
  current: 3,
  total: 5,
  prompt: "Fill in the missing word to complete the\npresent perfect tense:",
  sentence: ["She", "_____", "finished", "her", "thesis."] as const,
  options: ["have", "has", "is", "was"],
  selected: "has",
};

export const sentenceReorder = {
  title: "Reorder",
  current: 3,
  total: 4,
  prompt: "Translate this phrase",
  phrase: '"I study grammar every morning."',
  placed: ["Grammar", "mastery"],
  options: ["morning", "every", "I", "study", "mastery", "Grammar"],
};

export const listeningSeries = {
  heading: "Audio Paths",
  eyebrow: "LISTENING SERIES",
  current: {
    title: "Modern Marketplace",
    subtitle: "Conversational nuances in commerce.",
    meta: ["12:40", "Intermediate"],
    route: "/practice/audio-player" as Href,
  },
  items: [
    { id: "botanical", title: "Botanical Terms", meta: ["8:15", "Beginner"], locked: false },
    { id: "city", title: "City Orchestration", meta: ["15:50", "Advanced"], locked: true },
    { id: "etiquette", title: "Evening Etiquette", meta: ["10:20", "Intermediate"], locked: true },
  ],
};

export const audioPlayer = {
  title: "Sustainable Forestry",
  subtitle: "Boutique Series • Lesson 04",
  speed: "1.2x",
};

export const listeningQuestion = {
  title: "Listen & Identify",
  subtitle: "Choose the phrase that matches the audio clip accurately.",
  options: [
    {
      id: "A",
      phrase: "The wind is strong",
      translation: "The wind is blowing hard",
    },
    {
      id: "B",
      phrase: "The sun is rising",
      translation: "The sun is rising",
      correct: true,
    },
    {
      id: "C",
      phrase: "The rain is falling",
      translation: "The rain falls softly",
    },
  ],
};

export const listeningReview = {
  title: "Excellent!",
  subtitle: "Good listening.",
  transcript: '"The garden is beautiful in autumn."',
  translation: "The garden is beautiful in autumn.",
  phonetic: "/ˈbjuː.tə.fəl/",
  note: 'Tip: "beautiful" is a common adjective.',
};

export const writingPrompt = {
  eyebrow: "THE DAILY REFLECTION",
  title: "Describe your day.",
  cta: "Start writing",
};

export const writingEditor = {
  title: "Editor",
  topic: "Modern\nEthics",
  goal: "15 mins left",
  placeholder: "Start writing your masterpiece...",
  words: "128 words",
};

export const aiCorrection = {
  title: "AI Review",
  sentenceParts: ["I have ", "went", " to the library", "yesterday to study."] as const,
  suggestionLabel: "AI SUGGESTION",
  correctionLabel: "CORRECTION",
  tag: "GRAMMAR",
  from: "went",
  to: "gone",
  note:
    'Use gone with "have" to form the present perfect tense. "Went" is the simple past and doesn\'t need "have."',
};

export const errorBreakdown = {
  title: "Explanation",
  original: ["I ", "has", " been learning English for", "three years."] as const,
  corrected: ["I ", "have", " been learning English for", "three years."] as const,
  ruleTitle: "Subject-Verb Agreement",
  ruleTag: "GRAMMAR RULE",
  ruleBody:
    "In the Present Perfect Continuous tense, the auxiliary verb have/has must match the subject.",
  groups: [
    { id: "third", label: "SINGULAR (3RD)", subject: "He/She/It", verb: "has" },
    { id: "first", label: "FIRST PERSON", subject: "I / You / We", verb: "have" },
  ],
  reminder:
    'Remember: "I" always takes the plural form of the auxiliary verb "have," even though it refers to one person.',
};

export const saveWriting = {
  title: "Done",
  headline: "Great Job!",
  subtitle: "Saved to Notebook",
  cardTitle: "Practice makes perfect",
  cardBody: "This correction has been categorized\nunder 'Common Verb Tense Errors'.",
};

export const speakingIntro = {
  title: "Find Your Voice.",
  subtitle: "Master the art of natural conversation with our adaptive acoustic feedback.",
  goal: "15 Min Daily Fluency",
};

export const speakingRecording = {
  eyebrow: "PRONUNCIATION PRACTICE",
  phrase: "I study English",
  phonetic: "/aɪ ˈstʌd.i ˈɪŋ.ɡlɪʃ/",
  timer: "00:04",
  status: "Listening to your voice...",
};

export const shadowingMode = {
  title: "Shadowing Mode",
  phrase: "I study English\nevery morning.",
  translation: "I study English every morning.",
};

export const pronunciationScore = {
  accuracy: 85,
  title: "Great Job!",
  subtitle:
    "Your accent is becoming more natural. Focus on the r-vowels in the next session.",
  milestoneTitle: "New Milestone",
  milestoneCopy: "Consistent pronunciation\nfor 5 mins",
};

export const speakingFeedbackDetail = {
  title: "Great job!",
  subtitle: "Your rhythm is near perfect.",
  fluency: 82,
  phonemes: ["Bon", "jour", "née"] as const,
  tipTitle: 'The "Née" Vowel',
  tipCopy:
    'Keep your jaw slightly higher. Aim for a brighter "ee" sound like in \'Bee\'.',
};

export const speakingSummary = {
  title: "Session Summary",
  stats: [
    { id: "words", value: "245", label: "WORDS" },
    { id: "accuracy", value: "87%", label: "ACCURACY" },
    { id: "xp", value: "+50", label: "XP" },
  ],
  trendValue: "87%",
  trendLabel: "This Session",
  trendDelta: "+2%",
};

export const profile = {
  name: "Julian Thorne",
  specialty: "Daily conversation",
  xp: "12.4k",
  streak: 42,
};
