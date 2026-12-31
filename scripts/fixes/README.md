# Open page corrections

Logged on 2026-12-28. Each report below is a claim on a page that looked wrong to a reader. Nobody checked most of them. In the checked sections, 131 of 1,038 reports were false or already corrected.

## Order of work

1. Correct the lists of the first reading. Read the page first: the clip writers already corrected many of these reports, and did not mark them in the list.
2. Do the version updates and the single items.

## Reports that nobody checked

`python3 scripts/fixes/count.py` prints these numbers. The reports are the "Page faults" parts of `scripts/clips/ideas/LIST.md`.

| List | Reports | Pages | Reading |
|------|---------|-------|---------|
| `mlops` | 93 | 46 | first |
| `lld` | 144 | 81 | first |
| `cuda` | 203 | 63 | first |
| `python` | 292 | 39 | first |
| `fastapi` | 314 | 33 | first |
| `database` | 324 | 60 | first |
| `cs_fundamentals` | 352 | 71 | first |
| `backend` | 371 | 75 | first |
| `devops` | 402 | 83 | first |
| `ml` | 455 | 131 | first |
| `hld` | 556 | 74 | first |
| `llm` | 1147 | 187 | first |

Done, second reading: `mlops.2`, `lld.2`, `backend.2`, `hld.2`, `devops.2`, `llm.2`, Go, and Java.

Done, all lists: `fintech`, `frontend_platform`, `react`, `rust`, `soft_skills`, `spring`, `technologies`, `typescript`.

## Version updates

- Kubernetes 1.38: the pages name 1.37.
- Storybook 11: the pages in `frontend_platform/` and `react/` name an older version.

## Single items

- `spring/spring_boot_configuration`: the rank of Vault against a profile file on the classpath is not settled. It depends on the import.
- `java/case_studies/design_low_latency_market_data_handler.md`: the page has no measurement that proves the cause of its p99 change.
- `llm/coding_agents/coding_agents.md`: nobody read this page for the lists.
- `technologies/temporal_durable_execution`: the chart in 5.8 shows 8 events. Check the count.
- `database/CLAUDE.md`, line 39: "dict/skiplist encodings" leaves out the B+ tree encoding. The owner decides.

## How to correct one list

1. Cut a worktree from `origin/main`.
2. Give `BRIEF.md` to one agent with `KIND = repair`, the list, and the section.
3. Give `BRIEF.md` to a second agent with `KIND = review`. The two must be different.
4. Apply the review, then ask the reviewer for a second look.
5. When a corrected line says MERMAID, move its key in `scripts/diagrams/pictures/`, draw it, and look at it at 358 and 900 px.
6. Run `node scripts/fixes/quotes.mjs`. A clip rests on sentences of its page, and each quoted sentence must still stand there.
6. Run `python3 game/extract.py --strict` and `node scripts/build_diagrams.mjs --strict`, then push.

Codex can repair and review, but read its diffs before a push. In earlier runs it accepted almost every report, and half of its page edits went back.
