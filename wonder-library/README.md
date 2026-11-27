# ✦ The Wonder Library

*Every book is a door.*

A personal showcase of my favourite books. Not a catalogue of every book, just the twenty worlds that mean the most to me, from Hogwarts and Narnia to Middle-earth, Olympus, Panem and the bottom of Captain Nemo's ocean.

**Web Designing Mid-Term Project** · B.Tech, Manav Rachna University · Satvik Devgan

## Features

- **Stardust title** – thousands of particles fly in to form the title. Move the cursor to scatter them, click to make them explode and reform.
- **3D bookshelf** – every book is a 3D object with a cover, page edges and a glow that tilts toward your cursor.
- **Portals** – clicking a book opens a full-screen portal that expands from where you clicked. Every world has its own atmosphere: snow for Narnia and Tolstoy, embers for Panem and Smaug, bubbles for Verne, lightning storms for the Heroes of Olympus, falling leaves for Lothlórien, golden sparkles for Hogwarts.
- **Series explorer** – browse every book in a series and hold any one of them.
- **Mood meters** – wonder, darkness, adventure and heart for every world.
- **Constellation of Stories** – an interactive star map where lines connect worlds that share themes.
- **Timeline** – four centuries of stories (1595 to 2015), drag to explore.
- **"Which world would claim you?"** – a five-question quiz that opens a door for you.
- **Lantern mode** – turn the lights out and explore by candlelight.
- **Favourites** – heart any book; saved in your browser.
- **Filters & search** across titles, authors, themes and individual books.
- **Sound** – optional chimes generated live with the Web Audio API.
- **Secret spells** – type `lumos`, `nox`, `accio` or `alohomora` anywhere on the page.
- Fully responsive, keyboard accessible (arrow keys and Esc inside portals) and respects reduced-motion settings.

## Built with

HTML5, CSS3 (3D transforms, clip-path, keyframe animations, grid, flexbox, media queries) and vanilla JavaScript (Canvas 2D particle systems, Intersection Observer, Web Audio API, localStorage). No frameworks.

## Project structure

```
wonder-library/
├── index.html
├── css/style.css
└── js/
    ├── data.js      ← all books, quiz questions (edit this to add books)
    ├── effects.js   ← canvas effects: stardust, sparkle trail, portal weather
    └── app.js       ← shelf, portals, constellation, timeline, quiz
```

## Credits

Book covers are loaded from the [Open Library Covers API](https://openlibrary.org/dev/docs/api/covers). All book titles and cover art belong to their respective authors and publishers.
