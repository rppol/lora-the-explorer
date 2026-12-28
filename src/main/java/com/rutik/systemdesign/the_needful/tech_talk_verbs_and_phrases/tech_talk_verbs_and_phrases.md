# Tech Talk: Verbs and Phrases

## 1. Concept Overview

You know what a rollback is. This page is about the words around it when you speak: which verb, which small word after it, which past tense, and how to read the symbols aloud.

You get:

- 36 entries, grouped by situation: releases, things that break, load and time, debugging, code and review, design and estimates
- the pairs where the noun and the verb differ: a rollback and roll back, a timeout and time out
- the prepositions: deploy to, merge into, a bug in, a problem with
- how to say `/`, `~`, `10.4.2`, `3xx`, `p99`, and `kubectl`
- how to tell an incident in the right order and tense
- how to say a review comment aloud, and how to say how sure you are of a cause

**What this page doesn't cover.** The exact meaning of terms such as latency, flake, and incident is in [precise technical vocabulary](../../soft_skills/precise_technical_vocabulary/precise_technical_vocabulary.md). Roles, status pages, and the postmortem document are in [incident communication and postmortems](../../soft_skills/incident_communication_and_postmortems/incident_communication_and_postmortems.md).

---

## 2. Intuition

**One line:** in tech talk the verb carries the news, so pick the verb before you start the sentence.

Compare "There was some issue with the service regarding memory" with "The service ran out of memory". Both have the same facts behind them. The second one has a verb that says what happened, and it's shorter.

**Mental model.** Think of a command with its arguments. A verb such as "merge" takes an object and a target: merge what, into what. If you learn "merge" alone, you still have to build the sentence. If you learn "merge it into main", the sentence is already there.

**Why it goes wrong in speech.** In writing you've seen "rollback" and "timeout" thousands of times as nouns, in buttons, logs, and settings. In a call you need the verb, in the past, with "it" in the middle: "we rolled it back". You may have read that form far less often than you need it.

---

## 3. Core Principles

1. **Start with the thing and its verb.** "The queue filled up." "The build broke." Then add the time and the reason.
2. **Learn the verb with its small word.** Roll back, roll out, run out of, narrow down. The small word changes the meaning, and it often takes the stress.
3. **Put "it" in the middle when the verb splits.** "Roll it back", "track it down", "rule it out". But "work around it" and "run out of it" don't split.
4. **Say what people saw before you say what the machine did.** "Customers couldn't pay" comes before "the pool ran out of connections".
5. **Match the words to what you've checked.** "It could be the cache" and "it was the cache" are two different reports.
6. **Talk about the code, not about the person.** "This loop reads the file twice", not "you're reading the file twice".
7. **Never read out what you can paste.** For a long path or a command, put it in the chat, and say only what it does.

---

## 4. Types / Registers / Modes

| Situation | What the listener wants | How it sounds |
|-----------|-------------------------|---------------|
| Stand-up | Where it is now | "The import's merged. I'm rolling it out today." |
| Incident call | What's broken, what's being done | "Search is down. Ingrid's rolling back." |
| Review, by voice | What to change, and if it must change | "I'd fix this one before we merge." |
| Design talk | The price of each choice | "It's faster, but we'd store everything twice." |
| Outside the team | What it means for them | "You'll see the old version for an hour." |

The first four can use every entry on this page. In the last one, change most of them for everyday words. Section 8 has a table for that.

**Tone.** Most of these verbs are relaxed. "Fell over", "hogs", and "overkill" are fine in a stand-up. In a report for a customer, write "stopped responding", "uses too much", and "more than we need".

---

## 5. Models Diagrammed

One bad evening, told only with verbs. Read it from left to right, aloud, with your own service as the subject.

```mermaid
flowchart LR
    subgraph breaks ["It breaks"]
        leaks("It leaks<br/>memory") --> runs("It runs out<br/>of memory")
        runs --> falls("It falls<br/>over")
        falls --> kicks("The standby<br/>kicks in")
    end
    subgraph fixing ["You fix it"]
        back("We roll<br/>it back") --> narrow("We narrow<br/>it down")
        narrow --> track("We track down<br/>the leak")
        track --> out("We roll out<br/>the fix")
    end
    breaks --> fixing

    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class leaks,runs mathOp
    class falls lossN
    class kicks base
    class back,narrow,track io
    class out train
```

The tense tells the listener where on the clock you are. The same evening again, one sentence for each point in time.

```mermaid
flowchart LR
    before("Before it<br/>'had changed'") --> start("It starts<br/>'stopped at 6:40'")
    start --> act("You act<br/>'rolled it back'")
    act --> now("State now<br/>'has been working since 7:05'")
    now --> doing("Still going on<br/>'we're watching it'")

    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    class before base
    class start lossN
    class act io
    class now train
    class doing req
```

What you've checked decides how you name a cause.

```mermaid
flowchart LR
    have("What do<br/>you have?") --> idea("Only<br/>an idea")
    have --> times("The times<br/>match")
    have --> test("You switched it<br/>off and on")
    idea --> could("'It could be<br/>the cache'")
    times --> looks("'It looks like<br/>the cache'")
    test --> was("'It was<br/>the cache'")

    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class have io
    class idea,could base
    class times,looks req
    class test,was train
```

---

## 6. How It Works: Phrases and Drills

### Thing, verb, small word, detail

| Part | Example |
|------|---------|
| The thing | The search service |
| The verb with its small word | ran out of |
| What | connections |
| When, or since when | at ten past nine |

Say the four parts in this order and you have a report. "The search service ran out of connections at ten past nine." The reason can be the next sentence.

### First take and better

**A failed release, in the stand-up**
- First take: "Yesterday's deployment was having some issue, so rollback was done."
- Better: "Yesterday's release broke the export button, so I rolled it back."
- What changed: "broke" names the damage, "I" names the person, and "rolled back" is a verb in the past.

**A test that fails sometimes**
- First take: "That test is failing sometimes, sometimes passing, I don't know why it's like that."
- Better: "That test's flaky. It failed twice today on the same commit."
- What changed: one word holds the first half. The detail proves it.

**A cause that isn't proven**
- First take: "It's definitely a cache issue."
- Better: "It looks like the cache. The errors started when we cleared it."
- What changed: the listener hears how much you know. If it turns out to be something else, nobody was misled.

**A review comment, by voice**
- First take: "Why have you done it like this? You're calling the database again and again."
- Better: "This calls the database once for each row. Could we fetch them all in one go?"
- What changed: the subject is the code. The question offers a way out.

### Noun or verb: rollback, timeout, login

In writing, the noun is mostly one word and the verb is two. In speech, you hear the difference in the stress and in the past tense.

| Noun, one word | Verb, two words | Past |
|----------------|-----------------|------|
| a ROLLback | roll it BACK | rolled back |
| a ROLLout | roll it OUT | rolled out |
| a TIMEout | it times OUT | timed out |
| a WORKaround | work aROUND it | worked around |
| a LOGin | log IN | logged in |
| the SETup | set it UP | set up |
| a BACKup | back it UP | backed up |
| a BREAKdown | it breaks DOWN | broke down |
| a SHUTdown | shut it DOWN | shut down |
| a HANDover | hand it Over | handed over |
| a FAILover | it fails Over | failed over |

**Where the stress comes from.** Longman gives the stress on the first part for "rollback" and "workaround". Wiktionary does the same for "timeout", "login", "setup", "backup", "breakdown", and "handover". For the verbs, Wiktionary puts it on the small word in "log in", "set up", and "tear down". The rest of the table follows that pattern and is our reading. Longman writes the noun "time out" as two words and stresses the second. In a longer sentence, the object is often strongest: "roll back the PAYment change".

Three things to watch:

- **The past goes on the verb.** "We rolled back", "it timed out", "I logged in". Not "rollbacked", "timeouted", or "logined".
- **"It" goes in the middle.** "Roll it back", "set it up", "shut it down". A longer object can stand in either place: "roll the change back", "roll back the change".
- **Some don't split.** "Work around it", "run out of it", "log in to it". Longman shows this in the head of each entry: a double arrow in "roll something ↔ back", none in "work around something".

You can also use the noun with a plain verb: "do a rollback", "hit a timeout", "find a workaround". That's correct. The verb form is shorter, and it tells people who did it.

### Prepositions that go with the verb

| Say | Example |
|-----|---------|
| deploy **to** a place | "We deployed it to staging." |
| deploy **on** a day | "We don't deploy on Fridays." |
| merge **into** a branch | "I've merged it into main." |
| roll back **to** a version | "We rolled back to Monday's version." |
| connect **to** something | "It can't connect to the queue." |
| depend **on** something | "The page depends on two services." |
| run **on** a machine or system | "It runs on one small server." |
| query something **for** something | "We query the index for the order number." |
| time out **after** a time | "It times out after ten seconds." |
| a bug **in** the code | "There's a bug in the date picker." |
| a problem **with** a thing | "There's a problem with the printer." |
| access **to** (noun) | "I need access to the logs." |
| access (verb), no small word | "I can't access the logs." |

Longman has "merge something into something", "connect something to something", "a bug in the software", "a problem with", "access to", and "the software will run on any PC". The others are common use, and we didn't find each one in a dictionary.

One more from Longman: "depend" isn't used with "-ing" as the main verb. Say "It depends on Redis", not "It's depending on Redis". "Depending on the size" at the start or end of a sentence is fine.

### Signs aloud

| Sign | Say | Good to know |
|------|-----|--------------|
| `/` | SLASH | "Forward slash" means the same. Longman marks it as British, but Americans say it too |
| `\` | BACKslash | Never "slash" alone for this one |
| `_` | UNderscore | |
| `-` | HYphen, or dash | In commands, "dash" is common |
| `~` | TILda | Also "squiggle" or "twiddle", says Wiktionary |
| `^` | CAret | Sounds like "carrot" |
| `#` | HASH, or POUND sign | Longman: hash is British, pound sign American |
| `*` | AS-te-risk, or star | "Star" is the short form |
| `&` | AM-per-sand, or and | |
| `( )` | round brackets, or pa-REN-the-ses | British, or American |
| `[ ]` | square brackets | An American may say only "brackets" |
| `{ }` | curly brackets, or curly braces | Say "curly", and both work |
| the upright bar | pipe | In Wiktionary as a computing name |
| `:` and `;` | COlon, SEmicolon | British speakers may stress "co" in "semicolon" |

Stress for the hyphen, tilde, asterisk, ampersand, parentheses, colon, and semicolon is from Longman, for the underscore, backslash, and caret from Wiktionary.

**The one that causes mistakes is "brackets".** To a British listener it's `( )`. To an American it's `[ ]`. Say "round", "square", or "curly" each time, and nobody has to ask.

**Paths and commands.** Say the spaces, because nobody can hear them.

- `/var/log/app` : "slash var, slash log, slash app"
- `git reset --soft HEAD~1` : "git reset, space, dash dash soft, space, head, tilde, one"
- `./run.sh` : "dot slash run dot S-H"
- `user_id` : "user underscore I-D", or "user I-D, snake case"
- `parseUserId` : "parse user I-D, camel case, small p"
- `date-picker` : "date hyphen picker", or "date picker, kebab case"

Camel case joins the words and marks each new one with a capital. Snake case joins them with underscores, and kebab case with hyphens (Wiktionary).

### Names of tools that people say in two ways

| Name | Said as | Where it comes from |
|------|---------|---------------------|
| kubectl | "cube control". By habit also "cube C-T-L" or "cube cuttle" | The Kubernetes 1.9 changelog calls the first one canonical |
| nginx | "engine x" | nginx.org |
| PostgreSQL | "post-gres-Q-L", or "Postgres" | PostgreSQL wiki |
| MySQL | "my S-Q-L", or "my sequel" | The manual prefers the first and accepts the second |
| SQL | "S-Q-L", or "sequel" | Both in Wiktionary |
| YAML | rhymes with "camel" | YAML specification |
| JSON | "JAY-sun", like the name Jason. In the US also "JAY-sahn", the end like "on" | Wiktionary |
| sudo | "SOO-doo" | Wiktionary. It lists "SOO-doh" too, and advises against it |

You don't have to change yours. If a colleague says "cube cuttle" and you say "cube control", each of you is understood. Follow the person who runs the meeting if you'd like one form in the room. Don't correct anyone.

### Numbers aloud

| Written | Say |
|---------|-----|
| version 10.4.2 | "ten point four point two", or "ten dot four dot two" |
| version 1.10 | "one point ten" |
| 404 | "four oh four" |
| 500, 502 | "five hundred", "five oh two" |
| 3xx, 5xx | "three x x", "five x x", or "the five hundreds" |
| 99.9% | "ninety-nine point nine percent", or "three nines" |
| 0.75 | "zero point seven five" |
| p99 | "p ninety-nine", or "the ninety-ninth percentile" |
| 1e6 | "one e six", better: "one million" |
| 10.0.0.1 | "ten dot zero dot zero dot one" |

Most of these are habits, and your team may have others. Four have a source or a reason:

- **Versions aren't decimal numbers.** The [Semantic Versioning rules](https://semver.org/) go from 1.9.0 to 1.10.0 to 1.11.0. So 1.10 is "one point ten". If you say "one point one", people hear an older version.
- **After a decimal point, say each digit.** Longman has "nought point seven five" for 0.75. "Nought" is the British word, and "zero" works everywhere.
- **"Oh" is the zero in codes.** Longman describes it as saying the number 0 like the letter O. Where letters and digits mix, say "zero", so that nobody types an O.
- **The first digit of a status code is the class.** The HTTP standard, [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), writes the classes as 1xx to 5xx. "We're seeing five hundreds" may mean only code 500, or all of them. Say "errors across the whole five x x range" if you mean the class.

For a commit ID, read four or five characters in one group: "a as in alpha, three, f as in foxtrot, nine". For anything longer, paste it.

### Telling an incident: order and tense

Aloud, this order works for a person who has just joined:

1. **What people saw, and when it began.** Simple past: "At twenty to seven the scanners stopped."
2. **Where it stands now.** Present perfect or present: "They've been working since five past seven." "They're still down."
3. **What you did.** Simple past: "We rolled back a settings change."
4. **What came before it.** Past perfect, once: "Somebody had changed that setting at six."
5. **What's still open.** "We're still checking why the test didn't catch it."

Point 2 comes early, since "is it over?" is the first question in everybody's head.

**Tense, in four lines**

- "It **stopped** at 6:40." A finished moment with a clock time. Not "it has stopped at 6:40".
- "It **has been** down **since** 6:40." It started then and it's still true. On calls abroad, avoid "it is down since 6:40".
- "Somebody **had changed** the setting." It was earlier than the moment that you're talking about. You need it once, then go back to the simple past.
- "We**'re rolling** it back." It's happening while you speak.

**Small words for time.** "At" for a clock time, "by" for "not later than", "for" with a length, "since" with a starting point, "within" for a limit. "It was down for 25 minutes." "By 7:05 everything was working again." "The standby took over within a minute."

What goes on a status page, and who says it, is in [incident communication and postmortems](../../soft_skills/incident_communication_and_postmortems/incident_communication_and_postmortems.md).

### A review comment, said aloud

In a chat you can write "nit:" or "blocking". On a call your voice has to do it. Four parts, in this order:

1. **What the code does.** "This loop opens the file again for each line."
2. **What happens then.** "With a big file, that's slow."
3. **A question or a request.** "Could we open it once, at the top?"
4. **How much it matters.** "I'd fix that before we merge." Or: "It's only a nitpick. Up to you."

Leave out the first part and the author has to guess. Leave out the last and a small remark sounds like a no.

| Harsh | Easier to hear |
|-------|----------------|
| "Why did you do it this way?" | "What made you pick a map here?" |
| "This is wrong." | "This returns the old price if the cart's empty." |
| "You forgot the null check." | "What happens here if the name is missing?" |
| "Nobody will understand this." | "I had to read this twice. Could we split it?" |
| "Just use a set." | "Would a set work here? Then we don't need the loop." |

"What happens if" is a real question. If you already know that it crashes, say so: "I think this crashes when the name is missing." A fake question can feel like a test.

Google's guide for reviewers gives the same advice for written comments, above all when a remark could upset the author. Written comments are covered in [giving and receiving feedback](../../soft_skills/giving_and_receiving_feedback/giving_and_receiving_feedback.md).

### How sure are you of the cause?

| What you have | Say |
|---------------|-----|
| An idea | "It could be the cache. I haven't checked." |
| An idea with a reason | "I suspect the cache. It was cleared at nine." |
| The times or numbers match | "It looks like the cache. Both started at nine." |
| You can make it happen | "It's the cache. I can reproduce it." |
| Off, it stops. On, it's back | "It was the cache. We tested it both ways." |
| It isn't that | "We've ruled out the cache." |

Two habits help. Say what you've checked in the same breath as the cause. And when you were wrong, say so in one line: "I said it was the cache. It wasn't. It's the clock on one server."

Percentages, and what "likely" means to different people, are in [hedging, commitment and disagreement](../../soft_skills/hedging_commitment_and_disagreement/hedging_commitment_and_disagreement.md).

### Phrases: releases

The capitals show the stress. It comes from Longman or Wiktionary where they give one. For whole phrases it's our reading.

**roll out (something)** (roll OUT)
- Means: release it to users, often a few at a time
- Say it: "We're rolling out the new menu to one city first."
- Partners: roll it out to everyone, a gradual rollout, start the rollout
- Travels: everywhere. Shops and governments roll things out too

**roll back (something)** (roll BACK)
- Means: go back to the version or the state from before
- Say it: "The new menu hides the search box, so I'm rolling it back."
- Partners: roll it back, roll back to Monday's version, do a rollback
- Travels: everywhere in tech. In the news, governments roll back laws and taxes

**ship (something)** (SHIP)
- Means: finish something and get it to users
- Say it: "Let's ship it without dark mode and add that in May."
- Partners: ship it, ship a feature, ready to ship, it shipped last week
- Travels: careful. A customer in a shop hears "send by post or truck". There, say "release"

**merge (something) into** (MERGE)
- Means: bring your changes into another branch
- Say it: "Don't merge it into main yet. Omar's still testing."
- Partners: merge it into main, a merge conflict, it's merged
- Travels: everywhere. "Merged" isn't "live", so tell a product manager which one you mean

**cut a release** (cut a reLEASE)
- Means: fix the exact set of changes that goes into the next version
- Say it: "We cut the release at noon, so your change goes into the next one."
- Partners: cut a release, cut a branch, the release cut
- Travels: careful. It's team slang, and we found no dictionary entry. To others, say "we close the list for this version at noon"

**spin up (something)** (spin UP)
- Means: create and start a server or a service
- Say it: "Give me five minutes, I'll spin up a test server for you."
- Partners: spin up a container, spin up a copy, spin it down
- Travels: everywhere in tech. Outside it, say "set up"

**tear down (something)** (tear DOWN, "tear" like "wear")
- Means: stop it and remove it completely
- Say it: "Can I tear down the demo server, or do you still need it?"
- Partners: tear it down, tear down the environment, clean up after the teardown
- Travels: everywhere in tech. In Longman the verb is about buildings, so the picture is clear to anyone

**deprecate (something)** (DE-pre-cate)
- Means: tell people to stop using it, while it still works
- Say it: "The old endpoint's deprecated. It still works, but please move by June."
- Partners: deprecate an endpoint, it's been deprecated since version four
- Travels: careful. Outside software the verb is formal and means disapprove of something. Say "we're phasing it out"

### Phrases: things that break

**break (the build)** (BREAK the build)
- Means: make a change after which the code no longer compiles or passes
- Say it: "Sorry, I broke the build. A file's missing, I'm adding it now."
- Partners: break the build, who broke main, a breaking change
- Travels: everywhere in tech. Say "I broke it" about yourself. For others, "the build's been broken since eleven" is kinder

**bring down (something)** (bring it DOWN)
- Means: make a whole system stop working
- Say it: "One bad query brought down the whole site."
- Partners: bring down the site, bring it down, it went down
- Travels: everywhere. "Bring down the price" means make it lower

**fall over** (fall Over)
- Means: crash, usually because there's too much to do
- Say it: "The ticket site falls over every time a big concert goes on sale."
- Partners: it fell over, it falls over under load, about to fall over
- Travels: careful. Wiktionary labels this sense informal. For a customer, say "it stopped responding"

**fail over** (fail Over)
- Means: switch to the spare system when the main one dies
- Say it: "The database failed over to the second one, and nobody noticed."
- Partners: fail over to the standby, an automatic failover, test the failover
- Travels: everywhere in tech. It's one sound away from "fall over", so name the spare: "failed over to the standby"

**kick in** (kick IN)
- Means: start to work or to have an effect
- Say it: "The power went out at six, and the generator kicked in after ten seconds."
- Partners: the limit kicks in, the backup kicked in, wait for it to kick in
- Travels: everywhere. It's informal. Painkillers kick in too

**swallow an error** (SWALlow an ERror)
- Means: catch an error and tell nobody
- Say it: "The script swallows the error, so it looked fine for a week."
- Partners: swallow an exception, it gets swallowed, a swallowed error
- Travels: everywhere in tech. To others, say "it hides the error"

### Phrases: load and time

**time out** (time OUT)
- Means: stop because it took longer than the limit
- Say it: "The payment page timed out twice, but the money's gone."
- Partners: it times out after ten seconds, a request timed out, raise the timeout
- Travels: everywhere. In sport, a time-out is a short break

**run out of (something)** (run OUT of)
- Means: have none left
- Say it: "We'll run out of disk space on Sunday if nobody deletes the old logs."
- Partners: run out of memory, run out of time, we're running out
- Travels: everywhere. It works for milk and for memory

**throttle (somebody or something)** (THROT-tle)
- Means: slow down the requests on purpose, so that the system survives
- Say it: "The maps service is throttling us. We send too many requests at once."
- Partners: throttle requests, get throttled, throttle a client
- Travels: careful. Longman's first meaning is to choke a person. Outside tech, say "slow down" or "limit"

**back off** (back OFF)
- Means: wait longer before each new try
- Say it: "If the bank's server says no, the app should back off and try again later."
- Partners: back off between retries, back off and retry, an exponential backoff
- Travels: careful. Said to a person, "back off" is a sharp way to say "leave me alone"

**hog (something)** (HOG)
- Means: use so much of something shared that others get too little
- Say it: "The video backup hogs the line, so our calls break up at five."
- Partners: hog the CPU, hog memory, a memory hog
- Travels: everywhere. Longman calls it informal. People hog the bathroom, too

**leak (memory)** (LEAK)
- Means: take memory or connections and never give them back
- Say it: "The app leaks memory. It's fine on Monday and slow by Thursday."
- Partners: leak memory, leak connections, a slow leak, plug the leak
- Travels: careful. "We had a leak" may sound as if secret data got out. Say "a memory leak"

### Phrases: debugging

**reproduce (a bug)** (re-pro-DUCE)
- Means: make the bug happen again on purpose
- Say it: "I can reproduce it now. You have to rotate the phone while it's loading."
- Partners: can't reproduce it, steps to reproduce, easy to reproduce
- Travels: everywhere in tech. People shorten it to "repro". To a customer, say "I can make it happen here too"

**narrow (it) down** (narrow it DOWN)
- Means: make the list of possible causes shorter
- Say it: "We've narrowed it down to two routers, the one upstairs or the one by the door."
- Partners: narrow it down to two, narrow down the cause
- Travels: everywhere. Longman's example is a list of suspects

**rule out (something)** (rule OUT)
- Means: show that it isn't the cause, or isn't possible
- Say it: "I swapped the cable and nothing changed, so we can rule that out."
- Partners: rule it out, can't rule it out yet, that rules out the network
- Travels: everywhere. "I wouldn't rule it out" means that it's still possible

**track down (something)** (track DOWN)
- Means: find it after a long search
- Say it: "It took me two days to track down that extra space."
- Partners: track it down, track down the cause, track down the owner
- Travels: everywhere. It also works for a person or a lost parcel

**work around (something) / workaround** (work aROUND, a WORKaround)
- Means: get the job done without fixing the problem, or the way you do that
- Say it: "The printer only takes A4, so the workaround is to print two pages on one."
- Partners: work around it, a temporary workaround, is there a workaround
- Travels: everywhere. British speakers also say "work round". Say if a real fix will come

**flaky** (FLA-ky)
- Means: works sometimes and fails sometimes, with nothing changed
- Say it: "Our doorbell's flaky, so please call me when you're downstairs."
- Partners: a flaky test, a flaky connection, it's a bit flaky
- Travels: careful. Said about a person, it means that you can't rely on them, and it isn't kind

### Phrases: code and review

**hard-code (something)** (HARD-code)
- Means: write a value into the code, so that only a code change can change it
- Say it: "Somebody hard-coded the tax rate, so we need a release to change it."
- Partners: hard-code a value, a hard-coded limit, it's hard-coded
- Travels: everywhere in tech. To others, say "it's fixed in the program"

**edge case** (EDGE case)
- Means: a rare input or situation at the limit of what you planned for
- Say it: "What about people with only one name? It's an edge case, but we've got forty of them."
- Partners: handle an edge case, miss an edge case, a rare edge case
- Travels: everywhere. "That's an edge case" can sound like "I don't care", so add what you'll do about it

**off by one** (off by ONE)
- Means: wrong by exactly one, often at the start or end of a list
- Say it: "The seat numbers are off by one. Row A starts at zero."
- Partners: it's off by one, an off-by-one error, off by a day
- Travels: everywhere. "Off by" works with any size: "off by two rupees"

**nitpick** (NIT-pick)
- Means: a comment on something very small, or to make such comments
- Say it: "Just a nitpick: there are two spaces after the name."
- Partners: one nitpick, a few nitpicks, I'm nitpicking here
- Travels: careful. For your own remark it's modest. "You're nitpicking" is a complaint

**looks good to me** (looks GOOD to me)
- Means: I've read it, and I agree with it
- Say it: "Looks good to me. I've tried it on my old phone as well."
- Partners: it looks good to me, looks good apart from, LGTM in writing
- Travels: everywhere. In a chat it's LGTM, read as four letters. Say what you checked, or it sounds as if you didn't look

### Phrases: design and estimates

**trade-off** (TRADE-off)
- Means: you get more of one thing and accept less of another
- Say it: "It's a trade-off. The small car's cheap, but Dad can't stretch his legs."
- Partners: the trade-off is, a trade-off between speed and cost, worth the trade-off
- Travels: everywhere. Name both sides, or the word says nothing

**overkill** (O-ver-kill)
- Means: much more than the job needs
- Say it: "A whole database for twelve phone numbers is overkill. Use a file."
- Partners: that's overkill, a bit of overkill, overkill for our size
- Travels: careful. It's fine about a plan. About a plan that your listener wrote, start with "might be"

**scale to (a number)** (SCALE to)
- Means: keep working well up to that size
- Say it: "The sheet's fine for our building, but it won't scale to the whole street."
- Partners: it scales to a million rows, does it scale, scale up, scale down
- Travels: everywhere. Give the number. "It scales" alone can't be checked

**rough estimate** (rough ES-ti-mate, the end like "mut")
- Means: a number that's near, but not checked
- Say it: "My rough estimate is three weeks. Ask me again on Friday, when I've seen the data."
- Partners: give a rough estimate, a rough guess, only an estimate
- Travels: everywhere. The verb ends like "mate": "I'd estimate three weeks"

**hand over (something)** (hand Over)
- Means: give your work and the responsibility for it to the next person
- Say it: "I'm handing over to Lucía at six. She knows about the two open tickets."
- Partners: hand over to somebody, hand it over, a handover note
- Travels: everywhere. An American may also say "hand off".

### Say it now

Record only your own voice. Change the names of systems and customers. With no recorder, say each drill aloud and check the points from memory.

**Drill 1: the verb, not the noun (1 minute)**
- Prompt: say each one as a sentence with "it" and a verb in the past: a rollback at noon, a timeout after ten seconds, a workaround with a script, a shutdown on Friday, a rollout to all users.
- Time: 10 seconds for each.
- Self-check: "We rolled it back at noon." "It timed out after ten seconds." "We worked around it with a script." "We shut it down on Friday." "We rolled it out to all users." Was the small word strong?

**Drill 2: signs and numbers (2 minutes)**
- Prompt: say these as if to a colleague who types while you speak: `/etc/hosts`, `~/.ssh/config`, `max_retries=5`, `--dry-run`, version 3.10.1, `10.0.2.15`, a p99 of 1.25 seconds, error 503.
- Time: two rounds, one minute each.
- Self-check: "slash E-T-C, slash hosts"; "tilde, slash, dot S-S-H, slash config"; "max underscore retries, equals five"; "dash dash dry dash run"; "three point ten point one"; "ten dot zero dot two dot fifteen"; "a p ninety-nine of one point two five seconds"; "error five oh three". Better still, ask a friend to type what they hear.

**Drill 3: one incident, spoken and written (3 minutes)**
- Prompt: at 8:15 the canteen's payment app stopped taking cards. At 8:00 somebody had installed an update. At 8:40 you went back to the old version. Cards work again. You don't know yet what was wrong in the update. Tell it to the canteen manager in 25 seconds. Then write it as a chat message.
- Time: one minute for two tellings, two minutes for the message.
- Self-check: did she hear "it works again" in the first two sentences? Is there exactly one "had"? Did you say what you don't know?
- Model answer, spoken: "Cards stopped working at quarter past eight, and they've been working again since twenty to nine. Somebody had installed an update at eight, so we went back to the old version. We don't know yet what's wrong with the update. We won't install it again until we do."
- Model message:

> Hi Rosa, card payments are working again. They were down from 8:15 to 8:40, after an update at 8:00. We've gone back to the old version, and we won't install the update again until we know what went wrong. If a card is refused, please call me.

---

## 7. Real-World Examples

**An outage told by a company, 2025.** [Cloudflare's report](https://blog.cloudflare.com/18-november-2025-outage/) on 18 November 2025 starts with a clock time and what people saw: the network "began experiencing significant failures to deliver core network traffic", and internet users got an error page. The cause comes after that.

The same report is open about the wrong turn:

> After we initially wrongly suspected the symptoms we were seeing were caused by a hyper-scale DDoS attack, we correctly identified the core issue and were able to stop the propagation of the larger-than-expected feature file and replace it with an earlier version of the file.

Look at the verbs: suspected, identified, stop, replace. "Suspected" is for the time before they knew. Then look at the small words for time: "at 11:20", "by 14:30", "as of 17:06".

For a call, the long sentence has to be cut. Our spoken version: "At first we thought it was an attack. It wasn't. One file had doubled in size. We stopped sending it out and put the old one back."

**A review comment, before and after.** [Google's guide for reviewers](https://google.github.io/eng-practices/review/reviewer/comments.html) shows a bad and a good comment on the same code. The bad one:

> Why did you use threads here when there's obviously no benefit to be gained from concurrency?

The good one starts "The concurrency model here is adding complexity to the system without any actual performance benefit that I can see." The subject moved from "you" to "the concurrency model". "Obviously" is gone, and "that I can see" leaves room for an answer. By voice you'd say it shorter: "I can't see what the threads give us here. Could it run on one?"

**How one project settled a name.** The [Kubernetes 1.9 changelog](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.9.md) has this line among its changes: "The canonical pronunciation of kubectl is 'cube control'."

**How another one left it open.** The MySQL manual, as quoted by [Wikipedia](https://en.wikipedia.org/wiki/MySQL), says that the official way is "My Ess Que Ell", and then: "but we do not mind if you pronounce it as 'my sequel' or in some other localized way."

---

## 8. Which Form to Choose

| To an engineer | To somebody outside tech |
|----------------|--------------------------|
| "We rolled it back." | "We've gone back to yesterday's version." |
| "It's merged, not deployed." | "It's finished, but users don't have it yet." |
| "The API fell over." | "The app stopped working." |
| "The standby kicked in." | "The spare system took over." |
| "The test's flaky." | "One check fails now and then, for no clear reason." |
| "p99 is two seconds." | "About one request in a hundred takes longer than two seconds." |
| "It's deprecated." | "It still works, but please switch by June." |

**Verb or noun?** Take the verb when you tell what happened: "we rolled it back". Take the noun when you talk about the thing itself: "the rollback took four minutes".

**"We" or a name?** Use "I" for your own mistake, "we" for the team's work, and a name when the listener has to contact somebody. For another person's mistake, make the change the subject: "a settings change broke it".

**Fix, patch, or workaround?** A fix removes the problem. A patch is a small, quick fix. With a workaround, the problem is still there and people can go on. Say which of the three you have, because the listener plans differently for each.

---

## 9. When It Travels / When It Does Not

**The same in every tech team**
- roll out, roll back, merge, reproduce, narrow down, rule out, time out, edge case, trade-off
- "S-Q-L" and "sequel", "cube control" and "cube cuttle"

**Different in the UK and the US**
- `( )` is "brackets" in the UK and "parentheses" in the US. `[ ]` is "square brackets" in the UK and "brackets" in the US
- `#` is "hash" in the UK and "pound sign" in the US. To a British listener, a pound sign is £
- 0.5 is "nought point five" for some British speakers. "Zero point five" is clear to all

**Careful outside the team**
- "back off", "throttle", "leak", "deprecate", and "ship" have another meaning in everyday English
- "It's down" is clear to everyone. "It's throwing five hundreds" isn't

**From an Indian office to a call abroad.** "Revert" is safe between developers when it means undo. When it means reply, it can cause a real rollback. That scene is on the page [office English in India](../office_english_in_india/office_english_in_india.md).

---

## 10. Common Pitfalls

Each scene is an example.

**"Merged" that sounded like "live"**

> **Nadia, product manager:** Is the gift card page done?
>
> **Vikram:** Yes, it's merged.
>
> **Nadia:** Great.

- What she understood: customers can buy gift cards now.
- What it cost: the shop's email went out that evening, with a link to a page that didn't exist.
- Better: "The code's finished, but it isn't live yet. It goes out tomorrow at ten."

**A guess in the voice of a fact**

> **Greg:** What's wrong with the map?
>
> **Sunita:** It's the new cache. Definitely.
>
> **Greg:** Okay, switch it off.

- What he understood: she had tested it.
- What it cost: the cache went off, the map stayed broken, and all pages got slow as well.
- Better: "I suspect the new cache, because both started today. Give me ten minutes to test it."

**A version that lost a zero**

> **Hana:** Which version has the fix?
>
> **Joseph:** One point one.
>
> **Hana:** We've had that for a year.

- What she understood: 1.1. He meant 1.10.
- What it cost: she stopped looking there, and searched for another bug all afternoon.
- Better: "One point ten. One, dot, one zero."

**Reading out a command**

> **Lucía:** It's git reset hard, head, one back.
>
> **Imran:** Okay... done.

- What he understood: a harmless way to undo one commit.
- What it cost: a morning of work. The command also threw away his open changes.
- Better: "I'll paste it in the chat. Don't run it before you've committed your changes."

---

## 11. Sources & Further Listening

**Opened for this page**

- **Longman Dictionary of Contemporary English.** Meanings and stress, for example [rollback](https://www.ldoceonline.com/dictionary/rollback), [workaround](https://www.ldoceonline.com/dictionary/workaround), [roll out](https://www.ldoceonline.com/dictionary/roll-out), [narrow down](https://www.ldoceonline.com/dictionary/narrow-down), [rule out](https://www.ldoceonline.com/dictionary/rule-out), [kick in](https://www.ldoceonline.com/dictionary/kick-in), [hog](https://www.ldoceonline.com/dictionary/hog), [depend](https://www.ldoceonline.com/dictionary/depend), [bracket](https://www.ldoceonline.com/dictionary/bracket_1), [pound sign](https://www.ldoceonline.com/dictionary/pound-sign), and [zero](https://www.ldoceonline.com/dictionary/zero). It has no tech sense for some of our verbs, such as "back off", "deprecate", and "roll back".
- **[Wiktionary](https://en.wiktionary.org/).** The software senses of [fall over](https://en.wiktionary.org/wiki/fall_over), [fail over](https://en.wiktionary.org/wiki/fail_over), [time out](https://en.wiktionary.org/wiki/time_out), [spin up](https://en.wiktionary.org/wiki/spin_up), and [deprecate](https://en.wiktionary.org/wiki/deprecate), and the sounds of [login](https://en.wiktionary.org/wiki/login), [log in](https://en.wiktionary.org/wiki/log_in), [caret](https://en.wiktionary.org/wiki/caret), [sudo](https://en.wiktionary.org/wiki/sudo), and [JSON](https://en.wiktionary.org/wiki/JSON). Volunteers edit it.
- **Names, from the projects.** [Kubernetes 1.9 changelog](https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.9.md), [nginx.org](https://nginx.org/en/), the [PostgreSQL wiki](https://wiki.postgresql.org/wiki/FAQ), and the [YAML specification](https://yaml.org/spec/1.2.2/). The MySQL sentence was read in [Wikipedia](https://en.wikipedia.org/wiki/MySQL), not in the manual.
- **Numbers.** [Semantic Versioning](https://semver.org/) and [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html). They fix how versions and codes are written, not how people say them.
- **Reports and reviews.** [Cloudflare's outage report](https://blog.cloudflare.com/18-november-2025-outage/) and [Google's guide on review comments](https://google.github.io/eng-practices/review/reviewer/comments.html).

We found no source for "cut a release", for "cube cuttle", or for most of the numbers read aloud. They're habits of tech teams, and yours may differ.

**Listening.** This app is silent. For a single word, use the audio button in Longman. For the verbs in real talk, play ten minutes of a recorded conference talk about an outage, and write down each verb that comes with a small word.

---

## 12. Interview Questions with Answers

### A new page for delivery slots

**Q: The new delivery slots page is ready, and you're nervous about it. You want only a few users to get it at first. What do you suggest?**
**Short:** "Let's roll out the slots page to five percent today and watch it overnight."

Say "Let's roll out the slots page to five percent today and watch it overnight." It has the size of the first step and the time when you'll look again. "Let's release it slowly" leaves both open. Tip: add what would make you stop, such as "if more than ten people complain, we go back".

**Q: The new delivery slots page went live an hour ago, and since then nobody can order. What do you tell the team?**
**Short:** "Orders have been failing since the slots page went live, so I'm rolling it back now."

Say "Orders have been failing since the slots page went live, so I'm rolling it back now." The damage comes first, then the action, and "I'm" tells everybody who is doing it. "It's down since an hour" needs the present perfect: "has been down for an hour". Tip: say when you're done as well, or people keep asking.

**Q: Nadia, the product manager, asks if customers can see the new delivery slots page. The code is in main, but nothing has gone out. What do you say?**
**Short:** "Not yet. The slots page is merged, but it only goes live at four."

Say "Not yet. The slots page is merged, but it only goes live at four." "Not yet" answers her question, and "goes live at four" gives her something to plan with. If you say only "it's merged", she may hear "it's live". Tip: with people outside the team, use "live" and "not live", and leave out "merged".

**Q: The release is due today. One bug is left in the delivery slots page, and everything else is ready. You want to go ahead without that page. What do you suggest?**
**Short:** "Let's cut the release today without the slots page. That can ship on Thursday."

Say "Let's cut the release today without the slots page. That can ship on Thursday." You keep the date for the others and give the late part its own date. "Let's postpone the slots page" leaves open what happens to the rest. Tip: name what stays out, not everything that goes in.

### An invoice test that fails

**Q: The invoice test failed twice today and passed three times, always on the same commit. How do you describe it in the stand-up?**
**Short:** "The invoice test is flaky. It failed twice today and passed on the same commit."

Say "The invoice test is flaky. It failed twice today and passed on the same commit." "Flaky" means that it works sometimes and fails sometimes with nothing changed. "Same commit" is the proof. Don't call it broken, because then people look for a bad change. Tip: say who will look at it, or it becomes everybody's excuse to press run again.

**Q: The invoice test has failed on every run since a merge this morning. How do you describe it in the stand-up?**
**Short:** "The invoice test has been broken since this morning's merge. It fails every time."

Say "The invoice test has been broken since this morning's merge. It fails every time." "Has been broken since" gives the starting point, and that points to the cause. You name the merge and not the person who did it. Tip: if you know the fix, add it in the same breath: "I'll have it green by noon."

**Q: The invoice test passes on the build server and for all your colleagues, but not for you. How do you describe it in the stand-up?**
**Short:** "The invoice test only fails on my laptop. I suspect my time zone setting."

Say "The invoice test only fails on my laptop. I suspect my time zone setting." It tells the others that they aren't affected, and "I suspect" marks the cause as unproven. "The test is failing" would make three people stop work. Tip: ask for one thing, such as "Can somebody tell me what their setting is?"

**Q: The invoice test has found a real bug, but it only touches bills from one day every four years. How do you describe it in the stand-up?**
**Short:** "The invoice test caught an edge case: bills dated 29 February get the wrong due date."

Say "The invoice test caught an edge case: bills dated 29 February get the wrong due date." "Caught" makes clear that the test did its job. "Edge case" says that it's rare, and the date shows exactly when. Don't stop at "edge case", since some people hear "not important". Tip: say how many bills it touches.

### A thumbnail service in trouble

**Q: The thumbnail service uses a little more memory each hour, and only a restart brings it down. What do you say?**
**Short:** "The thumbnail service leaks memory. It climbs all day and drops only when we restart it."

Say "The thumbnail service leaks memory. It climbs all day and drops only when we restart it." "Leaks memory" names the pattern, and the second sentence shows how you know. "There's a leak" alone may sound as if data got out. Tip: give the time that you have: "It lasts about three days without a restart."

**Q: The thumbnail service is slow every night, because another job on the same machine takes far more than its share. What do you say?**
**Short:** "The nightly report hogs the CPU, so the thumbnail service has to wait."

Say "The nightly report hogs the CPU, so the thumbnail service has to wait." "Hogs" puts the blame on the right job: it takes more than its share. It's informal, so write "uses most of the CPU" in a report. Tip: finish with a choice, such as another hour or another machine.

**Q: The disk of the thumbnail service is 96 percent full, and it fills by two percent a day. What do you say?**
**Short:** "The thumbnail service will run out of disk in about two days."

Say "The thumbnail service will run out of disk in about two days." The listener gets the date and not only the percentage. "Run out of" takes the thing that ends: disk, memory, time. "Disk is getting full" sounds as if it could wait. Tip: say what you'd delete, so that people can agree at once.

**Q: The thumbnail service crashed at nine this morning, when three times the usual number of requests came in. What do you say?**
**Short:** "The thumbnail service fell over at nine, when traffic tripled."

Say "The thumbnail service fell over at nine, when traffic tripled." "Fell over" is relaxed talk for a crash, often under load. The past tense goes with the clock time: "fell over at nine", not "has fallen over at nine". For a customer, say "stopped responding". Tip: say whether it's back up.

### Customers who get the same text message twice

**Q: Some customers get duplicate texts. You think of the retry, but you've checked nothing. What do you say about the cause?**
**Short:** "It could be the retry that sends the duplicate texts. I haven't checked yet."

Say "It could be the retry that sends the duplicate texts. I haven't checked yet." "Could be" and "haven't checked" match what you have, which is an idea. If you say "It's the retry", somebody may switch it off. Tip: add the time when you'll know more.

**Q: Some customers get duplicate texts. You've compared the dates: they began on the day the retry was switched on. You have no other proof. What do you say about the cause?**
**Short:** "It looks like the retry. The duplicate texts began the day we switched it on."

Say "It looks like the retry. The duplicate texts began the day we switched it on." "Looks like" says that there's a sign, and the next sentence gives the sign. Two things on one day can still be chance, so don't say "it was" yet. Tip: name the test that would settle it.

**Q: Some customers got duplicate texts. You switched the retry off and they stopped. You switched it on for a test number and they came back. What do you say about the cause?**
**Short:** "It was the retry. Without it, the duplicate texts stopped, and with it they came back."

Say "It was the retry. Without it, the duplicate texts stopped, and with it they came back." You can say "it was" because you tested both ways. Don't hide a tested result behind "maybe" or "it seems", or people will go on searching. Tip: then say what you'll do, since that's the next question.

**Q: Some customers get duplicate texts, and colleagues think that the cause is outside your company. Your logs show that it isn't. What do you say about the cause?**
**Short:** "We can rule out the phone company. The duplicate texts leave our own server twice."

Say "We can rule out the phone company. The duplicate texts leave our own server twice." "Rule out" closes one direction, and that's progress even without a cause. The second sentence gives the reason, so nobody opens it again. Tip: say what's still on the list.

### A review of the discount code, by voice

**Q: You're reviewing Sandeep's discount code on a call. You've tried it with an empty cart, and it crashes. What do you tell him?**
**Short:** "The discount code crashes when the cart's empty. I'd fix that before we merge."

Say "The discount code crashes when the cart's empty. I'd fix that before we merge." The code is the subject, the case is exact, and the last part says that it can't wait. "You forgot the empty cart" has the same fact with blame on top. Tip: you know that it crashes, so state it. Don't ask as if you didn't know.

**Q: You're reviewing Sandeep's discount code on a call. One variable is called "d", and you'd like a longer name. It isn't important. What do you tell him?**
**Short:** "One nitpick in the discount code: I'd rename 'd' to 'discount'. Up to you."

Say "One nitpick in the discount code: I'd rename 'd' to 'discount'. Up to you." "Nitpick" and "up to you" tell him that he can say no. Without them, a small remark on a call sounds as heavy as a big one. Tip: if you have more than three of these, write them in the tool and don't read them out.

**Q: You're reviewing Sandeep's discount code on a call. You've read the middle part twice and don't understand it. What do you tell him?**
**Short:** "I got lost in the middle of the discount code. What does the second loop do?"

Say "I got lost in the middle of the discount code. What does the second loop do?" You talk about your reading, not about his writing, and you ask for one exact thing. If the answer takes three minutes, the code may need a comment or a split. Tip: suggest that after the answer, not before it.

**Q: You're reviewing Sandeep's discount code on a call. You've run it, also with an empty cart, and you have nothing to add. What do you tell him?**
**Short:** "The discount code looks good to me. I ran it with an empty cart too, and it works."

Say "The discount code looks good to me. I ran it with an empty cart too, and it works." The second sentence is what makes it worth hearing: he knows what you checked. A bare "looks good" can also mean that you had no time. Tip: if you read only one half, say which half.

### Ticket scanners at a stadium

**Q: At 6:40 the ticket scanners at the stadium stopped. It's 6:50, you don't know why, and Rosa, who runs the gates, joins the call. What do you tell her?**
**Short:** "The ticket scanners have been down since 6:40. We don't know why yet, so please check tickets by eye."

Say "The ticket scanners have been down since 6:40. We don't know why yet, so please check tickets by eye." "Have been down since" says that it isn't over. Then she hears what she can do, which matters more to her than your theories. Tip: tell her when you'll call again, even if you know nothing new.

**Q: The ticket scanners at the stadium stopped at 6:40 and came back at 7:05, after you undid a settings change. Rosa, who runs the gates, joins at 7:15. What do you tell her?**
**Short:** "The ticket scanners work again. They were down from 6:40 to 7:05, and we've rolled back the change behind it."

Say "The ticket scanners work again. They were down from 6:40 to 7:05, and we've rolled back the change behind it." The state now comes first, because she wants to know if she can use them. "Were down from, to" is finished time. "We've rolled back" gives a result that still holds. Tip: say if you expect it to stay that way.

**Q: It's the morning after. The ticket scanners at the stadium stopped at 6:40 because of a settings change at 6:00. How do you explain the cause in one or two sentences?**
**Short:** "The ticket scanners stopped at 6:40 because somebody had changed a setting at six."

Say "The ticket scanners stopped at 6:40 because somebody had changed a setting at six." The past perfect, "had changed", puts the change before the stop, so you can tell the later event first. One "had" is enough. "Somebody" keeps the talk on the change and off the person. Tip: then say why it took 40 minutes, since somebody will ask.

**Q: The main server for the ticket scanners at the stadium died at 6:40. The spare took over so fast that nobody noticed. What do you tell Rosa, who runs the gates?**
**Short:** "You won't have noticed, but the main server for the ticket scanners died at 6:40. The spare one kicked in."

Say "You won't have noticed, but the main server for the ticket scanners died at 6:40. The spare one kicked in." "Kicked in" means that it started to work by itself. The first words tell her that she has nothing to do. To an engineer you'd say "It failed over to the standby." Tip: say if you're running without a spare now.

### An address import that somebody wants

**Q: Tomás asks how long the address import will take. You haven't seen the files yet. What do you say?**
**Short:** "My rough estimate for the address import is two weeks. I haven't seen the files yet."

Say "My rough estimate for the address import is two weeks. I haven't seen the files yet." He gets a number that he can use, and he knows how soft it is. "It depends" gives him nothing. Tip: name the day when you can give a better number. The noun "estimate" ends like "mut", the verb like "mate".

**Q: Tomás wants a message queue and three servers for an address import that runs once a month. What do you say?**
**Short:** "That might be overkill for the address import. It runs once a month, so one script would do."

Say "That might be overkill for the address import. It runs once a month, so one script would do." "Might be" softens a strong word, since it's his plan. The reason and the smaller plan follow at once. "That's overkill" and then silence sounds like a no to the person. Tip: say when his plan would be right: "If it ran every minute, I'd do it your way."

**Q: Tomás asks if the address import can handle ten million rows. Your tests show that it can't. What do you say?**
**Short:** "No, the address import only scales to about a million rows. At three million it ran out of memory."

Say "No, the address import only scales to about a million rows. At three million it ran out of memory." "Scales to" needs a number, and you have one from a test. "It should scale" can't be checked. Tip: offer the next step in the same answer, such as running it in ten parts.

**Q: Tomás asks which address import to take for your customers in India. One version is quicker, and the other is more careful. What do you say?**
**Short:** "It's a trade-off. The fast address import skips the checks, and the slow one finds wrong pin codes."

Say "It's a trade-off. The fast address import skips the checks, and the slow one finds wrong pin codes." Both sides are named, so he can choose. "There are trade-offs" with nothing after it is an empty sentence. "Pin code" is right for Indian addresses. Abroad, say "postcode" in the UK and "zip code" in the US. Tip: if you have a view, add it: "I'd take the slow one."

### Forms, sounds and differences

**Q: How do you hear the difference between "a rollback" and "roll back"?**
**Short:** In the stress. The noun is strong at the start, a ROLLback. The verb is strong on the small word: roll it BACK.

In the stress. The noun is strong at the start, a ROLLback. The verb is strong on the small word: roll it BACK. Longman gives the noun stress at the start. For the verb it's our reading, by the pattern that Wiktionary shows for "log in" and "set up". The past tense also tells them apart: "rolled back", never "rollbacked". Tip: practise with "it" in the middle, because that's how you'll need it.

**Q: Which is right: "roll it back" or "roll back it"? And with "work around"?**
**Short:** "Roll it back", with "it" in the middle. But "work around it", because that verb doesn't split.

"Roll it back", with "it" in the middle. But "work around it", because that verb doesn't split. Verbs such as roll back, track down, rule out, and shut down take "it" in the middle. "Work around" and "run out of" keep their parts together. Longman marks the ones that split with a double arrow. Tip: learn each verb with "it" inside the phrase, and you never have to think about the rule.

**Q: You write "The website is down since Monday" to a colleague abroad. What would you change, and why?**
**Short:** "The website has been down since Monday." With "since", and a state that still goes on, UK and US English use the present perfect.

"The website has been down since Monday." With "since", and a state that still goes on, UK and US English use the present perfect. The same goes for "for": "it's been down for ten minutes". When it's over, use the simple past: "It was down for 25 minutes." Everybody will understand the first version, so don't stop in the middle of an incident to repair it. Tip: say "has been down since" five times aloud, with five days.

**Q: Why should you read version 1.10 as "one point ten"?**
**Short:** Because 1.10 comes after 1.9. "One point one" would send people to a much older version.

Because 1.10 comes after 1.9. "One point one" would send people to a much older version. A version isn't a decimal number. In the Semantic Versioning rules, each part counts up by itself: 1.9.0, 1.10.0, 1.11.0. "One dot ten" is just as clear. Tip: when it matters, add the digits: "one, dot, one zero".

**Q: Is there an official way to say "kubectl"?**
**Short:** Yes, "cube control". The Kubernetes 1.9 changelog calls it canonical, and people still say it in other ways.

Yes, "cube control". The Kubernetes 1.9 changelog calls it canonical, and people still say it in other ways. "Cube C-T-L" and "cube cuttle" are habits, and engineers understand all three. You don't need to change yours or to correct a colleague. Tip: for names like this, look for the project's own page. nginx.org, for example, writes "engine x" next to its name.

**Q: You say "put it in brackets" to a colleague in London and one in Austin. What may each of them type?**
**Short:** In London, probably round ones. In Austin, probably square ones. Say "round", "square", or "curly" each time.

In London, probably round ones. In Austin, probably square ones. Say "round", "square", or "curly" each time. Longman gives "bracket" for ( ) as British, with "parenthesis" as the American word. For [ ] it gives "square bracket" as British and "bracket" as American. So one word points to two signs. Tip: in a review by voice, name the line and let them look at it.

**Q: A colleague hears that an endpoint is deprecated and asks if it's gone. What does the word say?**
**Short:** No. Deprecated means that it still works, but you should stop using it, because it may be removed later.

No. Deprecated means that it still works, but you should stop using it, because it may be removed later. Wiktionary gives this as a computing sense: it still works, but it's been replaced. Outside software the verb is formal and means disapprove of something. Tip: always add a date and the new thing: "It's deprecated. Please move to version two by June."

**Q: In a story about an outage, when do you need "had"?**
**Short:** Once, for the thing that happened before the moment you're telling: "The lift stopped at nine. Somebody had blocked the door."

Once, for the thing that happened before the moment you're telling: "The lift stopped at nine. Somebody had blocked the door." If you tell everything in the order it happened, you don't need it: "Somebody blocked the door, and the lift stopped." A "had" in each sentence makes the listener lose the order. Tip: tell what people saw first, use one "had" for the cause, and go on in the simple past.

---

## 13. Best Practices

- Choose the verb first. If your sentence starts with "there was some issue", start again with the thing that broke.
- Put the state now into the first two sentences of any incident.
- Say in the same breath what you think and what you've checked.
- In a review by voice, say if the point must be fixed or is up to the author.
- Say "round", "square", or "curly". Read version 1.10 as "one point ten", and add the digits if it matters: "one, dot, one zero".
- Paste commands. Say aloud what they do and what they may destroy.
- For listeners outside the team, say "live", "not live", "it works again", and "you don't have to do anything".
- Keep your own way to say "kubectl" and "SQL". Don't correct other people's.

Softening a request or a refusal is on the page [corporate phrases and tone](../corporate_phrases_and_tone/corporate_phrases_and_tone.md). More words for cause, contrast, and degree are in [exact words for clear thought](../exact_words_for_clear_thought/exact_words_for_clear_thought.md).

---

## 14. Case Study

**Example scene.** Zoya looks after the booking app of a chain of dental clinics. It's 6 p.m. in Hyderabad, and she hands over to Callum in Glasgow, where it's early afternoon. Since 4:30 some patients have got no reminder for tomorrow. Zoya has found one thing, undone one thing, and has one guess left.

**First take**

> **Callum:** Hi Zoya. Anything I should know?
>
> **Zoya:** Hi. Yeah, so, there was some issue in reminders. Actually there was a deployment, and after that some timeouts were happening, so rollback is done.
>
> **Callum:** So it's fixed?
>
> **Zoya:** Rollback is done, but still some are not going. I think it's the queue. It's the queue only.
>
> **Callum:** Okay. Do I restart it?
>
> **Zoya:** You can check. The script is there, clean dash queue, something like that.
>
> **Callum:** Right. Have a good evening.

**What Callum took away**

- The cause is the queue. She said so twice.
- There's a script that cleans it.
- He doesn't know how many patients are missing a reminder, or by when they need one.

He ran the script. It emptied the queue, with 140 reminders in it. The next morning a third of the chairs in two clinics were empty.

**Second take**

> **Callum:** Hi Zoya. Anything I should know?
>
> **Zoya:** Yes, one thing, and it's urgent. A hundred and forty patients haven't got their reminder for tomorrow. They need it by eight tonight, our time.
>
> **Callum:** That's half past two here, so two hours from now. What happened?
>
> **Zoya:** Reminders started timing out at 4:30. Somebody had deployed a change at four, so I rolled it back at five. New reminders have been going out fine since then.
>
> **Callum:** And the hundred and forty?
>
> **Zoya:** They're still stuck in the queue. I suspect one bad phone number is blocking it, but I haven't been able to reproduce that yet.
>
> **Callum:** Can I just restart it?
>
> **Zoya:** Yes, a restart's safe. But please don't run the script called "clean queue". It deletes everything in there. I've pasted both names in the chat.
>
> **Callum:** Got it. Restart, yes. Clean queue, no. And if a restart doesn't help?
>
> **Zoya:** Then there's a workaround: send them by hand from the admin page. It takes about half an hour, so start by quarter to two, your time.

**What changed**

- The people came first, with a number and a limit in time.
- "Started timing out", "had deployed", "rolled it back", "have been going out since then": four verbs, and the order is clear.
- "I suspect" and "haven't been able to reproduce" mark the guess as a guess.
- The dangerous script has a warning and an exact name, and it's in the chat.
- Callum repeats what he may do and what he may not.

**The same handover as a chat message**

> Handing over to Callum. 140 patients still need their reminder for tomorrow, by 8 p.m. Hyderabad, 2:30 p.m. Glasgow. Reminders timed out from 4:30 to 5:00 p.m. after a change that I've rolled back. New ones go out fine, but these 140 are stuck in the queue. I suspect one bad phone number, not confirmed. Restarting the queue is safe. Do NOT run clean-queue, it deletes them. If the restart doesn't help, send them by hand from the admin page (about 30 minutes).

**Your turn (3 minutes)**

1. Take something that you'd hand over today if you had to leave in ten minutes. Change the names.
2. Say it in 40 seconds: who's affected and by when, what happened, where it stands, your guess, what's safe, and what isn't.
3. Say it again in 30 seconds, and use at least four entries from this page.
4. Check: did you mark the guess? Did you say what must not be done? Was there more than one "had"?
5. Write it as a chat message of at most seven sentences.
