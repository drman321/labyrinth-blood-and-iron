# Labyrinth: Blood & Iron

**v1.15.4 · Nine playable floors** · [Play on GitHub Pages](https://drman321.github.io/labyrinth-blood-and-iron/)

Two brothers descend into the Labyrinth in search of their father. The Armorer mines ore and forges equipment. The Alchemist scans creatures, researches their weaknesses and bonds with allies. Both brothers benefit from the discoveries you bring back to the shelter.

## Updating the existing GitHub Pages site

1. Back up your progress with **Help, saves & settings → Export save** in the shelter.
2. Download index.html directly and replace the current index.html in the same GitHub Pages directory. Check the filename if your phone adds a number. README.md is optional and contains the development history.
3. Leave the existing `sw.js`, web manifest and app icons in place. This update contains only the game and development notes. It does not include the offline installation files for a new site.
4. Commit the changes. After GitHub Pages publishes, open the usual game link and check for **v1.15.4** in the shelter. If an older build appears, close the game tabs and reopen online before clearing any browser data.

Progress is stored in the browser. Opening a downloaded copy or switching browsers can show a different save. Use **Import save** to restore an exported backup.

## Development notes

### v1.15.4 — Weapon smithing

Safe camps spend carried ore. The following prices apply per step to either equipped weapon.

| Weapon | +1 | +2 | +3 |
|---|---|---|---|
| Iron | 12 iron | 24 iron | 48 iron |
| Steel | 12 iron + 1 copper | 24 iron + 2 copper | 48 iron + 4 copper |
| Silver | 4 silver | 8 silver | 16 silver |
| Mythril | 4 silver + 2 mythril | 8 silver + 4 mythril | 16 silver + 8 mythril |

Energy remains 8, 12 and 16 per step. Other camp jobs retain their prices.
The shelter Workshop uses stored ore. Silver orders cost 16 silver. The mythril axe and rifle each cost 12 silver and 6 mythril. Goblin’s Bane costs 24 silver and 12 mythril. Research requirements and existing orders carry over.

### v1.15.3 — Market defense

- Override every surviving gun in a market to capture it automatically. At least one gun must remain. The existing shared device is required to hack guns. The 12-scan direct flag capture remains available as a shortcut.
- Captured guns prioritize attackers near the player or a friendly turret. They share target information during a volley to reduce wasted shots. Direct-fire guns follow moving targets within range and line of sight. Mortars and launchers keep their marked impact zones.
- Securing a market cuts local reinforcements and shortens gun cooldowns by one turn. At 18 lifetime turret scans the Alchemist gets another turn off friendly cooldowns. The minimum interval is two turns.
- Friendly guns recover 2 durability every other turn if no hostile is within five steps. Ordinary melee enemies four or five steps away no longer prevent resting inside a secured market. Nearby attackers, ranged threats and dangerous terrain can still interrupt rest.
- Active expeditions retain their saves. Previously overridden markets are checked on the next city combat turn. No new purchases are required.

### v1.15.2 — Holding the market

These improvements come with existing bonding and override abilities. No new purchases or scans are required.

- Bonded goblins, scouts, mages and gremlins join fully healed at 2.5 times their base maximum HP, up from 1.5 times. They gain 3 armor and take half damage from hazards, including fire, flasks, explosives and troll smashes, rounded up. Direct strikes still use armor. Other companion species retain their previous stats.
- A turret’s first capture, individually or via a market flag, restores it to 90 durability. Barricades and uncaptured guns are unchanged. A troll strike now costs a reinforced turret 33 durability and splash from a player bomb costs 6. Adjacent attackers inflict 3 damage every third turn instead of 5. Fire and fumes do not directly damage structures.
- Market capture never refills an already reinforced gun. Existing friendly guns get the upgrade once when their floor loads. Surviving bonded troops in older saves retain roughly the same health percentage. Backup and installation instructions are above.

### v1.15.1 — Shared engineering and lifetime research

**Shared override device.** The Alchemist can disable guns at three turret scans. Six distinct turret scans unlock the blueprint. In the Sunken City shelter, spend 15 silver under Shared engineering to build the device once. Both brothers can then override a turret within three steps for 5 energy. With the device and 12 scans either brother can capture a flag for 8 energy. Personal storm coils remain linked to the Archmage.

**Scanner upgrades.** Scan eight goblins or gremlins in any combination, then build the silver scanner relay for 20 silver. In Scan mode tap an eligible regular Order 2 creature to scan it, then tap it again to bond. After reaching Floor 5, add twin mythril cores for 12 mythril to keep two companions. The relay is required. Elites and bosses remain ineligible.

**Optional long-term goals.** Scan 30 different Ironbacks to gain +1 defense or 30 different vault trolls to regenerate 1 HP every four turns. Each reward activates once for both brothers on all floors. Check the Mines laboratory or the Sunken City shelter, or see both counters in Pack → Resources. These species no longer grant spendable samples, damage estimates or ordinary research bonuses. Mine equipment projects previously tied to Ironback scans retain their mineral costs without the scan gate.

**Existing saves.** Lifetime scans and paid upgrades carry over. A previously purchased device still requires six lifetime scans but never another payment. Previously purchased twin cores include the relay. Players who only unlocked bonding through scans now need to build the relay. Retired species research ranks no longer apply. Old sample balances remain in the save and are excluded from spendable totals. Earlier release notes describe historical rules.

### v1.15 — Sunken City specialization

**Shelter.** The city chapter groups the main goals by brother, with one shared research reward. Existing projects, specimen spending and one-run forge orders are in Other projects and research. Completed purchases remain active. Old prices and scan requirements in earlier development notes are historical.

**Alchemist**

- Scan eight goblins or gremlins in any combination for Field bonding. Scan an eligible regular creature and tap it again in Scan mode to bond. Elite troops and bosses cannot be turned. A previously built silver relay still grants this ability. After reaching Floor 5, twin cores cost 12 mythril for a second companion.
- Tap a freestanding gun and choose Scan turret. Each distinct machine counts once per expedition. At 3 scans, inspect its firing range or disable it for ten turns. At 6, override a gun. At 12, capture a market by tapping its flag. Prior scans carry over. Scan results and gun panels show the next step.
- Disabling, overriding and capturing take one action within three steps and cost 3, 5 and 8 energy respectively.

**Armorer**

- Build the override device for 15 silver. Tap a gun or flag within three steps and spend 5 or 8 energy respectively. No Alchemist research required.
- Reach Floor 5 to build the permanent mythril arsenal for 18 silver and 8 mythril. Starting on Floor 5 each expedition, the Armorer receives a mythril siege axe and pressure rifle in the pack, 4 extra damage with mythril weapons and 3 extra armor. Equipment requirements still apply.

**Shared research.** Scan 30 different vault trolls across expeditions to restore 1 HP every four floor turns on either brother, capped at maximum health. There are three trolls on each of Floors 4 and 5, so a full survey of both floors can earn six scans per expedition.

**Battlefields**

- Floor 4 has wider command posts on newly generated maps. Commanders have dedicated guns that target intruders while the commander lives. Override individual guns or capture the local flag to turn them. Orange warnings precede each shot.
- Floor 5 adds two capturable lightning guns near the Archmage alongside his personal storm coils. Tap a coil to check its status. Defeating the Archmage shuts the coils down. The Potion Master can open fuel lines to ignite clusters of oil after a one-turn warning. Barrels and lanterns give the player ways to strike first.
- Vault trolls have 60% more maximum health. Entering a den or injuring a troll can start a pursuit outside its room. Enraged trolls can move twice, smash structures, trigger hazards and telegraph an area attack.
- Floor 6 has up to 30 guns and twelve elite defenders on new maps. Sentries face the lower gate until alerted. Some guards remain eligible for bonding. Newly promoted defenders do not add extra elite loot rolls.

**Compatibility.** Active maps receive a one-time defense update without regenerating their layout. Old command posts retain their original footprint. Back up the browser save before updating. This release keeps the v1.14.1 experience and loot rules.

### v1.14.1 — Market experience and equipment

- Floors 4 and 5 now reward regular kills with at least 90 XP, elites with at least 180 and commanders with at least 300. Each newly captured market grants 150 XP once.
- City recruits have their own XP schedule per floor. Kills 1–25 pay 80 each, 26–60 pay 50, 61–80 pay 20 and later kills pay zero. See Skills for progress. Level thresholds and mine rewards are unchanged.
- Each of the nine markets gets an extra weapon and defensive item where reachable space permits. Look near the landing for reinforced leather and a steel short sword for the Armorer or a steel pistol for the Alchemist. Normal equipment requirements apply.
- Credited kills of ordinary goblin and gremlin troops have an 18% equipment chance, with a guaranteed drop by the fifth qualifying kill since the last drop. Weapon and defensive drops alternate, up to 12 per floor. Elite rewards stay separate. Check for mines before collecting.
- Existing markets are stocked once on load. Prior kills and already captured markets do not award retroactive XP.
- In scripted Floor 4 reward tests both level 5 characters reached level 6 after 21 recruits and level 7 after another 34 regular goblins. Actual results depend on the enemies faced and objectives captured.

### v1.14 — The Siege of the Sunken City

The nine markets on each of Floors 4 and 5 are now objectives. Their flags power local guns. The stair key still comes from a faction leader. Taking markets is optional.

- Floor 4 pairs piercing ballistas with repeaters and mortars. Floor 5 adds chain lightning and incendiary launchers. The Archmage’s four personal coils remain separate and answer to him until he dies.
- Floor 6 has heavy ballistas facing the lower gate. Without gremlins they hold fire until overridden. Individual hacks work here. There are no market flags in the stronghold.
- Each market attempts four gun placements and roughly fifteen barricade tiles. Structures occupy real space. The generator rejects placements that would sever a walking route. Arrows into cover strike it. Tap a structure for more options. Blast bombs also damage structures near the impact.
- Blue guns target gremlins. Orange guns target goblins. Both factions at the flag suspend local fire. Gold guns target both armies. Turrets do not deliberately target either brother. Crossfire, burning ground and exploding mines can still kill you.
- Orange outlines warn of incoming fire one turn ahead. Mortars and flasks cover up to 3×3 tiles. Move out before taking another action. Gold outlines show friendly fire lanes. Shots cycle every three to five turns when targets are available.
- Tap a visible turret as the Alchemist and choose Scan turret. Each machine counts once per expedition. In Scan mode a cyan pip identifies unscanned machines. Scans persist through death. Inspecting costs no turn. Scanning, hacking, repairing and striking each take a turn.

| Turret scans | Permanent discovery |
| --- | --- |
| 3 | Read cooldowns and tap Show firing range for a one-turn preview |
| 6 | Disable a gun for ten turns, costing 3 energy |
| 12 | Override one gun for 5 energy and unlock the Workshop device |
| 20 | Tap a market flag to capture it for 8 energy |
| 30 | Friendly guns deal 25% more damage |

Overrides and disruption require line of sight within three steps. A captured flag turns gold on the map and transfers all surviving guns, cuts off local reinforcements and supplies one tonic and one bomb up to capacity. Existing soldiers can still enter. Enemies next to captured guns damage them every third turn. Control lasts for the expedition.

**Workshop.** Grenadier’s belt costs 10 silver and 150 gold for three more starting bombs. Blast plating costs 15 silver for 25% less explosive damage. Siege hammer costs 20 silver for double Armorer structural damage. Demolition charges cost 25 silver and unlock a 5×5 barricade breach for one bomb. Override device costs 30 silver and 3 mythril after 12 turret scans and lets the Armorer use researched overrides. Field repair kit costs 20 silver and 5 mythril to unlock adjacent repairs for 3 energy.

**Laboratory.** At 5 gremlin scans both brothers start with two additional incendiary flasks. At 10, blast bombs gain 50% raw damage against armored targets. At 15, Stone can detonate any visible proximity mine. Ten goblin scans grant 20% more weapon damage against faction troops standing next to an ally.

**Health.** The bar turns orange at 35% and red at 20%. The tonic slot highlights when stocked. Damage at or below 15% stops automatic travel and sprint. At 10% the border pulses unless reduced motion is requested. Healing stays manual.

**Save compatibility.** The update adds defenses to existing city maps when loaded, preserving the active character, equipment, research and visited floors. Back up the save before updating. This release keeps the existing test promos and includes no live advertising integration.

### v1.13.2 — Expedition selection

- **Enter the Labyrinth** shows the region and floor before you select a brother. Armorer and Alchemist start at the highest unlocked checkpoint.
- Defeating the Ant Queen unlocks Floor 4. Defeating the Goblin King unlocks Floor 7. Reaching an intermediate floor does not create another checkpoint.
- Choose **Floor 1** to pick either brother for a return to the Forgotten Mines. Back returns to the checkpoint menu. With Floor 7 unlocked, this menu offers Floor 7 and Floor 1 only.
- Verified all ten combinations of brother, checkpoint and starting route. This README refresh leaves the game code unchanged.

### v1.13.1 — Veteran equipment and research

- Added five Workshop projects after the Ant Queen. Tempered Steel, Reinforced Leather, Hardened Ammunition and Masterwork Equipment improve early gear. The Veteran Weapon Rack offers three steel weapons one step north of the Floor 4 entrance. Pack a weapon if you cannot equip it yet.
- Goblin scans reduce melee Strength requirements at 5 and 15 scans and protective gear Constitution requirements at 8 and 20. Gremlin scans reduce ranged Dexterity requirements at 5 and 15. Each track caps at a two-point reduction through mythril.
- Ten mage scans unlock Arcane Attunement. The Floor 5 silver focus ring uses Intelligence for the Alchemist and Artifice for the Armorer.
- Added cover at the Floor 4 landing, weakened recruits and extended mine arming to three turns. Scanning draws the target’s attention. Attacking can alert nearby allies.

### v1.13 — War in the Sunken City

- Crowded the shanty town with more troops, stalls and hazards. Both factions can trigger hazards. Defeat each commander to stop that faction’s reinforcements.
- Gremlins leave proximity mines. Amber means arming. Red mines trigger within one tile, including diagonals. Throw a stone from at least two tiles away and watch for nearby explosives.
- Added Blast Gaiters and Shield Hooks. Cave-ins now trigger hazards beneath them. Oil burns off water and leaves the pool behind.

### v1.12.1 — Combat notifications

- Fixed spider warnings that could hide duplicate equipment messages when a web targeted another creature.

### v1.12 — Equipment and mine economy

- Reduced early gold, ore, ammunition and healing supplies. Added bomb upgrades and moved the purchased weapon rack to the Floor 1 entrance.
- Added new gear notifications, equipment comparisons and a damage breakdown for the final ten turns.
- With a pistol and blade equipped, tap an enemy to shoot or move into it to strike. Hold an adjacent barrel to pull it. Tap a disarmed trap to cross or hold it to reset.
- Updated water, Alchemist facing and the Armorer’s offhand visuals.

### v1.11 — Shelter progression

- Organized permanent projects by floor and added tracked goals so players can see which materials and scans they still need.

## Playtest priorities

- Compare direct Floor 4 starts with runs that arrive from the mines. Record equipment, turns survived, scans and damage sources.
- Check whether both brothers can reach the first market before the armies overwhelm them.
- Note which upgrade you want after a defeat and whether it changes your next expedition.

For bug reports, include the version, device, brother, floor, action taken and what happened. A screenshot of the combat log or expedition summary helps.
