# Secret Agents — team portfolio

The team site for Aswin Udhaya Sivam and Safroon Nisha M, Computer Science and Engineering students at Madras Institute of Technology, Anna University.

Live: **https://aswinudhayasivam-create.github.io/secret-agents/**

This is a separate repository from Aswin's personal site (`aswinudhayasivam-create.github.io`). Nothing here touches that one.

## Files

| File | What it does |
| --- | --- |
| `index.html` | All the words and links, in page order: hero, team, study, together, work, record, skills, contact |
| `style.css` | The indigo design. The colour, type and spacing tokens are in `:root` at the top |
| `app.js` | Fade-in on scroll and the current section in the header. The page is complete without it |
| `mark.svg` | The favicon: two overlapping rings |

There is nothing to install and nothing to build. Pushing to `main` updates the live site in a minute or two.

## Adding a third member

The team row is a grid that lays itself out, so a third person needs no CSS change:

1. In `index.html`, find the `<!-- A third member goes here -->` comment inside `<section id="team">`.
2. Copy one `<article class="member">…</article>` block and paste it above the comment.
3. Change the role line, the name, the paragraph, the three `<dl class="facts">` rows and the links.
4. Add their project list as a third `<div class="column">` inside `<section id="work">`, and their record as a third column inside `<section id="record">`.
5. Add their name to the `.hero-names` list at the top.

Two members fill a row of two, three fill a row of three. On a phone each card is full width.

## Restyling

Everything that decides the look is a custom property at the top of `style.css`:

- `--indigo-deep`, `--indigo`, `--indigo-bright`, `--indigo-soft` — the palette
- `--display`, `--body`, `--mono` — the three typefaces (loaded from Google Fonts in `index.html`)
- `--wrap`, `--measure`, `--radius` — page width, reading width, corner radius

Change those and the whole page follows. A different template means editing this file, not the HTML.

## Where the facts come from

Every project, prize and certificate on the page was checked against a source before it went in:

- Aswin's side: his live portfolio (https://aswinudhayasivam-create.github.io/ and its repository), his GitHub repositories, and his own record of what he filed.
- Safroon's side: her portfolio (https://safroon-nisha-webpage.netlify.app/), her GitHub repositories, and the team roster on the PathGuard repository.
- Shared work: the Defy'27 entry filed in December 2026, and the Finance Next registration.

No phone numbers and no addresses are on the page.
