# Open page corrections

Logged on 2026-12-28. Each report below is a claim on a page that looked wrong to a reader. Nobody checked most of them. In the checked sections, 131 of 1,038 reports were false or already corrected.

## Order of work

1. Finish Go and Java (below). The edits exist, the review does not.
2. Correct the six lists of the second reading: `mlops.2`, `lld.2`, `backend.2`, `hld.2`, `devops.2`, `llm.2`.
3. Correct the lists of the first reading. Read the page first: the clip writers already corrected many of these reports, and did not mark them in the list.
4. Do the version updates and the single items.

## Go and Java

The branch `fix/go-java-page-reports` holds corrections on 49 pages. Three result files in `go-java/` say what changed on each page, with the source.

| File | Corrected | State |
|------|-----------|-------|
| `go-java/faults-go2b.result` | 71 | Reviewed. `go-java/faults-go2b.review` names 6 pages with a wrong line and gives the new text. Nobody applied it. |
| `go-java/faults-go2a.result` | 86 | Not reviewed. |
| `go-java/faults-java2.result` | 104 | Not reviewed. 13 more were refuted. |

Then correct these places too:

- `go/interfaces_methods_and_embedding`, line 782 (`copylocks`), and `go/json_and_serialization`, line 953 (`structtag`): both say that the check "runs by default under `go test`". `go test` runs only a subset of vet, without these two.
- `java/security_and_cryptography/post_quantum_and_modern_jca.md`: JDK 25.0.5 has the hybrid TLS groups of JEP 527 on by default. About 12 places and the case study in section 14 say that JDK 25 has none. The page needs a rewrite of those parts.
- `java/performance_and_tuning/performance_and_tuning.md`: check the question on counted loops and safepoints. G1, ZGC, and Shenandoah poll every 1,000 iterations of a counted loop (JDK-8186027), and the log flag is `-Xlog:safepoint`. After the correction, the clip `pause-waits-for-the-last-thread` fits there.
- Lines with MERMAID in a result file changed a diagram. Move its key in `scripts/diagrams/pictures/`, draw it, and look at it at 358 and 900 px.

## Reports that nobody checked

`python3 scripts/fixes/count.py` prints these numbers. The reports are the "Page faults" parts of `scripts/clips/ideas/LIST.md`.

| List | Reports | Pages | Reading |
|------|---------|-------|---------|
| `mlops.2` | 168 | 49 | second |
| `lld.2` | 269 | 111 | second |
| `backend.2` | 290 | 77 | second |
| `hld.2` | 368 | 79 | second |
| `devops.2` | 373 | 82 | second |
| `llm.2` | 990 | 185 | second |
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

Done and live since push `4a9339e4`: `fintech`, `frontend_platform`, `react`, `rust`, `soft_skills`, `spring`, `technologies`, `typescript`.

## Version updates

- Kubernetes 1.38: the pages name 1.37.
- Storybook 11: the pages in `frontend_platform/` and `react/` name an older version.

## Single items

- `spring/spring_boot_configuration`: the rank of Vault against a profile file on the classpath is not settled. It depends on the import.
- `java/case_studies/design_low_latency_market_data_handler.md`: the page has no measurement that proves the cause of its p99 change.
- `llm/coding_agents/coding_agents.md`: nobody read this page for the lists.
- `technologies/temporal_durable_execution`: the chart in 5.8 shows 8 events. Check the count.
- `llm/` voice agent page: it names both Sonnet 4.6 and Sonnet 5. Use one.
- `database/CLAUDE.md`, line 39: "dict/skiplist encodings" leaves out the B+ tree encoding. The owner decides.

## How to correct one list

1. Cut a worktree from `origin/main`.
2. Give `BRIEF.md` to one agent with `KIND = repair`, the list, and the section.
3. Give `BRIEF.md` to a second agent with `KIND = review`. The two must be different.
4. Apply the review, then ask the reviewer for a second look.
5. Run `node scripts/fixes/quotes.mjs`. A clip rests on sentences of its page, and each quoted sentence must still stand there.
6. Run `python3 game/extract.py --strict` and `node scripts/build_diagrams.mjs --strict`, then push.

Codex can repair and review, but read its diffs before a push. In earlier runs it accepted almost every report, and half of its page edits went back.
