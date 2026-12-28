# Task: check and repair the reported page mistakes of one section (LIST, SECTION and KIND are in your prompt)
Work in a git worktree, never in the main checkout. Pages: `src/main/java/com/rutik/systemdesign/SECTION/`. The reports are the parts "Page faults" of `scripts/clips/ideas/LIST.md`: a reader wrote them down and nobody checked them. Many are right, some are not.

KIND = repair. Go through the reports page by page, in the order of the file.
1. Read the place and the text around it. Prove or refute the report: recompute sums, simulate, run a small code sample, or open the official docs, the source code or the paper. Do not judge a product, version, law or paper statement from memory.
2. When it is true, correct the page with the smallest edit, in every place that says it: tables, Q&As, the **Short:** line above a changed answer (15 to 220 characters, one sentence that stands alone), diagram labels, code comments. State only what is right now; do not write "was" or "deprecated".
3. When it is false, or only taste, change nothing. In an earlier run every report was accepted, and half of the edits were wrong: try to refute each report first, and expect that many are false or taste.
4. Append to scripts/fixes/results/LIST.result at once: `PAGE | corrected, refuted or open | what you changed, or why not | source`. "open" is for a report that you cannot settle. After a stop go on after the last line.
Keep the voice and form of the page, its headings and its Q&A format (a question line begins with **Q: ). Do not touch `<!-- clip NAME -->` lines. When a page has clips (SECTION/clips/*.clip with `page` or a marker), keep each sentence that a `quote` line of a clip rests on, or name the clip in your line. When you change the source of a mermaid fence, write MERMAID in the line.

KIND = review. You did not make these edits. For each line "corrected" of scripts/fixes/results/LIST.result look at `git diff -- PAGE`. Check that each new text is true (own computation or an official source), that the page agrees with itself, and that no right text was lost. Also take three "refuted" lines per ten and check them. Correct nothing. Append to scripts/fixes/results/LIST.review: `PAGE | right or wrong | the fault and the exact new text | source`.

Rules: edit only pages of SECTION. No scripts, no game files, no clips. No git command that changes anything. No other agents, no planning or worktree skills. Downloads and test code go in a temporary folder outside the repo. New text has no em dash and no en dash, short plain sentences, active voice, everyday words. Final message at most six lines.

## Lessons of the earlier runs (both kinds)
- The most frequent fault: the page still says the OLD value or claim in another place. Before you leave a page, search it for each old value and claim: tables, Q&As, **Short:** lines, diagrams, code, runbooks, section 14.
- Recompute the whole example when you change one of its numbers: sums, rates, times, percentages, and the text that explains them.
- Do not rewrite a paragraph to correct one number. Do not add a new claim that the report does not need. An earlier run rewrote whole passages, and most of those edits were put back.
- Read changed code as a compiler would: types, imports, fields, constructors, checked exceptions.
- Keep each question text (the line that begins with **Q: ) as it is, unless the question itself says something false.
- A claim about a version needs the source or docs of the version that the page names, not of the main branch.
- At the end run `node scripts/fixes/quotes.mjs`: it must say 0 faults.
