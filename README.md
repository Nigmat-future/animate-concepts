# Animate Concepts

I’d read a paragraph, understand every word, then close the book and realize I couldn’t picture what was happening.

I built **Animate Concepts** so I could ask Codex a question in any subject and get an animation I could pause, rewind, and experiment with. A short explanation helps me put what I’ve seen into words.

**[Mathematics](https://nigmat-future.github.io/animate-concepts/riemann/)** · **[Biology](https://nigmat-future.github.io/animate-concepts/)** · [Download the biology demos](https://github.com/Nigmat-future/animate-concepts/raw/main/skills/animate-concepts/assets/index.html)

## What do the zeros of the zeta function have to do with primes?

[![The red curve follows the blue jumps more closely as the animation adds up to 80 conjugate pairs of zeta zeros.](previews/riemann.gif)](https://nigmat-future.github.io/animate-concepts/riemann/)

The blue curve tracks fluctuations in a weighted count of primes and prime powers. Each pair of zeros adds a wave to the red curve. Watch what happens near the jumps as more waves come in.

[Explore the Riemann hypothesis](https://nigmat-future.github.io/animate-concepts/riemann/) · [Watch with English narration](https://nigmat-future.github.io/animate-concepts/riemann/Riemann-narrated.mp4) · [Silent version](https://nigmat-future.github.io/animate-concepts/riemann/Riemann.mp4)

## How can two distant sites on DNA meet?

Watch the orange and green dots. Can you tell which distance is getting shorter?

[![Cohesin draws chromatin into a loop. The orange and green sites move closer in space while their distance along DNA stays constant.](previews/cohesin.gif)](https://nigmat-future.github.io/animate-concepts/skills/animate-concepts/assets/#cohesin)

The yellow line measures the gap in space. Now trace the strand around the loop. As the protein complex cohesin draws more chromatin into the loop, the gap shrinks, but the number of DNA bases between the dots stays the same.

[Pause and scrub through the loop forming](https://nigmat-future.github.io/animate-concepts/skills/animate-concepts/assets/#cohesin)

## What changes when you switch off an enhancer?

Watch the yellow ticks at the bottom. Each one marks a time when the cell starts copying the gene into RNA.

[![RNA polymerase starts at the same site four times with the enhancer active and once with it inactive in this illustrative model.](previews/transcription.gif)](https://nigmat-future.github.io/animate-concepts/skills/animate-concepts/assets/#promoter)

When the orange enhancer turns gray, the count drops from four starts to one. The promoter still helps determine **where** transcription begins. In this example, the enhancer changes **how often** it begins. The counts are illustrative.

[Switch the enhancer on and off yourself](https://nigmat-future.github.io/animate-concepts/skills/animate-concepts/assets/#promoter), then try removing the only promoter. Both interactive demos include references and explain what the models leave out.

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
