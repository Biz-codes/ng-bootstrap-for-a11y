# ng-bootstrap for a11y

[Intro: what this project is and who it's for]

## Commands

| Command | Runs |
|---------|------|
| `npm install` | Installs dependencies and the pre-commit hook |
| `npm start` | `npm run snippets`, then `ng serve` at `http://localhost:4200/` |
| `npm run build` | `npm run snippets`, then `ng build` into `dist/` |
| `npm run watch` | `ng build --watch --configuration development` |
| `npm test` | `npm run snippets`, then `ng test` (Vitest with axe-core) |
| `npm run lint` | `ng lint` (angular-eslint, including template accessibility rules) |
| `npm run e2e` | `playwright test` (Playwright with axe at 375, 768, and 1280px) |
| `npm run snippets` | `node scripts/snippets.mjs` (copies example source files into `sources.generated.ts`; `-- --check` fails if they are out of date) |
| `npm run placeholders` | Lists every placeholder by page, through Playwright |

## Related

- [DESIGN.md](DESIGN.md): [what it contains]
- [BUILD_PLAN.md](BUILD_PLAN.md): [what it contains]
