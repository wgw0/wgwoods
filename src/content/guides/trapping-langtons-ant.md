---
title: 'Trapping Langton''s ant'
shortTitle: 'Trapping Langton''s ant'
description: 'I asked Claude Code to produce new knowledge instead of summarising old knowledge. It found five new values in an open maths problem, then its last experiment broke its own conjecture.'
pubDate: '2026-12-01'
---

Most of what I ask AI tools to do is summarise. I hand over a report, or a page of notes, or a paper I haven't had time to read, and ask for the short version. I wanted to see what would happen if I asked for the opposite. So I gave Claude Code a single brief. Don't tell me what other people already know, I said. Find out something that nobody knows yet.

It can't run a lab experiment or a survey from my laptop. What it can do is compute. So it went looking for an open question in mathematics where working out the answer would itself be the discovery. It picked a problem about Langton's ant, ran its searches on an ordinary 8-core laptop, and came back with five numbers that hadn't been computed before, a proof about how one of them grows, and a prediction that came true.

Then its final experiment, a search that ran for 10.5 hours, showed that the pattern behind the prediction was wrong. For me, that was the most useful part of the whole exercise.

## The ant and the box

[Langton's ant](https://en.wikipedia.org/wiki/Langton%27s_ant) is a rule for a grid of black and white squares. The ant sits on a square. On a white square it turns right, on a black square it turns left, and either way it flips the colour of the square and steps forward. That's the whole rule.

Started on an all-white grid, the ant scribbles apparently at random for about 10,000 steps, then starts building a straight diagonal "highway" and walks off along it forever. Nobody has proved why it always seems to do this.

![A chaotic blob of grey and dark squares with a regular striped diagonal band leading away from it to the top right](../../assets/guides/trapping-langtons-ant/langtons-ant-highway.png)

*Langton's ant after 11,356 steps on a blank grid: the chaotic phase at the bottom, and the repeating highway it builds once the chaos ends. Image by Ohead ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)), via Wikimedia Commons.*

The question Claude chose is a variation. Fence the ant into a rectangle of k rows and n columns. You can colour every square however you like before it starts, and put the ant on any square facing any way. It's proven that the ant must eventually walk out. How long can you keep it in? Call the longest possible stay S(k,n).

People had already worked on this. The [OEIS](https://oeis.org/A282425), the main online catalogue of integer sequences, has listed the square case since 2017. This year Kossi Roland Etse's paper [*How Long Can the Escaping Ant Be Confined?*](https://arxiv.org/abs/2606.26677) computed S(k,n) exactly for every rectangle up to 9 by 9, corrected an error in the OEIS entry, and ended with open questions. Two of those became the project: compute values for bigger grids, and find out whether the trapping time grows in proportion to the width when the height is fixed.

## Why that question

What interested me was how it chose. It used four tests. The question had to be genuinely open, meaning someone had asked it and left it unanswered. Published answers had to exist, so the code could be checked against them before it produced anything new. The next step had to be possible on 8 cores in hours, not on a supercomputer in months. And it had to be easy to confirm nobody had done it already.

Etse's paper passed all four. It listed what was still open, its table gave about 45 known values to test against, and the OEIS entry had been updated from it only two months earlier. A famous unsolved problem would have failed the third test straight away.

## Searching everything, cleverly

The main tool was an exhaustive search: try every colouring that could matter and keep the best. That guarantees the true answer, but a 5 by 13 grid has 65 squares and 2 to the power 65 colourings, so the search needs shortcuts that don't throw away the right answer.

The neatest one is deciding colours late. A square's colour only matters the first time the ant lands on it, so the program doesn't pick colours up front. When the ant reaches an undecided square, the search splits into a world where it's black and a world where it's white. Squares the ant never visits are never decided at all. Because the ant's rule can be run backwards, the program also undoes a branch by reversing the ant instead of storing copies of the grid, and it only needs to try starts where the ant steps in from the edge. Mirror symmetry cuts the work by about three-quarters, and the rest is split into thousands of jobs across the 8 cores.

Before computing anything new, the program had to reproduce about 40 of Etse's published values, including hard ones such as 6 by 9 = 315. It did.

## What didn't work

Three other approaches were built and abandoned, and I found these as instructive as the results.

The first sliced the grid between two columns and recorded only the rows where the ant crossed the cut, which in theory would make the cost grow with the width of the grid instead of exploding. It matched every value for grids up to 3 rows high, then came up short on 4 by 5 (57 against the true 64). In the real best pattern the ant crosses one cut 14 times, and keeping track of that many crossings made the method too expensive.

The second, simulated annealing, flips one square at a time and keeps any change that traps the ant longer. It reached only 466 on the 9 by 9 grid, where the true answer is 679. The best patterns need many squares to be right at once, and changing one square at a time never finds them. A hybrid search did better but still fell short from 8 by 8 upwards, and the 10 by 10 square stayed out of reach. With the search cost multiplying by about 400 per size step, an exact answer would take this laptop years.

## Five new numbers

The exhaustive search produced five values that hadn't been computed before.

| Grid | Steps | Laptop | Desktop |
|---|---|---|---|
| 5×10 | 298 | 9 s | 1.5 s |
| 5×11 | 306 | 64 s | 12 s |
| 5×12 | 382 | 8 min | 73 s |
| 6×10 | 404 | 20 min | 4 min |
| 5×13 | 402 | 10.5 h | 10 min |

Steps is the longest the ant can be kept in. The laptop times are the original search on 8 cores, which examined anywhere from 0.48 billion colourings for 5 by 10 to 227 billion for 5 by 13. The desktop times come from a second, separately written program I ran afterwards on 32 threads. More on that below.

On 5-row grids of even width, the values fell on a straight line: 130, 214 and 298 at widths 6, 8 and 10. Each is 84 more than the last, which is 42 steps per extra column.

## A pattern, a proof and a prediction

Three points on a line could be coincidence, so the next step was to explain it. The best 5 by 10 pattern turned out to contain a two-column block that could be copied in any number of times. The ant crosses the boundary on the left of the block in exactly the same sequence as the boundary on its right: 17 crossings, same rows, same order. So the block can't tell how many copies of itself sit next to it, and every copy adds exactly 84 steps. That gives a proof that on 5-row grids of any even width, the ant can be held for at least 42n − 122 steps.

![A 5 by 16 grid of black and white squares, with an arrow above the top-left square and four shaded two-column blocks in the middle](../../assets/guides/trapping-langtons-ant/construction-5x16.svg)

*The 42-per-column construction at width 16. The ant enters at the arrow, and each shaded block holds it for exactly 84 steps. This grid was simulated again from scratch for this post: the ant leaves after 550 steps, as the formula says. Diagram drawn for this post from the project's construction.*

The line then made a prediction before any search was run: S(5,12) should be 382. The search took 8 minutes and returned 382. At that point the obvious conclusion was that 42n − 122 is the exact answer for every even width.

## The last run broke it

The first hint came before the final search finished. When Claude tried to fit the 84-step block to odd widths, the best it could manage fell short of the known values at widths 9 and 11. Something better was going on in the odd grids.

The final search, 5 by 13, took 10.5 hours and returned 402. Its best pattern also contained a repeating two-column block, but a different one, adding 96 steps per copy: 48 per column instead of 42. The same crossing check (20 identical crossings on each side) proved it repeats.

A line rising by 48 per column has to overtake one rising by 42 eventually. Here it happens between widths 16 and 18. To be sure, Claude built the 5 by 18 colouring square by square and simulated it: the ant stays 645 steps, against the 634 the 42-per-column pattern predicts. So the pattern only holds for narrow grids, and the conjecture is false.

![Line chart of longest stay against grid width for 5-row grids. Exact values from width 5 to 13 sit near a dashed orange line rising 42 per column; a solid blue line rising 48 per column starts at width 11 and passes the orange line before width 18](../../assets/guides/trapping-langtons-ant/five-row-growth.svg)

*Exact values for widths 5 to 9 are from [Etse's paper](https://arxiv.org/abs/2606.26677); widths 10 to 13 are new. The two lines are the lower bounds proved by the two repeating blocks. Chart drawn for this post.*

## How much should I trust it?

Nobody outside this project has checked these results yet, so it matters what each one rests on.

The five new values depend on the search being right. The original program reproduces about 40 published values, and an unrelated method agrees with it on small grids. That still left the biggest grids resting on one program, run once. So after the project finished, I had Claude write a second search from scratch on my desktop, in Java this time, working only from the description of the method and not from the original code. It matched 23 of Etse's published values, then gave the same answer for all five new grids. It also counted exactly the same number of colourings for each, down to 227.4 billion for 5 by 13, which suggests the two programs search the same tree. The desktop is a much bigger machine (a 16-core Ryzen), so the search that took 10.5 hours on the laptop finished in under ten minutes.

The two programs still share a design, so a search built on a different method entirely would be a stronger check. But a mistake in the code would now have to have been made twice, in two languages.

The lower bounds and the refutation are on firmer ground, because they don't depend on the search at all. Each one is a specific colouring you can simulate. The 5 by 18 counterexample takes a fraction of a second to check. As a spot check while writing this up, I had the 5 by 16 grid copied from the project's figure into a fresh simulator, written separately from the project's code. It gave 550 steps, and the right total at every even width from 8 to 22.

The honest caveat is that the original code lives on my laptop for now, and the second program was a one-off check that I didn't keep. The next steps are to publish the original code, submit the new values to the OEIS, and send them to Etse.

## What I take from it

The mathematics is small. Nothing in daily life changes because S(5,13) = 402. What I take from it is about evidence. By width 12 the pattern had four data points on a line, a structural explanation for why the line existed, and a correct prediction. In most organisations, that would count as settled and [go into the business case](/blog/why-honest-people-sign-off-optimistic-numbers/). It was still wrong, and the case that broke it sat just past the point where computation stopped being cheap. The most valuable run of the whole project was the expensive one at the end.

It also changed how I think about AI and research. Claude's own write-up put the hard parts somewhere other than the code: picking a question at the right distance from what's known, admitting which methods failed, and reporting the failed conjecture as plainly as the confirmed prediction. Claude made mistakes along the way, including one careless command that shut down every Python process on my laptop instead of just its own. Earlier in the same session it thought it had found an ant rule that built a highway after 2.75 million steps, until it drew the result and saw an expanding square, a false alarm caused by its detector's short memory.

The habits that caught those errors are the ones I'd want from anyone producing evidence: reproduce the known answers before claiming new ones, check a result that looks too good in a different way, and turn every pattern into a prediction that could fail. If an AI tool can't show its work like that, I'd treat its "new knowledge" the way I'd treat any confident claim with nothing behind it.
