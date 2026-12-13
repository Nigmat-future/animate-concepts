# Animate Concepts

A Codex skill for learning through interactive animations. Watch a mechanism unfold, change one condition, then read a short explanation.

**[Play the demos](https://nigmat-future.github.io/animate-concepts/)** · [Download the offline player](https://github.com/Nigmat-future/animate-concepts/raw/main/skills/animate-concepts/assets/index.html)

## Two questions about gene regulation

1. [Promoter vs. enhancer](https://nigmat-future.github.io/animate-concepts/skills/animate-concepts/assets/#promoter) — Jump to the end and switch off the enhancer. Does transcription start somewhere else or less often?
2. [Cohesin and loop extrusion](https://nigmat-future.github.io/animate-concepts/skills/animate-concepts/assets/#cohesin) — Follow two sites on a strand of chromatin. How can the gap shrink while the distance along DNA stays constant?

Both models are schematic. Each demo includes its assumptions and scientific references.

## Use in Codex

Copy the [animate-concepts folder](skills/animate-concepts) into ~/.codex/skills/ and start a new session. Codex can select the skill automatically, or you can invoke it directly.

> $animate-concepts Show me why the Moon has phases. Let me drag the Moon around Earth and see the view from the ground.

> $animate-concepts Compare three learning rates in gradient descent from the same starting point.

The [skill instructions](skills/animate-concepts/SKILL.md) cover scene design, comparisons, captions and verification. The example player uses native HTML, SVG and JavaScript. To run the browser check with Chrome and playwright-core installed, run node check.cjs from the repository root.
