# 🌿 Crop Doctor

**AI crop diagnosis for smallholder farmers in Bihar.**
One photo gives the disease, the exact spray, the dose per bigha, and what it costs in rupees.

Built solo in 3 hours for **PromptWars × Quad Patna** (AgriTech Bihar, Hack2Skill × Google for Developers).

---

## The problem

A farmer in Bihar makes hundreds of decisions a season with incomplete information. The costliest
one is in the **growing** stage: he sees something wrong with his crop and has nobody to ask.
He guesses, buys the wrong spray, and loses both the money and often the crop.

Most crop apps stop at naming the disease. A name is useless — the farmer already knows something
is wrong. What he does not know is **what to buy, how much, and whether he can afford it.**

## The solution

Photograph the sick leaf. In about 30 seconds you get:

| Output | Example |
|---|---|
| Crop and disease | Tomato — Early blight |
| Severity and confidence | Moderate · High |
| Treatment | Mancozeb 75% WP |
| Dose | 2 g per litre of water |
| Quantity | ~400 g for one bigha |
| **Cost** | **₹180** |
| Cheaper option | Copper oxychloride — ₹110 (save ₹70) |
| When to spray | Early morning or evening, not midday |
| Repeat | After 10 days if spots are still spreading |
| Prevention | Avoid water collecting around the roots |
| Do this today | A numbered action list |

## Built for the constraints in the brief

**Basic smartphones** — no heavy graphics or large downloads. Large type and thumb-sized buttons
that stay readable in sunlight. Images are compressed in the browser to roughly 200 KB before
they are sent.

**Patchy internet** — a service worker caches the app shell so it opens with no signal. If the
network is down when a photo is taken, the photo is queued in `localStorage` and submitted
automatically on the browser's `online` event.

**English** — the interface defaults to English. A Hindi toggle is offered as a farmer-facing
extra; it also switches the AI's output language.

## Safety

- The model returns `is_plant: false` for anything that is not a crop, rather than inventing a disease.
- Every answer carries a confidence level. On `low`, the app tells the farmer to confirm with his
  nearest Krishi Vigyan Kendra instead of spraying on a guess.
- A disclaimer states that this is AI guidance, not a replacement for an agronomist.

## Tech

- **Next.js 16** (App Router) — UI and the serverless API route in one deployment
- **Tailwind CSS v4** — mobile-first, dark mode via a class strategy
- **Google Gemini** (`gemini-3.5-flash-lite`) — vision, with a `responseSchema` forcing structured
  JSON so the UI never parses free text
- **PWA** — `manifest.json` plus a custom service worker
- **Vercel** — hosting

No database, no accounts, no photo storage. The image is sent for the diagnosis and kept nowhere.

## Running it locally

```bash
git clone <this-repo>
cd crop-doctor
npm install
```

Create `.env.local`:

```
GEMINI_API_KEY=your_key_from_aistudio.google.com/apikey
```

```bash
npm run dev
```

Open http://localhost:3000

## What I would build next

- Voice input in Bhojpuri and Hindi for farmers who cannot type
- A local-language audio readout of the treatment plan
- Nearest agri-input shop and real stock prices
- A saved history of each field's past diagnoses

---

Built by **Riya**.
