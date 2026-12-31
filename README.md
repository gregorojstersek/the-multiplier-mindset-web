# The Multiplier Mindset

Book website for Gregor Ojstersek.

## Preview

Open `index.html` in your browser to preview the page. The site uses plain HTML, CSS, and JavaScript. No installation or build step is needed. Keep the `assets` folder next to `index.html`.

To deploy, serve this directory as a static site. Open Graph and X use `assets/social-preview.jpg` (1200 × 630). Keep the full book inside the center square for compact previews.

## Search and redirects

The public homepage is [multipliermindset.ai](https://multipliermindset.ai/). The canonical link, Open Graph URL, and structured data in `index.html` use this address. Keep the book metadata in sync with the cover, ISBN, publisher, and author. Publish `robots.txt` and `sitemap.xml` at the site root. The sitemap lists only the homepage because the chapter, author, and retailer dialogs have no separate pages.

Cloudflare handles two permanent redirects in the domain's **Rules → Redirect Rules** settings, in this order. Both preserve query strings.

1. On either the root or www host, send `/index`, `/index/`, and `/index.html` to `https://multipliermindset.ai/`.
2. Send all other HTTP or www requests on those hosts to `https://multipliermindset.ai` with the original path.

If the domain changes, update the absolute URLs in all three files and the redirect rules at the host.

## Editing

- `index.html` contains the book description, chapter overview, author bio, retailer links, and endorsements. Place additional reviews inside the existing `details` element to keep them behind “Show more”.
- `styles.css` sets the colors, typography, and responsive layouts.
- `main.js` manages the chapter, author, and store panels.

## Assets

- The cover, author photo, and Engineering Leadership logos come from Gregor’s book and brand materials.
- Portraits for the endorsements come from [Peter Bell at Gather.dev](https://www.gather.dev/), [John Crickett at Coding Challenges](https://codingchallenges.substack.com/about), [Petar Ivanov on DEV](https://dev.to/petarivanovv9), and [Raphaël Hoogvliets at DataTalks.Club](https://datatalks.club/people/raphaelhoogvliets.html).
- Links and the primary action use Engineering Leadership cobalt blue (#0B4BAF).
- The chapter overview uses the opening title, part headings, and chapter titles supplied by the author.
- Montserrat and Inter are bundled with their SIL Open Font Licenses.
- The Pinterest, Adobe, and Microsoft logos come from [SVG Logos via Iconify](https://github.com/iconify/icon-sets/blob/master/json/logos.json). The color Amazon logo comes from [VectorLogoZone](https://www.vectorlogo.zone/logos/amazon/index.html).
- The Amazon, Apple, O’Reilly, and Target marks come from Simple Icons v13, with colors and spacing adapted to the page. All marks belong to their respective owners.
- The buying options use the site icons from [Barnes & Noble](https://www.barnesandnoble.com/) and [eBooks.com](https://www.ebooks.com/) (via Google’s favicon service), along with the [Bookshop.org app icon](https://apps.apple.com/us/app/id6465290096).

## Portrait sources for the additional reviews

Gregor supplied the portraits of Yangshun Tay, Anton Antonov, Arpit Bhayani, Omar Halabieh, and Aniruddh Chaturvedi.

- [Anemari Fiser](https://leaddev.com/community/anemari-fiser)
- [Umang Vanjara](https://www.changesmith.me/slidesmith)
- [Saurabh Ahuja](https://platformengineering.com/meet-our-authors/?letter=A)
- [Daniel Moka](https://craftbettersoftware.com/about)
- [Raul Junco](https://systemdesignclassroom.substack.com/about)
- [Cate Huston](https://leaddev.com/community/cate-huston)
- [Dr. Milan Milanović](https://milan.milanovic.org/bio/)
- [Hemant Pandey](https://thehustlingengineer.com/)

## Editorial references

- https://newsletter.eng-leadership.com/p/big-news-the-multiplier-mindset-now
- https://www.oreilly.com/library/view/the-multiplier-mindset/0642572310509/
- https://www.oreilly.com/library/view/the-multiplier-mindset/0642572310509/colophon01.html
- https://books.apple.com/us/book/the-multiplier-mindset/id6821150519
- https://books.apple.com/us/audiobook/the-multiplier-mindset-how-to-move-from-senior/id6820151689
