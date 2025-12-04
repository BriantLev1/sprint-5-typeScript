"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Character = void 0;
exports.xpToNextLevel = xpToNextLevel;
exports.abilityModifier = abilityModifier;
var MAX_LEVEL = 20;
var globalExperienceMultiplier = 1.0;
var defaultAbilities = {
    strength: 10,
    dexterity: 10,
    constitution: 10,
    intelligence: 10,
    wisdom: 10,
    charisma: 10
};
var startingInventory = [
    ["Healing Potion", 3],
    ["Torch", 2],
    ["Gold Coin", 50]
];
var startingSkills = [
    ["Athletics", 1],
    ["Perception", 1]
];
function abilityModifier(score) {
    return Math.floor((score - 10) / 2);
}
function xpToNextLevel(level) {
    if (level < 1)
        return 0;
    return Math.floor(1000 * Math.pow(1.2, level - 1));
}
function addItemToInventory(inventory, item) {
    var name = item[0], qty = item[1];
    var index = inventory.findIndex(function (_a) {
        var n = _a[0];
        return n === name;
    });
    if (index >= 0) {
        var updated = inventory.slice();
        var _a = updated[index], n = _a[0], existingQty = _a[1];
        updated[index] = [n, existingQty + qty];
        return updated;
    }
    return __spreadArray(__spreadArray([], inventory, true), [item], false);
}
function findSkill(skills, skillName) {
    return skills.findIndex(function (_a) {
        var name = _a[0];
        return name.toLowerCase() === skillName.toLowerCase();
    });
}
var Character = /** @class */ (function () {
    function Character(name, charClass, abilities, inventory, skills) {
        if (abilities === void 0) { abilities = __assign({}, defaultAbilities); }
        if (inventory === void 0) { inventory = []; }
        if (skills === void 0) { skills = []; }
        this.name = name;
        this.level = 1;
        this.charClass = charClass;
        this.abilities = __assign({}, abilities);
        this.experience = 0;
        this.inventory = __spreadArray([], inventory, true);
        this.skills = __spreadArray([], skills, true);
    }
    Character.prototype.getHitDie = function () {
        if (this.charClass === "Warrior")
            return 10;
        if (this.charClass === "Rogue")
            return 8;
        if (this.charClass === "Mage")
            return 6;
        if (this.charClass === "Cleric")
            return 8;
        return 6;
    };
    Character.prototype.gainExperience = function (amount) {
        if (amount <= 0)
            return;
        this.experience += Math.floor(amount * globalExperienceMultiplier);
        this.checkLevelUp();
    };
    Character.prototype.checkLevelUp = function () {
        while (this.level < MAX_LEVEL && this.experience >= xpToNextLevel(this.level)) {
            this.level += 1;
            if (this.level % 4 === 0) {
                for (var key in this.abilities) {
                    var k = key;
                    this.abilities[k] += 1;
                }
            }
        }
    };
    Character.prototype.addItem = function (item) {
        this.inventory = addItemToInventory(this.inventory, item);
    };
    Character.prototype.getAbilityModifier = function (ability) {
        return abilityModifier(this.abilities[ability]);
    };
    Character.prototype.addSkill = function (skill) {
        var index = findSkill(this.skills, skill[0]);
        if (index >= 0) {
            var updated = this.skills.slice();
            var _a = updated[index], name_1 = _a[0], rank = _a[1];
            updated[index] = [name_1, rank + skill[1]];
            this.skills = updated;
        }
        else {
            this.skills = __spreadArray(__spreadArray([], this.skills, true), [skill], false);
        }
    };
    Character.prototype.summary = function () {
        return "".concat(this.name, " (").concat(this.charClass, ") - Level ").concat(this.level, "\nHP Die: d").concat(this.getHitDie(), "\nSTR mod: ").concat(this.getAbilityModifier("strength"));
    };
    return Character;
}());
exports.Character = Character;
var arin = new Character("Arin Swiftblade", "Rogue", {
    strength: 12,
    dexterity: 16,
    constitution: 12,
    intelligence: 13,
    wisdom: 10,
    charisma: 11
}, startingInventory, startingSkills);
var newItem = ["Rope", 1];
arin.addItem(newItem);
var stealthSkill = ["Stealth", 2];
arin.addSkill(stealthSkill);
arin.gainExperience(1500);
console.log(arin.summary());
console.log("Abilities:", arin.abilities);
console.log("Inventory:", arin.inventory);
console.log("Skills:", arin.skills);
