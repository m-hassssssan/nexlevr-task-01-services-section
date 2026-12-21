# Prompt log (Task 03)

Prompts given to the AI assistant while building Task 01, what it got wrong, and how it was fixed.

| # | Prompt | What went wrong | Fix |
|---|--------|-----------------|-----|
| 1 | "Set up a Next.js + Tailwind project for rebuilding one section of nexlevr.app." | The current create-next-app ships a new Next.js with changed conventions, so older patterns from memory could break. | Read the docs bundled in `node_modules/next/dist/docs` before writing code, kept the App Router and `"use client"` patterns they describe. |
| 2 | "Rebuild the 'Four practices. One studio.' section: one wide open card, three slim columns with sideways titles." | The first preview was a static page whose script and font paths pointed at the site root, and the host refused folders starting with an underscore. | Exported with `output: "export"`, renamed `_next` to `assets` and made every path relative. |
| 3 | "Make it work down to phone width." | | |
| 4 | "Add a bit more animation, something cool, catchy and classy." | First animation pass hid the section until it scrolled into view, so if JavaScript failed to load the whole section would stay invisible. | Only hide it once the component has mounted (`armed` class), and turn all motion off under `prefers-reduced-motion`. |
| 5 | | | |

(Fill in rows 2 to 5 as you keep building. Five prompts with fixes are needed for Task 03.)
