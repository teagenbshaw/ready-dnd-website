export const CLASSES = ["Fighter", "Wizard", "Ranger", "Cleric", "Rogue", "Bard", "Paladin", "Druid"] as const;
export type CharacterClass = typeof CLASSES[number];

export type AssessmentAnswers = {
  terrain: string[];
  resistance: string[];
  strengths: string[];
  questStyle: string;
};

export type CharacterAppearance = {
  gender: "male" | "female" | "nonbinary" | "unspecified";
  build: "slender" | "average" | "broad" | "strong";
  skinTone: "fair" | "light" | "medium" | "tan" | "brown" | "deep";
  hairStyle: "short" | "long" | "braided" | "curly" | "shaved";
  hairColor: "black" | "brown" | "blonde" | "red" | "gray";
};

export const defaultAppearance: CharacterAppearance = {
  gender: "unspecified",
  build: "average",
  skinTone: "medium",
  hairStyle: "short",
  hairColor: "brown",
};

export type PlayerProfile = {
  name: string;
  campaignName: string;
  characterClass: CharacterClass | null;
  assessment: AssessmentAnswers;
  appearance: CharacterAppearance;
  xp: number;
  onboardingComplete: boolean;
  memoryDepth: "essential" | "expanded";
};

export const initialPlayer: PlayerProfile = {
  name: "Maya",
  campaignName: "The Road I Choose",
  characterClass: null,
  assessment: { terrain: [], resistance: [], strengths: [], questStyle: "" },
  appearance: defaultAppearance,
  xp: 20,
  onboardingComplete: false,
  memoryDepth: "essential",
};

const classSignals: Record<CharacterClass, string[]> = {
  Fighter: ["discipline", "action", "responsibilities", "consistency"],
  Wizard: ["curiosity", "study", "planning", "deep-focus"],
  Ranger: ["health", "energy", "adaptability", "flexible"],
  Cleric: ["relationships", "recovery", "compassion", "support"],
  Rogue: ["resourcefulness", "starting", "quick-wins", "uncertainty"],
  Bard: ["creativity", "communication", "expression", "relationships"],
  Paladin: ["commitment", "values", "responsibilities", "leadership"],
  Druid: ["balance", "recovery", "health", "sustainable"],
};

export function recommendClasses(answers: AssessmentAnswers): CharacterClass[] {
  const signals = [...answers.terrain, ...answers.resistance, ...answers.strengths, answers.questStyle];
  return CLASSES
    .map((name) => ({ name, score: classSignals[name].reduce((total, signal) => total + (signals.includes(signal) ? 1 : 0), 0) }))
    .sort((a, b) => b.score - a.score || CLASSES.indexOf(a.name) - CLASSES.indexOf(b.name))
    .slice(0, 3)
    .map(({ name }) => name);
}

export function xpForTask(minutes: number) {
  if (minutes <= 5) return 10;
  if (minutes <= 10) return 18;
  if (minutes <= 15) return 25;
  if (minutes <= 25) return 40;
  if (minutes <= 45) return 65;
  return 80;
}

export function levelFromXp(xp: number) {
  return Math.min(200, Math.floor(xp / 100) + 1);
}

export function progressWithinLevel(xp: number) {
  return { current: xp % 100, required: 100 };
}
