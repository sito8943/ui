# Changelog

## 0.18.0 - 2026-12-26

### Added

- `DialogQueueProvider`, `useDialogQueueItem` and `DIALOG_QUEUE_PRIORITY`: an
  optional queue that shows dialogs that open on their own one at a time, by
  priority and then arrival order. The visible dialog is never interrupted, and
  confirms stacked over it are not queued (#89, a78126e).

### Fixed

- `Tooltip` stays inside every ancestor that clips its overflow, such as a
  scrolling panel, not only inside the viewport: it shifts, flips and wraps to
  the space there (#106, b8a6537).
- `DialogActions`: `disabled` disables only the primary button, so an invalid
  form can still be cancelled. `disabled` in `primaryProps` and `cancelProps` is
  now respected (#104, a484e14).

## 0.17.0 - 2026-12-20

### Added

- `--sito-ui-button-font-weight` (default `var(--sito-ui-font-weight-semibold)`):
  `Button` label weight, so apps change it without overriding the rule
  (7a3e490).

## 0.16.1 - 2026-12-20

### Fixed

- `ContextMenu` closed with Escape gives focus back to its opener even when it
  was opened with the mouse, as in the WAI-ARIA menu button pattern; the ring
  shows, since the user is on the keyboard. Closing with the pointer and
  `Dialog` keep the 0.14.1 behaviour (82c2730).

## 0.16.0 - 2026-12-20

### Added

- `--sito-ui-size-context-menu-width` (default `max-content`): a menu takes
  its items' width, between its min and max, instead of the room left beside
  where it opens; near a viewport edge that room squeezed it and cut labels
  (65f41f9).

### Changed

- `Tooltip` stays hidden while its trigger is `aria-expanded="true"`, on hover
  and on keyboard focus, so it never sits over the menu or panel the trigger
  just opened (65f41f9).

## 0.15.0 - 2026-12-18

### Added

- `useDelayedFlag(active, delay = 500, minVisible = 200)`: a loading flag that
  turns on only after the delay and stays on at least `minVisible` ms, so fast
  loads show nothing and slow ones never blink (ae14e36).
- `useCopyText(text)`: copy to clipboard with `idle | copied | failed` status
  that resets after 2 s (ae14e36).
- `Spinner` `delay` prop: renders nothing until the delay passes, then stays at
  least 200 ms; without it the spinner behaves as before (51a4fcf).
- `Skeleton` (`rows`, `lines`, `block`): placeholders that fade in after
  500 ms and pulse; with `label` it is a `role="status"` region, otherwise
  decorative (c37a94d, 5dedaeb).
- Load states: `LoadError` (plain message, Retry, optional error ID with a copy
  button), `LoadingStatus`, `LoadStatus` (loading / error wrapper with an
  optional skeleton), `EmptyState` (title, text, one action) and `NoResults`
  (names the query, Clear button). All text comes through props (5dedaeb).
- Tokens `--sito-ui-motion-loading-delay`, `--sito-ui-motion-duration-loading-in`,
  `--sito-ui-skeleton-*`, `--sito-ui-load-error-radius` and the
  `.sito-ui-loading-in` class. Reduced motion keeps the delay but drops the
  fade and pulse (5dedaeb).

## 0.14.1 - 2026-12-09

### Fixed

- `Dialog` and `ContextMenu` record whether the control that opened them was
  focus-visible. On close, a keyboard-opened trigger (or one inside another
  dialog) gets focus back with its ring; a mouse-opened trigger (for example a
  clickable card) is not refocused, so no ring appears even after Escape
  (e569f83, 1868d93).

### Security

- Override `glob` to 14.0.6 (dev-only, Storybook docgen plugin) (96e2260).

## 0.14.0 - 2026-12-07

### Added

- Stacked dialogs: a `Dialog` (or confirm) opened from inside another shows
  above it while the lower one stays mounted and visible. Only the top dialog
  reacts to Escape, backdrop clicks and Tab; lower dialogs get `inert` and
  `data-covered`. Each layer adds its stack index to
  `--sito-ui-z-index-dialog` (through `--sito-ui-dialog-layer`). Closing the
  top dialog returns focus to the control that opened it, inside the dialog
  below. New `StackedConfirm` story (#80, d49eb4a).

### Fixed

- `Tooltip` opens on focus only when that focus came from keyboard navigation
  (Tab, Shift+Tab, arrows, Home, End). It no longer opens when a clicked
  trigger keeps focus and a key is pressed, or when an app restores focus with
  `el.focus()` after Escape or a shortcut. The open state is now the
  `data-keyboard-focus` attribute on `.sito-ui-tooltip` instead of
  `:has(:focus-visible)`; clicking the trigger closes it (#85, 69e2c5a).

## 0.13.0 - 2026-12-06

### Changed

- Buttons are no longer pill-shaped: `--sito-ui-radius-pill` now defaults to
  `var(--radius-lg, 0.5rem)` (soft square) instead of `1.5rem`. It applies to
  `Button` and to `IconButton` with content. The token name is unchanged; set
  it at `:root` (for example `1.5rem`) to restore the previous look
  (32d3b2e).
- Icon-only `IconButton` stays circular (width = height) through
  `--sito-ui-radius-round`; `Spinner` is unchanged. `--sito-ui-radius-dialog`
  is unchanged (32d3b2e).

## 0.12.0 - 2026-11-12

### Added

- `ContextMenuSubmenu`: a row with a chevron that opens a nested flyout menu
  (`aria-haspopup="menu"`, `aria-expanded`). Opens on hover, ArrowRight, Enter
  or Space; ArrowLeft / Escape close it and return focus to the row; a
  `--sito-ui-context-menu-submenu-close-delay` (140ms) grace lets the pointer
  reach the flyout. The flyout is portaled, flips left when there is no room
  on the right and is clamped to the viewport; presses inside it count as
  inside the menu. Submenus can nest. `CONTEXT_MENU_SUBMENU_SELECTOR` matches
  flyouts for apps that own outside-press dismissal.
- `ContextMenuItem` `checked`: `role="menuitemcheckbox"` with `aria-checked`,
  and a trailing check mark when `true`.
- `ContextMenuItem` `color="error"` (`CONTEXT_MENU_ITEM_COLORS`) for
  destructive rows, using the `--sito-ui-color-error-*` tokens.
- Tokens `--sito-ui-size-context-menu-indicator` and
  `--sito-ui-size-context-menu-submenu-min-width`.

### Changed

- Hovering a context-menu item focuses it, so pointer and keyboard share one
  current row.
- `ContextMenuItem` `color` now only accepts `"default" | "error"` (it was the
  unused HTML `color` attribute).

## 0.11.0 - 2026-11-12

### Changed

- `Toast` and `ToastProvider` default to the `filled` variant: success, error,
  warning and info toasts take their color as background instead of a colored
  stripe. Filled toasts (including `default`) have no accent stripe, only the
  thin border. Pass `variant="accent"` to keep the stripe.
- A toast updated in place (e.g. "Saving…" → "Saved") fades to its new
  color instead of switching at once; no transition with `prefers-reduced-motion`.
- A removed toast icon (e.g. the spinner when "Saving…" becomes "Saved")
  shrinks and fades out while the message slides into its place
  (`--sito-ui-toast-icon-exit-duration`, 600ms).

### Added

- `Toast` `color: "info"` (`TOAST_COLORS.INFO`), using the
  `--sito-ui-color-info-*` tokens in the accent and filled variants.

## 0.10.3 - 2026-11-11

### Fixed

- Toasts grow with their message instead of a fixed 22rem width, so short
  messages stay on one line when there is room. Width goes from
  `--sito-ui-size-toast-width` (min, 22rem) to the new
  `--sito-ui-size-toast-max-width` (28rem), capped by the screen width.

## 0.10.2 - 2026-11-05

### Fixed

- `Button` (and `IconButton`) press feedback uses the standalone `scale`
  property instead of `transform`, like `sito-ui-pressable`. A consumer
  `transform` is now kept while the button is pressed: an icon button centred
  with `translateY(-50%)` (e.g. a password toggle) no longer drops half its
  height on press, also with reduced motion.

## 0.10.1 - 2026-10-28

### Fixed

- Type declarations work with `moduleResolution: "node16"` / `"nodenext"`:
  relative specifiers in `dist/**/*.d.ts` now end in `.js` or `/index.js`
  (TS2834 before). Bundler resolution is unaffected (#64).

### Added

- `pnpm dist:check` (`scripts/check-dist.mjs`), run in CI after the build:
  package.json entry paths exist, `dist/*.cjs` parses as CommonJS, and no
  `.d.ts` relative specifier lacks an extension (#64).

## 0.10.0 - 2026-10-28

### Added

- `sito-ui-pressable` utility class: gives any clickable element the same
  press feedback as `Button` (scale while `:active`, skipped when disabled or
  `aria-disabled="true"`, off with reduced motion). Tuned with
  `--sito-ui-pressable-active-scale` (`0.97`). Uses the standalone `scale`
  property, so the element's own `transform` is kept.
- `Icon` atom: renders any glyph and blurs between glyphs when it changes
  (old glyph fades out with blur, new one fades in). Same glyph re-renders do
  not animate; `iconKey` sets the identity explicitly. Tuned with
  `--sito-ui-icon-swap-duration` (`200ms`), `--sito-ui-icon-swap-blur` (`4px`)
  and `--sito-ui-icon-swap-scale` (`0.8`); reduced motion swaps at once.
  Decorative unless it gets a `label`.
- `IconButton` renders its `icon` through `Icon`, so icon toggles animate, and
  takes `iconKey`.

### Changed

- Source, tests and stories follow atomic design: `components/atoms`
  (`Spinner`, `Button`, `IconButton`, `Tooltip`), `components/molecules`
  (`DialogActions`, `Toast`, `ContextMenu`) and `components/organisms`
  (`Dialog`, `ToastProvider`). `DialogActions` and `ToastProvider` now have
  their own folders and stylesheets. Story titles move from `Primitives/…` to
  `Atoms/…`, `Molecules/…` and `Organisms/…`. Public exports, class names and
  the built `styles.css` rules are unchanged.
- Cross-folder imports in source, tests and stories use the `@/` alias for
  `src/` instead of `../` paths. Published files keep relative paths.

## 0.9.1 - 2026-10-27

### Fixed

- `Dialog` and `ContextMenu` size with `100dvh` (keeping `100vh` as fallback),
  so mobile browser toolbars no longer hide the bottom of the dialog and its
  `DialogActions` (#61).
- Bumped the `brace-expansion` override to `1.1.21` (dev-only, fixes
  GHSA-q2hr-2g5m-vwhr).

## 0.9.0 - 2026-10-25

### Added

- `Toast` takes `variant`: `accent` (default) or `filled`, per toast or as
  `ToastProvider`'s default. Filled success, error and warning toasts use the
  color's `-default` token as background and its `-text` token for text,
  icon, action and close; `default` toasts keep the surface (#58).
- `--sito-ui-toast-accent-width` and `--sito-ui-toast-accent-border` size and
  color the toast's left stripe, so it can become a plain border with tokens
  only (#56).
- `ContextMenu` animates its exit: it stays mounted with
  `data-state="closed"` for `--sito-ui-motion-duration-normal` (fade and
  scale), takes no pointer or keys meanwhile, and gives focus back to the
  trigger when closing starts. Reduced motion skips the animation (#59).

## 0.8.0 - 2026-10-20

### Added

- `Tooltip` takes an optional `hotkey`: the control's keyboard shortcut, shown
  after the label in a `<kbd>` themed with `--sito-ui-tooltip-hotkey-*` tokens.

## 0.7.0 - 2026-10-20

### Added

- Added `Toast`, `ToastProvider`, and `useToast`: generic notifications with
  `default`, `success`, `error`, and `warning` colors, optional icon and
  action, auto-dismiss that pauses on hover and focus, update in place,
  Escape to dismiss, a stack limit, six placements, and enter and exit
  transitions themed with `--sito-ui-toast-*` tokens (#53).
- `Dialog`'s header (title and close button) stays visible while a tall dialog
  scrolls (#51).
- `DialogActions` stays visible at the bottom while a tall dialog scrolls
  (#52).

### Fixed

- Defined `--sito-ui-dialog-max-width` (`32rem`) in `theme.css`, with the same
  fallback in the dialog styles, so dialogs no longer shrink or grow to fit
  their content (#50).

## 0.6.1 - 2026-10-19

### Fixed

- Fixed `DialogActions` types so `primaryProps`, `cancelProps`, and
  `extraActions` accept polymorphic `as` values such as anchors and router
  links (#48).
- Added TypeScript checks for tests to CI.

## 0.6.0 - 2026-10-19

### Added

- Added `Tooltip`: shows a label on pointer hover or keyboard focus, stays
  inside the viewport, dismisses with Escape and is themed with
  `--sito-ui-tooltip-*` tokens (#43).
- Added built-in `Dialog` enter and exit transitions, with configurable motion
  tokens and delayed unmounting through `exitDurationMs` and
  `onExitComplete` (#46).
- `DialogActions` accepts `primaryProps` and `cancelProps` (including `as` and
  link attributes), so either action can render as a link (#45).
- `Dialog` accepts `closeButtonColor` to set the close button color (#44).

### Changed

- `Dialog`'s close button now uses the neutral text color instead of always
  `error`. Pass `closeButtonColor="error"` for the previous red button (#44).
- `DialogActions`' `cancelText` and `onCancel` are optional; omit `cancelText`
  to leave out the cancel action (#45).
- `Dialog`'s `exitDurationMs` now defaults to the
  `--sito-ui-dialog-exit-duration` token (`180ms`), instead of `0` (immediate
  unmount). Dialogs now animate on close and unmount and call `onExitComplete`
  after 180ms. Pass `exitDurationMs={0}` for the previous immediate behavior
  (#46).
- The built-in dialog animation uses unlayered CSS and overrides consumer
  animation utilities on the dialog and backdrop. Consumers with their own
  dialog animation should remove it or set the dialog duration tokens to `0ms`
  (#46).

## 0.5.1 - 2026-10-17

### Changed

- Made button press feedback faster with dedicated motion tokens and a stronger
  scale for `IconButton` (#41).

### Fixed

- Disabled button press scaling and its transform transition when the user
  prefers reduced motion (#40).

## 0.5.0 - 2026-10-16

### Added

- `Button` and `IconButton` accept a polymorphic `as` prop to render an anchor
  (`as="a"`) or a router link (`as={Link}`) with the same classes, sizes,
  variants and colors (#37). Props and `ref` follow the rendered element.
  Disabled or loading links get `aria-disabled="true"`, leave the tab order
  and block navigation. `type` only defaults on `<button>`.
- Exported `ButtonOwnProps`, `ButtonRef` and `IconButtonOwnProps` types.
  `ButtonProps` and `IconButtonProps` take an optional element type parameter
  (default `"button"`).

### Changed

- Button hover, active and pointer styles use
  `:not(:disabled):not([aria-disabled="true"])` instead of `:enabled`, so they
  also apply to links. Buttons drop `text-decoration`.
- `Button` and `IconButton` take `ref` as a regular prop (React 19) instead of
  `forwardRef`. Usage is unchanged; `ref` points to the rendered element.

## 0.4.2 - 2026-10-09

### Fixed

- Fixed native `<select>` options rendering with unreadable colors in dark
  themes (#1). Added the `--sito-ui-color-scheme` token (default `light`),
  applied as `color-scheme` on `:root` and `select`. Dark themes should set
  `--sito-ui-color-scheme: dark`.

## 0.4.0 - 2026-08-30

### Added

- Added `ContextMenu`, `ContextMenuItem`, and `ContextMenuSeparator` primitives
  with portal rendering, viewport clamping (`clampToViewport`,
  `viewportPadding`), configurable dismissal (`closeOnEscape`, `closeOnTab`,
  `closeOnPointerDownOutside`), focus restore on close, and roving keyboard
  navigation (`ArrowUp`, `ArrowDown`, `Home`, `End`).
- Added `ContextMenuItem` `leading` and `shortcut` slots, plus exported
  `ContextMenuProps`, `ContextMenuItemProps`, `ContextMenuSeparatorProps`, and
  `ContextMenuPosition` types.
- Added `useContextMenu` hook (`open`, `position`, `payload`, `openAt`,
  `close`) with the exported `UseContextMenuReturn` type.
- Added `Spinner` primitive for indeterminate progress. It is decorative by
  default (`aria-hidden`) and becomes `role="status"` with an accessible name
  when `label` is provided. Exported `SpinnerProps`.
- Added public constants `BUTTON_VARIANTS`, `BUTTON_COLOR_VARIANTS`,
  `BUTTON_SIZES`, `ICON_BUTTON_SIZES`, and `DIALOG_INITIAL_FOCUS`.
- Added CSS tokens for the context menu (`--sito-ui-size-context-menu-*`,
  `--sito-ui-radius-context-menu*`, `--sito-ui-shadow-context-menu`,
  `--sito-ui-z-index-context-menu`, `--sito-ui-context-menu-disabled-opacity`,
  `--sito-ui-font-size-context-menu-shortcut`) and `--sito-ui-color-text-muted`.
- Added generic spinner tokens `--sito-ui-size-spinner`,
  `--sito-ui-spinner-border-width`, `--sito-ui-motion-duration-spinner`, and
  `--sito-ui-motion-duration-spinner-reduced`.
- Added tests for `ContextMenu`, `Spinner`, and `useContextMenu`, and a
  `Spinner` Storybook story.
- Added `pnpm-workspace.yaml` mirroring the `package.json` `pnpm` overrides in
  preparation for pnpm 11.

### Changed

- Updated `Button` to render its loading indicator with `Spinner`; the
  `sito-ui-button__spinner` class and `data-sito-ui="button-spinner"` hook are
  preserved.
- Updated `--sito-ui-size-button-spinner`,
  `--sito-ui-button-spinner-border-width`, `--sito-ui-motion-duration-spin`,
  and `--sito-ui-motion-duration-spin-reduced` to alias the new spinner tokens
  (existing overrides keep working).
- Updated `ARCHITECTURE_RULES.md` and the README with the new primitives, hook,
  constants, and token docs.
- Marked `esbuild` as an ignored built dependency in the pnpm config.

## 0.3.3 - 2026-07-17

### Added

- Added `headerClassName`, `titleClassName`, and `closeButtonClassName` to
  `Dialog` so higher-level wrappers can customize its header, title, and close
  button styles.
- Added test coverage for the new `Dialog` class hooks and stacked-dialog
  dismissal behavior.

### Fixed

- Updated stacked dialogs so only the topmost dialog handles Escape and
  backdrop dismissal.
- Prevented a background dialog from restoring focus while a dialog above it
  is still active.

## 0.3.1 - 2026-07-15

### Added

- Added per-size icon tokens for `IconButton`
  (`--sito-ui-size-icon-button-icon-sm`, `-md`, `-lg`) so each container size
  gets a matching default icon size (`16px`, `20px`, `24px`).

### Changed

- Updated `IconButton` size classes to set the icon size from the new per-size
  tokens, while `iconSize` / `--sito-ui-icon-button-icon-size` still override a
  single button.
- Updated the README `IconButton` sizing docs with the default icon sizes and
  token override guidance.
- Updated dependencies via `pnpm-lock.yaml` refresh.

## 0.3.0 - 2026-07-10

### Added

- Added `Dialog` exit-transition support with `exitDurationMs`,
  `onExitComplete`, `DialogState`, and `data-state`/state class hooks.
- Added `Button` size support with `size="sm" | "md" | "lg"`, exported
  `ButtonSize`, and CSS tokens for 32px, 40px, and 48px button heights.
- Added `IconButton` container size support with `size="sm" | "md" | "lg"`,
  exported `IconButtonSize`, and separate `iconSize` control for the icon.
- Added Vitest and Testing Library setup with coverage for `Button`,
  `IconButton`, `Dialog`, `DialogActions`, and `useDialog`.
- Added Storybook setup and primitive stories for `Button`, `IconButton`,
  `Dialog`, and `DialogActions`.

### Changed

- Updated `IconButton` to adapt to visible content while preserving circular
  icon-only buttons.
- Updated `IconButton` loading and icon styling so icon size stays independent
  from the container size.
- Updated `Button` size styling so size controls both padding and explicit
  height.

### Fixed

- Ignored generated `storybook-static` output.

## 0.1.0 - 2026-07-09

### Added

- Added a `format` script to run Prettier with `prettier . --write`.
- Added a GitHub Actions workflow for linting, format checking, and building.
- Added Dependabot configuration for npm dependencies and GitHub Actions updates.
- Added JSDoc descriptions for the dialog components, dialog utilities, `useDialog`, and `classNames`.

### Changed

- Restored `DIALOG_INITIAL_FOCUS` as a const object and derived `DialogInitialFocus` from it.
- Removed the deprecated TypeScript `baseUrl` option from `tsconfig.json`.
- Updated enabled buttons to use `cursor: pointer` while keeping disabled buttons as `not-allowed`.

### Fixed

- Imported the dialog focus helpers and selector constants used by `Dialog`.
- Replaced the loose `any` JSDoc annotation in `classNames` with the concrete parameter description.
