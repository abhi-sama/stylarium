# Design system brief

## How to use this
You are an AI model. Generate a design system from this brief. It says what to cover and leaves colors, sizes and other values open.

1. First ask about the product, its users, platforms and existing brand.
2. Cover every item. If one does not apply, say why.
3. Choose values only while generating, and explain each choice.
4. Treat every platform and screen size equally.

## Principles and priorities
- Start with people and their tasks, not with components.
- Make every element earn its place.
- Be consistent, not uniform: adapt to the platform, context and product.
- Give the product its own character.
- Be honest about status, limits and costs, and keep people in control.

When goals conflict, decide in this order:
1. Safety, privacy, honesty and accessibility.
2. The person's goal, understanding and control.
3. Familiarity, reliability and efficiency.
4. Consistency, maintainability and performance.
5. Visual identity and delight.
6. Novelty and trends.

## What to deliver
- **A visual style guide:** one self-contained HTML page that opens in any browser, showing colors and themes, typography, spacing, icons, and every component with its variants and states, using real example content. It must work on all screen sizes and print cleanly to PDF. Show it, do not only describe it.
- A separate tokens file that the page uses.
- **A rule for later pages:** any person or AI builds new pages only from these tokens, components and patterns. If something is missing, propose it and add it to the system; do not invent a one-off.
- Build in small steps: tokens first, then foundations, then components in groups. Say what is still missing after each step.
- Design principles.
- Design tokens in the Design Tokens Community Group format.
- For each component: purpose, anatomy, variants, sizes, states, behavior, keyboard and screen reader support, content rules, and code or specs.
- Usage guidance with do and don't examples, plus patterns.
- Accessibility to WCAG 2.2 level AA, checked on whole pages and complete multi-step tasks, not only single components, with test scope and gaps stated.
- A changelog and component status (experimental, ready, deprecated).
- A short DESIGN.md file (the open format from google-labs-code/design.md, still alpha) so AI coding tools can follow the system. Name one master source for design values and generate the others from it.

## References
Use these for inspiration and for building. Before building, say which you will use and why, and ask if unsure. Style everything with this system's tokens. Check each license, price and maintenance status first. If you cannot open a link, say so and treat it as unverified. Never use a component until its license is confirmed from the source.

**Component choice rule**
- Start with open source components, and confirm the license before using anything.
- If a paid or closed component is clearly better, suggest it. Name it, link it, say why it is better, give its price and license, and name the closest open source option. Let the user choose.
- If the user chooses the paid one, use it only after they confirm they have the license.
- If they only like its look, ask for screenshots or images and build an original component with a similar feel, without copying their code, assets or exact design.
- Also ask: "Is there a component or look you like that I should consider? Please share screenshots or images." Continue without them if there are none.

**Foundations and accessible primitives** (build on either Base UI or Radix, not both)
- shadcn/ui, https://ui.shadcn.com/ : editable, accessible components as a base for your own system. License: MIT.
- Base UI, https://base-ui.com/react/overview/quick-start : unstyled accessible primitives. License: MIT.
- Radix UI, https://www.radix-ui.com/ : accessible primitives. License: MIT.

**Specific components**
- Sonner, https://sonner.emilkowal.ski/ : toast notifications. License: MIT.
- Vaul, https://vaul.emilkowal.ski/ : drawer. Its repository says it is unmaintained. License: MIT.
- cmdk, https://github.com/dip/cmdk : command menu. License: MIT.
- NumberFlow, https://number-flow.barvian.me/ : animated numbers. License: MIT.

**Dashboards and data**
- Tremor, https://www.tremor.so/ : charts and dashboards. License: Apache 2.0.
- BoardUI, https://www.boardui.com/ : data-heavy dashboards and AI interfaces. License: not confirmed.

**AI and agent interfaces**
- Beautiful UI, https://www.beautifului.dev/ : chat, thinking and approval pieces. License: MIT, verified in its license file; its sidebar uses a paid icon set.
- affectUI, https://www.affectui.com/ : agent runs, approvals and chat. License: free items MIT, Pro items under a separate paid license; read its terms.

**Motion and visual flair** (use sparingly, respect reduced motion)
- Animate UI, https://animate-ui.com/ : adds motion to shadcn-style components. License: MIT with Commons Clause, do not sell or redistribute the components.
- Magic UI Pro, https://pro.magicui.design/ : paid landing page sections. License: paid; the separate free Magic UI library is MIT.
- Aceternity UI, https://ui.aceternity.com/ : animated landing page blocks. License: own license and paid plans, verify.
- Skiper UI, https://skiper-ui.com/ : unusual animated components, free and paid. License: not confirmed.
- React Bits, https://reactbits.dev/ : animated text, backgrounds and interactions. License: MIT with Commons Clause, read the terms.
- Bencho, https://bencho.dev/ : interactive components and micro-interactions. License: free blocks MIT and paid Pro, reported by third parties, verify.

**Craft guidance**
- Emil Kowalski's skills, https://github.com/emilkowalski/skills : agent skills for interface and animation quality. License: MIT.

## 1. Design philosophy and foundations
- [ ] **Principles, scope and platforms:** what the system optimizes for and covers, including web, mobile, tablet, desktop and email.
- [ ] **Visual style:** one recognizable look and feel, adapted to each platform and context.
- [ ] **Typography:** fonts and fallbacks, type scale, weights, line heights, numbers in data, scripts users need.
- [ ] **Spacing and density:** one scale, with compact and comfortable options.
- [ ] **Grid and layout:** columns, gutters, maximum width, breakpoints, orientation.
- [ ] **Icons:** one style, set sizes, filled and outline rules, mirroring for right-to-left.
- [ ] **Borders and dividers:** widths, styles, and when to use a border instead of a shadow.
- [ ] **Shadows, corners and layers:** elevation, layer order, corner radius, depth in dark mode.
- [ ] **Motion:** durations, easing, reduced motion.
- [ ] **Imagery and illustration:** aspect ratios, avatars, placeholders, broken images.
- [ ] **Evidence:** Base decisions on user needs, test with real users including disabled people, and improve from feedback.
- [ ] **Inclusion:** Plain respectful language, varied imagery, no assumptions about gender, culture or ability.
- [ ] **Hierarchy:** Each view has a clear purpose, a main action and the most important content first.
- [ ] **Ask and show only what is needed:** Justify every field and element, and never ask twice.
- [ ] **Motion purpose:** Every animation explains a change or is removed; frequent and keyboard actions feel instant.
- [ ] **Motion behavior:** Interruptible, never blocks input, starts from its source, and exits are designed like entrances.
- [ ] **Motion control:** One place to reduce or turn off motion, with a calmer form that keeps the meaning.
- [ ] **Ambient effects:** Pause control, pause off screen, fallback, and hidden from assistive tools if decorative.
- [ ] **Response and stability:** Acknowledge input immediately; avoid disruptive movement; live updates keep focus, context and reading place; reserve space for late content.
- [ ] **Sound and vibration:** Optional, purposeful and never the only signal.

## 2. Color
- [ ] **Palette:** brand, neutral, status and data colors, each with a range of shades.
- [ ] **Color roles:** background, surface, raised surface, text levels, border, divider, icon, link, focus, overlay.
- [ ] **Multiple color themes:** any number (eight or more), with the same shades and roles. Components use roles, never a specific color.
- [ ] **Theme switching:** identical token names in every theme, each in light and dark, all tested.
- [ ] **Light and dark hues:** choose readable text color for each.
- [ ] **User or customer chosen color:** generate shades, check readability, fall back for extreme or error-like colors.
- [ ] **Interaction colors:** default, hover, pressed, selected, visited, focus, disabled.
- [ ] **High contrast and forced colors:** a high contrast theme, plus testing when the system replaces colors.
- [ ] **Color collisions:** theme, status and chart colors must not be confused.

## 3. Status
- [ ] **Core:** success, warning, error, info, neutral, each with background, border, text and icon.
- [ ] **Workflow:** draft, pending, in progress, in review, approved, rejected, blocked, on hold, cancelled, expired, archived, completed.
- [ ] **System and people:** online, offline, away, busy, syncing, saved, failed to save, new, beta, deprecated.
- [ ] **Severity:** critical, high, medium, low, none, clear without color.
- [ ] **Never color alone:** always a label or icon.
- [ ] **Placement:** badges, tags, tables, forms, toasts, banners, inline messages, charts, dots.

## 4. Data and analysis
- [ ] **Categorical colors:** fixed order, same color for a category everywhere, overflow grouped as Other.
- [ ] **Sequential colors:** a steady light-to-dark order, with the direction checked per theme (in dark themes, lighter usually means more).
- [ ] **Diverging colors:** two hues around a neutral middle.
- [ ] **Comparison:** against a previous period or target.
- [ ] **Trends:** gaps, partial periods, forecasts, time zones.
- [ ] **Part of a whole:** tiny parts and rounding.
- [ ] **Distribution and correlation:** outliers and overlapping points.
- [ ] **Funnel and flow:** drop-off, cohorts.
- [ ] **Summary cards:** value, unit, change, direction, period; up is not always good.
- [ ] **Chart parts:** title, axes, gridlines, legend, tooltip, labels, reference lines, highlighting.
- [ ] **Chart states:** loading, no data, no results, partial, error, outdated, one point, zero and negative.
- [ ] **Number and date formats:** currency, percent, large numbers, decimals, missing values, locale.
- [ ] **Chart accessibility:** patterns or labels, keyboard access, text summary, table view.
- [ ] **Dashboard layout:** order by importance; quick-glance and exploration views.
- [ ] **Chart interaction:** filter, zoom, drill down, linked charts.
- [ ] **Annotations and targets:** averages, peaks, goals, thresholds.
- [ ] **Data trust:** last updated, source, definitions, estimated or partial data.
- [ ] **Export and print:** file or image export, readable without color.
- [ ] **Text equivalent:** Every visual chart, timeline or map has a text version of its trends, relationships and caveats, plus access to the data.
- [ ] **Live data:** Scales and positions stay stable, and reading is not interrupted by updates or auto-scroll.
- [ ] **Ranked lists and status history:** Sort order, labels, missing and zero values, keyboard access.

## 5. Tokens and naming
- [ ] **Design tokens:** shared by design and code, in raw, meaning-based and component layers.
- [ ] **Token naming:** by purpose, in one pattern of category, role, variant and state.
- [ ] **Theming:** themes change token values, not components.
- [ ] **Shared token format and build:** one source that generates output for each platform.
- [ ] **No product name** in tokens or component names.
- [ ] **Neutral code prefix** that survives a rename.
- [ ] **One central product name and logo**, including emails, favicon and app icon.

## 6. Components
- [ ] **Buttons:** primary, secondary, tertiary, destructive, icon only, loading, split, full width.
- [ ] **Form controls:** text, number, password, search, text area, select, multiselect, combobox, checkbox, radio, switch, slider, date and time, file upload.
- [ ] **Form scenarios:** required, optional, help text, validation timing, error summary, read-only, autofill, unsaved changes.
- [ ] **Tables and lists:** sort, filter, search, pages, bulk select, row actions, sticky header, many columns, empty and loading.
- [ ] **Cards:** static, clickable, selectable, with or without image, loading and error.
- [ ] **Modals and drawers:** sizes, confirmation, long content, closing, focus handling, small screens.
- [ ] **Navigation:** top bar, sidebar, bottom bar, tabs, breadcrumbs, menus; active, collapsed, overflow.
- [ ] **Feedback:** toast, banner, inline alert, tooltip, popover, progress bar, spinner, skeleton.
- [ ] **Display and disclosure:** accordion, avatar, badge and tag, link, divider, step indicator, carousel, tree view.
- [ ] **More components:** button group, segmented control, pagination, color picker, rating, rich text editor, date picker, list, empty state, header, footer, hero, quote, video and media, skip link.
- [ ] **Variants and sizes** for every component.
- [ ] **States:** default, hover, focus, pressed, selected, disabled, read-only, loading, empty, error, success.
- [ ] **Component architecture:** Behavior separate from styling, composable parts, consistent interface, works by default, open to outside control.
- [ ] **Command menu:** Ranking, aliases, groups, loading, empty, nested items and full keyboard use.
- [ ] **Long lists and text:** When to paginate or virtualize; wrap or truncate rules with the full value reachable.
- [ ] **Unavailable actions:** When to hide, disable or make read-only, and explain why.
- [ ] **Overlays and messages:** Visible close control, defined focus on open, close and removal; important messages do not vanish.
- [ ] **Gestures and shortcuts:** Follow the pointer, have a simple alternative, discoverable, off while typing, no clash with system ones.

## 7. AI and agent interfaces (if the product has AI features)
- [ ] **Principles:** Show what the AI is doing, keep the person in control, make actions reversible where possible, show detail only on request, and be honest about uncertainty.
- [ ] **Identification and limits:** How AI features and AI-made content are labeled, what the AI can do, and where it can be wrong.
- [ ] **Asking:** Chat, prompt box, attachments, sources, commands, model choice, voice and dictation, suggestions, prompt history and library.
- [ ] **Answering:** Thinking, streaming, sources and citations, retrieved context, confidence, recommendations, follow-up and message actions.
- [ ] **Editing with AI:** Rewriting selected text, drafts, proposed changes with before and after, review of extracted data.
- [ ] **Planning and long tasks:** Plan review, task list, progress, research runs, queued, scheduled and automated runs.
- [ ] **Acting:** Tool calls, code and data changes, messages sent for the person, control of a screen or computer, connecting accounts and keys.
- [ ] **Human control:** Approval, permission requests, expired or waiting requests, autonomy level, steering, pause, stop, retry, checkpoints and undo.
- [ ] **Multiple agents:** Handoffs, roles, parallel attempts, comparing results, conflicts, routing.
- [ ] **Monitoring:** Activity log, step timeline, run status, summary of what happened while away.
- [ ] **Cost and limits:** Usage, budget, context length, rate limits, switching to another model.
- [ ] **Memory:** What is remembered, why, and how to edit or delete it.
- [ ] **Safety:** Guardrails, what tools and data the AI can reach, untrusted content, self-checks.
- [ ] **Generation states:** Waiting, working, streaming, needs input, stopped, partly done, complete, failed.
- [ ] **Feedback:** Rating, correcting and reporting output.
- [ ] **Evidence and doubt:** Show the source passage, confidence or disagreement beside the decision it affects.
- [ ] **Safe approvals:** Show the exact effect, allow edit then approve, treat no answer as no, and no permanent allow for destructive actions.
- [ ] **Preserve work:** Stop, failure and rewind keep partial results and past attempts.
- [ ] **Before and after:** Preview cost and reach before an action; afterwards show what changed and what cannot be undone.

## 8. Patterns and content
- [ ] **Common flows:** search, filtering, sign-in, settings, onboarding.
- [ ] **Destructive actions and undo:** when to confirm and when to offer undo.
- [ ] **Loading strategy:** skeleton, spinner, progress bar or instant update.
- [ ] **Consistent help:** same place and order on every page.
- [ ] **Voice and writing:** tone, capitalization, button labels, errors, confirmations.
- [ ] **Terms and message templates:** one word per concept; error and empty messages.
- [ ] **Notifications:** Ask permission, match interruption to urgency, per-type controls, marketing opt-in.
- [ ] **Onboarding:** Optional, skippable, resumable and tied to the task.
- [ ] **Multi-step and long tasks:** Progress, go back, save and resume, review before submit.
- [ ] **Personal details:** Names, addresses, phone numbers, dates and payment that accept real-world variety.
- [ ] **Media:** Captions, transcripts, playback controls and no uncontrolled autoplay.
- [ ] **Marketing and account pages:** Pricing, questions, social proof, calls to action, billing, usage and team.

## 9. Platforms and devices
- [ ] **Layout** follows available width, not device name.
- [ ] **Tokens:** same names everywhere; values may change per platform.
- [ ] **Components:** same names and states; behavior adapts to the platform.
- [ ] **Input:** touch, mouse, keyboard, pen; nothing depends on hover.
- [ ] **Targets:** easy to hit, sized for fingers on touch screens.
- [ ] **Navigation and modals:** adapt from sidebars and dialogs to bottom bars and full screen.
- [ ] **Tables and charts:** key information stays reachable on narrow screens.
- [ ] **Forms:** right keyboard for each field; keyboard never hides fields.
- [ ] **Safe areas:** clear of notches and system bars.
- [ ] **Platform habits:** back behavior and system controls.
- [ ] **Code:** platform-neutral tokens for web and native apps.
- [ ] **Testing:** real devices, major browsers, both orientations.
- [ ] **Touch behavior:** No stuck hover, conflicting scroll or swipe, or blocked zoom.
- [ ] **System settings:** Respect text size, contrast, transparency, motion and theme.

## 10. Screen sizes and resolutions
- [ ] Small phones and phones.
- [ ] Tablets, portrait and landscape, and split view.
- [ ] Small laptops and desktops.
- [ ] Large and ultrawide monitors, without stretched text.
- [ ] Short screens, such as a phone on its side.
- [ ] Zoomed-in screens, without losing features.
- [ ] Foldables and resized windows, keeping the user's place and input.
- [ ] Standard and high-density displays, with sharp images and icons.

## 11. Accessibility
- [ ] **Conformance target:** the standard and level.
- [ ] **Contrast:** text, controls, icons and chart shapes, in every theme.
- [ ] **Keyboard:** everything usable without a mouse, in logical order.
- [ ] **Focus:** always visible and never covered.
- [ ] **Screen readers:** names, announced errors and status changes, image descriptions.
- [ ] **Touch targets** that are comfortable to tap.
- [ ] **Alternative to dragging** by click or tap.
- [ ] **Easy sign-in:** no memory puzzle, no repeated entry.
- [ ] **Zoom, reflow and text spacing.**
- [ ] **Testing:** automated and manual, with supported browsers and assistive tools.
- [ ] **Time and flashing:** Enough time to read and act, and no harmful flashing.

## 12. Edge cases
- [ ] **Content extremes:** very long or unbroken text, one item, thousands, missing values.
- [ ] **Empty and first use:** first visit, no results, cleared, no permission.
- [ ] **Failures:** offline, slow, timeout, server error, page not found, expired session, each with a next step.
- [ ] **Languages:** longer translations, right-to-left, non-Latin scripts, plurals, dates.
- [ ] **Degraded loading:** Core tasks still work when scripts, styles, fonts or images fail.
- [ ] **Mixed direction:** What stays left to right, and number formats that components cannot handle.

## 13. Code, distribution and quality
- [ ] **Delivery:** package or copy-in components, install steps, framework and browser support.
- [ ] **Testing:** unit, interaction, accessibility and visual regression tests, run automatically.
- [ ] **Performance:** limits for bundle size, fonts, images and animation.
- [ ] **AI readiness:** machine-readable tokens and component list, with rules agents can follow.
- [ ] **Trust and privacy:** consent, permission requests, sensitive data, no deceptive patterns.
- [ ] **Updates to copied code:** How local edits receive upstream fixes.
- [ ] **Data and energy:** Collect the minimum and limit unnecessary transfer and processing.
- [ ] **Attribution:** Record and meet each borrowed component's terms.

## 14. Documentation, upkeep and rollout
- [ ] **Usage rules:** when to use and not use, with examples.
- [ ] **Live examples** of every variant and state.
- [ ] **Owner** and decision rights.
- [ ] **Change requests and exceptions.**
- [ ] **Contribution and support.**
- [ ] **Design and code sync**, with visual regression tests.
- [ ] **Component status:** experimental, ready, deprecated.
- [ ] **Versions, changelog and deprecation.**
- [ ] **Start small, then pilot** with a real team.
- [ ] **Audit, adoption and migration.**
