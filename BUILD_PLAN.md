# Build plan

Working notes for the ng-bootstrap for a11y documentation site: decisions made, ideas to build later, and open questions.

## Concept

A documentation site showing how to use ng-bootstrap to improve a site's accessibility (a11y). Each tutorial refactors existing code to use an ng-bootstrap component or directive and shows the accessibility gains.

The project's professional purpose is to showcase technical writing skills.

## Site structure

- **Home:** explains the project. Claude just create with "Coming soon..."
- **Side nav:** links to each tutorial. Setup and general tutorials above specific components etc.
- **Tutorials:** step-by-step instructions with screenshots, and videos later. No progress tracking. Claude only sets up template per CLAUDE.md. Should show status badge as "COMING SOON" or "UNDER CONSTRUCTION" as appropriate next to heading.

## Design decisions

| # | Decision | Choice | Status |
|---|----------|--------|--------|
| 1 | Screens to mock up | Home, tutorial template, phone view of a tutorial, style and writing-conventions sheet | Decided |
| 2 | Page layout | Top header, left side nav, content. Tutorial pages add an "On this page" list on the right. | Decided |
| 3 | Color and type | Deep violet palette, mapped to Bootstrap Sass variables (below). Bootstrap's default system font stack. | Decided |
| 4 | Tutorial structure | Ticket-based refactor (see [Tutorial template](#tutorial-template)) | Decided |
| 5 | Placeholders and writing notes in mockups | Outline boxes with bracketed prompts, plus switchable writing-convention notes and Bootstrap class labels. Interface labels use real wording. Claude will not write any documentation or user-facing prose, per CLAUDE.md | Decided |
| 6 | Phone behavior | Below `lg`, the side nav moves into an `NgbOffcanvas` slide-out panel. Below `xl`, "On this page" becomes an `ngbCollapse` toggle. The ticket stacks, and code and tables scroll sideways inside their boxes. | Decided |
| 7 | Where tutorial text lives | Angular templates | Decided |
| 8 | Watch out dialog | `ngbPopover` | Decided |
| 9 | Dark mode and header theme toggle | Later | Decided |
| 10 | Code syntax highlighting | Yes, with highlight.js | Decided |
| 11 | Hosting and deploy target | TBD | Open |
| 12 | Hoverable tooltips (WCAG 1.4.13) | `closeDelay` of 200 ms: site-wide through `NgbTooltipConfig` in `app.config.ts`, and set on each button in the tutorial's "after" toolbar. Tutorial 1 covers it as refactor step 4 | Decided |

### Styling rules

- Use Bootstrap classes everywhere. Prefer utility classes wherever possible.
- Theme through Bootstrap Sass variables, not custom CSS.

### Deep violet palette

| Token | Hex | Use | Contrast on white |
|-------|-----|-----|-------------------|
| `$primary` | `#5B21B6` | Buttons, links, focus ring | 9.0:1 |
| `$primary-text-emphasis` | `#4C1D95` | Hover and pressed states, emphasis text | 11.0:1 |
| `$primary-bg-subtle` | `#EDE9FE` | Subtle backgrounds (active nav item, callouts) | `$primary` on it: 7.6:1 |
| `$body-color` | `#1F1A2E` | Body text | 16.9:1 |
| `$body-secondary-color` | `#5B5670` | Secondary text | 7.0:1 |
| `$info` | `#0F766E` | "Tip" callouts | 5.5:1 |
| `$body-tertiary-bg` | `#F7F5FC` | Side nav, code panels | Surface |

### Focus ring override

Bootstrap's default focus ring is `$primary` at 25% opacity, about 1.5:1 against white. That fails [WCAG 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), which requires 3:1. Implemented in `src/styles.scss`: `$focus-ring-width: 0` turns off Bootstrap's ring, and a global `:focus-visible` rule draws a two-tone indicator instead. It is a 3px `$primary` outline with a 2px white gap, so it stays visible on both light and dark backgrounds.

> Possible tutorial idea: fixing Bootstrap's default focus ring.

## Tutorial template

Every tutorial frames a refactor as a ticket.

1. **Ticket:** a mock work ticket with a summary, acceptance criteria, and links to the relevant ng-bootstrap docs and WCAG success criteria. Use a generic ticket design, not a copy of Jira's branding.
2. **Current implementation:** a working example of the code before the refactor. A button opens the code files in tabs, similar to the ng-bootstrap docs.
3. **Manual a11y testing (before):** a demonstration of manual testing that exposes the issues. Lists issues and conatins embedded video (will do later - for now show "Screen recording coming soon...").
4. **"Unboxing":** the accessibility improvements you get just by using the ng-bootstrap component/directive with its defaults.
5. **Refactor, step by step:** with screenshots. Draws attention to what you must add beyond what comes in the box.
   - **WATCH OUT** icons appear throughout. Each opens a popup about a common mistake.
6. **Final implementation:** a working example of the finished code, with the same button for viewing code.
7. **Automated tests.**
8. **Manual a11y testing (after):** demonstrates that the acceptance criteria and WCAG standards are met. Shows table of how a11y issues were addressed and contains embedded video (will do later - for now show "Screen recording coming soon...")

### Component ideas (dogfooding ng-bootstrap)

- Tabbed code viewer: `ngbNav`
- WATCH OUT dialogs: `ngbPopover`
- Icon-only buttons in the site header (theme toggle, source link): `ngbTooltip` plus `aria-label`, the same pattern as tutorial 1.

## Planned tutorials

1. **Accessible tooltips for icon-only buttons:** the first tutorial.
2. **Adding Bootstrap and ng-bootstrap to an Angular project:** installation, imports and setup.
3. **Manual a11y testing:** NVDA, JAWS, keyboard navigation, axe DevTools and similar tools.

## Build steps

Claude's task list. One commit per step.

### Phase 0: Clean up and tooling

- [x] 0.1 Remove the Angular starter template from `app.html` and `app.scss`
- [x] 0.2 Add `axe-core` and a shared axe test helper for Vitest
- [x] 0.3 Add an `npm run lint` script (Angular ESLint with template a11y rules)
- [x] 0.4 Pre-commit hooks: lint and format staged files, run tests
- [x] 0.5 GitHub Actions workflow: lint, test, and build on every push and pull request

### Phase 1: Reusable components

Standalone components in `src/app/shared/components/`, each with its own spec (keyboard behavior, ARIA states, axe). Text comes from each page's template through inputs or content projection, never from inside the component.

| Step | Component | Selector | Built with | Takes |
|------|-----------|----------|------------|-------|
| 1.1 | `StatusBadgeComponent` | `app-status-badge` | `.badge`, text plus color | `status`: `coming-soon` \| `under-construction` |
| 1.2 | `TutorialLayoutComponent` | `app-tutorial-layout` | Grid, previous/next links | `title`, `status`, `previous`, `next`; projected sections |
| 1.3 | `TutorialSectionComponent` | `app-tutorial-section` | `<section>` with `<h2>` | `heading`, `id`; projected content |
| 1.4 | `OnThisPageComponent` | `app-on-this-page` | `.nav`, `ngbCollapse` below `xl` | Reads section headings from the layout |
| 1.5 | `TicketComponent` | `app-ticket` | `.card`, generic design | `ticketId`, `type`, `status`, `criteria` (`{ id, text }[]`), `ngbLinks` and `wcagLinks` (`{ label, href }[]`), `component`, `labels`; projected slots: `[ticketSummary]`, `[ticketDescription]` |
| 1.6 | `CodeViewerComponent` | `app-code-viewer` | `ngbCollapse` "View code" toggle, `ngbNav` file tabs, "Copy code" button, highlight.js (4.5:1 theme), sideways scroll; added lines shown with "+" and `.bg-success-subtle` (4.7) | `files`: `{ name, language, code, added? }[]` (`added` is 1-based line numbers); `collapsible` (default `true`; `false` shows the code with no toggle, 4.7) |
| 1.7 | `WorkingExampleComponent` | `app-working-example` | Bordered frame on `$body-tertiary-bg`, with `CodeViewerComponent` below | `label`, `files`; projected live demo |
| 1.8 | `WatchOutComponent` | `app-watch-out` | `.btn-warning .rounded-pill` with text label, `ngbPopover` | `title`; projected popover content |
| 1.9 | `CalloutComponent` | `app-callout` | `.alert-primary` / `.alert-info` / `.alert-success` / `.alert-warning` | `type`: `note` \| `tip` \| `result` \| `in-the-box` \| `still-add` (4.6); projected content |
| 1.10 | `PassFailBadgeComponent` | `app-pass-fail` | `.badge` with icon and word | `result`: `pass` \| `fail` |
| 1.11 | `ResultsTableComponent` | `app-results-table` | `.table` in `.table-responsive`, `PassFailBadgeComponent` | `label` (visually hidden caption), `headers`, `resultHeader`, `rows` (`{ cells, result }[]`) |
| 1.12 | `ScreenshotComponent` | `app-screenshot` | `figure.figure`, numbered callouts | `src` (optional; placeholder until set), `alt` (`[Alt text: …]` until filled), `callouts` (`{ x, y }[]` in %); projected caption |
| 1.13 | `VideoComponent` | `app-video` | Placeholder showing "Screen recording coming soon..." | `src` (optional), `title`, `captions` (WebVTT URL; the video shows only when `src` and `captions` are both set); projected caption |

One commit per component, in table order:

- [x] 1.1 `StatusBadgeComponent`
- [x] 1.2 `TutorialLayoutComponent`
- [x] 1.3 `TutorialSectionComponent`, plus heading sizes and weight in `src/styles.scss`
- [x] 1.4 `OnThisPageComponent`
- [x] 1.5 `TicketComponent`
- [x] 1.6 `CodeViewerComponent`
- [x] 1.7 `WorkingExampleComponent`
- [x] 1.8 `WatchOutComponent`
- [x] 1.9 `CalloutComponent`
- [x] 1.10 `PassFailBadgeComponent`
- [x] 1.11 `ResultsTableComponent`
- [x] 1.12 `ScreenshotComponent`
- [x] 1.13 `VideoComponent`
- [x] 1.14 Demo route (dev builds only) showing every component in every state, for checking against the mockups

### Phase 2: App shell

- [x] 2.1 Nav data file: groups (Overview, Foundations, Refactors), routes, titles, status
- [x] 2.2 Routes for every nav item, with page titles through a `TitleStrategy`; keep the 1.14 demo route dev-only
- [x] 2.3 Layout components in `src/app/layout/`: `HeaderComponent`, `SideNavComponent`, `FooterComponent`, with `<main>` in `App`
- [x] 2.4 Skip link to `<main>`
- [x] 2.5 `SideNavComponent`: `.nav-pills .flex-column`, `routerLinkActive`, `aria-current="page"`, built from the nav data file
- [x] 2.6 Below `lg`: `SideNavComponent` in `NgbOffcanvas`, with an "Open navigation" button in `HeaderComponent`
- [x] 2.7 `HeaderComponent` source link icon button with `aria-label` and `ngbTooltip`
- [x] 2.8 Focus and scroll on route change: move focus to the page `<h1>`, scroll to top, support `#anchor` links (including links from `OnThisPageComponent`)
- [x] 2.9 Not found page
- [x] 2.10 Tests: shell renders, skip link, offcanvas open/close and focus return, axe on each breakpoint

### Phase 3: Overview pages

- [x] 3.1 Home: heading plus "Coming soon..."
- [x] 3.2 About this project, How tutorials work, Writing conventions: heading plus placeholders
- [x] 3.3 Automated Testing: axe included
- [x] 3.4 Manual Testing, with outline for keyboard navigation, screen reader, developer tools, etc.
- [x] 3.5 `StatusBadgeComponent` next to the `<h1>` of any page that isn't finished
- [x] 3.6 Tests: one spec per page, axe included

### Phase 4: Tutorial pages

Tutorial 1 is assembled from Phase 1 components, one commit per step:

- [x] 4.1 Page: `TutorialLayoutComponent` with eight `TutorialSectionComponent`s, `StatusBadgeComponent`, `OnThisPageComponent`, previous/next links
- [x] 4.2 Section 1, Ticket: `TicketComponent` with placeholder slots and real ng-bootstrap and WCAG links
- [x] 4.3 "Before" example component: icon-only buttons with no accessible name or tooltip
- [x] 4.4 Section 2, Current implementation: `WorkingExampleComponent` with the "before" example and its source files as `files`
- [x] 4.5 Section 3, Manual testing (before): `ResultsTableComponent` with placeholder rows, `VideoComponent`
- [x] 4.6 Section 4, Unboxing: placeholders, `CalloutComponent` where the mockup shows "In the box"
- [x] 4.7 Section 5, Refactor: placeholder steps, `ScreenshotComponent`s with `[Alt text: …]`, `WatchOutComponent`s with placeholder content
- [x] 4.8 "After" example component: same buttons with `aria-label` and `ngbTooltip`
- [x] 4.9 Section 6, Final implementation: `WorkingExampleComponent` with the "after" example and its source files as `files`
- [x] 4.10 Section 7, Automated tests: real, passing specs for the "after" example, shown in `CodeViewerComponent`
- [x] 4.11 Section 8, Manual testing (after): `ResultsTableComponent` with placeholder rows, `VideoComponent`
- [x] 4.12 Tutorials 2 and 3: pages from `TutorialLayoutComponent`, placeholder sections, status badges

### Phase 5: Check and ship

- [x] 5.1 Run the `a11y-review` skill across the whole site; fix findings
- [x] 5.2 Manual keyboard pass at phone, tablet, and desktop widths
- [x] 5.3 Compare each screen and the 1.14 demo route with the mockups; list differences for the owner
- [x] 5.4 Production build and deploy setup (pending hosting decision); confirm the demo route is excluded
- [x] 5.5 List every placeholder the owner needs to fill, by page
- [x] 5.6 Hoverable tooltips: `closeDelay` site-wide and in the tutorial's "after" toolbar, refactor step 4, unit and browser tests

### Later

- [ ] Video-hosting/deploy target decisions and record videos 
- [ ] Deploy setup, once hosting is decided (the host must serve `index.html` for every route)
- [ ] Owner's manual testing pass: screen readers (NVDA, JAWS), keyboard, zoom
- [ ] Dark mode palette, contrast-checked
- [ ] Header theme toggle with `aria-label` and `ngbTooltip`

## Mockup differences

Running list for 5.3 and a possible wireframe revision.

| Step | Mockup | Build | Status |
|------|--------|-------|--------|
| 1.1 | No status badge | `StatusBadgeComponent`: `.badge` with `bg-*-subtle`, `text-*-emphasis`, `border-*-subtle` (secondary for Coming soon, warning for Under construction), `.text-uppercase` | Added |
| 1.2 | Breadcrumb above the `<h1>` | Not in `TutorialLayoutComponent` | Not built; could come from the 2.1 nav data |
| 1.2 | Tag, time, and tested-versions row under the `<h1>` | Not in `TutorialLayoutComponent`; can be projected | Not built |
| 1.2 | No status badge beside the `<h1>` | `StatusBadgeComponent` beside the `<h1>`, outside it | Added |
| 1.2 | Pagination link: "Previous" / "Next" label above title | Same, plus a visually hidden ": " between label and title | Matches visually |
| 1.2 | "On this page" column | Content column `col-xl-9`, `OnThisPageComponent` in `col-xl-3` (1.4) | Built in 1.4 |
| 1.3 | Step number before the `<h2>`; phone mockup puts it inside the `<h2>` | Optional `number` input, outside the `<h2>` at every width | Matches desktop mockup; mockups disagree |
| 1.3 | Headings 44 / 30 / 21px, bold | `$h1-font-size` 2.75rem, `$h2-font-size` 1.875rem, `$h3-font-size` 1.3125rem, `$headings-font-weight` 700; Bootstrap scales them down below 1200px | Matches at 1200px and up |
| 1.4 | "On this page" column starts level with the `<h1>` | Starts level with the first section, below the `<h1>` row | Differs |
| 1.4 | List links about 33px tall (6px 10px padding, 14px text) | 44px tall (`.small .lh-lg .py-2`), per DESIGN.md touch targets | Differs |
| 1.4 | Active section highlighted, `aria-current="location"` | Built in 2.8: `.bg-primary-subtle .text-primary-emphasis .fw-semibold` and `aria-current="location"` on the section in the top 40% of the viewport (`IntersectionObserver`), or the link just chosen | Matches |
| 1.4 | `.sticky-top` | `.sticky-xl-top`, top offset 0; the site header isn't sticky, so no offset is needed | Matches |
| 1.4 | Phone: full-width bordered "On this page" button with down chevron | Same; chevron points up when open; list closes after a link is chosen | Matches, plus behavior |
| 1.5 | Header: type icon, type, id, status | `.card-header .bg-body-tertiary`; icon on `.bg-info`, id in `<code>`, status `.badge .bg-secondary-subtle .text-uppercase` | Matches |
| 1.5 | Summary, Description, Acceptance criteria; side column with Component, Labels, Links | Same fields, as `<dl>` groups; empty optional fields are omitted | Matches |
| 1.5 | Acceptance criteria with empty checkbox squares | `.list-group`; square is a decorative SVG | Matches |
| 1.5 | Side column with a left border; phone mockup stacks it under the main fields | `.vr` from `md` up, `<hr>` below `md`; stacks below `md` | Matches |
| 1.5 | Links about 21px tall | 44px tall (`.lh-lg .py-2`), per DESIGN.md touch targets | Differs |
| 1.5 | Plan: projected slots for criteria and links | Criteria and links are inputs, so markup stays consistent; criteria text can't hold inline markup such as `<code>` | Differs from plan |
| 1.6 | Shown expanded ("Hide code") | Starts collapsed ("View code"); `.btn-primary .btn-sm` with code icon, 46px tall | Matches when expanded |
| 1.6 | Tab strip and code on `#1F1A2E` | Tab strip on Bootstrap's dark surface (`data-bs-theme="dark"`, `#212529`); code on highlight.js `a11y-dark` (`#2b2b2b`), every token 7:1 or higher | Differs |
| 1.6 | Custom tabs: active tab `#2C2540` with a lavender underline | Bootstrap `.nav-tabs` in dark mode, file names in `.font-monospace .small` | Differs |
| 1.6 | 40px icon-only "Copy code" button | `.btn-outline-secondary` icon button, 46 × 50px, `aria-label` plus `ngbTooltip`; check icon and visually hidden "Copied" / "Copy failed" status after copying | Differs, plus behavior |
| 1.6 | Line numbers | None | Not built |
| 1.6 | Style guide: added lines marked with "+" and a tint | None | Not built |
| 1.6 | Frame around the viewer | No frame; `WorkingExampleComponent` frames it (1.7) | Built in 1.7 |
| 1.7 | Bordered frame, uppercase label in a header row, demo stage on `#F7F5FC` (40px × 24px padding), code toggle below a top border | `.card`; `.card-header .bg-body` with `.small .fw-bold .text-uppercase .text-body-secondary` label; `.card-body .bg-body-tertiary .px-4 .py-5`; code viewer with `.border-top` | Matches |
| 1.7 | No grouping semantics | Frame is `role="group"` named by its label | Added, not visible |
| 1.7 | Frame clips its content (`overflow: hidden`) | Only the code viewer is clipped (`.rounded-bottom .overflow-hidden`), so demo tooltips aren't cut off | Differs, not visible |
| 1.8 | `.btn-warning .rounded-pill`, warning icon plus "Watch out", `aria-label="Watch out: [mistake]"`, 36px tall | Same classes, icon, label, and `aria-label` pattern; 46px tall | Matches, larger |
| 1.8 | Opens an `NgbModal` dialog: header with icon, title, and Close; Don't / Do instead / Why it matters; "Got it" button | `ngbPopover` (decision 8) holding only the projected short note: no header, no buttons; opens and closes on click, closes on Escape or a click outside | Differs (owner's choice) |
| 1.8 | `aria-haspopup="dialog"` | `aria-expanded`; popover described to the button with `aria-describedby` while open, rendered right after the button | Differs, not visible |
| 1.9 | Note: `#EDE9FE` background, `#4C1D95` text, `#C4B5FD` border, bold "Note:" | `.alert-primary` from the palette tokens, bold "Note:" | Matches |
| 1.9 | Tip: `#E6F4F2` background, `#0F4F4A` text, `#99D1CB` border | `.alert-info` computed from `$info`: `#CFE4E2` background, `#062F2C` text | Differs slightly |
| 1.9 | Result: teal `#F0F9F8`, no border, check icon, bold "You should now see:" | `.alert-success` (Bootstrap green `#D1E7DD` / `#0A3622`, with border), check icon, same label | Differs |
| 1.9 | "In the box" / "You still add" boxes: bordered cards with `<h3>` and icon lists | Not a callout; built in 4.6 | Pending 4.6 |
| 1.10 | Pass: `#D1E7DD` / `#0A3622` with check; Fail: `#F8D7DA` / `#58151C` with cross; 12px bold | `.badge .bg-success-subtle .text-success-emphasis` / `.bg-danger-subtle .text-danger-emphasis` with the same icons and words | Matches |
| 1.11 | Bordered, rounded, sideways-scrolling table; header row on `#F7F5FC`; 14px text; first column bold; Result column with pass/fail badges | `.table-responsive .border .rounded-3` around `.table .align-middle .small`; header cells `.bg-body-tertiary`; first cell a bold `<th scope="row">`; `PassFailBadgeComponent` in the last column | Matches |
| 1.11 | "What happened" column in secondary gray | Body color in every column | Differs slightly |
| 1.11 | `min-width: 640px` forces sideways scrolling on phones | No minimum width; columns wrap until the content is wider than the screen | Differs |
| 1.11 | No caption; scroll box not focusable | Visually hidden `<caption>` from `label`; scroll box is `role="region"`, `tabindex="0"`, named by the caption | Added, not visible |
| 1.11 | Section 8: "Acceptance criteria met" box with AC badges | Not in the component list | Pending 4.11 |
| 1.12 | Placeholder: dashed `#ADA6C2` border, `#F7F5FC`, 16:7, image icon, "[Screenshot: …]" | `.ratio-21x9 .bg-body-tertiary .border .border-2 .rounded-3` (solid border: Bootstrap has no dashed utility), image icon, shows the `alt` text; exposed as `role="img"` named by `alt` | Differs slightly |
| 1.12 | Numbered callouts: 26px `$primary` circles, white bold numbers | `.badge .rounded-pill .bg-primary`, `.position-absolute .translate-middle`, positioned by `left`/`top` % from `callouts`; hidden from assistive technology | Differs slightly (smaller) |
| 1.12 | Caption under the image, 14px secondary | `figcaption.figure-caption` with projected content | Matches |
| 1.13 | 16:9 `#1F1A2E` box with a white round "Play video: [title]" button | Until a video is ready: `.ratio-16x9 .text-bg-dark` box with a video icon and "Screen recording coming soon..."; then a native `<video controls>` named by `title`, with an English captions track | Differs (placeholder phase) |
| 1.13 | Figcaption with Captions and "Read the transcript" links plus caption text | `figcaption.figure-caption` with projected content; captions come from the `<track>`, so a Captions link isn't needed | Differs slightly |
| 1.14 | No demo screen | `/dev/components` (dev builds only): every Phase 1 component in a `TutorialLayoutComponent` page, no site header or side nav until Phase 2 | Added |
| 2.1 | Foundations: "Set up Bootstrap and ng-bootstrap", "Manual a11y testing" | Adds "Automated testing" (3.3) between them | Differs |
| 2.1 | Nav item badges: "Planned" (gray), "New" (`$primary`) | Each item has a `status` (`coming-soon` / `under-construction`) for page badges; no badges in the nav | Not built |
| 2.3 | Header: brand link with a 36px `$primary` "a11y" mark and the site name, bottom border | `.navbar .border-bottom`; `.navbar-brand` with a `.bg-primary .rounded-2 .p-2` mark (hidden from assistive technology) and the site name | Matches |
| 2.3 | Side nav column 240px wide on `#F7F5FC` with a right border | `.col-lg-3 .col-xxl-2 .bg-body-tertiary .border-end` (about 248px at 992px, 360px at 1440px, 233px at 1400px and up) | Differs (wider at `xl`) |
| 2.3 | Footer inside `<main>`, under the page content: [Author name] · [Portfolio link] · [Last updated: date] | `<footer>` after `<main>` in the same column, so it's a `contentinfo` landmark; the three placeholders as a `.list-unstyled .d-flex` list without the "·" separators | Differs |
| 2.4 | First Tab stop: "Skip to main content", `.visually-hidden-focusable` | Same; shown top left on `.bg-body` with a border when focused; moves focus to the page `<h1>` inside `<main>` (falls back to the `#main` link) | Matches, plus behavior |
| 2.5 | Nav links 15px, 10px × 12px padding, body color; active: `#EDE9FE` background, `#4C1D95` semibold text, `aria-current="page"` | `.nav-pills .flex-column`, `.nav-link .small .lh-lg .py-2 .px-3` (14px, 44px tall), `.text-body` when inactive; active through `$nav-pills-link-active-bg: $primary-bg-subtle` and `$nav-pills-link-active-color: $primary-text-emphasis`, plus `.fw-semibold` and `aria-current="page"` | Matches (1px smaller text) |
| 2.5 | Group labels: 12px uppercase bold secondary `<p>` | Same, and each group's list is named by its label (`aria-labelledby`) | Matches |
| 2.6 | Phone header: 44px bordered menu button (`aria-label="Open navigation"`, `aria-expanded`), site name without the "a11y" mark | `.btn .btn-outline-secondary .p-2 .d-lg-none`, 44px, hamburger icon, same `aria-label` and `aria-expanded`, plus `ngbTooltip`; the "a11y" mark is hidden below `sm` (`.d-none .d-sm-inline-flex`, 2.10) and the site name can wrap (`.text-wrap`), so the header fits at 375px | Matches, plus tooltip |
| 2.6 | Panel: 320px on `#F7F5FC`; header with `<h2>` "Navigation" and a 44px bordered Close button with an X icon | `NgbOffcanvas` `.offcanvas-start`, `$offcanvas-horizontal-width: 20rem`, `.bg-body-tertiary`; `.offcanvas-header .border-bottom` with `<h2>` "Navigation" (`.h5`) named as the dialog's label; Bootstrap `.btn-close .p-3` (48px, no border) named "Close navigation" | Differs slightly (Close button) |
| 2.6 | Behavior note: focus moves to Close; Escape or Close dismisses and returns focus to the menu button; page behind is inert | Same, through `NgbOffcanvas`; choosing a link (or any navigation) also closes it and moves focus to the new page's `<h1>` | Matches, plus behavior |
| 2.7 | 44px bordered icon link, code icon, `aria-label="View source code"`, `href="#"` | `.btn .btn-outline-secondary .text-body .p-2` link to the GitHub repository, same icon and `aria-label`, plus `ngbTooltip` | Matches, plus tooltip |
| 2.7 | "Switch to dark theme" icon button beside the source link | Not built | Later (dark mode) |
| 2.8 | Not shown | After each navigation (not the first page load), focus moves to the new page's `<h1>`, or to the heading of a `#fragment` target; new pages scroll to the top, Back restores the scroll position, fragment links scroll to their target, and choosing the same fragment link again scrolls again | Added, not visible |
| 2.10 | Not shown | Playwright suite (`npm run e2e`) at 375px, 768px, and 1280px: axe with color contrast on every route and with panels open, no sideways scrolling, skip link, nav panel keyboard and focus behavior, route-change focus | Added, not visible |
| 3.1 | "Documentation" eyebrow badge, `<h1>` "ng-bootstrap for a11y", lead outline, two buttons, About, How each tutorial works cards, Tutorials cards | `<h1>` "Home" (matching the nav and tab title) with the Coming soon status badge, then a `.lead` "Coming soon..." | Differs; placeholder for now |
| 3.2 | About and How tutorials work appear as sections of the Home mockup; no Writing conventions page (the style sheet artboard is a design reference) | Separate pages, each with `PageHeaderComponent` (`<h1>` plus status badge) and placeholders. About uses the Home mockup outline prompts. How tutorials work lists the eight section names as an `<ol>`, not the mockup card grid. Writing conventions has one `<h2>` placeholder section per topic from the style sheet | Differs |
| 3.3 | Not in the mockup | `PageHeaderComponent` plus an intro placeholder and four `<h2>` placeholder sections: template linting with angular-eslint, unit tests with axe-core, browser tests with Playwright and axe, and running the tests on every commit and pull request | Added |
| 3.4 | Card on the Home mockup only ("Foundations · Planned") | Page with `PageHeaderComponent`, an intro placeholder, and four `<h2>` placeholder sections: keyboard navigation, screen readers (NVDA and JAWS), browser developer tools and axe DevTools, and other checks | Added |
| 4.1 | Breadcrumb ("Refactors / Accessible tooltips for icon-only buttons") above the `<h1>` | Not built; the side nav marks the current page and its group | Differs |
| 4.1 | "Refactor" and "ngbTooltip" badges, clock icon, "[X] min · Tested with Angular [version] and ng-bootstrap [version]" under the `<h1>` | Status badge beside the `<h1>`; the time and versions line is a plain `.small .text-body-secondary` placeholder paragraph with no badges or icon | Differs |
| 4.1 | Previous "How tutorials work", next "[Next tutorial]" | Previous and next come from the nav order: previous is "Manual a11y testing"; no next link while this is the last page | Differs |
| 4.1 | How tutorials work cards: "Ticket", "Manual testing: before", "Manual testing: after" | Section names live in `src/app/tutorials/tutorial-sections.ts` and match the tutorial mockup headings ("The ticket", "Manual testing: before", "Manual testing: after"); the How tutorials work page reads the same list | Matches tutorial mockup |
| 4.2 | Acceptance criteria prompts that describe each criterion ("[Given / When / Then: every icon-only button has an accessible name]", "[Tooltip appears on keyboard focus, not only on hover]", and so on) | Four generic "[Acceptance criterion]" placeholders, AC1 to AC4, so the criteria are written by the owner | Differs |
| 4.3–4.4 | Code tabs `toolbar.component.html`, `toolbar.component.ts`, `toolbar.component.scss` holding placeholder comments | Tabs `toolbar.html` and `toolbar.ts` (current Angular file naming, no stylesheet) showing the real source of the running example, copied in by `npm run snippets` | Differs |
| 4.3–4.4 | Edit, delete, and share icon buttons | Same three icons, as a real component rendered in the live example | Matches |
| 4.5 | Rows named "Keyboard", "Screen reader" (NVDA + Firefox, VoiceOver + Safari), "Hover and focus", with tools and WCAG numbers filled in | Four rows of "[Test]", "[Tool]", "[Observed result]", "[WCAG criterion]", each marked Fail | Differs |
| 4.5 | Screenshot placeholder ("[Screenshot: screen reader speech output for the toolbar]") with a caption | `VideoComponent` placeholder ("Screen recording coming soon...") with a caption placeholder, as the plan specifies | Differs |
| 4.6 | "In the box" and "You still add" cards (`.card .border-info-subtle` / `.border-warning-subtle`) with a check or plus icon on each list item | Two new `CalloutComponent` types, `in-the-box` (`.alert-info`, box icon) and `still-add` (`.alert-warning`, plus icon), side by side from `md`; one icon beside the label, plain bullets on the items | Differs |
| 4.7 | Steps with a filled number circle, code blocks named `app.config.ts` and `toolbar.component.html` | Steps as an `<ol>` with a `.badge .rounded-pill .bg-primary` number (hidden from assistive technology) inside each `<h3>`; code tabs named "[file name]"; code shown open with `CodeViewerComponent collapsible=false` | Differs |
| 4.7 | Watch out opens an `NgbModal` with Don't, Do instead, Why it matters, and a Got it button | `WatchOutComponent` popover with a single "[Watch out note]" placeholder, per decision 8 | Differs (decided) |
| 4.9 | Outline caption in a dashed box below the live example | Caption placeholder as a plain paragraph below the example; the live example is the real "after" toolbar with working tooltips | Matches, plus live tooltips |
| 4.10 | Tabs `toolbar.component.spec.ts` and "[a11y test file]" with placeholder test comments; runner output inside the code block; Test / Protects table with "[Test name]" rows mapped to AC IDs | One open tab, `toolbar.spec.ts`: the real spec that runs in `npm test` (five tests, axe included); runner output as a placeholder line below; Test / Protects table lists the real test names, read from the spec, with an "[Acceptance criteria IDs]" placeholder in each row | Differs |
| 4.11 | Rows filled in like section 3, "Meets" column with AC IDs and WCAG numbers; video with "Captions" and "Read the transcript" links | Four rows of placeholders marked Pass, "[Criteria and WCAG met]" in the Meets column; `VideoComponent` placeholder with a caption placeholder and no captions or transcript links until a recording exists | Differs |
| 4.11 | "Acceptance criteria met" box with a check badge per criterion | `.alert-success` box with an `<ul>` of `.badge` items (check icon hidden from assistive technology, plus the ID), one per ticket criterion | Matches |
| 4.12 | Tutorials 2 and 3 appear only as "Foundations · Planned" cards on Home | Both use `TutorialLayoutComponent` through one `OutlineTutorialComponent`: time and versions placeholder, intro placeholder, numbered `[Heading: …]` sections with On this page, previous/next from the nav order. Set up Bootstrap and ng-bootstrap: installation, imports, project setup. Manual a11y testing replaces the 3.4 outline page and keeps its four topics | Added |
| 5.3 | Side nav column runs the full height of the window | Stopped where the nav links ended on short pages, leaving white below; fixed so the column and the footer reach the bottom of the window | Matches (fixed) |
| 5.3 | Phone: "Hide code" button spans the width of the example | `.btn-sm` button at its natural width on every screen size | Differs |
| 5.6 | Section 5 has three refactor steps | Four: step 4 adds `[closeDelay]="200"`, shown as the real `toolbar.html` change, marked Beyond the defaults. "You still add" gains a closeDelay placeholder | Added |

## Open questions

