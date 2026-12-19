# Labyrinth: Blood & Iron v0.89

One hidden journal page per floor. Walk over the red seal and read it from Pack or the shelter. Both brothers share discoveries across runs.

## New in v0.88
The Ant Queen and Goblin King occupy 2×2 tiles. Floor 4 is Gremlin Shanty Town. Floor 5 features Goblin City, the Mage Academy and the Gremlin Potion Factory. Floor 6 is the Goblin Stronghold.

## GitHub Pages update
1. Export a save from the shelter before installing the new home-screen app.
2. Extract this ZIP. Upload all six app files together to the same folder in your existing GitHub Pages repository that contains the old index.html. Replace the old index.html. The file names must remain unchanged.
3. Commit the update. Wait for GitHub Pages to publish (usually a few minutes).
4. Open the existing published game URL online. The shelter will say "Offline play ready" once its service worker has installed successfully.

Required files: index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png, apple-touch-icon.png.
README.md is optional. Do not upload the ZIP itself as the published game.

## iPad / iPhone
Open the published game in Safari, tap Share, then Add to Home Screen. On recent iPadOS/iOS versions, leave Open as Web App enabled. Launch from the new icon. Rotation Lock must be off if you want the display to rotate. Both orientations are supported; the app does not force rotation.

## Saves
The local save key is unchanged. Browser and installed Home Screen app storage may be separate, so export your JSON save from the old browser session and import it once in the installed app from the shelter. Keep a backup before clearing website data or uninstalling.

## Offline and releases
Visit the deployed HTTPS site online at least once so the app shell is cached. Then the game can be reopened offline. The latest online visit refreshes the cached game; no mid-expedition reload is forced. Future releases should update the service worker cache version alongside index.html when the shell changes.

## v0.87 — Gremlin thieves and board zoom

From v0.86, export a backup in the shelter and replace index.html and sw.js together. Open the same URL online and check for v0.87. Existing floor 5 expeditions can encounter thieves on resume.

- Pinch the playfield or tap Zoom below it to cycle through 1×, 1.5× and 2× on any floor. The camera follows your character. Zoom costs no turns and is saved. The explored map has its own controls.
- Floor 5 thieves take one consumable or spare piece of gear at close range. Equipped and starting gear, ore, gold, research and keys are protected. Only one thief can carry stolen loot at a time.
- Follow the gold outline. A fleeing thief pauses every third turn. Whoever kills it, the original item drops in a gold-bordered sack marked on Map. Check for a jaw trap before stepping onto the sack. If a stack is full the item waits on the floor.
- Thieves replace some ordinary gremlins in the initial squads and reinforcement waves. Up to five can be active. After a theft there is an eight-turn cooldown.

## v0.86 — Goblin formations

Replace index.html and sw.js together. Goblin formations are active on all Sunken City floors, including resumed expeditions. Tap ? for the illustrated guide.

## v0.85 — Sunken City

Export a backup, then replace index.html and sw.js together in your v0.84 repository. Open the game online and check for v0.85. All artwork is embedded.

- Tap ? for the illustrated guide. Scouts carry twin daggers. Guards carry spears and round shields. Mages have violet orbs. The Commander has a double axe, the Archmage a branching lightning staff and the King a golden mace.
- A cyan border identifies guards in a shield wall.
- New art covers shanties, waterways, bridges, market banners, locked gates, the beacon, trolls, gremlins, officers, silver and mythril. The weapon art shows existing roles and does not assign new attacks or drops.

## v0.84 — Oil and fire

Export your save, then replace index.html and sw.js together. Reopen the same URL online and check for v0.84.

- Dark oil slicks connect across adjacent tiles. A shattered lantern can ignite the spill.
- Bright flames and red borders show which tiles deal damage. Warning triangles stay visible over characters and loot on burning ground.
- The tent with a small campfire marks a resting place. See the icon legend for oil and burning ground.

## v0.83 — Crimson ferns and fractured stone

Back up your save and replace index.html and sw.js together. Reopen the same URL online and check the v0.83 tag.

- Creature names in new log entries and encounters omit individual IDs. The number by the health bar is the brood tier.
- Crimson ferns replace red grass in new and saved runs. Crawlers eat the fronds. The Alchemist can use them for cover, and the Armorer tramples them.
- Look for chips below a fine fracture for hidden rooms and caches. Paired fissures lead to a shortcut. The first mining strike marks the shortcut on the map.

## v0.82 — The Alchemist and the Gothic Mines

Back up your save, then replace index.html and sw.js together in your v0.81 repository. All sprites are embedded. Reopen the same URL online and check the v0.82 tag before you resume.

- The Alchemist raises the glowing lens in scan mode. The Merchant and Djinn have new sprites.
- Floors 1–3 use reinforced timber, violet cobwebs and crimson colony growth respectively.
- All seven regular Mines creatures and the Broodmother have new sprites. Nest artwork varies by species.
- New artwork covers gear, potions, runes, ammunition, treasure, ore, camps, hazards and field effects. Items share artwork by equipment type. Use the item details to compare stats.
- The pack and research counters use the new icons. The full-floor map keeps its compact navigation symbols.

## v0.81 — Gothic Mines

If upgrading from v0.80, back up your save and replace index.html and sw.js together. The artwork is embedded. Open the existing game online and check for v0.81. Resume or start a Mines run to see the new artwork on floors 1–3.

This first art pass covers terrain, lighting, stairs, minerals, grass, oil, lanterns, the Armorer, ants and spiders. The Armorer sprite depicts a fixed sword and shield. Use the pack to check actual equipment.

## v0.80 changes — The Goblin Legion

For an existing v0.79 installation, export a backup at the shelter and replace index.html and sw.js together. Reopen the same URL online, check for v0.80 and resume. The save key carries over.

- Blue standards grant +2 attack damage to other goblins within three tiles and in sight, excluding the King. Watch for a gold dot. Multiple banners do not stack.
- Paired guards can telegraph a bash against the player. The second red tile shows the landing spot. Move before impact or risk being shoved into a jaw trap, fire or venom. A successful block prevents displacement.
- Crossbowmen can shoot past guards at two to five tiles. Move off the red target before the bolt fires on their next action.
- Defeat the Commander, Archmage or King to break the blue line. Troops marked ! retreat for five turns, cancel pending attacks and stop contesting markets. A gremlin victory over the same leader also breaks morale.
- Specialists replace some regular soldiers. They still count as goblins for research and Goblin’s Bane.

## v0.79 changes — Sunken City smithing and formation playtest

From v0.78, export a save and update index.html and sw.js together. Resume in the same browser. Existing scans, equipment and queued weapons carry forward. The new requirements apply to future orders, including recipes that had lower requirements in previous versions.

### Crafting

- The Armorer recovers silver and mythril from city caches and mines white silver veins and turquoise mythril veins. Both minerals are banked on death or extraction. Gold is currency. Mine resources and permanent upgrades remain unchanged.
- Scan different Goblin Mages with the Alchemist on floors 5–6. The Archmage counts. Counts are cumulative, and crafting does not spend scans.
- The Armorer can place one order at the shelter for the next Armorer run. Existing strength and dexterity requirements still apply.

| Mage scans | Weapon | Crafting cost per weapon |
| --- | --- | --- |
| 3 | Silver watch spear or spark pistol | 16 silver |
| 12 | Mythril siege axe or pressure rifle | 12 mythril |
| 24 | Goblin’s Bane, one-handed mythril sword | 24 mythril |

### Sunken City tactics

- Paired blue guards take 30% less damage and a rear guard can thrust through the guard in front. Use stones to separate them.
- Scouts spend a turn disarming adjacent traps when free to do so. One extra soldier can reinforce each wave, subject to existing population limits.
- Gremlins need two consecutive uncontested turns to capture a blue flag. Their attacks, potions and traps retain their strength.

## v0.78 changes — Trapped bridges

For v0.77 installations, replace index.html and sw.js together. Export your save before updating. Resume your existing expedition in the same browser.

- About 60% of available bridge tiles on floors 4–6 start with armed jaw traps. Older saves receive traps once per city floor, leaving occupied tiles clear.
- Gremlins ignore these traps. Players and goblins can trigger them. The base hit costs 8 HP and restrains a player for two turns before protection from equipment or boons.
- Gremlins leave live traps as they march and when defeated. Look for red teeth even over gear and dropped keys. If the death tile is unavailable, a gremlin tries an adjacent tile.
- Throw a stone at an unoccupied trap to disarm it. A second stone resets it. Bridge traps stay on the board. New traps left by marching and fallen gremlins expire after 20 turns.
- Existing city combat, stair keys, commanders and the Goblin King remain in place.

## v0.77 changes — Reinforcements in the Sunken City

If you already installed v0.76, replace index.html and sw.js together. Export your save before updating. Use Resume expedition in the same browser. An existing Sunken City floor can resume fighting even if the previous version used up its reserves.

- From turn 5, every four turns each active leader can send up to two recruits from the post and two through the market tunnels. Tunnel squads appear beyond sight near the current or neighboring district. The armies fight over the same flags.
- Recruits have about 65% of normal health, direct damage and armor. They give reduced XP with diminishing rewards, carry no elite gear or keys, and cannot supply endless ammunition. Recruit traps expire.
- The reinforcement limits are 40 per faction on floor 4, 45 on floor 5, and 50 on floor 6. The existing opening battle may start above these limits.
- Defeat the Commander or Foreman on floor 4, or the Archmage or Potion Master on floor 5, to cut off that army. Survivors keep fighting. Key drops and the three elite gear rewards are unchanged. Older floors generated before the key system use their faction flags instead of missing leaders.
- The Goblin King and a non-elite Gremlin Captain lead floor 6. The King assembles his column outside the throne market. The Captain's death stops gremlin squads. Defeating the King ends all new waves and opens the beacon.
- Open Map to see each army's size and reinforcement status. The first three floors retain their original encounters.

## v0.76 changes — Mobile tap feedback

For an existing v0.75 installation, replace index.html and sw.js together. Export your save before updating. Use Resume expedition in the same browser to continue your current floor.

- Suppress the browser tap highlight on the dungeon, map and movement controls. Button press feedback, keyboard focus and combat warnings remain visible.
- If traders block the route to a key post, move a trader to a free tile in the same market when loading the floor. Keep the original carrier and floor layout.

## v0.75 changes — The stair keys

For an existing v0.74 installation, update index.html and sw.js together. Saves use the same key. Already generated floors in an earlier save retain their original stair routes. The changes apply when the game generates a new floor 4 or 5.

- The down stairs are three tiles from the landing. Step onto the stairs for clues, then open Map for command posts A and B.
- Floor 4 has a Goblin Commander and a Gremlin Foreman. Floor 5 has a Goblin Archmage and a Gremlin Potion Master.
- One of each pair is randomly chosen to carry that floor’s key. The choice is saved. A carrier killed by another creature or a hazard still drops the key. The map marks the drop with a gold K.
- Walk onto the key to collect it. It takes no pack space. The down stairs stay unlocked for that expedition. Up stairs and the direct-start shelter exit need no key.
- The two leaders and the central vault troll hold the three elite gear drops. The two other trolls remain territorial and regenerate.
- Goblin’s Bane works against both goblin leaders. Scanning the Archmage counts toward the mage recipe.

## v0.74 changes — Goblin’s Bane and the Goblin King

If you already installed v0.73, replace index.html and sw.js together. The save key is unchanged.

- Defeat the Broodmother once to permanently unlock Floor 4 for both brothers. Choose a Floor 4 button under Sunken City when starting an expedition. You enter at level 5 with 8 points for Skills. Green stairs on your starting floor return to the shelter. A run that began in the mines can still go back to floor 3.
- Older saves with a recorded victory or evidence of city exploration unlock the route automatically. If an older completed run lacks a victory record, use “Already defeated her in an older version?” when choosing an expedition and confirm your prior win.
- Scan three different Goblin Mages as the Alchemist across any number of runs on floors 5 and 6. Mage scans still count toward shared goblin research. Only identifiable mage scans carry over from older saves.
- Armorer → Crafting → Goblin’s Bane costs 30 iron, 6 copper and 6 quartz. One-handed sword, 10 base STR requirement, 24 damage and 8 penetration. Triple damage after armor against goblins, scouts, mages and their King. Equip from your next Armorer pack.
- The Goblin King seals the floor 6 beacon. Step off red hammer tiles before the next turn. Defeat him to receive 100 gold and open the beacon. The sword is optional.

## v0.73 changes — The Sunken City

Defeat the Broodmother and take the floor 3 gateway. The Rope Market, Floodgate Row and The Drowned Crown occupy floors 4–6. Use the beacon at the end of floor 6 to return to the shelter or backtrack using the stairs. Existing v0.72 expeditions can continue. For an existing v0.72 Pages installation, only index.html and sw.js changed among the six app files.

- Market flags show who holds each district. The factions fight without you and each floor has a limited pool of reinforcements.
- Goblin scouts whistle and retreat toward groups of guards. Watch for lightning warnings from mages on floors 5 and 6.
- Gremlins set traps, throw fire, acid and venom flasks, and trigger hazards when targets cluster together.
- Regenerating trolls defend their chambers against intruders from either side.
- Silver and gold weapons drop in the city. Each distinct Alchemist scan counts toward permanent Armorer recipes. Scouts, guards and mages share goblin research.

| Weapon | Goblin scans | Gremlin scans |
| --- | ---: | ---: |
| Silver watch spear | 3 | 0 |
| Silver spark pistol | 0 | 3 |
| Gold siege axe | 7 | 4 |
| Gold pressure rifle | 4 | 7 |

At the shelter, use Armorer crafting to spend minerals and prepare one weapon for your next Armorer run. You still need the required stats to wield it.

## v0.72 changes — two-way stair travel
- Every stair landing offers a choice. Use the amber ↓ stairs to descend and the green ↑ stairs to ascend. Movement alone never changes floors.
- After traveling, choose Stay on the new floor to explore, or use the return stairs immediately. Each trip needs its own confirmation. Closing the prompt keeps you on the current floor without spending a turn.
- Tap your character to reopen the prompt. Walking away and back or resuming a save on either staircase opens it again. The floor 1 shelter exit and the final gateway keep their existing rules.
- Updating from v0.71 requires only index.html and sw.js. The save key is unchanged.

## Earlier releases
The v0.72 stair rules replace the older landing behavior described below.

## v0.71 changes — Alchemist stair prompts
- Stepping onto the amber down stairs or resuming an expedition there opens the travel prompt. Tap your character to reopen it after choosing to stay. Waiting does not repeat the prompt. Arrival on a new floor still lets you move away without a reverse trip prompt.
- Tapping stairs occupied by your bonded companion lets you swap places, even in Scan mode. The companion bar still opens its commands. A small arrow remains visible with a character or companion on a staircase.
- If nearby danger interrupts automatic walking toward stairs, use the direction pad to take individual steps. Travel always requires confirmation.
- Progress uses the same save key as before. To continue a stuck run, load v0.71 from your existing game address and choose Resume expedition.

## v0.70 changes — stair re-entry and class-specific grass cover
- Location prompts now follow actual movement into stairs, the entrance, or an unused camp, rather than relying on a saved location latch. Closing the prompt, exploring, and returning always reopens the appropriate prompt. Staying on the tile does not repeatedly prompt, tapping the current tile reopens it, and traveling to another floor does not immediately prompt reverse travel.
- The Armorer tramples grass on movement, including both sprint tiles, and never receives its cover bonus. An older saved Armorer standing on grass flattens it upon resuming. The Alchemist preserves grass while walking and sprinting and retains concealment and the 50% grass dodge. Mobile creatures and companions retain their 50% dodge on intact grass.
- All other mechanics and the existing local save key are unchanged.

## v0.69 changes — stone throwing, automatic stairs, passable fixtures, grass cover
(The stair and grass rules below have been superseded by v0.70.)
- Throw stone replaces Interact on the main controls. Tap it, then choose a highlighted visible tile within five steps. Stones remain unlimited, activate mining fixtures and traps, and distract nearby creatures when they strike the floor. A direct hit on a hostile mobile creature provokes it for up to 16 turns, including normally passive elites and guardians; it prioritizes pursuing the thrower and attacks when in reach. Stones cause no direct damage, don't turn companions hostile, and cannot move stationary nests. The Broodmother remains in her arena. The keyboard shortcuts E and T also aim a stone.
- Stepping onto stairs asks whether to descend, ascend, extract, or inspect the gateway. Cancel freely, then tap the tile under your character to reopen. Arrival on the new floor does not force a reverse-travel prompt. Rest camps similarly prompt on entry and adjacent NPCs can be tapped to trade (Enter also opens a location prompt or nearby merchant).
- Lanterns, combustible deposits and support pillars are walkable, even in existing save files, and are activated by deliberately targeting them with a stone or applicable device. New lanterns are placed inside rooms. Walking, sprinting and auto-walking no longer treat intact fixtures as impassable. Armed traps, fire, pending blasts and collapsing supports remain dangerous.
- Both brothers and mobile creatures, including companions, have a separate 50% dodge against direct attacks when standing in intact green or red grass. The normal accuracy/evasion and armor calculations still apply. Splash effects, explosions, poison, fire and traps are unaffected. Walking leaves grass intact; sprinting tramples it. Alchemist concealment and species grazing continue to work. Grass cover is shown in the HUD.
- All existing potion, rune, companion, full-resource-recovery and iPad/PWA features retained. Save key unchanged.

Automated game-logic tests passed for dedicated stone aim, provocation and combat, neutral/elite/guardian and companion behavior, passage through fixtures, stair/camp/extraction entry prompts, cancellation/reopening and round-trip floor travel, grass cover in player/rival/companion combat, sprint trampling, generated-floor fixture placement and legacy hazard tile migration. Physical iPad layout and playtesting remain recommended.

## v0.68 changes — inventory, alchemy and rune stones
- Pack is split into Potions, Rune stones, Devices, Equipment and Resources. Only carried consumables are displayed; categories show quantities. The Use menu shares the three consumable categories. Equipment lists all weapons, shields, body armor, helmets, gloves, boots and rings, including equipped items, requirements and equip actions. Resources displays carried gold, sheltered gold, minerals, ammunition, specimens and active Djinn boons.
- Mossblood potion: heals 4 HP per turn for 8 turns, starting on the use turn. Amberhide potion: halves damage (rounded up) for 6 turns. Stillwater potion: cures poison and removes trap restraint; prevents new poison for 8 turns. Sparkroot potion: recovers 4 energy per turn for 8 turns. Existing healing tonics, antidotes and energy cells are unchanged. Timed effects don't stack with themselves; remaining durations are shown in the HUD and pack.
- Rune of passage: blink to a safe visible empty tile within 5 steps, bypass creatures and escape restraint. Rune of anchoring: target a tile within 4 steps, stun eligible enemies in the 3×3 area for one action and root for four turns (not nests, boss or companions). Rune of surveying: reveal connected terrain within 14 walking steps without revealing enemies or loot. Rune of breach: open a visible cracked shortcut within four steps. Targeted items highlight valid tiles; cancel without consumption.
- One of each new consumable is added to new floor loot, and the merchant offers a random potion and rune. New expeditions start with one Mossblood potion and one Rune of anchoring in addition to the existing loadout. Existing saved floors add the new loot once, on available unexplored reachable terrain, and update merchant stock without rerolling older purchases.
- All carried gold, iron, copper, quartz and collected research specimens survive either death or extraction. Scan knowledge remains permanent. The old gold recovery upgrade is now Expedition purse, increasing the amount withdrawn at departure (100/150/200/300 G); every remaining coin stays in the shelter. Level, temporary attributes, consumables, companions and unpreserved equipment reset, with the existing Gear preservation upgrade unchanged.
- v0.67 companion system and v0.66 tablet/PWA support retained. The save key is unchanged.

Automated game-logic checks passed for category navigation, complete owned equipment listings, potion effects/durations, targeted runes and invalid/canceled targeting, loot and merchant distribution, save migration, resource retention, no double banking, level reset and gear preservation. Actual iPad/browser layout and gameplay balance still require playtesting; a browser executable was unavailable for rendered UI validation.

## v0.67 changes — creature bonding
- Alchemist: scan a living creature, then tap it again and confirm Bond. Binding uses energy, is guaranteed, takes one turn, and is unlocked by persistent distinct scans. No weakening required.
- Bond one normal creature at a time. Crawler (1 scan, 10 energy), venom spider (1, 14), quillback (1, 16), venom spitter (2, 14), Ironback beetle (3, 20), worker ant (3 shared ant scans, 18), soldier ant (4 shared ant scans, 24). Intelligence can reduce energy costs. All ants share research.
- Bonded creatures gain 50% maximum HP and +2 attack damage. Their attack types, armor, and brood tier remain relevant. Venom creatures poison enemies; worker ants specialize in breaking nests.
- Green-bordered companions and the companion bar offer Assist, Follow, healing, and release. Re-tap any scanned hostile to order a focused attack. Move through a companion using the direction controls; tap the creature to manage it. Your own companion won't block your scans or ranged fire.
- Companions take damage, can die, and travel with you between floors. Heal with a tonic or at a safe camp. Companion kills count as player kills, including loot and XP. A bonded ant does not promote or hoard gear; wild ant promotion and the three original elite gear rewards per floor remain unchanged.
- A companion is expedition-only. Bonding unlocks survive death, but pets do not return across expeditions.
- v0.66 iPad and offline installation support is retained. Save key unchanged.

Automated checks exercised scan/bond, species gates, companion attacks, follow, focus, damage, healing, death, stair travel, save/reload, wild ant promotion, original elite loot tokens, and Armorer HUD. Physical iPad playtesting is still recommended.
