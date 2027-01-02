# LeafNote design

How LeafNote should look and feel. [PRD.md](PRD.md) says what the app does; this file says how it presents it. The mockups were approved on 22 December 2026.

The mockups show the finished product. Reminders, photos, the calendar, and most entry types arrive in later milestones, so a screen should only show what already works.

## The idea

LeafNote is a clean, simple app that feels like a living room in the evening: lamplight, wood, and a lot of plants.

- **An app first.** Cards, tabs, and one main button per screen. It should not read like a magazine article or an advert.
- **Cozy through light and colour.** Warm neutrals, olive green, amber, and a soft lamp glow in the top corner of the main screens.
- **The user's plants are the decoration.** No stock photos, textures, tape, or ornaments.
- **A light touch of game menus.** Cards and square buttons have a thin solid lower edge, like tiles you can press.

We tried and rejected handwritten fonts, wooden shelves, vinyl records, photocopied zines, and glowing silhouettes. Avoid strong visual themes like these.

## Theme

There are two versions of the same design: light (day) and dark (night).

Settings offers three choices:

| Choice | Behaviour |
|---|---|
| Automatic (default) | Follows the phone's light or dark setting, and changes with it |
| Light | Always light |
| Dark | Always dark |

The choice is saved on the device and applied before the first screen appears, so the app never flashes the wrong theme. The splash screen is the exception: Android draws it before the app runs, so it follows the phone.

## Colours

| Role | Light | Dark | Used for |
|---|---|---|---|
| Background | `#F0E6D4` | `#1D211A` | Behind everything |
| Glow | `#FFD58C` to `#F6E2BD` to background | `#6B4A22` to `#353020` to background | Radial gradient from the top right corner |
| Card | `#FFFAF0` | `#2B3026` | Cards, lists, square buttons |
| Card edge | `#D9C9AB` | `#12150F` | 3 px solid lower edge |
| Line | `#E6D9C1` | `#40473A` | Dividers |
| Menu bar | `#FFFAF0` | `#252A20` | Bottom menu, button footer |
| Selected tab | `#E0D2B6` | `#434B3B` | Active journal filter |
| Icon tile | `#F0E6D4` | `#3A4133` | Behind entry icons |
| Text | `#2C2A1F` | `#F7EEDD` | Main text |
| Muted text | `#675F4C` | `#C2BDA9` | Dates, species, hints |
| Accent | `#3D5A3A` | `#F3B562` | Main button, checkboxes |
| On accent | `#FFFAF0` | `#2A1C08` | Text on the accent |
| Active menu item | `#35522F` | `#F3B562` | Bottom menu |
| Status label | `#8A3B12` on `#F8D9BF` | `#FFC59A` on `#543018` | "Sick", "In treatment" |

Each kind of entry keeps its colour everywhere:

| Kind | Light | Dark |
|---|---|---|
| Water | `#2B6C8A` | `#9CC9DD` |
| Growth and everyday care | `#4C6B2C` | `#B9CF8F` |
| Problems, leaf loss, observations | `#AB4A14` | `#F5A56B` |
| Treatment | `#7A4A86` | `#DCB8E0` |

Text needs a contrast of at least 4.5:1 against its background. The text pairs in the mockups range from 5.1:1 to 14.2:1. Colour is never the only signal: every coloured icon sits beside a text label.

Error text is `#A3261B` in light and `#FFB3A3` in dark. This is a first choice that no mockup shows.

## Type

| Font | Used for |
|---|---|
| Bree Serif | The LeafNote name on the home screen, and nothing else |
| Gabarito, semibold and bold | Screen titles, section headings, plant names, the main button |
| Figtree | Everything else, with italic for species names |

| Text | Size |
|---|---|
| LeafNote name | 40 |
| Screen title, plant name on its own screen | 30 |
| Section heading | 20 to 22 |
| Plant name on a card | 18 |
| Body and entry titles | 16 |
| Notes | 15 |
| Dates, species, hints | 14 |
| Bottom menu labels | 13 |

All three are Google Fonts. They must be bundled with the app, because LeafNote works offline. Text follows the phone's font size setting, so layouts must grow instead of cutting text off.

## Icon

A leaf whose veins look like lines of writing, on a rounded square. In light it is a pale leaf (`#FFE3A8`) on the green accent, in dark a green leaf (`#2F4A2C`) on the amber accent. It appears beside the name on the home screen. It is also the launcher icon and the splash screen. Android cuts the launcher icon into the phone's own shape and can tint it to match the wallpaper, so its background is always green, even in dark mode. The source is `assets/icon.svg`.

Other icons are simple outlines with rounded ends and a 2 px line. No emoji.

## Shapes and spacing

- Side margin: 18
- Corner radius: cards 18 to 20, photos inside cards 13, large photo 22, main button 17, square buttons 14
- Gap between cards: 12 to 14
- Anything tappable is at least 48 high and wide, including its invisible padding. Some controls in the mockups are drawn at 44, so extend their touch area.

## Screens

**Home.** Icon, name, and date, with Search and Add on the right. Then Today's care: each reminder has an icon, a time, and a checkbox. Then the plant cards, two per row on a phone, with photo, name, species, and last watering. The bottom menu has Plants, Calendar, Journal, and Settings.

Until a plant has a photo, its card shows a small plant outline on a plain tile. Cards say how long ago the last watering was, such as "3 days ago", and give the date after a month. An empty collection shows a short message and one large Add plant button.

**Plant.** Large photo, name, species, status label, and last watering. Then Timeline, Water, Health, and Growth, which filter the journal below. Each entry has an icon, title, date, note, and any photos. "Add entry" stays at the bottom.

A plant without a photo starts with its name instead. The last watering is a full sentence here: "Last watered on Dec 20th".

**Add entry.** The chosen type is one row with its icon and name, and starts as Watering. Tapping it opens the list of types in its place, one per line under Care, Changes, and Health, and choosing one closes it. The form stays calm however many types there are. Then the note. The Save button names what it saves, such as "Save: Watering".

**Settings.** Theme choice, language (Automatic, English, or Español), a reminder that the journal is stored only on this device, and the app version.

Tablets use the phone layout for now. A side-by-side layout may come later.

## Words

Plain and short. A little humour is welcome where nothing is at stake, such as "All done. Go put a record on." when today's care is finished. Errors, warnings, and anything about losing data stay serious and clear.

The app is in English and Spanish, and follows the phone unless Settings says otherwise. Spanish addresses the user as "tú". Dates are short, such as "Dec 20th" or "20 dic", and show the year only when it is not the current one.

State what was recorded, not what a plant needs. "Watered 7 days ago" is a fact; "Thirsty" is a guess.

## Still to decide

- Forms and error pages
