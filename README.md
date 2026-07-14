# Directory — React Demo App

# Directory: React Demo App

A small React app with phone-number login, a searchable member list, and a
detail view, built against the [JSONPlaceholder](https://jsonplaceholder.typicode.com)
`/users` API.

## Live Demo
[React-Demo_app](https://react-demo-app-gamma.vercel.app)

## Stack

- **React 19 + Vite**: app tooling
- **React Router**: routing (`/login`, `/`, `/users/:id`)
- **Context API** (`AuthContext`): auth state, persisted to `localStorage`
- **Tailwind CSS v4**: styling, via a small custom theme in `src/index.css`
- **Vitest + React Testing Library**: unit/integration tests (Vitest is the
  Vite-native equivalent of Jest, same API, no extra config needed)

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build
npm run test      # run the test suite
```

## Project structure

\`\`\`
src/
  components/    # Small, reusable UI pieces (SearchBar, UserRow, states…)
  context/       # AuthContext: login state + phone validation
  pages/         # Route-level components: Login, Main, Detail
  services/      # api.js: all fetch calls to JSONPlaceholder
  test/          # Vitest setup
  App.jsx        # Routes + providers
  main.jsx       # Entry point
\`\`\`

Pages are kept thin; they wire together state and hand rendering off to
components in `components/`. `Main.jsx`, for example, composes `Header`,
`SearchBar`, `UserListing` and the loading/error/empty states, rather than
rendering everything inline.

## Pages

- **Login** (`/login`): Validates that the phone number starts with `+254`
  and matches a Kenyan mobile format (`+254` + `7` or `1` + 8 digits). Any
  number matching that shape logs in, since there's no real backend, per the
  brief. Errors are shown inline; the number is stored in `localStorage` so
  a refresh keeps you logged in.
- **Main** (`/`): Fetches `/users`, filters client-side as you type, and
  links each row to its detail page. Handles loading, error, and
  no-results states separately.
- **Detail** (`/users/:id`): Fetches a single user by id and shows their
  contact info, with a link back to the list.

## Design notes

The UI intentionally avoids the "AI dashboard" look: no glassmorphism, glow
effects, or gradient cards. It's a plain, quiet list-based layout (paper
background, single hairline border color, one accent color used sparingly)
closer to an internal tool than a marketing page, with a single restrained
serif accent on headings and the rest in Inter.

## Testing

- `src/context/__tests__/validatePhone.test.js`: unit tests for the phone
  validation logic (empty, missing country code, malformed, valid).
- `src/components/__tests__/SearchBar.test.jsx`: confirms the search input
  reports changes as the user types.
- `src/pages/__tests__/Login.test.jsx`: integration test covering the
  invalid, error, valid, cleared flow on the login form.

Run everything with `npm run test`.

## Known issues / troubleshooting

**Build worked locally but failed on Vercel with a module-not-found error.**

The folder is `src/services/` (lowercase `s`) and every import uses that
exact casing, e.g.:

```js
import { getUsers } from "../services/api";
```

Locally (Windows and macOS by default) the filesystem is
**case-insensitive**, so an import like `../Services/api` or a folder
accidentally created/renamed as `Services` will still resolve fine in
`npm run dev`; you won't see any error. Vercel builds on Linux, which is
**case-sensitive**, so that same mismatch fails there with something like:

**Could not resolve "../Services/api" from "src/pages/Main.jsx"**

If this happens again:
1. Check the actual folder name on disk (`ls src` on macOS/Linux, or enable
   "show hidden/all files" in Windows Explorer) and confirm it's exactly
   `services`, all lowercase.
2. Check every `import ... from "../services/..."` line matches that casing
   exactly; a stray `Services`, `SERVICES`, or even `Services/API.js` will
   break the Linux build even though it runs locally.
3. If you're on Windows and suspect a rename got "stuck" (Windows sometimes
   won't register a casing-only rename, e.g. `services` to `Services` back
   to `services`), delete the folder and recreate it with the correct casing
   rather than renaming in place.
4. Run `git status` before committing; a casing-only change sometimes
   doesn't show as a diff on case-insensitive filesystems, which is how this
   slips through to a PR unnoticed.

This is a recurring gotcha with Windows/macOS to Vercel (Linux) deploys in
general, not specific to this project; worth checking first any time a
build passes locally but fails on Vercel with a "module not found" error.

## Notes / trade-offs

- `localStorage` login persistence is implemented (marked optional in the
  brief) since it's a small addition once Context is already in place.
- Search filters by name only, client-side, since the API has no server-side
  search endpoint.
- No Redux Toolkit: Context was enough for the amount of shared state here
  (just the logged-in phone number).