type characterClass = "Warrior" | "Rogue" | "Mage" | "Cleric";

type abilityScores = {
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
};

type inventoryItem = [string, number];
type skill = [string, number];

const MAX_LEVEL: number = 20;
let globalExperienceMultiplier: number = 1.0;

const defaultAbilities: abilityScores = {
  strength: 10,
  dexterity: 10,
  constitution: 10,
  intelligence: 10,
  wisdom: 10,
  charisma: 10
};

const startingInventory: inventoryItem[] = [
  ["Healing Potion", 3],
  ["Torch", 2],
  ["Gold Coin", 50]
];

const startingSkills: skill[] = [
  ["Athletics", 1],
  ["Perception", 1]
];

function abilityModifier(score: number): number {
  return Math.floor((score - 10) / 2);
}

function xpToNextLevel(level: number): number {
  if (level < 1) return 0;
  return Math.floor(1000 * Math.pow(1.2, level - 1));
}

function addItemToInventory(inventory: inventoryItem[], item: inventoryItem): inventoryItem[] {
  const [name, qty] = item;
  const index = inventory.findIndex(([n]) => n === name);
  if (index >= 0) {
    const updated = inventory.slice();
    const [n, existingQty] = updated[index];
    updated[index] = [n, existingQty + qty];
    return updated;
  }
  return [...inventory, item];
}

function findSkill(skills: skill[], skillName: string): number {
  return skills.findIndex(([name]) => name.toLowerCase() === skillName.toLowerCase());
}

class character {
  name: string;
  level: number;
  charClass: characterClass;
  abilities: abilityScores;
  experience: number;
  inventory: inventoryItem[];
  skills: skill[];

  constructor(
    name: string,
    charClass: characterClass,
    abilities: abilityScores = { ...defaultAbilities },
    inventory: inventoryItem[] = [],
    skills: skill[] = []
  ) {
    this.name = name;
    this.level = 1;
    this.charClass = charClass;
    this.abilities = { ...abilities };
    this.experience = 0;
    this.inventory = [...inventory];
    this.skills = [...skills];
  }

  getHitDie(): number {
    if (this.charClass === "Warrior") return 10;
    if (this.charClass === "Rogue") return 8;
    if (this.charClass === "Mage") return 6;
    if (this.charClass === "Cleric") return 8;
    return 6;
  }

  gainExperience(amount: number): void {
    if (amount <= 0) return;
    this.experience += Math.floor(amount * globalExperienceMultiplier);
    this.checkLevelUp();
  }

  private checkLevelUp(): void {
    while (this.level < MAX_LEVEL && this.experience >= xpToNextLevel(this.level)) {
      this.level += 1;
      if (this.level % 4 === 0) {
        for (const key in this.abilities) {
          const k = key as keyof abilityScores;
          this.abilities[k] += 1;
        }
      }
    }
  }

  addItem(item: inventoryItem): void {
    this.inventory = addItemToInventory(this.inventory, item);
  }

  getAbilityModifier(ability: keyof abilityScores): number {
    return abilityModifier(this.abilities[ability]);
  }

  addSkill(skill: skill): void {
    const index = findSkill(this.skills, skill[0]);
    if (index >= 0) {
      const updated = this.skills.slice();
      const [name, rank] = updated[index];
      updated[index] = [name, rank + skill[1]];
      this.skills = updated;
    } else {
      this.skills = [...this.skills, skill];
    }
  }

  summary(): string {
    return `${this.name} (${this.charClass}) - Level ${this.level}
HP Die: d${this.getHitDie()}
STR mod: ${this.getAbilityModifier("strength")}`;
  }
}

const arin = new character(
  "Arin Swiftblade",
  "Rogue",
  {
    strength: 12,
    dexterity: 16,
    constitution: 12,
    intelligence: 13,
    wisdom: 10,
    charisma: 11
  },
  startingInventory,
  startingSkills
);

const newItem: inventoryItem = ["Rope", 1];
arin.addItem(newItem);

const stealthSkill: skill = ["Stealth", 2];
arin.addSkill(stealthSkill);

arin.gainExperience(1500);

console.log(arin.summary());
console.log("Abilities:", arin.abilities);
console.log("Inventory:", arin.inventory);
console.log("Skills:", arin.skills);


export {
  character,
  characterClass,
  abilityScores,
  inventoryItem,
  skill,
  xpToNextLevel,
  abilityModifier
};
