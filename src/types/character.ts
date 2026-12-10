// Hunter: the Reckoning 5th Edition — Character Sheet Types

export type AttributeName =
  | 'strength' | 'dexterity' | 'stamina'
  | 'charisma' | 'manipulation' | 'composure'
  | 'intelligence' | 'wits' | 'resolve';

export type SkillName =
  | 'athletics' | 'brawl' | 'craft' | 'drive' | 'firearms' | 'larceny' | 'melee' | 'stealth' | 'survival'
  | 'animalKen' | 'etiquette' | 'insight' | 'intimidation' | 'leadership' | 'performance' | 'persuasion' | 'streetwise' | 'subterfuge'
  | 'academics' | 'awareness' | 'finance' | 'investigation' | 'medicine' | 'occult' | 'politics' | 'science' | 'technology';

export type DotRating = 0 | 1 | 2 | 3 | 4 | 5;

export interface Attribute {
  value: DotRating;
}

export interface Skill {
  value: DotRating;
  speciality: string;
}

export interface EdgePerk {
  id: string;
  name: string;
  edge: string;
  description: string;
}

export interface Weapon {
  id: string;
  name: string;
  pool: string;
  damage: string;
  range: string;
  clip: string;
  notes: string;
}

export interface Advantage {
  id: string;
  name: string;
  rating: DotRating;
  notes: string;
}

export interface Flaw {
  id: string;
  name: string;
  notes: string;
}

export interface CharacterInfo {
  name: string;
  concept: string;
  chronicle: string;
  cell: string;
  drive: string;
  hunter: string;
  creed: string;
  ambition: string;
  desire: string;
}

export interface HealthTracker {
  superficial: number;
  aggravated: number;
}

export interface WillpowerTracker {
  superficial: number;
  aggravated: number;
}

export interface DespairTracker {
  current: number;
}

export interface Character {
  info: CharacterInfo;
  attributes: Record<AttributeName, DotRating>;
  skills: Record<SkillName, Skill>;
  edgePerks: EdgePerk[];
  weapons: Weapon[];
  advantages: Advantage[];
  flaws: Flaw[];
  health: HealthTracker;
  willpower: WillpowerTracker;
  despair: DespairTracker;
  conviction: number;
  experience: number;
  totalExperience: number;
  notes: string;
}

export const ATTRIBUTE_LABELS: Record<AttributeName, string> = {
  strength: 'Strength', dexterity: 'Dexterity', stamina: 'Stamina',
  charisma: 'Charisma', manipulation: 'Manipulation', composure: 'Composure',
  intelligence: 'Intelligence', wits: 'Wits', resolve: 'Resolve',
};

export const ATTRIBUTE_CATEGORIES: { label: string; attrs: AttributeName[] }[] = [
  { label: 'Physical', attrs: ['strength', 'dexterity', 'stamina'] },
  { label: 'Social', attrs: ['charisma', 'manipulation', 'composure'] },
  { label: 'Mental', attrs: ['intelligence', 'wits', 'resolve'] },
];

export const SKILL_LABELS: Record<SkillName, string> = {
  athletics: 'Athletics', brawl: 'Brawl', craft: 'Craft', drive: 'Drive',
  firearms: 'Firearms', larceny: 'Larceny', melee: 'Melee', stealth: 'Stealth', survival: 'Survival',
  animalKen: 'Animal Ken', etiquette: 'Etiquette', insight: 'Insight', intimidation: 'Intimidation',
  leadership: 'Leadership', performance: 'Performance', persuasion: 'Persuasion',
  streetwise: 'Streetwise', subterfuge: 'Subterfuge',
  academics: 'Academics', awareness: 'Awareness', finance: 'Finance', investigation: 'Investigation',
  medicine: 'Medicine', occult: 'Occult', politics: 'Politics', science: 'Science', technology: 'Technology',
};

export const SKILL_CATEGORIES: { label: string; skills: SkillName[] }[] = [
  {
    label: 'Physical',
    skills: ['athletics', 'brawl', 'craft', 'drive', 'firearms', 'larceny', 'melee', 'stealth', 'survival'],
  },
  {
    label: 'Social',
    skills: ['animalKen', 'etiquette', 'insight', 'intimidation', 'leadership', 'performance', 'persuasion', 'streetwise', 'subterfuge'],
  },
  {
    label: 'Mental',
    skills: ['academics', 'awareness', 'finance', 'investigation', 'medicine', 'occult', 'politics', 'science', 'technology'],
  },
];
