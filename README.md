# Nexlevr section rebuild: "Four practices. One studio."

Nexlevr AI-Native Full Stack internship, Beginner, Task 01: rebuild one section of nexlevr.app from scratch in Next.js and Tailwind with an AI assistant, responsive down to phone width.

This rebuilds the **"What we build"** services section of nexlevr.app:

- **Desktop (1024px and up):** four cards side by side. The open card is wide and white with a red gradient title, a tagline, a description, tags and two links. The others are slim columns with the practice name turned sideways. Hovering, clicking or tabbing to a column opens it.
- **Phone and tablet:** the same four practices as an accordion with a + that turns into a ×.
- Keyboard and screen reader friendly (`aria-expanded`, focus rings) and respects reduced motion.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS v4, `next/font` (Inter Tight, Instrument Serif, JetBrains Mono).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. To try it on your phone on the same Wi-Fi, run `npm run dev -- -H 0.0.0.0` and open `http://<your-computer's-local-IP>:3000`.

## Files

- `components/practices.ts`: the copy for the four practices
- `components/PracticesSection.tsx`: the section (desktop cards and mobile accordion)
- `app/globals.css`: colours and fonts
- `PROMPT_LOG.md`: prompts and fixes (Task 03)

Original design and copy belong to Nexlevr. This is a learning rebuild for the internship.
