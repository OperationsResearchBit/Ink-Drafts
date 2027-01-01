import { createSkill, SKILL_RANKS } from "./skills.js";

export const MORE_SKILLS = Object.freeze([
  createSkill({ id: "leadership", name: "Leadership", characteristic: "fellowship", rank: SKILL_RANKS.trained }),
  createSkill({ id: "endurance", name: "Endurance", characteristic: "toughness", rank: SKILL_RANKS.trained }),
  createSkill({ id: "discipline", name: "Discipline", characteristic: "willpower", rank: SKILL_RANKS.trained }),
  createSkill({ id: "willpower", name: "Willpower", characteristic: "willpower", rank: SKILL_RANKS.untrained }),
  createSkill({ id: "scouting", name: "Scouting", characteristic: "perception", rank: SKILL_RANKS.trained }),
  createSkill({ id: "engineering", name: "Engineering", characteristic: "intelligence", rank: SKILL_RANKS.untrained }),
  createSkill({ id: "medicine", name: "Medicine", characteristic: "intelligence", rank: SKILL_RANKS.untrained }),
  createSkill({ id: "marksmanship", name: "Marksmanship", characteristic: "agility", rank: SKILL_RANKS.trained }),
  createSkill({ id: "brawling", name: "Brawling", characteristic: "strength", rank: SKILL_RANKS.trained }),
  createSkill({ id: "initiative", name: "Initiative", characteristic: "agility", rank: SKILL_RANKS.trained }),
  createSkill({ id: "logistics", name: "Logistics", characteristic: "intelligence", rank: SKILL_RANKS.expert }),
  createSkill({ id: "morale", name: "Morale", characteristic: "willpower", rank: SKILL_RANKS.trained }),
]);
