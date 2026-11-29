# Events calendar

Data: `data/events.ts`, shown on the homepage (`components/EventsPanel/EventsPanel.tsx`) and on `/akce/`
(`pages/akce/index.tsx`).

## Add or change an event

```ts
{
    dateLabel: '13. - 14. 6.',          // shown as is; Czech format "D. M.", ranges "D. - D. M."
    title: 'Pouť a IV. sjezd rodáků',
    link: '/clanek/pout-a-sjezd-rodaku-2026/',   // or null when there is no article yet
    date: '2026-06-14',                 // ISO; decides "past" (greyed, "(proběhlo)"); for a range use the last day
},
```

- Keep the array sorted by `date`.
- When an invitation or report gets published, set `link` to its slug (with trailing `/`).
- `cypress/e2e/events.cy.js` asserts specific events (`3. 1.` Valná hromada, `14. 2.` Ostatky, `16. 5.`
  Lesempolem, `13. - 14. 6.` Pouť). Changing or removing one of those means updating the test in the same PR.

## New year rollover

The year is hardcoded in several places; change all of them together:

1. `data/events.ts` — rename `events2026` → `events<year>` and replace the items.
2. `components/EventsPanel/EventsPanel.tsx` — import and heading `Kalendář akcí <year>`.
3. `pages/akce/index.tsx` — import and `<h1>Kalendář akcí <year></h1>`.
4. `cypress/e2e/events.cy.js` — the heading text and the asserted events.

Then `corepack yarn build` (type errors catch a missed import).

Source of the dates: Tomáš, or the Google Calendar "Svazarm" (events in Veselice, see `botka mem search
"Svazarm calendar"`). Don't guess dates.
