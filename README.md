# Kersthelden 3D: how the code is organised

The game page (`index.html`) holds only the page layout, plus a small loader. All the code lives in separate files.
The loader joins them into two scripts, keeping the order listed in `index.html`:

1. **3d bundle** (`3d/*.js`), wrapped in `window.K3D=(function(){ ... })();`
2. **game bundle** (`game/*.js`), wrapped in `(function(){ ... })();`

Within one bundle every file shares the same variables, exactly as when everything was one page.
Files never load on their own. Don't declare a function twice: inside one bundle the last copy silently wins everywhere. That is how the old version piled up dead code, which has now been removed.

## Where to change what

| Want to change | File |
|---|---|
| Level layout: platforms, enemies, bells, checkpoints, signs, plush toys | `game/levels.js` |
| Any in-game text (signs, boss lines, messages) | `game/dialogue.js` |
| Intro / outro cutscenes | `game/cutscenes.js` |
| Hero movement, jumping, attacks, collisions, game flow | `game/core.js` |
| Omi and Vake boss fights | `game/bosses-omi-vake.js` |
| Level 2 special logic (train, trampoline, jar) / art | `game/level2-logic.js`, `game/level2-art.js` |
| Level 3, rooftop chase, Gremlin | `game/level3.js`, `game/gremlin-fight-tweaks.js` |
| Look of heroes, minions, backgrounds, HUD | `game/art-flat.js` (old pixel portraits: `game/art-pixel.js`) |
| Sound effects, music | `game/audio.js` |
| Mini-bosses (snowman jumps, turkey, wizard), boss contact damage, new enemies (hat goombas, fryers, spiders), falling icicles, crumbling and sinking platforms | `game/extras.js` (placement in `game/levels.js`) |
| Menus, pause | `game/menu.js` |
| Touch controls (tablet) | `game/touch.js` |
| 3D outdoor world (forest, rooftops) | `3d/1-world.js` |
| 3D rooms (Omi, Vake, Gremlin cave, kitchen, attic) | `3d/2-rooms.js` |
| 3D lighting, shadows, effects, render loop | `3d/3-engine.js` |
| How the game drives the 3D layer, debug jump links | `game/hook-3d.js` |
| Page style | `css/style.css` |

## Making a level longer

Edit the level's entry in `game/levels.js` (see the notes at the top of that file). Some 3D scenery is tied to x positions,
for example the level 2 kitchen (x < 1054) and the level 3 attic (x < 800), so check `3d/1-world.js` and `3d/2-rooms.js` too.
Debug link to jump to a spot: add `#dbg-<level>-<x>` to the page URL, for example `#dbg-2-1200`.

## Cutscenes and the 3D layer

Each shot in `game/cutscenes.js` can have `bg3d`, which picks a 3D world or room behind the flat characters, for example
`{room:1, camX:ARENA}` for Omi's living room or `{world:1, L:CUTG, camX:...}` for the snowy forest.
When 3D is off, the shot draws its old flat background instead. The heroic pose (intro shot 5) is deliberately flat.
Debug links: `#cut-intro-3` plays the intro from shot 3, and `#cut-outro-2-45` freezes outro shot 2 at 4.5 seconds.


## Round 4 (levels longer, new enemies and mini-bosses)
- All levels are now 600 units longer: `ARENA` is 2500 (was 1900) and `WORLD` 2756. The 3D rooms are built at x=2500 (`3d/3-engine.js`) and the level 2 corridor runs to x=2700.
- `L.minis` in `levels.js` holds the mini-bosses. `guard:true` solids are invisible walls that disappear when the mini-bosses are beaten.
- `L.hz` = falling icicles (baubles in level 2). `crumble` / `sink` solids = platforms that fall apart / sink while you stand on them.
- Omi and Vake: contact damage, and an invisible wall (`L.bwall`) stops anyone hiding behind them.
