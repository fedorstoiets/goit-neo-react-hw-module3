# React Homework — Module 3: Forms

GoIT Neoversity • Topic 6: Forms

**Phonebook** is a React application for managing a personal contact list. It
demonstrates controlled inputs, form management and validation, React state and
props, rendering lists with stable keys, derived filtering, and persistence
with localStorage.

## Submission links

- [GitHub repository](https://github.com/fedorstoiets/goit-neo-react-hw-module3)
- [Live application on Vercel](https://goit-neo-react-hw-module3-new.vercel.app/)
- [Download the latest repository ZIP](https://github.com/fedorstoiets/goit-neo-react-hw-module3/archive/refs/heads/main.zip)

## Implemented functionality

### 1. Contact list

On the first visit, the app displays the four contacts provided in the
assignment:

| Name           | Phone number |
| -------------- | ------------ |
| Rosie Simpson  | 459-12-56    |
| Hermione Kline | 443-89-12    |
| Eden Clements  | 645-17-79    |
| Annie Copeland | 227-91-26    |

Each contact has a unique ID, a name, and a phone number. The list is rendered
from state using stable React keys.

### 2. Search by name

The controlled search input updates the filter stored in `App`. Contact
names are compared case-insensitively with the trimmed search value. Clearing
the input restores the full list. If nothing matches, the app displays a
suitable notification.

### 3. Add a contact

The contact form uses **Formik** for submission and form state and **Yup**
for validation. Both fields are required and accept between 3 and 50
characters, inclusive. Invalid fields display specific validation messages.

On a successful submission, the form trims the input, generates a unique
identifier with **nanoid**, passes the new contact to `App`, and clears the
form. The contact is added to the existing array without mutating state.

### 4. Delete a contact

Each contact card has a Delete button. The button passes the contact ID to
the deletion handler, which removes the corresponding contact from state
while preserving all other entries. Deletion also works when the list is
filtered.

### 5. Persist contacts

The app restores the contact list from localStorage using a lazy
`useState` initializer. A `useEffect` saves the array whenever it changes.
An intentionally empty saved list remains empty after a reload. Invalid
or missing stored data falls back to the supplied initial contacts.

## Component architecture

| Component     | Props                                 | Responsibility                                                                  |
| ------------- | ------------------------------------- | ------------------------------------------------------------------------------- |
| `App`         | None                                  | Owns contact and filter state, derives the filtered list, and persists contacts |
| `ContactForm` | `onAdd`                               | Formik form, Yup validation, ID generation, and submission                      |
| `SearchBox`   | `value`, `onChange`                   | Controlled input for name filtering                                             |
| `ContactList` | `contacts`, `onDelete`, `hasContacts` | Renders matching contact cards or the appropriate empty state                   |
| `Contact`     | `contact`, `onDelete`                 | Displays one contact and its Delete button                                      |

All components use default exports and have separate JSX and CSS Module files
in matching folders. `App` composes the form, search input, and contact list.
The form's temporary values are managed by Formik; the main contacts and
search filter are managed in `App`.

## Data and validation

Each contact has this structure:

```js
{
  id: 'id-1',
  name: 'Rosie Simpson',
  number: '459-12-56'
}
```

The filtered contact array is derived during rendering rather than kept in
separate state. Only the contacts array, not the search query, is persisted
under the localStorage key `phonebook-contacts`.

The Yup validation schema enforces the assignment's required fields and
3–50 character length rules for both name and number. Phone numbers are
stored as strings to preserve formatting and leading zeros.

## Technology stack

- React 19 — functional components, hooks, JSX, props, and state.
- Vite 7 — development server and production bundler.
- Formik — form state and submission.
- Yup — field validation.
- nanoid — unique contact IDs.
- CSS Modules — scoped, responsive component styling.
- ESLint and Prettier — code quality and consistent formatting.
- Vitest and React Testing Library — automated behavior tests.
- GitHub Actions — continuous integration.
- Vercel — production hosting.

No API key, backend, or environment variables are required.

## Project structure

```text
goit-neo-react-hw-module3/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── components/
│   │   ├── App/
│   │   │   ├── App.jsx
│   │   │   ├── App.module.css
│   │   │   └── App.test.jsx
│   │   ├── Contact/
│   │   │   ├── Contact.jsx
│   │   │   └── Contact.module.css
│   │   ├── ContactForm/
│   │   │   ├── ContactForm.jsx
│   │   │   └── ContactForm.module.css
│   │   ├── ContactList/
│   │   │   ├── ContactList.jsx
│   │   │   └── ContactList.module.css
│   │   └── SearchBox/
│   │       ├── SearchBox.jsx
│   │       └── SearchBox.module.css
│   ├── index.css
│   └── main.jsx
├── .prettierrc.json
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
└── README.md
```

## Getting started

Use Node.js 22.12+ (or a compatible newer release) and npm.

```bash
git clone https://github.com/fedorstoiets/goit-neo-react-hw-module3.git
cd goit-neo-react-hw-module3
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173/`).

## Quality checks

```bash
npm run format:check
npm run lint
npm test
npm run build
```

| Command                | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the development server                       |
| `npm run format`       | Apply Prettier formatting                          |
| `npm run format:check` | Check formatting without modifying files           |
| `npm run lint`         | Verify JavaScript and JSX with ESLint              |
| `npm test`             | Run the automated Vitest tests                     |
| `npm run build`        | Generate the optimized production build in `dist/` |
| `npm run preview`      | Preview the production build locally               |

All 13 automated tests pass, covering initial data, search, successful
submission, required fields, minimum and maximum lengths, inclusive
boundaries, deletion, storage persistence, empty lists, and recovery from
three types of invalid saved data.

The CI workflow runs installation, formatting checks, lint, tests, and the
production build on pushes to `main` and pull requests.

## Acceptance checklist

- [x] Repository is named `goit-neo-react-hw-module3`.
- [x] GitHub and live Vercel links are provided.
- [x] Project uses Vite.
- [x] The live Vercel page has no browser console errors or warnings in the test.
- [x] Forms are built with Formik.
- [x] Every component has a matching folder, JSX file and CSS Module file.
- [x] All components use default exports.
- [x] Clean JavaScript and Prettier formatting are verified.
- [x] Component styling uses CSS Modules.
- [x] All five assignment steps are implemented and tested.

## Live browser verification

The production Vercel URL returned HTTP 200. A Chromium smoke test verified
all four initial contacts, case-insensitive search, required and length
validation, adding and deleting contacts, form reset, persistence after
refresh, and persistence of an intentionally empty list. The layout fits
a 360-pixel mobile viewport without horizontal overflow. No console errors,
warnings, or failed network requests were observed.

## Deployment

The app is deployed to Vercel with the Vite framework preset. The settings
in `vercel.json` specify build command `npm run build` and output directory
`dist`. No environment variables are required.
