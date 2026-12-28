
Gameplay Loop & Core Rules (v1 Draft)


Macro Loop (3-Act Run)

• Act 1 (Tier 1): Start with 1 chosen starter class. Recruit party member #2 at the Act 1 midpoint (joins at Tier 1). Clear the Act 1 boss as a duo.
• Act 2 (Tier 2): Existing party members class up to Tier 2 at the start of Act 2. Recruit party member #3 at the Act 2 midpoint (joins at Tier 2). Clear the Act 2 boss as a trio.
• Act 3 (Tier 3): Existing party members class up to Tier 3 at the start of Act 3. Node 1 is an easy warm-up fight to test Tier 3 upgrades, followed by 1 tough gatekeeper fight on node 2 that unlocks party member #4 (joins at Tier 3) with most of Act 3 and the final boss still ahead.
• Midpoint Recruitment: Guaranteed row on the branching map so players never accidentally path around a party slot.
• Between-Fight Attrition & Rest Nodes: Hp damage carries over across nodes (units knocked to 0 recover after the fight instead of permadeath—exact recovery amount TBD). Rest nodes offer a baseline party heal, with a future slot for per-class campfire features.

Micro Loop (Combat & Turn Economy)

• Turn Structure (Playtest Lean): Player Phase (act with your squad in any order to chain synergies) then Enemy Phase.
• Turn Budget: 1 Move + 1 Action per unit per turn.
• Druid Form Shift: Once-per-turn free toggle between Base Form and Beast Form (no separate bonus-action slot required in v1).

Stats

• Hp: Health pool before a unit is knocked out for the skirmish.
• Attack: Primary damage scaling for standard/heavy physical weapons (scalingStat: "Attack").
• Defense: Reduces incoming damage where dmgType is "Physical" (including physical reflection like thornskin).
• Magic: Primary scaling for both magical attacks (dmgType: "Magic") and healing abilities.
• MagicRes: Reduces incoming damage where dmgType is "Magic".
• Finesse: Grants baseline crit rate for all classes (starting at 1.5x crit damage) and serves as primary weapon damage scaling (scalingStat: "Finesse") on bows and daggers.
• Speed (TBD in playtesting): Finalists are a free post-attack reposition step when faster than the target, ability cooldown reduction at thresholds, or 1 reaction charge during Enemy Phase, or fire emblem esque movement range increase/double hits.

Caster Resource (Per-Fight Regenerating Mana)

• Small Pool (4–6 max mana): Refills to full at the start of every skirmish (never carried over between map nodes).
• Cantrip Rhythm (channel weapon): Costs 0 mana (manaCost: 0), restores 1 mana on cast (manaGain: 1), and restores 1 extra mana on a crit (critManaBonus: 1), rewarding stray +Finesse pickups on casters.
• Spell Scaling: Bread-and-butter spells cost 1–2 mana; heavy Tier 2/Tier 3 bursts and heals cost 3–4 mana to discourage blind spam.

Future Data Conventions

• Weapons: scalingStat ("Attack", "Finesse", or "Magic").
• Abilities: Optional dmgType (kept even on hybrid support skills like thornskin), optional manaCost, manaGain, and critManaBonus, and a future data-driven effects array executed by a central combat runner.
• Forms & Promotions: Attached directly onto class objects (matching druid.form.beastForm) so App.jsx reads them without importing extra data files directly.

Scope Guard (Not in v1 Prototype)

• Build and balance Act 1 / Tier 1 on a single small test grid (5x5 or 6x6) before authoring Tier 2/Tier 3 class-ups or the branching map.
• Parking lot for later: 7 custom campfire features, bonus-action slot, save/load persistence, towns/story campaigns, terrain elevation, and animations/engine migration.