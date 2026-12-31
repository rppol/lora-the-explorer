# Open page corrections

All lists are corrected and reviewed. A report is a claim on a page that looked wrong to a reader. The reports are the "Page faults" parts of `scripts/clips/ideas/LIST.md`, and `python3 scripts/fixes/count.py` counts them. More than half of the reports of the first reading were false or already corrected.

## Open items

- `database/CLAUDE.md`, line 39: "dict/skiplist encodings" leaves out the B+ tree encoding. The owner decides.
- `mlops/CLAUDE.md` pins Kubernetes 1.37, and the pages use 1.38. The owner decides.
- EKS, the GPU Operator, and the AI conformance checklist have no Kubernetes 1.38 support, so their pages stay at 1.37.

## How to correct one list

1. Cut a worktree from `origin/main`.
2. Give `BRIEF.md` to one agent with `KIND = repair`, the list, and the section.
3. Give `BRIEF.md` to a second agent with `KIND = review`. The two must be different.
4. Apply the review, then ask the reviewer for a second look.
5. When a corrected line says MERMAID, move its key in `scripts/diagrams/pictures/`, draw it, and look at it at 358 and 900 px.
6. Run `node scripts/fixes/quotes.mjs`. A clip rests on sentences of its page, and each quoted sentence must still stand there.
7. Run `python3 game/extract.py --strict` and `node scripts/build_diagrams.mjs --strict`, then push.

Codex can repair and review, but read its diffs before a push. In earlier runs it accepted almost every report, and half of its page edits went back.
