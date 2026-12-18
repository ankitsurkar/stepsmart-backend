import { questions, options, type AnswerValue, type Question } from "./content";

export const stages = {
  not_started: [
    "Haven’t started applying",
    "12233",
    "Start with role fit and relevant work. Treat tracking as preparation.",
  ],
  few_no_screens: [
    "Few or no screening calls",
    "13112",
    "Check whether the role fits and your application makes relevant work visible.",
  ],
  screen_no_progress: [
    "Stuck after screening",
    "12212",
    "Check alignment with the role and how you explain your experience.",
  ],
  interview_no_progress: [
    "Stuck during interviews",
    "31132",
    "Review product reasoning and examples alongside any feedback.",
  ],
  final_no_offer: [
    "Final rounds without an offer",
    "32221",
    "Look for specific feedback across comparable processes before making broad changes.",
  ],
  mixed_unknown: [
    "Mixed outcomes or unsure",
    "23331",
    "Clear records help you decide what to investigate first.",
  ],
};
const requires: Record<string, string> = {
  D3: "D1",
  D4: "D1",
  E2: "E1",
  E3: "E1",
  E4: "E1",
  P1: "D1",
  P3: "D1",
  V2: "V1",
  V3: "V1",
};
const order: Partial<Record<Stage, Record<string, string>>> = {
  screen_no_progress: { P: "4123" },
  interview_no_progress: { V: "4123" },
  final_no_offer: { V: "2134" },
};
export function shortlist(answers: Answers, stage: Stage) {
  const tiers = stages[stage][1];
  const pool = new Map<string, Question & { priority: number }>();
  for (const original of questions) {
    if (!answers[original.id] || answers[original.id] === "yes") continue;
    const pre = questions.find((q) => q.id === requires[original.id]);
    const q =
      pre && !["yes", "partly"].includes(answers[pre.id] || "") ? pre : original;
    const rank = (order[stage]?.[q.id[0]] || "1234").indexOf(q.id[1]);
    const tier = Math.min(Number(tiers[q.layer]), Number(tiers[original.layer]));
    const priority =
      tier * 1000 +
      (["not_yet", "partly", "unknown"].indexOf(answers[q.id] || "") + 1 || 4) * 100 +
      rank * 10 +
      q.layer;
    if (!pool.has(q.id) || pool.get(q.id)!.priority > priority)
      pool.set(q.id, { ...q, priority });
  }
  const sorted = [...pool.values()].sort((a, b) => a.priority - b.priority);
  const distinct = sorted.filter(
    (q, i) => sorted.findIndex((x) => x.layer === q.layer) === i,
  );
  return [...distinct, ...sorted.filter((q) => !distinct.includes(q))].slice(
    0,
    3,
  );
}
export type Stage = keyof typeof stages;
export type Answers = Partial<Record<string, AnswerValue>>;
export interface Game {
  stage: Stage;
  rolls: number[];
  answers: Answers;
  current: number | null;
  view: "play" | "results";
}
export const fresh: Game = {
  stage: "mixed_unknown",
  rolls: [],
  answers: {},
  current: null,
  view: "play",
};
export const key = "stepsmart.stones.assessment1.ladders1.rules1";
export function valid(value: unknown): value is Game {
  if (!value || typeof value !== "object") return false;
  const g = value as Game;
  return (
    g &&
    Object.hasOwn(stages, g.stage) &&
    Array.isArray(g.rolls) &&
    new Set(g.rolls).size === g.rolls.length &&
    g.rolls.every((n) => Number.isInteger(n) && n >= 1 && n <= 6) &&
    g.answers &&
    typeof g.answers === "object" &&
    !Array.isArray(g.answers) &&
    Object.entries(g.answers).every(
      ([id, v]) =>
        questions.some((q) => q.id === id && g.rolls.includes(q.layer + 1)) &&
        typeof v === "string" && Object.hasOwn(options, v),
    ) &&
    (g.current === null ||
      (Number.isInteger(g.current) &&
        questions[g.current] &&
        g.rolls.includes(questions[g.current].layer + 1))) &&
    (g.view === "play" ||
      (g.view === "results" && Object.keys(g.answers).length === 20))
  );
}
export function load(): Game {
  try {
    const g = JSON.parse(localStorage.getItem(key) || "null");
    if (valid(g)) return g;
  } catch {}
  return fresh;
}
export function roll(g: Game, random = Math.random): Game {
  const remaining = [1, 2, 3, 4, 5, 6].filter((n) => !g.rolls.includes(n));
  if (g.view === "results" || g.current !== null || remaining.every((n) => n === 6)) return g;
  const n = remaining[Math.floor(random() * remaining.length)];
  return {
    ...g,
    rolls: [...g.rolls, n],
    current: n === 6 ? null : (n - 1) * 4,
  };
}
export function answer(g: Game, value: AnswerValue): Game {
  if (g.current === null) return g;
  const q = questions[g.current];
  const answers = { ...g.answers, [q.id]: value };
  const next = questions.find(
    (x) => g.rolls.includes(x.layer + 1) && !answers[x.id],
  );
  return {
    ...g,
    answers,
    current: next?.i ?? null,
    view: Object.keys(answers).length === 20 ? "results" : "play",
  };
}
