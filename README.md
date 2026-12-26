# Mark Angel Guevarra, portfolio

The source for [markguevarraportfolio.me](https://www.markguevarraportfolio.me/).

The page opens with a small network that visitors can break. Cut a cable and the route is
recalculated by lowest total cost, the way OSPF does it. The model is about 40 lines in
[`src/lib-topology.js`](src/lib-topology.js) and is tested in [`test/`](test).

## Run it

```bash
npm install
npm run dev      # local site
npm test         # routing tests
npm run lint
npm run build    # writes dist/, with the page already rendered as HTML
```

## Where things are

| Path | What it holds |
|---|---|
| `src/data/site.js` | Experience, skills, events, labs and links |
| `src/data/certs.js` | Certificates and where to verify each one |
| `src/App.jsx` | Page sections and project write-ups |
| `src/components/Topology.jsx` | The network drawing and its controls |
| `src/index.css` | All styles, with the palette at the top |
| `public/img/` | Compressed images the page uses |
| `public/resume.pdf` | Resume linked from the site |
| `api/views.js` | View counter used on GitHub |

Built with React and Vite, hosted on Vercel. Typeface: Archivo.
