// The 2,000 support messages from Support Inbox X-ray, and every way the site lays them out.
// Everything that states a count reads it from here, so the copy cannot drift from the data.

import data from "@/data/tickets.json";

// [text, category index, true intent, tagged right (1/0), urgency 0-2, who answers 0-2, tagged intent]
export type Row = [string, number, string, number, number, number, string];
export const ROWS = data.rows as unknown as Row[];
export const CATS = (data.cats as string[]).map((c) => c[0] + c.slice(1).toLowerCase());
export const N = ROWS.length;

export const URGENCY = ["Low", "Medium", "High"];
export const ANSWER = ["A bot can answer", "A bot starts, a person finishes", "Needs a person"];

type Group = { label: string; ids: number[] };
export type View = { key: string; tail: string; groups: Group[] | null; flagWrong?: boolean };

function groupBy(col: 1 | 3 | 4 | 5, labels: string[], order?: number[]): Group[] {
  const out = labels.map((label) => ({ label, ids: [] as number[] }));
  ROWS.forEach((r, i) => out[r[col]].ids.push(i));
  return order ? order.map((k) => out[k]) : out;
}

const count = (test: (r: Row) => boolean) => ROWS.reduce((n, r) => n + (test(r) ? 1 : 0), 0);
const topicCount = CATS.map((_, i) => count((r) => r[1] === i));
const topicOrder = CATS.map((_, i) => i).sort((a, b) => topicCount[b] - topicCount[a]);

export const WRONG = count((r) => r[3] === 0);

export const PILE = 0, TOPIC = 1, URGENT = 2, WHO = 3, MISSES = 4;

export const VIEWS: View[] = [
  { key: "As they arrive", tail: "as they arrive", groups: null },
  { key: "By topic", tail: `sorted into ${CATS.length} topics`, groups: groupBy(1, CATS, topicOrder) },
  { key: "By urgency", tail: "ranked by urgency", groups: groupBy(4, URGENCY) },
  { key: "By who answers", tail: "split by who should answer", groups: groupBy(5, ANSWER) },
  {
    key: "Where the AI was wrong",
    tail: `and the ${WRONG} the AI got wrong`,
    groups: groupBy(3, ["Tagged wrong", "Tagged right"]),
    flagWrong: true,
  },
];

// ---- Facts the copy quotes. Counted here, never typed by hand. ----
const pct = (n: number) => Math.round((n / N) * 100);
const top2 = topicOrder.slice(0, 2);
// the two label pairs the AI confuses most: [true intent, tagged intent, how often]
const mixups = (() => {
  const tally = new Map<string, number>();
  ROWS.forEach((r) => {
    if (r[3] === 0) tally.set(`${r[2]}>${r[6]}`, (tally.get(`${r[2]}>${r[6]}`) ?? 0) + 1);
  });
  return [...tally.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2);
})();
const highTopic = CATS.map((_, i) => count((r) => r[4] === 2 && r[1] === i));
const highTop = highTopic.indexOf(Math.max(...highTopic));
const personTopic = CATS.map((_, i) => count((r) => r[5] === 2 && r[1] === i));
const personOrder = CATS.map((_, i) => i).sort((a, b) => personTopic[b] - personTopic[a]);
// the topics the two most-confused label pairs belong to
const twinTopics = [...new Set(ROWS.filter((r) => r[3] === 0 && mixups.some(([k]) => k === `${r[2]}>${r[6]}`)).map((r) => r[1]))];
const pct100 = (n: number, of: number) => Math.round((n / of) * 100);

export const FACTS = {
  total: N,
  topics: CATS.length,
  intents: new Set(ROWS.map((r) => r[2])).size,
  top2Names: top2.map((i) => CATS[i].toLowerCase()),
  top2Share: pct(topicCount[top2[0]] + topicCount[top2[1]]),
  urgent: count((r) => r[4] === 2),
  urgentTopic: CATS[highTop].toLowerCase(),
  urgentTopicN: highTopic[highTop],
  bot: count((r) => r[5] === 0),
  botShare: pct(count((r) => r[5] === 0)),
  person: count((r) => r[5] === 2),
  wrong: WRONG,
  // the repo's own report says 95.3%, so round down the same way it does
  accuracy: (Math.floor(((N - WRONG) / N) * 1000) / 10).toFixed(1),
  twinMistakes: mixups.reduce((n, [, v]) => n + v, 0),
  // each pair as [what it was, what the AI called it], in plain words
  twinPairs: mixups.map(([k]) => k.split(">").map((s) => s.replace(/_/g, " "))),
  // the two topics those pairs live in, against everything else
  twinTopics: twinTopics.map((i) => CATS[i].toLowerCase()),
  twinTopicError: pct100(count((r) => twinTopics.includes(r[1]) && r[3] === 0), count((r) => twinTopics.includes(r[1]))),
  restError: pct100(count((r) => !twinTopics.includes(r[1]) && r[3] === 0), count((r) => !twinTopics.includes(r[1]))),
  // of the messages that need a person, how many sit in the two topics that need one most
  personTop2: personOrder.slice(0, 2).reduce((n, i) => n + personTopic[i], 0),
  personTop2Names: personOrder.slice(0, 2).map((i) => CATS[i].toLowerCase()),
};

// What the run itself cost. These are not in the ticket file: they come from the
// Support Inbox X-ray report (Gemini 3.8 Flash, thinking low, run in October 2026).
export const RUN = {
  model: "Gemini 3.8 Flash",
  when: "October 2026",
  costPer1000: "$0.14",
  secondsPer1000: 87,
  categoryRight: "99.1",
  // how often a second model made the same judgement call
  agreeUrgency: 76,
  agreeBot: 81,
};

// One sentence per view: what that sort shows. The pages say this next to the dots.
export const FINDINGS = [
  `${N.toLocaleString("en-US")} messages from a public support dataset, in the order they arrived`,
  `Two topics, ${FACTS.top2Names[0]}s and ${FACTS.top2Names[1]}s, are ${FACTS.top2Share}% of the inbox`,
  `${FACTS.urgent} are urgent, and ${FACTS.urgentTopicN} of those are about an ${FACTS.urgentTopic}`,
  `A bot could answer ${FACTS.bot.toLocaleString("en-US")}, which is ${FACTS.botShare}%. ${FACTS.person} need a person from the first reply`,
  `${FACTS.wrong} tags are wrong, so ${FACTS.accuracy}% are right. ${FACTS.twinMistakes} of the misses are two pairs of near-identical labels`,
];

// Masks for the walk-through: which dots stay in focus at a step
const mask = (test: (r: Row) => boolean) => Uint8Array.from(ROWS, (r) => (test(r) ? 1 : 0));
export const MASKS = {
  top2: mask((r) => r[1] === top2[0] || r[1] === top2[1]),
  urgent: mask((r) => r[4] === 2),
  bot: mask((r) => r[5] === 0),
  twins: mask((r) => r[3] === 0 && mixups.some(([k]) => k === `${r[2]}>${r[6]}`)),
};

// The reader that shows messages by itself is choosier than a visitor who points at one:
// it skips the messages that swear, and prefers the ones without an unfilled placeholder
// such as [Order Number]. Pointing at a dot still shows any message as it is.
const RUDE = /\b(fuck|goddamn|damn|bloody|shit|bitch|crap|bastard|piss)/i;
export const POLITE = mask((r) => !RUDE.test(r[0]));
export const TIDY = mask((r) => !RUDE.test(r[0]) && !/[[\]{}]/.test(r[0]));

// Small seeded generator so the "inbox pile" looks the same on every load
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
export const SCATTER = (() => {
  const r = rng(7);
  const gauss = () => (r() + r() + r() + r() - 2) / 2;
  // x, y in the pile, then how high above the canvas the dot starts when it first drops in
  return Array.from({ length: N }, () => [gauss(), gauss(), r()] as const);
})();

// Columns put their labels in a strip under the canvas; bands (narrow boxes) put each label above its own band
export type Label = { x: number; y: number | null; w: number; label: string; count: number };
const BAND_LABEL = 20;
const BAND_GAP = 8;

export function layout(view: View, W: number, H: number) {
  const to = new Float32Array(N * 2);
  const labels: Label[] = [];
  if (!view.groups) {
    for (let i = 0; i < N; i++) {
      to[i * 2] = Math.min(W - 4, Math.max(4, W / 2 + SCATTER[i][0] * W * 0.36));
      to[i * 2 + 1] = Math.min(H - 6, Math.max(6, H / 2 + SCATTER[i][1] * H * 0.58));
    }
    return { to, labels, r: W < 640 ? 2 : 2.4 };
  }

  const G = view.groups.length;
  // Narrow boxes: eleven columns would be 15px wide each, so the groups become full-width bands
  if (W < 640 || (G > 6 && W < 760)) {
    let labelH = BAND_LABEL, gapH = BAND_GAP;
    const height = (s: number) =>
      view.groups!.reduce((sum, g) => sum + Math.ceil(g.ids.length / Math.floor(W / s)) * s + labelH + gapH, 0);
    // a short box: close the bands up before letting the last one fall off the bottom
    if (height(3) > H) {
      labelH = 15;
      gapH = 3;
    }
    let step = 3;
    for (let s = 10; s >= 3; s--) {
      if (height(s) <= H) {
        step = s;
        break;
      }
    }
    const perRow = Math.floor(W / step);
    let y = 0;
    view.groups.forEach((g) => {
      labels.push({ x: 0, y, w: W, label: g.label, count: g.ids.length });
      y += labelH;
      g.ids.forEach((id, k) => {
        to[id * 2] = (k % perRow) * step + step / 2;
        to[id * 2 + 1] = y + Math.floor(k / perRow) * step + step / 2;
      });
      y += Math.ceil(g.ids.length / perRow) * step + gapH;
    });
    return { to, labels, r: step * 0.34 };
  }

  const gap = G > 6 ? 16 : 32;
  const cell = Math.min(320, (W - gap * (G - 1)) / G);
  const left = (W - (cell * G + gap * (G - 1))) / 2;
  const tallest = Math.max(...view.groups.map((g) => g.ids.length));
  let step = 4;
  for (let s = 10; s >= 4; s--) {
    const rows = Math.ceil(tallest / Math.floor(cell / s));
    if (rows * s <= H - 8) {
      step = s;
      break;
    }
  }
  const perRow = Math.floor(cell / step);
  view.groups.forEach((g, gi) => {
    const x0 = left + gi * (cell + gap);
    g.ids.forEach((id, k) => {
      to[id * 2] = x0 + (k % perRow) * step + step / 2;
      to[id * 2 + 1] = H - 4 - Math.floor(k / perRow) * step - step / 2;
    });
    labels.push({ x: x0, y: null, w: cell, label: g.label, count: g.ids.length });
  });
  return { to, labels, r: step * 0.34 };
}

export type Picked = { n: number; bot: number; high: number; wrong: number; topic: string; topicN: number };

export function summarise(sel: Uint8Array): Picked | null {
  let n = 0, bot = 0, high = 0, wrong = 0;
  const topics = new Array(CATS.length).fill(0);
  for (let i = 0; i < N; i++) {
    if (!sel[i]) continue;
    const r = ROWS[i];
    n++;
    if (r[5] === 0) bot++;
    if (r[4] === 2) high++;
    if (r[3] === 0) wrong++;
    topics[r[1]]++;
  }
  if (!n) return null;
  const top = topics.indexOf(Math.max(...topics));
  return { n, bot, high, wrong, topic: CATS[top], topicN: topics[top] };
}

export const num = (n: number) => n.toLocaleString("en-US");
