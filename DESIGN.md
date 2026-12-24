# Design: Pasaj

Thesis: the portfolio is a place. A contemporary arcade in concrete, timber and coloured light; every project is an object in its own shop window. Refuses: cloth, HUD/neon accents, device mockups as the hero, neutral grotesks, antique arcade.

## Colour
ink `#0b0b0c` ground, bone `#f4efe6` text, mute `#aca69d` secondary. Solids come from the window lights, used only as whole regions: turuncu `#a83f0e`, kirmizi `#9c1f20`, mor `#6b2058`, mavi `#1f3f94`.

## Type
Anybody (display, wdth 118, wght 720; also the sign over the door) and Geologica (text).

## Form
Windows are rounded squares. Buttons are pills. Home sections open in a panel from the right; project text sits right of the object (below it on phones).

## World
- `Stage` lives in the layout, so the passage never reloads. `/` walks; `/isler/[slug]` moves the camera into that window.
- Light is baked in Blender (`.impeccable/site/`: sahne.py → pisir.py → paketle.cjs; objects via kucult.py) and mixed at runtime in `src/components/pasaj.ts`.
- Works without a model show their cover on the plinth.
- Sound is off until asked. No WebGL2 or no JS: the same sections as a plain page.
