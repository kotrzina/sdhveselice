# Committee and contacts

Both are hardcoded; there is no shared data file, so a change in the committee usually touches both pages.

## `/vybor/` — `pages/vybor/index.tsx`

`members` array in `getStaticProps`: `{name: "Příjmení Jméno", func: "Funkce", born: 1988}`. Surname first,
rendered as `Name (born)`. Order: Starosta, náměstek(ci), Hospodář, Velitel, then Člen výboru.

## `/kontakty/` — `pages/kontakty/index.tsx`

`contacts` array in the component: `{title, name: "Jméno Příjmení", email, phone: "728637987"}` (first name
first here, phone as a string of 9 digits; the page shows it as `728 637 987` and links to `tel:+420…`).
Below it the club e-mail `info@sdhveselice.cz` and company details (IČO etc.). `cypress/e2e/walkthrough.cy.js` checks the page contains `65339851` (IČO) — don't drop it.

These are real people's contacts published on the internet: change them only from information Tomáš gave.
Commit as `Update committee` / `Contacts: …`.
