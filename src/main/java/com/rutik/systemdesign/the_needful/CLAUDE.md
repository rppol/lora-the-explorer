# The Needful (spoken English) - section rules

Section root: `src/main/java/com/rutik/systemdesign/the_needful/`. Global rules: root `CLAUDE.md`. Index, paths and file inventory: `README.md`.

**Goal.** The reader is an Indian software engineer who reads and writes English at work every day. After this section they speak with more fluency, a larger active vocabulary, clearer thought and better articulation, and they can measure the change. They study alone, a few minutes a day, on a phone or a laptop.

**Name.** "Please do the needful" is a well-known phrase of Indian office English. The section never laughs at it, and never calls Indian English wrong. It says what travels abroad, what does not, and what to say there.

## Boundary with soft_skills

`soft_skills/` owns the definitions of technical, finance and org terms, hedging and commitment levels, executive briefs, documents and email structure, STAR stories, conflict, and negotiation. This section owns how to say it: words, stress, pauses, sentences, tone, and practice. Link to the owner and do not repeat its method or its examples. Before you add an entry, search `soft_skills/` for it. If it is defined there, give only the spoken use and the link.

## Modules

| # | Folder | Area | Tiers | Owns |
|---|--------|------|-------|------|
| 1 | `speaking_baseline_and_daily_practice` | voice | senior, principal | baseline, the 10-minute and the 4-minute day, the scores, 4/3/2, cue sets, prompts, the log |
| 2 | `clear_speech_and_word_stress` | voice | senior, principal | word stress, sentence stress, the sounds that cost understanding |
| 3 | `fluency_pauses_and_confidence` | voice | senior, principal | ready-made phrases, pauses, fillers, repair phrases, fear of speaking and freezing |
| 4 | `thinking_before_and_while_speaking` | thought | senior, principal | point first, a frame in 10 seconds, honest ways to buy time, when to stop, planning in two languages |
| 5 | `building_sentences_aloud` | thought | senior, principal | finished sentences, short clauses, tenses, articles, prepositions, questions |
| 6 | `explaining_ideas_and_opinions` | thought | principal | one idea at three depths, analogies, a diagram without a screen, an opinion with a reason, a 60-second story |
| 7 | `exact_words_for_clear_thought` | words | senior, principal | replacements for good, issue, do, very, thing; cause, contrast, degree; how a known word becomes a used word |
| 8 | `words_for_people_and_feelings` | words | senior, principal | describing a person, a mood, and what goes on between people |
| 9 | `words_for_reasoning_and_judgement` | words | senior, principal | claims, support, doubt, comparing, judging |
| 10 | `words_you_read_but_rarely_say` | words | principal | words from news, books and podcasts, and which of them suit speech |
| 11 | `office_english_in_india` | words | senior, principal | Indian office phrases, forms of address, hierarchy, leave, escalation, appraisal, Hindi and English mixed in one talk |
| 12 | `corporate_phrases_and_tone` | words | principal | global business phrases, UK and US differences, soft and direct requests, refusals, apologies, praise, phrases that say nothing |
| 13 | `tech_talk_verbs_and_phrases` | words | senior, principal | verbs and word partners for code, incidents, design, estimates, reviews; symbols and numbers said aloud |
| 14 | `everyday_english_and_small_talk` | words | senior, principal | phone calls, bank, doctor, landlord, travel, food, weekend talk, invitations, thanks, condolences |
| 15 | `meetings_calls_and_quick_replies` | live | senior, principal | joining in, interrupting, asking for a repeat, fast accents, bad lines, unexpected questions, listening |

## Page headings

Exactly these, in this order, with `---` between them:

```
# <Title>
## 1. Concept Overview
## 2. Intuition
## 3. Core Principles
## 4. Types / Registers / Modes
## 5. Models Diagrammed
## 6. How It Works: Phrases and Drills
## 7. Real-World Examples
## 8. Which Form to Choose
## 9. When It Travels / When It Does Not
## 10. Common Pitfalls
## 11. Sources & Further Listening
## 12. Interview Questions with Answers
## 13. Best Practices
## 14. Case Study
```

- Sections 8 and 11 have other titles than the repo template on purpose. The game builds its technology screen from headings with "Tradeoffs", or with "Technologies" and "Tools".
- No other `##` heading may contain "interview q". No file name may end in `_deep_dive.md` or `_internals.md`.
- **Section 5:** at least 2 Mermaid diagrams that show something the text cannot: where the stress falls, where pauses go, the order of an answer, a choice by listener. Rules in the root `CLAUDE.md`.
- **Section 6, in this order:** the mechanism on one screen; at least 4 pairs `First take` / `Better` / `What changed`, written as speech; the entries, grouped under `###` by situation; `### Say it now` with 3 drills of 1 to 3 minutes, each with a prompt, a time and a self-check. The last drill also asks for the same facts as a short chat message or email, with a model answer.
- **Section 7** shows real, sourced talk or published usage, or a scene marked "example". No invented quote of a real person, and no invented company that looks real.
- **Section 10** shows the mistake as a short transcript, then what the listener understood and what it cost.
- **Section 14** is one scene from first take to second take, with a short exercise for the reader.
- Length follows the content. Most pages need 500 to 800 lines, the word pages (area `words`) up to 1,000.

## Entry

```
**push back (on something)** (push BACK)
- Means: disagree with a plan, politely and with a reason
- Say it: "I want to push back on the Friday date. We haven't tested the rollback."
- Partners: push back on a date, push back gently, get some pushback
- Travels: everywhere. "Push back the meeting" also means move it to a later time
```

- Head: the phrase in bold, then in brackets the phrase with the stressed syllable in capitals.
- `Travels` starts with one of: `everywhere`, `India`, `UK`, `US`, `careful`. An India entry also gives the phrase to use abroad.
- `Say it` is a sentence that a person would say on a call: contractions, one idea, a real detail.
- No table and no `####` for entries. A phone cannot show four columns, and the headings flood the contents list.
- Word pages have 30 to 40 entries, the others 12 to 20. One phrase has one entry in the whole section.

## Questions

Word pages have 24 or more, the others 18 or more.

The quiz takes the wrong options from the other answers of the same page, and prefers answers that share words with the question. So a good sentence for one question can also be right for another, or stand out because it names another scene. To prevent both:

- **Write scene sets.** Take one scene and write 4 questions about it, each with another goal. All 4 answers talk about the same scene, and each is wrong for the other 3. Example scene, a release that was due on Friday: you know that it will slip; you do not know yet; you need a decision; you need a second person. Then the 4 sentences are the options of each other.
- The quiz ranks options by shared words, rare words first. So put the same two scene words ("release", "payment") into the question and the Short of all 4, and into no other set on the page.
- At least two thirds of the questions belong to scene sets. The rest ask for a meaning, a stress, a difference, or a reason.
- `**Short:**` holds the sentence to say, or the claim: 15 to 220 characters, one or two sentences.
- **The first sentence of the full answer also holds it**, because the flashcard shows the full answer and not the Short. Then say why it works, what to avoid, and a tip.

```
**Q: The Friday release will slip, and you're sure. What do you tell the product manager first?**
**Short:** "The release will move to Tuesday, because the payment test failed this morning."

Say "The release will move to Tuesday, because the payment test failed this morning." The new date comes first, since that is what the listener has to act on. ...
```

## Facts

- A number, a study or a claim about usage needs a source that the writer or the source list opened. The rest is advice, and the text says "try" or "a useful rule", never "research shows".
- Take word stress, meaning and region labels from a named dictionary.
- Never give a native-speaker target, an accent goal or a promised result by a date. Compare the reader only with their own week 0.
- The app is silent. When a drill needs sound, a recorder or a listener, say so, and give the version without it.
- Tell the reader to record only their own voice, and to keep company details out of the prompts.
- Shorter forms of a studied drill are our choice. Say that the study tested the full form.

## Voice of the pages

Short plain sentences, active voice, the everyday word. Talk to the reader as "you". No em dash, no en dash, no emoji, no sales words, no wordplay in headings. Delete each sentence that would fit in any article about communication.

Say "call" for a phone, never "ring": "ring" is British, and Indian speakers say "call". In a dialogue, put a line with only `>` between two speaker turns. Write `> **Name:** text`.

## Case studies

Flat files in `case_studies/`, 350 to 600 lines, with exactly these headings:

```
## Intuition
## 1. The Scene & What Is at Stake
## 2. The People and What Each One Hears
## 3. First Take
## 4. What Went Wrong, Line by Line
## 5. Second Take
## 6. Why the Second Take Works
## 7. Phrases to Keep
## 8. The Same Scene in Writing
## 9. Variations
## 10. Your Turn
## 11. Interview Discussion Points
```

Section 11 has 10 or more questions in the same format. They feed only the case quiz.

## Adding a page

1. Write the page. Add its folder to `STUDY_ORDER.the_needful` in `game/app.js`, and its lines to the `study-paths` block in `README.md`.
2. `python3 src/main/java/com/rutik/systemdesign/game/extract.py --write-paths`, then the same with `--strict`.
3. `node scripts/check_render.mjs ABSOLUTE_PAGE --strict`. Put the icon entries that it asks for in `scripts/diagrams/pictures/the_needful.json`.
4. Two reviews by people or agents who did not write it: the facts, and the language (does a person say this, is `Travels` right, does the page call normal Indian English a mistake).
5. One reader answers the quiz of the page without the key, and marks each second option that also works.
