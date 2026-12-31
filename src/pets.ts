export const catalog = [
  ["Pip", "Bunny", 0, "Let’s turn the page together."],
  ["Moss", "Turtle", 120, "Slow and steady. I’ll set the pace."],
  ["Honey", "Bee", 180, "Small steps can make something sweet!"],
  ["Cloud", "Sheep", 260, "A soft start still counts."],
  ["Fern", "Frog", 340, "Ready for a little leap?"],
  ["Ember", "Fox", 480, "Let’s chase a bright idea."],
  ["Peach", "Cat", 620, "I saved you a sunny spot."],
  ["River", "Otter", 780, "Let’s go with the flow."],
  ["Luna", "Owl", 920, "What will we discover today?"],
  ["Dawn", "Deer", 1050, "A fresh start is always waiting."],
  ["Comet", "Whale", 1120, "Take a breath before we dive in."],
  ["Aurora", "Dragon", 1200, "Let’s find your spark!"],
] as const;
export const scenes = [
  ["Sunny Meadow", 0],
  ["Flower Garden", 180],
  ["Sunny Beach", 280],
  ["Snowy Day", 420],
  ["Night Sky", 650],
] as const;
export const decor = [
  ["Cozy cottage", 90],
  ["Reading bench", 60],
  ["Lily pond", 75],
  ["Orchard", 80],
  ["Wildflowers", 40],
  ["Autumn grove", 110],
] as const;
export const items = [
  ...catalog.map(([name, , cost]) => ({ name, cost })),
  ...[...scenes, ...decor].map(([name, cost]) => ({ name, cost })),
];
export type Friend = {
  joined: string;
  minutes: number;
  sessions: number;
  earned: number;
  hat?: string;
  glow?: boolean;
};
export type Pen = {
  met: boolean;
  balance: number;
  carry: number;
  active: string;
  friends: Record<string, Friend>;
  owned: string[];
  scene: string;
  placed: string[];
  layout?: boolean;
  last?: { name: string; coins: number; before: number };
};
function friend(joined: string): Friend {
  return { joined, minutes: 0, sessions: 0, earned: 0 };
}
export function starter(
  today: string,
  days: Record<string, { focused?: number; sessions?: number }>,
  met: boolean,
): Pen {
  const pip = friend(
    Object.keys(days)
      .filter((d) => d <= today)
      .sort()[0] || today,
  );
  for (const d of Object.values(days)) {
    pip.minutes += d.focused || 0;
    pip.sessions += d.sessions || 0;
  }
  pip.earned = Math.floor(pip.minutes * 2.5);
  return {
    met,
    balance: pip.earned,
    carry: pip.minutes % 2,
    active: "Pip",
    friends: { Pip: pip },
    owned: ["Sunny Meadow"],
    scene: "Sunny Meadow",
    placed: [],
  };
}
export function friendship(minutes: number) {
  let level = 1,
    need = 30;
  while (level < 20 && minutes >= need) {
    minutes -= need;
    level++;
    need = Math.min(120, Math.round(need * 1.5));
  }
  return {
    level,
    percent: level === 20 ? 100 : Math.floor((minutes / need) * 100),
    left: level === 20 ? 0 : need - minutes,
  };
}
export function reward(p: Pen, buddy: string, minutes: number) {
  const name = p.friends[buddy] ? buddy : "Pip",
    f = p.friends[name];
  const halves = minutes * 5 + p.carry,
    coins = Math.floor(halves / 2);
  return {
    ...p,
    balance: p.balance + coins,
    carry: halves % 2,
    last: { name, coins, before: friendship(f.minutes).level },
    friends: {
      ...p.friends,
      [name]: {
        ...f,
        minutes: f.minutes + minutes,
        sessions: f.sessions + 1,
        earned: f.earned + coins,
      },
    },
  };
}
export function purchase(p: Pen, name: string, today: string): Pen {
  const item = items.find((i) => i.name === name);
  if (
    !item ||
    item.cost > p.balance ||
    p.friends[name] ||
    p.owned.includes(name)
  )
    return p;
  const balance = p.balance - item.cost;
  if (catalog.some(([n]) => n === name))
    return { ...p, balance, friends: { ...p.friends, [name]: friend(today) } };
  const next = { ...p, balance, owned: [...p.owned, name] };
  return scenes.some(([n]) => n === name)
    ? { ...next, scene: name }
    : { ...next, placed: [...p.placed, name] };
}
export const milestoneNames: Record<number, string> = {
  3: "Happy hop",
  5: "Signature accessory",
  10: "Friendship flag",
  15: "Golden glow",
  20: "Best friends badge",
};
export const hats = [
  "Sun hat",
  "Leaf",
  "Blossom",
  "Ribbon",
  "Lotus",
  "Flame",
  "Peach",
  "Shell",
  "Moon",
  "Daisy",
  "Star",
  "Crown",
];
