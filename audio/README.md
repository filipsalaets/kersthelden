# Audio

## sfx/ - sound effects (mp3)
The game plays `audio/sfx/<name>.mp3`. If a file is missing, it falls back to a sound made in code (`game/audio.js`).
Footsteps have three variants (`snow_0..2`, `wood_0..2`, `ice_0..2`). Hero-specific hits: `hitdad`, `hitrobin`, `hitconner`.
`wizard` and `snowman` are seamless loops that play while that enemy is active.

## music/ - background music
One mp3 per part: `l1`, `l2`, `l3` (levels), `omi`, `vake`, `boss` (Gremlin) fights, `ending` (the outro).
`loops.json` says where each track repeats (`s` = loop start, `e` = loop end, `xf` = crossfade, all in seconds).
The game plays the track once, then keeps crossfading from `e` back to `s`. If a track is missing, the music-box carol plays instead.
Tracks were levelled to about -26 LUFS so they sit below the effects. Change `MUSIC_VOL` in `game/audio.js` to make the music louder or quieter.

## Swapping in other sounds
Drop a new mp3 in with the same name. Keep sound effects short, and music at about 112 kbps.
A new music track needs new loop points in `loops.json` (or no entry: it then loops the whole track with a short crossfade).

## Credits
Sound effects and music were collected by hand for this family game, plus a few sounds generated for it (`boom`, `sparkle`, `coin`, `candy`-type chimes and other fallbacks in `game/audio.js`).

| Source | Licence | What |
|---|---|---|
| [Pixabay](https://pixabay.com/sound-effects/) (files named `<author>-<title>-<id>.mp3`, e.g. universfield, floraphonic, djartmusic, beetpro, alexzavesa, applehillstudios, audiovisuaiseu, astralsynthesizer, emand_edroff, wakanatsukiko, soumages, stu9, alex-morgan, tunetank, musicinmedia, and "freesound_community" uploads) | Pixabay Content Licence (free to use, no credit needed) | Most effects (hits, laughs, snore, bells, door, gun, glass, footsteps) and some music |
| [Kenney](https://kenney.nl) impact, interface, digital and RPG audio packs | CC0 (public domain) | `cookie_0..2` and similar small effects |

Credit as a courtesy (not required by the licence): thanks to the Pixabay creators above and to Kenney.

### Still to verify by the owner
These files were picked by hand and their source is not recorded in the project. Before the page goes public, write the source and licence in the "Source / licence" column of the sound sheet, and add a line here if the licence asks for credit (CC-BY):
`Appear`, `Blip`, `Checkpoint`, `Enemy defeat`, `Glass break`, `Grunt`, `Jump1`, `Power up`, `Running ice`, `Select`, `Snow running`, `Turkey gobble`, `Vake ouch`, `whoosh`, `woohoo`, and the music tracks `Level 1/2/3`, `Omi fight`, `Vake`, `Gremlin boss`, `Intro`, `Menu`, `Ending music`.

## Added later
- `runsnow.mp3` / `runice.mp3`: short seamless loops of a running recording, played while a hero walks on snow / ice.
- `music/menu.mp3`: title-screen music (loop points in `music/loops.json`).
- `tv` is silent on purpose (see `SILENT` in `game/audio.js`).
