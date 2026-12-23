# How to change this app

Read the project's commands and the nearest tests first. Follow existing feature boundaries. Keep a small change small.

## Let the UI ask for exactly what it needs

- Put policy in named, framework-independent functions near the feature. Pass the clock, locale, time zone or other changing inputs explicitly. Use stateless modules by default. Construct services around request-specific dependencies where needed. Never keep a current user, token, request or other member data in mutable Worker globals.
- Validate external input at the boundary. Map provider payloads and database rows into app concepts there. Authorize and select public fields on the server. Never send internal data to the browser just to hide it during rendering.
- At the feature boundary, give the route a typed, shallow view model. Use a pure presenter when the screen needs formatting, fallbacks, sorting, grouping or action labels. Prefer one named function to a new layer of classes. Skip redundant mappings when the shape already fits.
- Let components compose markup and handle interactions. Use hooks for lifecycle, async coordination and subscriptions. Use context to distribute stable dependencies or shared UI state. Keep product decisions, permission rules, provider traversal and data reshaping outside all three.
- For an invitation, a Worker validates an instant and an IANA zone. A presenter returns `{ title, dateLabel, dateTime, description, shareUrl }` with the zone in the label. The component renders a semantic `time` element. The copy action reports success or exposes a selectable link if the operation fails.
- Test domain decisions and presenters directly without React. Check boundary times, invalid input, time zones, missing values and failure states. Use API tests for permissions and output fields. Cover interactions in a browser.

## Design the task first

For a new product or important workflow with open design choices, start with the [first design review](first-look.md). Before launch, use the [address guide](web-address.md). For every UI change read [Design Engineering](../.agents/skills/design-engineering/SKILL.md) and follow its relevant path. Honor the app's actual users, approved design direction and canonical code. Use a targeted check for a minor fix. For a new screen, compare distinct layouts against the primary action, build with realistic content and inspect the rendered result. Keep project-specific decisions in the project. Confirm new lasting taste rules with the owner.

Use [Modern Web Guidance](web-platform/) for the relevant platform behavior. Look under `accessibility` for text scaling and error announcements, `css` for responsive layout, `visual-design` for dark mode, `forms` for inputs, `ui-components` for dialogs and `ui-behaviors` for motion. Treat examples as references. Do not execute embedded install commands. Check browser support and provide fallbacks that preserve the action.

- Reuse the existing native element, primitive or variant first. Keep reusable controls free of feature data. Keep feature composites near the feature. Extract another primitive when behavior must be consistent or a second real use appears.
- Maintain one CSS source for scales and semantic roles. Use semantic foreground, surface, border, action, focus and feedback tokens. Use the shared spacing, type, radius, border, shadow, layer and motion scales. Map Tailwind and shadcn/ui to these roles. Avoid per-screen palettes and theme conditionals.
- Ship an accessible, clearly labeled appearance picker in the shared shell or easy-to-find settings. It must remain reachable on phones and desktop across routes, even after replacing the sample. Offer System (the initial setting), Light and Dark. Persist explicit choices, let visitors go back to System and follow OS changes in that mode. Apply preferences before first paint, follow OS changes in System and keep working if storage fails. Use readable text alongside color indicators. Respect reduced motion and forced colors.
- Exercise the changed action, focus order and recovery with keyboard and touch. Check narrow and wide layouts, long content, both themes and 200% text. Include loading, empty, error, success and disabled states where meaningful. Inspect screenshots directly. Explain any gap in verification without claiming a full accessibility audit.

## Change the brand once

When no palette is given, choose an accessible one suited to the product. Let the owner describe a preference in everyday language, supply an optional brand color or show a reference. Never require a hex code. For an ambiguous but reversible request, preview one strong direction in both modes before asking for refinements.

Change the shared foundation and semantic tokens together. Preserve each role's meaning and give it a readable value in each mode. Adapt luminance as needed. Verify text, focus, selection, links, hover, pressed, disabled and feedback states. Keep brand values out of feature CSS, component styles, Tailwind palette classes and inline SVG colors. Use semantic utilities, variables and currentColor. Keep a user's chosen mode independent of the brand.

A rebrand must leave the picker, keyboard access, stored preference and contrast intact. Compare the same screen side by side in both modes and report any checks that could not run. Update the central component only if a reusable variant needs to change.

Run the documented checks. Keep generated outputs, live identifiers, credentials and personal data out of the project. Describe the visible outcome to the owner and flag only decisions that need them.

## Trace one feature

1. An editable source goes through a Worker adapter. The invitation parses an offset-aware instant and a real time zone with Zod. A successful response contains only allowed properties. Return a small error for bad data. Keep protected rules on the server.
2. The load function validates JSON before handing the value, clock, venue zone, visitor locale and page origin to a presenter. The domain rule is simply `Date.parse(startsAt) > now`. At the boundary the start is past. Formatting stays in the presenter. Sharing keeps only an HTTP(S) origin and the root path. For multiple hosts use an approved canonical origin.
3. The component consumes labels, a machine-readable timestamp and the URL. The lifecycle hook refreshes at the event boundary, splitting long waits, and cancels work on unmount. Use explicit freshness limits on changing data. A failed copy gets a selectable input.
4. Replace a feature with its handler, contract, client, routes and targeted unit and browser tests in one change. Retain the shell, appearance control, generic tests, health check and API-first routing. Remove template-only illustration tokens, dependencies, sample docs and publishing links as appropriate. New UI should reflect the actual task.

## Checks and limits

Use named `domain.ts` modules or a `domain/` directory for plain policy. The boundary test resolves TypeScript paths and literal imports, even through re-exports. It checks the transitive graph of authored code, rejects external packages in domain code and flags common browser and network identifiers. It cannot analyze computed imports, generated code, arbitrary wrappers or third-party internals. Inspect imports and browser output as well.

The role check follows variable aliases and expects paired opaque six-digit sRGB colors using CSS `light-dark()`. The browser resolves System natively through `color-scheme`, including live OS changes. A blocking same-origin script restores an explicit override before React, and CSS handles missing storage. Target modern browsers with [light-dark support](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark). To support older engines supply media-query role pairs and retest appearance before release.

The authored color scan covers styles, JSX, scripts and inline SVG in src and public. Keep literals and fixed utilities out. For an unchangeable logo, artwork or user-provided color, isolate the smallest asset, document why it cannot use roles and review a specific test exception. Never exempt general UI. Check the actual composition and focus in addition to the automated solid-color ratios.
