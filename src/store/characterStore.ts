import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Character, AttributeName, SkillName, DotRating, EdgePerk, Weapon, Advantage, Flaw } from '../types/character';

function defaultSkills() {
  const skills = {} as Character['skills'];
  const names: SkillName[] = [
    'athletics', 'brawl', 'craft', 'drive', 'firearms', 'larceny', 'melee', 'stealth', 'survival',
    'animalKen', 'etiquette', 'insight', 'intimidation', 'leadership', 'performance', 'persuasion', 'streetwise', 'subterfuge',
    'academics', 'awareness', 'finance', 'investigation', 'medicine', 'occult', 'politics', 'science', 'technology',
  ];
  for (const n of names) skills[n] = { value: 0, speciality: '' };
  return skills;
}

function defaultAttributes() {
  const attrs = {} as Character['attributes'];
  const names: AttributeName[] = [
    'strength', 'dexterity', 'stamina',
    'charisma', 'manipulation', 'composure',
    'intelligence', 'wits', 'resolve',
  ];
  for (const n of names) attrs[n] = 1;
  return attrs;
}

function createDefaultCharacter(): Character {
  return {
    info: {
      name: '',
      concept: '',
      chronicle: '',
      cell: '',
      drive: '',
      hunter: '',
      creed: '',
      ambition: '',
      desire: '',
    },
    attributes: defaultAttributes(),
    skills: defaultSkills(),
    edgePerks: [],
    weapons: [],
    advantages: [],
    flaws: [],
    health: { superficial: 0, aggravated: 0 },
    willpower: { superficial: 0, aggravated: 0 },
    despair: { current: 0 },
    conviction: 0,
    experience: 0,
    totalExperience: 0,
    notes: '',
  };
}

function cloneCharacter(character: Character): Character {
  return {
    ...character,
    info: { ...character.info },
    attributes: { ...character.attributes },
    skills: Object.fromEntries(
      Object.entries(character.skills).map(([skill, value]) => [skill, { ...value }])
    ) as Character['skills'],
    edgePerks: character.edgePerks.map((item) => ({ ...item })),
    weapons: character.weapons.map((item) => ({ ...item })),
    advantages: character.advantages.map((item) => ({ ...item })),
    flaws: character.flaws.map((item) => ({ ...item })),
    health: { ...character.health },
    willpower: { ...character.willpower },
    despair: { ...character.despair },
  };
}

function makeCharacterId(): string {
  return `char-${crypto.randomUUID()}`;
}

const initialCharacterId = makeCharacterId();

const initialCharacters: Record<string, Character> = {
  [initialCharacterId]: createDefaultCharacter(),
};

function getActiveCharacter(state: Pick<CharacterStore, 'characters' | 'activeCharacterId'>): Character {
  return state.characters[state.activeCharacterId] ?? createDefaultCharacter();
}

interface CharacterStore {
  activeCharacterId: string;
  characters: Record<string, Character>;
  character: Character;
  createCharacter: () => void;
  switchCharacter: (id: string) => void;
  deleteCharacter: (id: string) => void;
  duplicateCharacter: (id: string) => void;
  setInfo: (field: keyof Character['info'], value: string) => void;
  setAttribute: (attr: AttributeName, value: DotRating) => void;
  setSkillValue: (skill: SkillName, value: DotRating) => void;
  setSkillSpeciality: (skill: SkillName, speciality: string) => void;
  addEdgePerk: (perk: EdgePerk) => void;
  updateEdgePerk: (id: string, perk: Partial<EdgePerk>) => void;
  removeEdgePerk: (id: string) => void;
  addWeapon: () => void;
  updateWeapon: (id: string, weapon: Partial<Weapon>) => void;
  removeWeapon: (id: string) => void;
  addAdvantage: () => void;
  updateAdvantage: (id: string, adv: Partial<Advantage>) => void;
  removeAdvantage: (id: string) => void;
  addFlaw: () => void;
  updateFlaw: (id: string, flaw: Partial<Flaw>) => void;
  removeFlaw: (id: string) => void;
  setHealth: (type: 'superficial' | 'aggravated', value: number) => void;
  setWillpower: (type: 'superficial' | 'aggravated', value: number) => void;
  setDespair: (value: number) => void;
  setConviction: (value: number) => void;
  setExperience: (value: number) => void;
  setTotalExperience: (value: number) => void;
  setNotes: (notes: string) => void;
  resetCharacter: () => void;
}

export const useCharacterStore = create<CharacterStore>()(
  persist(
    (set) => ({
      activeCharacterId: initialCharacterId,
      characters: initialCharacters,
      character: initialCharacters[initialCharacterId],

      createCharacter: () =>
        set((s) => {
          const id = makeCharacterId();
          const nextCharacter = createDefaultCharacter();
          const nextCharacters = { ...s.characters, [id]: nextCharacter };
          return {
            activeCharacterId: id,
            characters: nextCharacters,
            character: nextCharacter,
          };
        }),

      switchCharacter: (id) =>
        set((s) => {
          if (!s.characters[id]) return {};
          return {
            activeCharacterId: id,
            character: s.characters[id],
          };
        }),

      deleteCharacter: (id) =>
        set((s) => {
          if (!s.characters[id]) return {};

          const ids = Object.keys(s.characters);
          if (ids.length <= 1) {
            const reset = createDefaultCharacter();
            return {
              characters: { [s.activeCharacterId]: reset },
              character: reset,
            };
          }

          const nextCharacters = { ...s.characters };
          delete nextCharacters[id];

          const nextActiveId = s.activeCharacterId === id ? Object.keys(nextCharacters)[0] : s.activeCharacterId;
          return {
            activeCharacterId: nextActiveId,
            characters: nextCharacters,
            character: nextCharacters[nextActiveId],
          };
        }),

      duplicateCharacter: (id) =>
        set((s) => {
          const source = s.characters[id];
          if (!source) return {};
          const newId = makeCharacterId();
          const duplicate = cloneCharacter(source);
          if (!duplicate.info.name) {
            duplicate.info.name = 'Copy';
          } else {
            duplicate.info.name = `${duplicate.info.name} (Copy)`;
          }
          const nextCharacters = { ...s.characters, [newId]: duplicate };
          return {
            activeCharacterId: newId,
            characters: nextCharacters,
            character: duplicate,
          };
        }),

      setInfo: (field, value) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, info: { ...current.info, [field]: value } };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      setAttribute: (attr, value) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, attributes: { ...current.attributes, [attr]: value } };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      setSkillValue: (skill, value) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = {
            ...current,
            skills: { ...current.skills, [skill]: { ...current.skills[skill], value } },
          };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      setSkillSpeciality: (skill, speciality) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = {
            ...current,
            skills: { ...current.skills, [skill]: { ...current.skills[skill], speciality } },
          };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      addEdgePerk: (perk) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, edgePerks: [...current.edgePerks, perk] };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      updateEdgePerk: (id, perk) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = {
            ...current,
            edgePerks: current.edgePerks.map((p) => (p.id === id ? { ...p, ...perk } : p)),
          };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      removeEdgePerk: (id) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, edgePerks: current.edgePerks.filter((p) => p.id !== id) };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      addWeapon: () =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = {
            ...current,
            weapons: [
              ...current.weapons,
              { id: crypto.randomUUID(), name: '', pool: '', damage: '', range: '', clip: '', notes: '' },
            ],
          };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      updateWeapon: (id, weapon) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = {
            ...current,
            weapons: current.weapons.map((w) => (w.id === id ? { ...w, ...weapon } : w)),
          };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      removeWeapon: (id) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, weapons: current.weapons.filter((w) => w.id !== id) };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      addAdvantage: () =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = {
            ...current,
            advantages: [
              ...current.advantages,
              { id: crypto.randomUUID(), name: '', rating: 0 as DotRating, notes: '' },
            ],
          };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      updateAdvantage: (id, adv) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = {
            ...current,
            advantages: current.advantages.map((a) => (a.id === id ? { ...a, ...adv } : a)),
          };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      removeAdvantage: (id) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, advantages: current.advantages.filter((a) => a.id !== id) };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      addFlaw: () =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = {
            ...current,
            flaws: [...current.flaws, { id: crypto.randomUUID(), name: '', notes: '' }],
          };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      updateFlaw: (id, flaw) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = {
            ...current,
            flaws: current.flaws.map((f) => (f.id === id ? { ...f, ...flaw } : f)),
          };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      removeFlaw: (id) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, flaws: current.flaws.filter((f) => f.id !== id) };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      setHealth: (type, value) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, health: { ...current.health, [type]: value } };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      setWillpower: (type, value) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, willpower: { ...current.willpower, [type]: value } };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      setDespair: (value) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, despair: { current: value } };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      setConviction: (value) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, conviction: value };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      setExperience: (value) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, experience: value };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      setTotalExperience: (value) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, totalExperience: value };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      setNotes: (notes) =>
        set((s) => {
          const current = getActiveCharacter(s);
          const nextCharacter = { ...current, notes };
          return {
            characters: { ...s.characters, [s.activeCharacterId]: nextCharacter },
            character: nextCharacter,
          };
        }),

      resetCharacter: () =>
        set((s) => {
          const resetCharacter = createDefaultCharacter();
          return {
            characters: { ...s.characters, [s.activeCharacterId]: resetCharacter },
            character: resetCharacter,
          };
        }),
    }),
    {
      name: 'hv5-character-sheet',
      version: 2,
      migrate: (persistedState, version) => {
        const state = persistedState as Partial<CharacterStore> | undefined;
        if (!state) return persistedState;
        if (version >= 2 && state.characters && state.activeCharacterId) {
          return persistedState;
        }

        if (state.character) {
          const migratedId = makeCharacterId();
          return {
            ...state,
            activeCharacterId: migratedId,
            characters: { [migratedId]: state.character },
            character: state.character,
          };
        }

        const fallbackId = makeCharacterId();
        const fallbackCharacter = createDefaultCharacter();
        return {
          ...state,
          activeCharacterId: fallbackId,
          characters: { [fallbackId]: fallbackCharacter },
          character: fallbackCharacter,
        };
      },
    }
  )
);
