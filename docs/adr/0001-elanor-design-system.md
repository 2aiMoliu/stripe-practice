# Use Elanor for the UI and reject generated UI slop

We build every screen with `@earendil-works/elanor-react` components and `@earendil-works/design-tokens` semantic tokens, and audit new UI against the [LLM UI Smells checklist](https://gist.githubusercontent.com/birep/bb865b2799d3f86d55fde62d7911afbb/raw/04209d873644a6026f8483af1fb2ee0c49fab04e/LLM_UI_SMELLS.md): no monospace eyebrows, stack leakage in copy, perpetual status badges, purple/aurora gradients, decorative emojis, marketing verbs, or nested bordered cards. We chose Elanor over hand-written Tailwind utilities so layout, typography, and color stay cohesive and motivated instead of converging on generic template styling.

## Considered Options

- Bespoke Tailwind utilities with custom colors and shadows: rejected because unconstrained styling drifts toward the generic patterns in the checklist and carries ongoing maintenance cost.
- Elanor components and tokens: accepted; the design system constrains visual choices to a coherent palette and functional component APIs, and the checklist guards against decoration for its own sake.

## Consequences

- Add new UI with Elanor components and `semantic.*` tokens; do not reintroduce Tailwind or ad-hoc CSS colors.
- Keep user-facing copy literal and about the user's task, not the tech stack.
- Treat badges, animation, and borders as state or hierarchy signals only.
