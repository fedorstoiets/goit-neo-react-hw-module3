# Phonebook

Neoversity React homework: Theme 6 (Forms), Module 3.

A Vite/React phonebook with Formik and Yup. Add and delete contacts, search by name without case sensitivity, and retain the contact list after page refresh. The app starts with the four contacts supplied by the assignment on the first visit.

## Run locally

Use Node.js 22.12+ (or a compatible newer release) and npm.

```bash
npm ci
npm run dev
```

Open the local address printed by Vite.

## Quality checks

```bash
npm run format:check
npm run lint
npm test
npm run build
```

Use `npm run format` to format source files.

## Components

- `App` — owns the contact and filter state, derives the filtered list, and syncs contacts to localStorage using an effect.
- `ContactForm` — Formik form, Yup validation (required, 3–50 characters), and nanoid identifiers.
- `SearchBox` — controlled search input; not a form.
- `ContactList` — renders matching contacts or an empty-state message.
- `Contact` — displays name, phone number, and a Delete button.

Every component has a separate JSX and CSS Module file and a default export. The app also handles an empty saved list and invalid saved data.

## Deployment

Import this repository into Vercel with the Vite framework preset. The build output directory is `dist`. Deployment is pending.
