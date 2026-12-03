# How AI Really Works

> A field guide to the machine, written for people who use it every day and have never been told what it actually does.

Nine short chapters that separate the **model** from the **product** around it: what a token is, what a parameter is, how training differs from inference, why context is a budget, and where the whole thing breaks down. No math prerequisites, no hype, no hand-waving.

**Live site:** open `index.html`, or run a local server (below).

## The chapters

| # | Chapter | The claim it defends |
|---|---|---|
| 00 | **Overview** | The model is a prediction engine. |
| 01 | **Tokens** | Tokens are the units the model reads. |
| 02 | **Parameters** | Parameters are learned numerical settings. |
| 03 | **Training** | Training adjusts the model by measuring error. |
| 04 | **Inference** | Inference is the model running in real time. |
| 05 | **Hardware** | What the computation physically costs. |
| 06 | **Limits** | Where prediction stops being knowledge. |
| 07 | **Vision** | How images become tokens too. |
| 08 | **Agents** | What changes when a model can act. |

Each chapter is four sections: a plain-language explanation, the mechanism behind it, why it matters in practice, and a "what this does *not* mean" correction. There's a one-line summary, a five-step flow diagram (`DATA → TOKENS → MODEL → …`), a reading time, and links to the adjacent chapters.

## Three ways in

- **`index.html`** — the full guide, scrollable, with the two interactive demos inline.
- **`topic.html`** — a single-chapter reader (`topic.html?topic=tokens`), for linking someone straight to one idea.
- **`dictionary.html`** — the glossary: every term used in the guide, grouped by area, with the one-line definition and its expansion.

## The two demos

Both are real, not screenshots:

1. **Tokenizer** — type or paste text and watch it split into the pieces a model would actually see. Run `hello world, 3.14!` through it and the punctuation, spaces and numbers separate exactly as a tokenizer would split them, with a live count.
2. **Temperature** — drag the slider to sharpen or flatten the next-token distribution, and read what that does to the model's "voice": near-zero is repetitive and safe, high is inventive and unreliable.

The tokenizer is a simplified regex approximation (`app.js`), not a real BPE vocabulary — the guide says so, and it's the one place where the demo is deliberately simpler than the thing it explains.

## Run it locally

Static files, no build, no dependencies:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

Use a server rather than opening the file directly — `topic.html` reads the chapter id from the URL, and some browsers restrict that under `file://`.

## File map

| File | What it is |
|---|---|
| `index.html` | The guide: hero, chapter index, tokenizer and temperature demos |
| `topic.html` | Single-chapter reader |
| `dictionary.html` | Glossary page |
| `topics.js` | All nine chapters as data — title, summary, flow, related links, sections |
| `dictionary.js` | Glossary entries as `[area, term, abbreviation, definition]` tuples |
| `app.js` | Tokenizer, temperature slider, theme toggle, glossary rendering |
| `styles.css` | The whole design system — type scale, colour tokens, layout |

## Editing the content

Chapters are data, not markup. To add or rewrite one, edit `topics.js`:

```js
const topics = {
  tokens: {
    number: '01',
    title: 'Tokens are the units the model reads.',
    time: '08',                       // reading time in minutes
    summary: 'One sentence that carries the chapter.',
    flow: ['TEXT', 'TOKENIZER', 'TOKEN IDS', 'EMBEDDINGS', 'MODEL'],
    related: ['overview', 'inference', 'parameters'],
    sections: [
      ['Section heading', 'Section body.'],
    ],
  },
};
```

Add the key to `docs`-order navigation and the new chapter appears in the index, the reader and the related-links graph. Glossary terms go in `dictionary.js` in the same tuple shape.

## Notes

- Light and dark themes, remembered in `localStorage`.
- No tracking, no analytics, no external API calls — the page makes no network requests beyond its own files and the Google Fonts stylesheet.
- It's an explainer, not a textbook: the simplifications are named where they occur rather than hidden.
