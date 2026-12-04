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
- `shop/<item id>.webp`: market shelf pictures. Also placed on the painted explorer and Biscuit when worn (`gearOn` in index.html: hats on the head, scarf and collars at the neck, compass and binoculars on the chest, packs and the vest beside them). No pictures yet for the beaded necklace and the dog's life jacket.
- `care/`: pet care buttons and need bars. `games/`: camp games and Little Games. `icons/`: top bar, help sign, mango, menu. `trail/stage-01..10`: Reading Trail landmarks and quiz rows.
- `biscuit/`: poses. Used: celebrate, hungry, sleep, fetch. Not used yet: bath, drink and shake show a different, floppy-eared dog (same for `characters/dog-eat` and `dog-walk`).

## "As worn" gear (Dec 4)

- `wear/k_*.webp`: Tiffany's front-view explorer gear, placed on the painted reading explorer (`GWR` in index.html). The beaded necklace is squashed and its back half removed so it reads as worn; the headlamp's back strap is removed.
- `characters/boy-read-book.webp`, `girl-read-book.webp`: just the book, hands and front arm, drawn over vests and necklaces so they sit behind the book.
- Biscuit shows only the bandana and saddle pack until his "as worn" sheet arrives.
