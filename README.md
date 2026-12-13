# Animate Concepts

I’d read a paragraph, understand every word, then close the book and realize I couldn’t picture what was happening.

I built **Animate Concepts** so I could ask Codex a question in any subject and get an animation I could pause, rewind, and experiment with. A short explanation helps me put what I’ve seen into words.

**[Try both interactive demos in your browser](https://nigmat-future.github.io/animate-concepts/)** · [Download the offline version](https://github.com/Nigmat-future/animate-concepts/raw/main/skills/animate-concepts/assets/index.html)

## What changes when you switch off an enhancer?

Here’s one of the biology examples. Each vertical mark is a moment when the cell starts copying the same gene into RNA.

```text
                     Same time window
Enhancer on      ────│────│────│────│────   4 starts
Enhancer off     ────│───────────────────   1 start
No promoter      ────────────────────────   0 starts
```

In this model, switching off the enhancer changes **how often** transcription starts. The promoter still helps determine **where** it starts. The counts are illustrative.

[Try switching the enhancer off](https://nigmat-future.github.io/animate-concepts/skills/animate-concepts/assets/#promoter) at the end of the animation. Then remove the only promoter and watch the same interval again.

## How can two distant sites on DNA meet?

```text
Before folding          As the loop grows

                               ╭─────╮
                               │     │
                               │     │
──A───────────B──      ──A╯     ╰B──
```

Trace the strand from A to B. As a protein complex called cohesin draws the strand into a loop, the two sites get closer in space. The number of DNA bases between them stays the same.

[Drag the timeline to grow the loop](https://nigmat-future.github.io/animate-concepts/skills/animate-concepts/assets/#cohesin) and compare the yellow gap with the path along the strand. Both demos include references and explain what the models leave out.

## Try it with something you’re studying

Copy the [animate-concepts folder](skills/animate-concepts) into `~/.codex/skills/` and start a new Codex session. Ask your question normally, or use `$animate-concepts` to call the skill directly.

**Physics**
> $animate-concepts Why does a guitar string sound higher when I press down on a fret? Let me move my finger and watch the string vibrate.

**Economics**
> $animate-concepts What happens to the price of coffee after a bad harvest? Let me change the supply while demand stays fixed.

**Computer science**
> $animate-concepts Walk me through binary search. Let me guess which half gets ruled out before each step.

<details>
<summary>How it works</summary>

The [skill instructions](skills/animate-concepts/SKILL.md) guide Codex through choosing a useful comparison, synchronizing captions and checking the result. The example player uses HTML, SVG and JavaScript in a single offline file. With Chrome and playwright-core installed, run `node check.cjs` from the repository root to check both demos.

</details>
