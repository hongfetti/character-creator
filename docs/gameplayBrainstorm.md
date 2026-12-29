
Gameplay Loop & Core Rules (v1 Draft)

All numerical values below are starting playtest targets and meant to be tuned freely, not locked in.

Macro Loop (3-Act Run)

• Act 1 (Tier 1): Start with 1 chosen starter class. Recruit party member #2 at the Act 1 midpoint (joins at Tier 1). Clear the Act 1 boss as a duo.
• Act 2 (Tier 2): Existing party members class up to Tier 2 at the start of Act 2. Recruit party member #3 at the Act 2 midpoint (joins at Tier 2). Clear the Act 2 boss as a trio.
• Act 3 (Tier 3): Existing party members class up to Tier 3 at the start of Act 3. Node 1 is an easy warm-up fight to test Tier 3 upgrades, followed by 1 tough gatekeeper fight on node 2 that unlocks party member #4 (joins at Tier 3) with most of Act 3 and the final boss still ahead.
• Midpoint Recruitment: Guaranteed row on the branching map so players never accidentally path around a party slot.
• Between-Fight Attrition & Rest Nodes: Hp damage carries over across nodes (units knocked to 0 recover after the fight instead of permadeath—exact recovery amount TBD). Rest nodes offer a baseline party heal, with a future slot for per-class campfire features.

Micro Loop (Combat & Turn Economy)

• Turn Structure (Playtest Lean): Player Phase (act with your squad in any order to chain synergies) then Enemy Phase.
• Turn Budget: 1 Move + 1 Action per unit per turn.
• Act Movement Ramp: Base movement scaling across acts (1 / 2 / 3, with mounted units ahead of foot units).
• Board Size Scaling: Start at 5x5 in Act 1 and grow toward 7x7 or 8x8 as movement and encounter size increase.
• Druid Form Shift: Once-per-turn free toggle between Base Form and Beast Form (no separate bonus-action slot required in v1). Current Hp scales proportionally with max Hp on shift (clamped to at least 1).

Stats & Mitigation

• Hp: Health pool before a unit is knocked out for the skirmish.
• Strength / Attack: Primary damage scaling for standard/heavy physical weapons (originally noted as scalingStat: "Attack"; updated to Strength in current character sheets and ability scaling).
• Defense: Reduces incoming damage where dmgType is "Physical" (including physical reflection). Flat subtraction (raw - Defense) creates a steep jump between moderate and high armor (10 vs. 5 Defense) against low Act 1 rolls; a diminishing-returns curve (raw * (K / (K + Defense))) is an option if flat subtraction stays too swingy.
• Magic: Primary scaling for both magical attacks (dmgType: "Magic"), magic reflection (such as thornskin), and healing abilities.
• MagicRes: Reduces incoming damage where dmgType is "Magic".
• Finesse: Grants baseline crit rate for all classes (starting at 1.5x crit damage) and serves as primary weapon damage scaling (scalingStat: "Finesse") on bows and daggers.
• Speed (TBD in playtesting): Finalists are a free post-attack reposition step when faster than the target, ability cooldown reduction at thresholds, 1 reaction charge during Enemy Phase, Fire Emblem-style movement range increase / double hits, or a capped dodge chance (Speed or Finesse, capped around 25%–35%).

Caster Resource & UI Bars

• Small Pool (4–6 max mana): Refills to full at the start of every skirmish (never carried over between map nodes).
• Resource Bars: Thin horizontal mana segments directly below the HP bar (draining left to right alongside the HP bar).
• Cantrip Rhythm (channel weapon): Costs 0 mana (manaCost: 0), restores 1 mana on cast (manaGain: 1), and restores 1 extra mana on a crit (critManaBonus: 1), rewarding stray +Finesse pickups on casters.
• Cantrip Scaling: Prefer keeping stat scalingRatio (around 0.25) intact on 0-mana cantrips while trimming weaponRatio (around 0.65–0.75), creating clear Act 1 separation from mana spells without hurting late-game stat scaling.
• Spell Scaling: Bread-and-butter spells cost 1–2 mana; heavy Tier 2/Tier 3 bursts and heals cost 3–4 mana to discourage blind spam.

Class Feel, Debuffs, Cooldowns & Weapon Scaling

• Rogue Early-Game Frailty & Dodge Option: Starting at 5 Hp leaves Rogue open to turn-one crits from Training Dummy. Nudging Hp just above single-crit threshold (keeping it in two-hit range) preserves the glass-cannon feel without coin-flip deaths. A capped dodge stat (~25%–35%) or short defensive evade skill is another option if RNG misses don't feel frustrating.
• Dual Wield (offhandRatio): Starting playtest range of 0.5–0.75 (0.5 baseline) on melee (range: "1") attacks, with offhand swings unable to crit (canCrit: false).
• Ranged vs. Melee Kiting: Slow moveRange: 1 melee enemies on a 5x5 board let ranged kits corner-kite with zero return pressure; mixing in faster flankers (moveRange: 2) or ranged enemies in later stages checks kiting without nerfing ranged damage.
• Outgoing Damage Debuff Cap: Cap stacked outgoing damage reductions at 50% (allowing two distinct debuff sources to stack without gutting boss swings).
• Root / Slow Control (Ankle Shot): Keep duration: 2 and pair with a 2-turn cooldown so a single target can't be permanently locked down while still supporting kiting against multiple enemies.
• Secondary-Effect Weapon Scaling: Attacks that deal damage alongside strong secondary effects use a reduced weaponRatio (around 0.7–0.75) so pure attacks stay ahead on raw hit damage.

DoT Break-Even Curve & Stacking

• Duration Window (2–4 turns): Keep DoTs within 2–4 turns so waiting for full value doesn't drag.
• Break-Even Rule: For any N-turn DoT (2, 3, or 4), total damage after N - 1 ticks should land slightly below a normal 1.0x attack, and finish slightly above (~1.10x–1.12x) only after all N ticks complete:
	• 2-turn DoT (no upfront hit): 0 upfront + 0.55x per tick (0.55x after tick 1; 1.10x after tick 2).
	• 3-turn DoT: 0.40x upfront + 0.24x per tick (0.88x after tick 2; 1.12x after tick 3) — or 0 upfront + 0.37x per tick (0.74x after tick 2; 1.11x after tick 3).
	• 4-turn DoT: 0.40x upfront + 0.18x per tick (0.94x after tick 3; 1.12x after tick 4) — or 0 upfront + 0.28x per tick (0.84x after tick 3; 1.12x after tick 4).
• Class Kit Split (Lacerate & Poison Dart):
	• Move Lacerate (dotKind: "Bleed", Strength scaling) onto Lancer as a follow-up after dashing in with Charge.
	• Give Rogue Poison Dart (dotKind: "Poison", range: "2-3", weaponRatio: 0, ~80% total weapon damage across ticks) as a safe ranged opener while closing distance.
• Per-Caster Refresh vs. Upgrade Stacking: Scope DoTs by caster (sourceId) and dotKind so teammates never overwrite each other's DoTs and each character refreshes their own by default. Reserve multi-stacking of a character's own DoTs for upgrade paths (Deep Wounds for "Bleed", Deadly Toxins for "Poison").

Future Data Conventions

• Weapons & Scaling: scalingStat ("Strength" / "Attack", "Finesse", or "Magic").
• Class Features vs. Mechanical Props: Keep feature strictly as player-facing display text and drive actual combat behavior from explicit props on the class (such as offhandRatio, stackableDots, or a future passives object).
• Abilities: Optional dmgType (kept even on hybrid support skills like thornskin), optional manaCost, manaGain, critManaBonus, weaponRatio, canCrit, cooldown, dotKind, dotRatio, targetType, dashToTarget, and a future data-driven effects array executed by a central combat runner.
• Forms & Promotions: Attached directly onto class objects (matching druid.form.beastForm) so App.jsx reads them without importing extra data files directly.

Scope Guard (Not in v1 Prototype)

• Build and balance Act 1 / Tier 1 on a single small test grid (5x5 or 6x6) before authoring Tier 2/Tier 3 class-ups or the branching map.
• Parking lot for later: 7 custom campfire features, bonus-action slot, save/load persistence, towns/story campaigns, terrain elevation, and animations/engine migration.