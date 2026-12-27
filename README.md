# You've reached Mark.

My portfolio, at [markguevarraportfolio.me](https://www.markguevarraportfolio.me). The home page is a phone menu, and each key is one colour pair of a real Ethernet cable.

| Key | Page | What it is |
|---|---|---|
| 1, blue | [Professional](https://www.markguevarraportfolio.me/professional) | Experience, projects, certificates and a patch panel with one port for each of my 61 lab files |
| 2, green | [Console](https://www.markguevarraportfolio.me/console) | A router command line. Short forms such as `sh ip int br` work, and `ping` measures real requests to my live projects |
| 3, orange | [Night shift](https://www.markguevarraportfolio.me/office) | A pixel office to walk around. Bring five links back up and the sun rises |
| 0, brown | Contact | Email, LinkedIn or a form |

## How it is built

- Vite with four separate pages, so each one loads only what it needs.
- React for the Professional page, written to HTML at build time so it reads without JavaScript.
- Plain JavaScript and canvas for the cable, the console and the office. There are no game or graphics libraries and no image files for the sprites; they are drawn in `src/office/art.js` and `src/office/people.js`.
- Lab names and scores in `src/data/labs.js` come from the results index in [Packet-Tracer-Labs](https://github.com/MarkAngelGuevarra/Packet-Tracer-Labs), including the ones below full marks.
- Works with a keyboard, on phones and with reduced motion turned on. Security headers are in `vercel.json`.

I directed the design and content. The code was written with an AI assistant.

## Run it

```bash
npm install
npm run dev
npm test
npm run build
```
