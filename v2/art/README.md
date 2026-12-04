# ReadTrail 2 art

Tiffany's watercolour illustrations, cut out on transparent backgrounds (WebP).

- `*.webp` here: icons from her first graphics sheet (home bubbles and spares).
- `bg-home.webp`: the painted campfire background on the home screen.
- `characters/`: the explorer (girl and boy) and Biscuit, cut from her character pictures.
  - Poses: front, side, back, read, wave, thumb (try again), think, point, cheer, walk, walkc (colourful backpack), yawn.
  - Biscuit: front, side, back, sit, talk, walk, eat, and `dog-icon` (his face, cut from `dog-sit`, for the Pet care button). Note: `dog-walk` and `dog-eat` show a floppy-eared dog that does not match the character sheet yet.

The app embeds the pictures it uses directly in `v2/index.html`, so it still works as one file. The explorer's skin tone and shirt, and Biscuit's fur, are recoloured in the browser to match each child's choices.

Cut-outs are matted against the white paper (no white fringe), the grass under each character fades out softly, and they are kept at full resolution.

## Second batch (Dec 2026): loaded as files, not embedded

These are used only by the new painted look (`index.html`); the classic look doesn't use them. They load from `art/` when a screen needs them.

- `badges/<badge id>.webp`: 69 of the 116 badges (skills and fun groups). The reading-stage badges stay drawn in code: their sheet came out in a different (embroidered) style with words in the pictures.
- `shop/<item id>.webp`: market shelf pictures. Also laid on the grass beside the painted explorer and Biscuit when put on. No picture yet for the dog's life jacket.
- `care/`: pet care buttons and need bars. `games/`: camp games and Little Games. `icons/`: top bar, help sign, mango, menu. `trail/stage-01..10`: Reading Trail landmarks and quiz rows.
- `biscuit/`: poses. Used: celebrate, hungry, sleep, fetch. Not used yet: bath, drink and shake show a different, floppy-eared dog (same for `characters/dog-eat` and `dog-walk`).

## Camp decor (Dec 4)

Gear is no longer drawn on the painted characters. The new look's Safari Market sells camp decorations instead, and children place them anywhere in the campfire painting on the "Decorate my camp" screen (scroll sideways, tap to add, drag to move, tap twice to take back). Positions are stored in the painting's own units in `S.camp`; decorations shrink further up the hills and keep clear of the campfire, the explorer and Biscuit. For now the decorations reuse Tiffany's pictures (trail stages, Little Games, the first sheet); her camp decor sheet will add more. `shop/k_beads.webp` came from her front-view gear sheet. The classic look keeps its gear shop.
