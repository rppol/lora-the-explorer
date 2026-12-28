# Thinking Before and While Speaking

## 1. Concept Overview

You know the subject. Somebody asks about it, and forty seconds later you're still in the background part. The idea was fine. It came out in the order in which you remembered it.

This page is about the thinking that puts it in order:

- finding the point before you open your mouth
- four frames that you can choose in about ten seconds
- honest ways to get those seconds
- what to leave out, and which sentence to end on
- noticing a detour while you speak, and coming back
- planning in Hindi, Marathi, or Tamil, and speaking in English
- answering a question that's too wide to answer

Four words have one fixed sense here:

| Word | Meaning on this page |
|------|----------------------|
| Point | The one sentence that you'd keep if the call dropped after it |
| Frame | A ready order for the parts of an answer |
| Detail | A number, a name, or an event that a listener could repeat |
| Detour | A stretch of talk that doesn't help the point |

**Other pages own the neighbouring subjects:**

- Briefing a director, with cost, risk, and a decision: [executive communication](../../soft_skills/executive_communication/executive_communication.md).
- How sure you are, and which word says it: [hedging, commitment, and disagreement](../../soft_skills/hedging_commitment_and_disagreement/hedging_commitment_and_disagreement.md).
- A question in a meeting that you didn't expect: [meetings, calls, and quick replies](../meetings_calls_and_quick_replies/meetings_calls_and_quick_replies.md).
- Explaining a technical idea, or defending an opinion: [explaining ideas and opinions](../explaining_ideas_and_opinions/explaining_ideas_and_opinions.md).

---

## 2. Intuition

> A thought arrives like a log file: in time order, with everything in it. An answer is the one line that the other person was searching for.

**Mental model.** You do two jobs when you speak. First you find out what you think, then you tell somebody. If you do both aloud at the same time, the listener has to sit through the first job to get the result of the second.

**Why it matters.** The listener starts to act on what comes first. If you open with a problem that you've already solved, she's worrying about it while you say that all is well.

**Key insight.** Your own point is hard to notice, because to you it's obvious. In a 1990 experiment, 40 people tapped tunes with a finger and guessed how likely a listener was to name them. They guessed 50% on average. Listeners got 3 of 120 ([Newton 1990](https://gwern.net/doc/psychology/cognitive-bias/illusion-of-depth/1990-newton.pdf)). The tappers heard the music in their heads, and the listeners heard only taps. When you tell a story and think "she can see where this is going", you're tapping. Say the tune.

---

## 3. Core Principles

1. **Start from the listener.** Ask: what does this person need to do, decide, or know after I stop? The answer to that is your point.
2. **The point is a full sentence.** "The export" is a subject. "The export's ready, but only for CSV" is a point.
3. **Choose the last sentence before you say the first.** Then you know when you've arrived.
4. **One frame for each answer.** Two frames in one answer sound like no frame.
5. **Leave out what changes nothing for the listener,** even if it took you two days.
6. **Say what you're doing with a silence.** "Let me think about that for a second" is true and short. Then think.
7. **When you drift, name it and go back.** One sentence is enough.
8. **Stop when the point is made.** The silence after your answer belongs to the other person.

These are advice from practice, not research results. Section 11 says which claims on this page have a study behind them.

---

## 4. Types / Registers / Modes

### Four frames

| Frame | The question sounds like | Order |
|-------|--------------------------|-------|
| Point, reason, detail, end | "Should we...?" "Why did you...?" | Answer, why, one fact, what now |
| Two parts | "What's involved?" "What does it cost?" | "There are two parts", first, second |
| Then and now | "How's it going?" "Is it better?" | Short verdict, before, now, so what |
| It depends on X | "Which is better?" "Is it worth it?" | X, answer for one case, answer for the other |

### How much time you have

| Situation | What you can plan |
|-----------|-------------------|
| A hallway question | The point. Nothing else |
| Your turn in a stand-up | The point and the last sentence |
| A call that starts in five minutes | Point, frame, one detail, last sentence, as keywords |
| Somebody asks for your view on a subject that's new to you | Nothing yet. Ask for a moment, or for a time to come back |

### When point first is the wrong order

- **Sad or personal news.** "Are you sitting down? I've got bad news about Uncle" gives a person a second to get ready.
- **A story told for fun.** The end is the present. Don't unwrap it first.
- **Thinking together.** If you haven't decided, say so. "I don't have an answer yet, so let me think it through with you" is honest. After that, an open order is fine.
- **A very upset person.** Listen first. Your point can wait for theirs.

---

## 5. Models Diagrammed

**The order you found it, and the order they need it.** The first row is how you got to your point. The second is how you say it. The last thing that you worked out is the first thing that you say.

```mermaid
flowchart LR
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    subgraph found ["As you found it"]
        direction LR
        did("What you<br/>did") --> snag("What went<br/>wrong") --> tried("What you<br/>tried") --> fact("What you<br/>know now") --> think("What you<br/>think")
    end
    subgraph told ["As you say it"]
        direction LR
        point("What you<br/>think") --> reason("Why") --> detail("One fact") --> next("What<br/>happens next")
    end
    found --> told
    class did,snag,tried base
    class fact,detail req
    class think,point io
    class reason,next train
```

**Choose a frame by the question.** If none of the four fits, take the first one. It can carry most answers.

```mermaid
flowchart LR
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    asked(["What did<br/>they ask?"]) --> pick("Pick one,<br/>or why?")
    asked --> made("What's<br/>in it?")
    asked --> moved("Has it<br/>changed?")
    asked --> which("Which one<br/>is better?")
    pick --> prde("Point, reason,<br/>detail, end")
    made --> two("Two parts")
    moved --> thenNow("Then and now")
    which --> dep("It depends<br/>on X")
    class asked io
    class pick,made,moved,which mathOp
    class prde,two,thenNow,dep train
```

**What to leave out.** These are the notes of the first worked thought in section 6. The fonts took Tanvi two days, and Priyanka doesn't need to hear about them.

```mermaid
quadrantChart
    title Which notes go into the answer
    x-axis Little effort for you --> Much effort for you
    y-axis Changes nothing for her --> Changes what she does
    quadrant-1 "Say it"
    quadrant-2 "Say it, easy to forget"
    quadrant-3 "Leave out"
    quadrant-4 "Leave out, hard to do"
    "Accounts only use CSV": [0.24, 0.85]
    "5,000 invoices matched": [0.62, 0.72]
    "Long PDF files fail": [0.8, 0.88]
    "Two days on fonts": [0.84, 0.12]
    "Sunil helped": [0.12, 0.2]
    "Tests rewritten": [0.72, 0.28]
```

**A detour, heard from inside.** You check while you talk. The check costs one question.

```mermaid
flowchart LR
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    talking(["You're<br/>talking"]) --> helps("Does this<br/>help the point?")
    helps -->|"yes"| goOn("Go on")
    helps -->|"no"| cut("Finish the<br/>sentence")
    cut --> back("'Anyway, the<br/>main thing is...'")
    back --> last("Your last<br/>sentence")
    goOn --> last
    last --> quiet(["Stop"])
    class talking,quiet io
    class helps mathOp
    class goOn,back,last train
    class cut lossN
```

---

## 6. How It Works: Phrases and Drills

### The mechanism on one screen

Before you speak, about ten seconds:

1. **Who's asking, and what will they do with the answer?**
2. **What's my point, as one sentence?**
3. **Which frame?**
4. **What's my last sentence?** Usually what you want, or what happens next.

While you speak:

5. Say the point. Then use the silence after it to plan the reason.
6. If you hear yourself explaining something that nobody needs, finish that sentence and go back to the point.
7. Say the last sentence. Close your mouth.

If you have two seconds and not ten, do step 2 only.

### Finding the point

Three questions that dig it out. Use the first one that gives you a sentence.

- **"If the line drops after one sentence, which one do I want them to have?"**
- **"So what?"** Say your first idea and ask it. "I tested the export." So what? "It works for CSV." So what? "We can ship CSV on Thursday." Stop when the answer is something that the listener can act on.
- **"What would I write in the subject line of an email?"**

If all three give you nothing, you don't have a point yet. That's worth knowing before you start. Say that you need a moment, or say honestly that you're still thinking.

### The four frames, spoken

**Point, reason, detail, end.** A friend asks why you gave up your car.

> "It wasn't worth keeping. I only drove on Sundays. Last year I paid for insurance, parking, and a new battery, and I used it maybe forty times. So now I take a taxi."

The trap: a second and a third reason. Pick the best one, and give it a detail.

**Two parts.** A colleague asks what it takes to move the team wiki.

> "There are two parts to that. Copying the pages is easy, that's an afternoon. Fixing the links is the slow one, and I'd want a week for it."

The trap: you say "two parts" and then find a third. Count before you promise, or say "a couple of things".

**Then and now.** Your aunt asks if your father's back is any better.

> "Much better. In June he couldn't sit through dinner. Now he walks to the market and carries the bags. So he's stopping the physio at the end of the month."

The trap: telling the whole road from then to now. Give the two ends.

**It depends on X.** A new colleague asks if she should live near the office.

> "It depends on how often you'll come in. If it's four days a week, live close, because the evening traffic's terrible. If it's one day, take the bigger flat further out."

The trap: stopping after "it depends". Name the thing that it depends on, then answer for each case. If you know which case applies, skip the frame and give that answer.

### Honest ways to buy time

You need three to ten seconds. All of these are honest, because you do what you say.

- **Say that you're thinking, and then be silent.** "Let me think about that for a second." Look away and think. Don't talk on top of it.
- **Check the question.** "Is that about the price, or about the date?" You get time and a better question.
- **Give the point now and the reasons after a breath.** "Yes, I would. Let me tell you why." Only when you're sure of the yes.
- **Ask to come back, with a time.** "Can I come back to that after lunch? I want to look at the figures." Then go back after lunch, even if you've found nothing.

These look like buying time and cost you something:

- Repeating the whole question slowly, each time somebody asks one.
- "That's a great question" to every question.
- Starting to answer and hoping that a point turns up. The listener hears the search.

A silence before the first word, or between two sentences, is a good place to think. In one study of learners' speech, silent pauses inside a clause had the strongest link with lower fluency ratings ([Kahng 2018](https://doi.org/10.1017/S0142716417000534)). More on pauses is in [fluency, pauses, and confidence](../fluency_pauses_and_confidence/fluency_pauses_and_confidence.md).

### Worked thought 1: where are we with the export? (example)

Tanvi, a developer, meets her lead Priyanka at the coffee machine. Priyanka asks, "Where are we with the invoice export?"

**Step 0. What's in Tanvi's head, in the order in which it comes:**

- started with the PDF, Monday
- Marathi letters came out as boxes, two days on fonts
- Sunil helped
- rewrote the tests
- CSV works, tried it with 5,000 invoices, totals match
- PDF fails on long files, over 200 pages, don't know why yet
- accounts need the export by month-end, they only use CSV
- one customer asked for PDF

**What comes out if she just starts:**

> "So, I started with the PDF on Monday, and the Marathi letters were coming as boxes, so I was on fonts for two days, and Sunil helped me with that. And I had to rewrite some tests. The CSV is working, more or less, I mean it's working. And the PDF has some issue when the file's long. So yeah, it's in progress."

Priyanka now thinks that the export isn't ready. It is, for the people who need it this month.

**Step 1. Who's asking, and what will she do?** Priyanka talks to the accounts team. She has to tell them what they'll get by month-end. She may also promise the PDF to that one customer.

**Step 2. The point.** First try: "I've done a lot on the export." So what? "CSV works." So what? "We can ship CSV on Thursday, without the PDF." Priyanka can act on that one.

**Step 3. The frame.** It sounds like "how's it going", so "then and now" is possible. But Tanvi wants a yes. That makes it point, reason, detail, end.

**Step 4. The last sentence.** "So what we need is your okay for CSV first." Now she knows where the answer stops.

**Step 5. What stays.** She holds each note against one question: does it change what Priyanka does?

| Note | In or out |
|------|-----------|
| Accounts only use CSV | In. It's the reason |
| 5,000 invoices, totals match | In. It's the detail that backs up "ready" |
| Long PDF files fail, no date yet | In, one sentence. Otherwise Priyanka may promise it |
| Two days on fonts | Out. It's solved |
| Sunil helped | Out here. Thank him in the team meeting, where people hear it |
| Tests rewritten | Out. She'd expect that |
| The customer who wants PDF | Out. Priyanka knows about him |

**What she says, in about 25 seconds:**

> "The CSV export's ready, and I'd like to ship it on Thursday without the PDF. Accounts only use the CSV. I ran it with five thousand invoices, and the totals match. The PDF still fails on long files, and I can't give you a date for that yet. So what we need is your okay for CSV first."

Then she stops. Priyanka says, "Fine, Thursday. When will you know about the PDF?" That's the next question, and it's a good sign that she can ask it.

### Worked thought 2: which flat for Mum? (example)

Harsh is on a video call with his sister Devika and her husband Mark, who lives with her in Leeds. Mark doesn't speak Hindi, so the call is in English. Devika asks, "So which one should we take?"

**Step 0. The notes, half in Hindi, as they come:**

- Baner wala flat bada hai, big balcony
- teesri manzil, no lift
- Maa ka ghutna, she can't do stairs
- Aundh wala chhota hai, lift hai
- doctor paanch minute, walking
- rent: Aundh 38,000, Baner 35,000
- the Baner owner gave us tea, very sweet man
- the broker was rude
- Aundh owner wants an answer by Sunday

**What comes out if he translates line by line:**

> "The Baner one is big, and the balcony is also there. It's on the third floor. The owner is a very good person, he gave us tea. The other one is small. Lift is there. And Mum's knee, so, that is also there. The rent is a little more. What do you think?"

Devika hears that Harsh prefers Baner. All its good points came first.

**Step 1. Who's asking, and what will they do?** Devika and Mark pay half the rent. They have to say yes or no by Sunday.

**Step 2. The point, in whichever language it comes.** It comes in Hindi: *Aundh wala lete hain, Maa ke ghutne ki wajah se.* That's a complete point: what to do, and why.

**Step 3. Carry the meaning across, not the words.** He doesn't translate the line. He asks himself who does what, and starts an English sentence with that: "I think we should take the one in Aundh." Then the reason as a second short sentence: "It has a lift, and Mum can't manage the stairs."

**Step 4. The frame and the end.** "Which one" could be "it depends on X". But here he knows the X, and it's settled: the knee. So it's point, reason, detail, end. The last sentence is what he wants from them: a yes by Sunday.

**Step 5. What stays.**

| Note | In or out |
|------|-----------|
| Lift, third floor, knee | In. It's the reason |
| Doctor, five minutes on foot | In. It's the detail |
| Aundh is smaller and costs 3,000 more | In, one sentence. They pay half, so they should hear the bad side from him |
| Answer by Sunday | In. It's the end |
| Tea, broker, balcony | Out. Nice for later, when it's decided |

**What he says:**

> "I think we should take the one in Aundh. It has a lift, and Mum can't manage three floors with her knee. The doctor's five minutes away on foot. It's smaller, and it's three thousand rupees a month more. The owner wants to know by Sunday. So are you two okay with it?"

He asks one question, and then he waits.

### Planning in your first language

You may think in Hindi, Marathi, or Tamil and speak in English. People often say that you must "think in English". The two studies that we found on planning don't support a flat rule:

- In a study of 84 students in China, planning in Chinese led to more fluent, more accurate, and more complex English than planning in English did. The range of words didn't differ significantly ([Liu and Yeung 2023](https://doi.org/10.1186/s40862-023-00210-8)).
- In a study of 128 learners, the planning language alone made no significant difference to fluency. It depended on level: planning in the first language suited the stronger speakers, and the weaker ones struggled with it ([Chen, Suzuki and Lambert 2025](https://doi.org/10.1093/applin/amaf059)).

We read both in the abstract only. They tested planning before a task, and not translating in the middle of a sentence. Neither had Indian speakers. So this is advice, not a finding:

- **Find the point in any language.** If it comes in Marathi, take it.
- **Write keywords, not sentences.** A full sentence in Marathi pulls you into translating it.
- **Build the English sentence from who does what.** "We should take", "Accounts need", "I'd like". The rest follows the verb.
- **If a sentence gets stuck, leave it.** Start a new, shorter one. How to finish what you began is in [building sentences aloud](../building_sentences_aloud/building_sentences_aloud.md).

### When the question is too wide

"How are things with the project?" can't be answered. There are forty answers. You have three ways out:

1. **Offer two readings.** "Do you mean the date, or how the team's doing?" The other person only has to pick.
2. **Take the likely one, and say so.** "I'll take the date first. We're on track for the tenth."
3. **Answer the one behind it.** If a client asks "how are things?" the week before a launch, he wants to know if the launch is safe. Say that.

Avoid "What do you mean?" on its own. It hands the whole work back, and it can sound annoyed.

### First take and better

**1. The point was hiding at the end**

- First take: "So I went to the bank, and there was a queue, and the man said the form had changed, and I need Dad's signature, so I couldn't do it."
- Better: "The bank needs Dad's signature. Their form changed. Can he sign it tonight?"
- What changed: the last thing he learned became the first thing he says. The queue's gone.

<!-- clip the-point-comes-fourth-then-first -->

**2. It depends, full stop**

- First take: "Which laptop? It depends, actually. There are many factors."
- Better: "It depends on whether you travel. If you do, get the light one. If it stays on your desk, get the big screen."
- What changed: one factor, named. Both cases have an answer.

**3. Talking while thinking**

- First take: "Yeah, so, the training, I think it's, I mean, it could be good, it's, it depends, but yeah, mostly good."
- Better: "Let me think about that for a second. [silence] Yes, I'd send Imtiaz. He's the one who'll use it."
- What changed: the search happened in the silence. Only the result was spoken.

**4. The detour**

- First take: "We're taking the night bus, because the train, you know they changed the booking site, and now you need a new password, and mine..."
- Better: "We're taking the night bus. The train was full. Anyway, the main thing is, somebody has to pick us up at six."
- What changed: the reason is one short sentence, and the listener finds out what's wanted from him.

**5. An answer that won't end**

- First take: "So I'd go with blue. But green's also nice. I mean, it's up to you, both are fine, whatever you like, really."
- Better: "I'd go with blue. It hides the dust. That's my answer, but it's your wall."
- What changed: it's still polite, and there's an opinion left at the end.

### Phrases that put the point first

**the main thing is** (the MAIN thing is)
- Means: this is what matters most. Listen to this part
- Say it: "The main thing is, nobody was hurt. The car we can fix."
- Partners: that's the main thing, the main thing is to keep calm
- Travels: everywhere

**here's where we are** (here's where we ARE)
- Means: this is the state of things at this moment
- Say it: "Okay, here's where we are. Two of the five rooms are painted."
- Partners: so here's where we are, let me tell you where we are
- Travels: everywhere. Follow it with the state, not with the history

**what it comes down to is** (what it comes DOWN to is)
- Means: when you take away the details, this is what matters most
- Say it: "What it comes down to is money. We can fix the roof or go on holiday, not both."
- Partners: it all comes down to timing, it comes down to one question
- Travels: everywhere

**the way I see it** (the way I SEE it)
- Means: this is my opinion, and others may differ
- Say it: "The way I see it, he apologised, so we should let it go."
- Partners: the way I see it, that's not how I see it
- Travels: everywhere. Use it for an opinion, not for a plain fact such as a closing time

**first things first** (FIRST things FIRST)
- Means: let's deal with the most important thing before the rest
- Say it: "First things first, has anybody called his wife?"
- Partners: okay, first things first
- Travels: everywhere. Said to a senior person who has just started on something else, it can sound like a correction

### Phrases that announce a frame

**there are two parts to that** (there are TWO PARTS to that)
- Means: my answer has two pieces, so wait for the second
- Say it: "There are two parts to that. The visa's done. The tickets aren't."
- Partners: there are two sides to that, the first part is easy
- Travels: everywhere. Say the number only if you can count the parts

**it depends on (something)** (it de-PENDS on)
- Means: the answer changes with this one thing
- Say it: "It depends on the rain. If it's dry by four, we'll play."
- Partners: it depends on how many come, it depends whether he's home, that depends
- Travels: everywhere. "It depends" alone is correct English, but it isn't an answer yet

**to answer your question** (to ANswer your QUEStion)
- Means: here comes the direct reply, perhaps after some talk
- Say it: "To answer your question, no, I haven't told her yet."
- Partners: so, to answer your question, to answer your first question
- Travels: careful. After a long detour of your own it's useful. As a first sentence, with a flat voice, it can sound impatient

### Phrases that buy time

**let me think about that for a second** (let me THINK about that for a second)
- Means: I need a moment, and then you'll get an answer
- Say it: "Let me think about that for a second. No, Tuesday's bad. Wednesday?"
- Partners: let me think for a second, give me a minute to think
- Travels: everywhere. It only works if you're silent after it

**that's a fair question** (that's a FAIR question)
- Means: that's a reasonable question, even if it's not a comfortable one
- Say it: "That's a fair question. I should've called you, and I didn't."
- Partners: that's a fair point, that's fair
- Travels: everywhere. Say it once, when you mean it. Before each answer it's a filler

**I hadn't thought about it that way** (I hadn't thought about it THAT way)
- Means: you've shown me a side that's new to me
- Say it: "Hmm, I hadn't thought about it that way. You'd rather have the time than the money?"
- Partners: I haven't thought about it that way before, I never looked at it that way
- Travels: everywhere. "Hadn't" fits because the other person has just told you

**can I come back to that** (can I come BACK to that)
- Means: I'll answer this later, not now
- Say it: "Can I come back to that at five? I want to ask Lucy first."
- Partners: let me come back to that, I'll come back to that in a minute
- Travels: everywhere. Add a time. Without one, it can sound like "no"

### Phrases for a detour

**go off on a tangent** (go off on a TAN-gent)
- Means: leave the subject and talk about something only slightly related
- Say it: "Sorry, I went off on a tangent there. You asked about the price."
- Partners: go off on a tangent, off on another tangent
- Travels: US. The UK form is "go off at a tangent"

**get sidetracked** (get SIDE-tracked)
- Means: be pulled away from what you were doing or talking about
- Say it: "We got sidetracked by the photos, and nobody booked the hotel."
- Partners: get sidetracked by something, don't let me sidetrack you
- Travels: everywhere

### Phrases that end it

**so what we need is** (so what we NEED is)
- Means: here's the request that all of this leads to
- Say it: "So what we need is somebody with a van on Saturday morning."
- Partners: so what I need is, all we need now is
- Travels: everywhere. Name a thing, a person, or a time after it

**I'll stop there** (I'll STOP there)
- Means: I've finished, and you can speak
- Say it: "That's the plan for the wedding food. I'll stop there."
- Partners: let me stop there, I'll stop there for now
- Travels: everywhere. Say it after a longer answer. After a short one, just stop

**that's my answer** (THAT'S my ANswer)
- Means: I've decided, and I'm not going to add to it
- Say it: "I'd keep the old sofa. That's my answer, and I've sat on both."
- Partners: so that's my answer, that's my honest answer
- Travels: careful. Friendly in tone, it closes a choice. Said flatly, it can sound like "don't ask again"

### Say it now

**Drill 1. Four questions, four frames (2 minutes).** You need a timer. No recorder is needed.

- Prompt: take these one after the other. Ten seconds of silence, then an answer of 20 seconds. "Should I learn to cook?" "What does it take to keep a dog?" "Is your area better than five years ago?" "Which is better, a night bus or a morning flight?"
- Use a different frame each time.
- Self-check: did you know your last sentence before you began? Did the first sentence answer the question?

**Drill 2. Leave the detour (2 minutes).** You need a timer.

- Prompt: "Tell me about a journey that took longer than planned." Talk for 60 seconds. After 20 seconds, go on a detour on purpose: describe somebody who sat near you.
- Finish that sentence. Then say "Anyway, the main thing is..." and go to your last sentence.
- Do it again in 40 seconds, without the detour.
- Self-check: did the last sentence say what the journey taught you, or what you'd do next time? Or did it only say that you arrived?

**Drill 3. From notes to a request, aloud and in writing (3 minutes).** You need a timer.

- Your notes, in the order in which they came: the washbasin on the third floor leaks. I put a bucket under it. The cleaner told me yesterday. The guard has the number of the plumbing company. It's worse than on Monday. The floor's slippery. The office manager, Joanna, can order the repair. There's a visitor group on Thursday.
- Take 20 seconds. Who's listening? What's the point? What's the last sentence?
- Tell Joanna in at most 25 seconds. Tell her again in 15. Then write the same facts as a chat message.
- Self-check: is the request in your first two sentences or in the last one? Did you leave out the bucket, or did you need it?
- Model answer, spoken: "Hi Joanna, the washbasin on the third floor's leaking, and somebody could slip. It's worse than on Monday. We've got visitors on Thursday. The guard has the plumber's number. So what we need is somebody here by Wednesday."
- Model answer, chat: "Hi Joanna, the washbasin on the 3rd floor is leaking and the floor is slippery. Could you get a plumber in by Wednesday? We have visitors on Thursday. The guard has the company's number."

The bucket can go. It tells her what you did, and she needs to know what to do.

---

## 7. Real-World Examples

Each scene is an example.

### A doctor asks "So what brings you in?"

Gurpreet has thought about it in the waiting room.

> "It's my left shoulder. It hurts when I lift my arm, and it's been like that for three weeks. I can't sleep on that side. What I'd like to know is whether I can still go swimming."

Where it hurts, when, for how long, and then the question that he came with. He doesn't tell her about the first time it hurt, back in 2019. If the doctor needs that, she'll ask.

### A colleague asks for a verdict on two offers

Nadia asks Wei, "Which caterer would you take?" He has read both offers and hasn't decided.

> "Let me think about that for a second. [four seconds] It depends on how many people come. Up to fifty, the small one, because the food's better. Over fifty, I'd go with the other one. They bring their own staff."

He bought four seconds and used them to find the X. Nadia knows the number of guests, so she can finish the decision alone.

### A neighbour's question with a hidden question

Mr Fernandes, who lives below, asks, "Are you having the builders in again tomorrow?" Ritu could answer "yes".

> "Yes, but only from ten to twelve. After that it's quiet work. Is that all right for you?"

He asked about the builders, and he wanted to know about the noise. She answered the second one too.

### Going back after an interruption

Elena is telling her flatmates about the electricity bill. Somebody asks where the meter is.

> "It's behind the front door. Okay, back to the bill: it's double, and I think it's the old heater. So what we need is to switch it off for a week and see."

She answers in one sentence, names the subject again, and goes on from the point. She doesn't start from the beginning.

---

## 8. Which Form to Choose

### Which way to buy time

| Your state | Say | Don't |
|------------|-----|-------|
| You have an answer, and it needs ten seconds | "Let me think about that for a second." | Start talking |
| You don't know which thing they mean | "Is that about the price or the date?" | Answer both |
| You'd have to look something up | "Can I come back to that at five?" | Guess, and call it a fact |
| The question shows you a new side | "I hadn't thought about it that way." | Defend the old side at once |
| They're right to be annoyed | "That's a fair question." Then the answer | Explain how busy you were |

### Say it, or leave it out

| The note in your head | Do this |
|-----------------------|---------|
| It changes what the listener does | Say it early |
| It backs up the point | Say one, the most concrete |
| It's bad news for the listener | Say it in one sentence, before they ask |
| It shows how hard you worked | Leave it out here |
| It's interesting | Keep it for tea |
| You aren't sure that they need it | Leave it out, and offer it: "There's more on the costs if you need it" |
| You aren't sure that it's true | Say that you don't know yet, if it touches their decision |

### How to end

| You want | Last sentence |
|----------|---------------|
| A decision | "So what we need is a yes by Friday." |
| Help | "So could you call him?" |
| Nothing, it's only information | The point again in fewer words, or "I'll stop there" |
| To know which way to go on | "Do you want the short history, or is that enough?" |

---

## 9. When It Travels / When It Does Not

**The frames travel.** They're made of plain sentences, so a listener in Pune, Leeds, or São Paulo can follow them. The phrases on this page are general English, not Indian or American, except where `Travels` says something else.

**How soon the point comes depends on the person.** Some people like a greeting and a question about the family before business. That isn't a detour. Talk first, and when the business starts, start it with the point. In India, "Uncle, I've come about the parking" is polite and clear. Abroad, use his name.

**With a senior person who prefers the history first,** give the point in one sentence and offer the history: "The hall's booked for the twelfth, sir. Shall I tell you how we got there?" He can say yes.

**Direct isn't blunt.** Point first is about order. Tone is a separate choice. "I don't think we should go, and I know that's not what you hoped for" has the point first and still sounds kind. Soft and direct ways to ask are in [corporate phrases and tone](../corporate_phrases_and_tone/corporate_phrases_and_tone.md).

**A bad line needs an even simpler frame.** Say the point, wait for a reply, then say the reason. Don't send four sentences into a line that cuts out.

**Silence.** On a video call, a few silent seconds can look like a frozen picture. So say that you're thinking before you go silent. In a room, people can see it.

---

## 10. Common Pitfalls

Each scene is an example.

**Telling the search and not the result.** Zoya's flatmate asks if the wifi's fixed.

- Transcript: "So I restarted it, and that didn't help, then I called them, and I was on hold for ages, and then they said it's the cable..."
- What the listener understood: still broken. He went to a café to work.
- What it cost: his morning. It had been working since nine. "Yes, it's fixed. It was the cable" is seven words.

**A frame with too many parts.** Rakesh explains how the school choice works.

- Transcript: "There are three things. First, the distance. Second, the fees, and the fees have three parts. Also the bus. And, sorry, the exam, that's four, no, five."
- What the listener understood: that it's complicated.
- What it cost: his wife looked it up herself. Two parts that you can count beat five that you can't.

**"It depends" as a way out.** Ivan is asked if the old heater's safe.

- Transcript: "Well, it depends. There are a lot of things to consider."
- What the listener understood: that he knew of a danger and didn't want to say it.
- What it cost: they paid for an inspection. He meant "yes, if you don't leave it on overnight."

**Buying time with praise.** Noor answers each question at a school evening with the same line.

- Transcript: "That's a great question." Two minutes later: "Great question." Then: "That's a really great question."
- What the listeners understood: by the third one, that she says it to everybody.
- What it cost: when a parent asked something that really was good, the words had nothing left in them.

**Explaining after the yes.** Lakshmi asks the landlord if she may paint the bedroom. He says yes.

- Transcript: "Oh, great. Because the wall has these marks, and I was thinking dark green, and maybe also the hall, and the door..."
- What the listener understood: that she wants to change the whole flat.
- What it cost: "Actually, let me think about it," he said. She had her answer, and then she talked herself out of it.

**Translating the sentence in place of the thought.** Prakash plans a full sentence in Marathi and starts at its first word.

- Transcript: "In last month's, that, the society's, the meeting in which it was decided, that rule..."
- What the listener understood: something about a meeting.
- What it cost: three tries and a sentence that never got its verb. "We've got a new parking rule" starts with who and what. The meeting can come after it.

---

## 11. Sources & Further Listening

What each source supports, and its limit:

- **Your point is less obvious than you think.** [Elizabeth Newton's PhD thesis](https://gwern.net/doc/psychology/cognitive-bias/illusion-of-depth/1990-newton.pdf), Stanford 1990, first study. It's about tunes. That the tappers heard the music in their heads is her explanation. Using it for spoken answers is our comparison.
- **Planning in the first language helped.** [Liu and Yeung 2023](https://doi.org/10.1186/s40862-023-00210-8), read in the abstract. 84 students in China. The help with accuracy was stronger for the weaker speakers.
- **Planning language made no overall difference to fluency.** [Chen, Suzuki and Lambert 2025](https://doi.org/10.1093/applin/amaf059), read in the abstract. 128 learners told a story after planning in pairs, or with no planning. Here the stronger speakers got more from the first language. The two studies measured different things, so they don't settle who gains more.
- **Where a silence falls.** [Kahng 2018](https://doi.org/10.1017/S0142716417000534) and [Tavakoli 2011](https://doi.org/10.1093/elt/ccq020), read in the abstracts. Silence inside a clause goes with lower fluency ratings, and learners pause there more than native speakers do. Kahng is about ratings, Tavakoli about picture stories.
- **Correcting yourself.** [Suzuki, Kormos and Uchihara 2021](https://doi.org/10.1111/modl.12706), read in the abstract. Across 22 studies, self-corrections had only a weak link with fluency ratings. So we advise you to correct your course aloud when you drift.
- **Meanings.** The Longman Dictionary of Contemporary English: [come down to](https://www.ldoceonline.com/dictionary/come-down-to), [first things first](https://www.ldoceonline.com/dictionary/first-things-first), [the main thing](https://www.ldoceonline.com/dictionary/the-main-thing), [the way I see it](https://www.ldoceonline.com/dictionary/the-way-i-see-it), [sidetrack](https://www.ldoceonline.com/dictionary/sidetrack), and [go off at a tangent](https://www.ldoceonline.com/dictionary/go-off-at-a-tangent), which gives the UK and US forms.

The ten seconds, the four frames, and the question about what the listener will do are our choices. We found no test of them as a set, so the page calls them advice.

**To listen.** Take a radio or podcast interview with somebody who speaks clearly. Stop after each question and say what you think the point of the answer will be, in one sentence. Then play the answer and note when the point comes. The app is silent, so play the interview somewhere else. Without sound, do it with a written interview.

---

## 12. Interview Questions with Answers

**Q: Nadia, the product manager, asks "How's the login page?" It works on phones, but one button fails on laptops. How do you start?**
**Short:** "Here's where we are: the login page works on phones, and one button still fails on laptops."

Say "Here's where we are: the login page works on phones, and one button still fails on laptops." She gets both halves in one sentence, so she can't walk away with only the good one. Avoid starting with what you did on Monday. The state comes first, the history only if she asks.

**Q: Nadia has heard that the login page works on phones and fails on laptops. Now you want her to choose the launch. What do you say?**
**Short:** "So what we need is your choice for the login page: launch on phones on the 12th, or wait for laptops."

Say "So what we need is your choice for the login page: launch on phones on the 12th, or wait for laptops." It turns a report into a decision with two clear sides. "Let me know your thoughts" would leave her guessing what you want. If you prefer one side, add it: "I'd go with phones."

**Q: Nadia asks why the login button fails on laptops. You have only a guess, and you can test it this afternoon. What do you say?**
**Short:** "Can I come back to that at four? I've only got a guess about the login button on laptops."

Say "Can I come back to that at four? I've only got a guess about the login button on laptops." The time makes it a promise and not an escape. Say honestly that it's a guess, or she may repeat it as a fact. Then go back at four, even with "I still don't know".

**Q: You've told Nadia everything about the login page on phones and laptops, and the call goes quiet. You feel like adding more. What do you say?**
**Short:** "That's all on the login page, phones and laptops. I'll stop there."

Say "That's all on the login page, phones and laptops. I'll stop there." She now knows that the silence is hers to use. Avoid filling it with a detail that you'd decided to leave out. Then really wait, since she may be thinking and not bored.

**Q: Omar takes the bus and asks "Should I buy a car?" Your answer changes with his bus. What do you say?**
**Short:** "It depends on your bus. If it's direct, don't buy a car yet, and if you have to change twice, buy one."

Say "It depends on your bus. If it's direct, don't buy a car yet, and if you have to change twice, buy one." You name the one thing that decides it and give an answer for each case. "It depends" on its own leaves him where he was. If you know that his bus is direct, skip the frame and say "No, not yet."

**Q: Omar takes the bus and asks "What does your car cost you?" You want him to see more than the price. What do you say?**
**Short:** "There are two parts to that: the price of the car, and what I pay each month to keep it. The bus has only one."

Say "There are two parts to that: the price of the car, and what I pay each month to keep it. The bus has only one." The number two tells him to wait for the second half, which is the one that people forget. Then give a figure for each. Don't announce two parts if a third may turn up.

**Q: Omar takes the bus and asks if your car has made life better. How do you answer with "then and now"?**
**Short:** "It has. I used to spend two hours a day on the bus, and with the car it's fifty minutes."

Say "It has. I used to spend two hours a day on the bus, and with the car it's fifty minutes." Two pictures side by side show the change without a word like "significantly". Keep the months in between out of it. The answer "it has" still comes first.

**Q: Omar takes the bus and asks why you chose such a small car. How do you answer with point, reason, and detail?**
**Short:** "For the parking. After eight there's one gap, by the bus stop, and no bigger car fits in it."

Say "For the parking. After eight there's one gap, by the bus stop, and no bigger car fits in it." The reason is three words, and the detail lets him see the street. Choose one good reason and leave the list. If he wants to know about fuel, he'll ask.

**Q: Tomás asks if you'd run the hiring of two testers. You have a view, but you need a few seconds. What do you say?**
**Short:** "Let me think about that for a second. Hiring testers is a big job, and I want to give you a real answer."

Say "Let me think about that for a second. Hiring testers is a big job, and I want to give you a real answer." Then stop talking and think. It's honest, because you do what you say. If you go on with "so, yeah, I mean", you've lost both the silence and the answer.

**Q: Tomás asks if you'd run the hiring of two testers, since then they'd join your team and not his. That side is new to you, and you want to check that you've understood it. What do you say?**
**Short:** "I hadn't thought about it that way. So after the hiring, the testers would sit with us and not with you?"

Say "I hadn't thought about it that way. So after the hiring, the testers would sit with us and not with you?" You admit that it's new and check that you've understood it. That gives you time and gives him credit. "Hadn't" fits because he has just told you. Don't argue for your old view in the same breath.

**Q: Tomás asks if the budget covers hiring two testers. You'd have to look it up, and you won't see the figures until tomorrow. What do you say?**
**Short:** "Can I come back to that tomorrow at ten? I need the figures before I say yes to hiring two testers."

Say "Can I come back to that tomorrow at ten? I need the figures before I say yes to hiring two testers." He knows when he'll hear and why it takes a day. A guess would be faster, but he may plan with it. Write the ten o'clock down while he watches.

**Q: Tomás asks "Can you take care of the testers?" It could mean the hiring or the training. What do you say?**
**Short:** "Do you mean hiring the testers, or training them once they're here?"

Say "Do you mean hiring the testers, or training them once they're here?" He only has to pick one, which takes him two seconds. "What do you mean?" would send him back to explain everything. Offering two readings also shows that you've thought about it.

**Q: You're telling your brother about Dad's new glasses and notice that you've been describing the traffic for a minute. How do you get back?**
**Short:** "Anyway, enough about the traffic. The main thing is, Dad needs new glasses."

Say "Anyway, enough about the traffic. The main thing is, Dad needs new glasses." You close the detour and give the point at once. One light sentence is enough. Don't apologise at length, because that's the next detour.

**Q: You're telling your brother about Dad's new glasses. After a long story he asks "But is it serious?" What do you say?**
**Short:** "To answer your question, no, it isn't serious. Dad just needs stronger glasses than last year."

Say "To answer your question, no, it isn't serious. Dad just needs stronger glasses than last year." The no comes in the first few words, since that's what he's afraid of. The phrase admits that the answer is a little late. Don't start with what the doctor did.

**Q: You're telling your brother about Dad's new glasses, and he asks where you parked. You want to answer and still finish. What do you say?**
**Short:** "Behind the hospital, it's free. Okay, back to Dad: he can pick up the glasses on the 5th."

Say "Behind the hospital, it's free. Okay, back to Dad: he can pick up the glasses on the 5th." A short answer is quicker than "I'll get to that". Naming the subject brings him back with you. Go on from where you were, not from the beginning.

**Q: You're telling your brother about Dad's new glasses, and you want him to do the driving next time. What's your last sentence?**
**Short:** "So what we need is somebody to drive Dad to pick up his glasses on the 5th. Can you do it?"

Say "So what we need is somebody to drive Dad to pick up his glasses on the 5th. Can you do it?" The request has a person, a task, and a day. If you end on "so yeah, that's the situation", he'll say "okay" and hang up. Ask one question, then wait for the answer.

**Q: You're telling your lead that the CSV export is ready. You lost two days on fonts, and that's solved. Do you mention it?**
**Short:** Leave it out. It cost you two days, but it doesn't change what she does with the CSV export.

Leave it out. It cost you two days, but it doesn't change what she does with the CSV export. Effort isn't a reason to mention something. If she asks why it took so long, you have the answer ready. Your work can be seen in the review, not in this sentence.

**Q: You're telling your lead that the CSV export is ready. The PDF version still fails on long files. Do you mention it?**
**Short:** Yes, in one sentence. If she hears only about the CSV export, she may promise the PDF to somebody.

Yes, in one sentence. If she hears only about the CSV export, she may promise the PDF to somebody. "The PDF still fails on long files, and I can't give you a date yet" is enough. Bad news that changes what she does belongs in the answer, even when nobody asked.

**Q: You're telling your lead that the CSV export is ready. You ran it with 5,000 invoices, and the totals matched. Do you mention it?**
**Short:** Yes. It's the one concrete fact that lets her trust that the CSV export is ready.

Yes. It's the one concrete fact that lets her trust that the CSV export is ready. People use "ready" for many states, from "it runs on my laptop" to "customers have it". One number tells her which one you mean. Give the strongest detail, not all the tests.

**Q: You're telling your lead that the CSV export is ready, and you need her okay to ship it. Where does that request go?**
**Short:** At both ends. Ask to ship the CSV export in your first sentence, and again in the last one.

At both ends. Ask to ship the CSV export in your first sentence, and again in the last one. "I'd like to ship it on Thursday" opens, "so what we need is your okay" closes. She listens to the facts in the middle with the decision in mind. If it comes only at the end, she has to go back over all of it.

**Q: The point of your answer comes to you in Marathi, ten seconds before an English call. What do you do with it?**
**Short:** Take the Marathi point. Note two or three keywords, then start an English sentence with who does what.

Take the Marathi point. Note two or three keywords, then start an English sentence with who does what. A point is a point in any language. Keywords carry the meaning and leave the English word order free. Say the first sentence once under your breath before the call begins.

**Q: In the middle of an English sentence, you notice that you're translating a Marathi one, and you're stuck. What do you do?**
**Short:** Drop the Marathi sentence. Start a new English one, short, such as "We've got a new rule."

Drop the Marathi sentence. Start a new English one, short, such as "We've got a new rule." The stuck sentence has its parts in another order, so more effort won't fix it. "Let me start again" is a fine bridge. In studies, self-corrections had only a weak link with how fluent a speaker sounded.

**Q: A friend says "You must never plan in Marathi before you speak English." What do the studies on this page say?**
**Short:** They don't support "never". Planning in the first language, as you do in Marathi, led to better English in one of them.

They don't support "never". Planning in the first language, as you do in Marathi, led to better English in one of them. In the other, it depended on the speaker's level. Both were about planning before you speak, and neither had Indian speakers. So try both ways on the same topic, and compare your own recordings if you make any.

**Q: You wrote a full page in Marathi as preparation for an English talk. Why may that make the talk harder?**
**Short:** A page of Marathi pulls you into translating word by word. Keywords leave you free to build English sentences.

A page of Marathi pulls you into translating word by word. Keywords leave you free to build English sentences. This is advice from practice, not the result of a study. Use the page to find your point, then put it away. Take a card with five words into the talk.

**Q: You have two seconds before you must answer, not ten. Which one part of the planning do you do?**
**Short:** Find the point: the one sentence that you'd want them to have if the line dropped after it.

Find the point: the one sentence that you'd want them to have if the line dropped after it. The reason and the detail can be planned in the pause that follows it. A frame without a point is only tidy rambling. If no point comes, ask for a moment.

**Q: Why should you choose your last sentence before you say the first one?**
**Short:** Then you know where you're going, so you notice detours and you know when to stop.

Then you know where you're going, so you notice detours and you know when to stop. Without an end, you keep talking until something sounds final, and usually nothing does. The last sentence is what you want or what happens next. It can be five words long.

**Q: What does "what it comes down to is" tell the listener, and what can you stress in it?**
**Short:** It says that what follows matters most, once the details are gone. You can stress "down", and then the thing itself.

It says that what follows matters most, once the details are gone. You can stress "down", and then the thing itself. For example: "What it comes down to is money." Put one thing after it, or two. A long list after this phrase breaks its promise.

**Q: When does "that's a fair question" help, and when does it hurt?**
**Short:** It helps when you mean it and the answer follows at once. Before every answer, it's only a filler.

It helps when you mean it and the answer follows at once. Before every answer, it's only a filler. It tells the other person that you don't mind being asked. For example: "That's a fair question. I forgot." Without the answer it sounds like a dodge.

**Q: What did the tapping experiment show, and what does it have to do with a long answer?**
**Short:** The tappers guessed 50%, and listeners named 3 tunes of 120. Your point can feel just as obvious to you, so say it.

The tappers guessed 50%, and listeners named 3 tunes of 120. Your point can feel just as obvious to you, so say it. The tappers heard the music in their heads, and the listeners heard taps. It was about tunes, so the step to speech is our comparison. The remedy is cheap: say the point as a full sentence.

**Q: Name two situations in which you shouldn't put the point first.**
**Short:** Sad personal news, where a person needs a second to get ready, and a story whose fun is in the ending.

Sad personal news, where a person needs a second to get ready, and a story whose fun is in the ending. With an upset person, too, listen before you make your point. For most questions at work, point first is a safe habit. It's an order, not a tone, so you can still be warm.

**Q: You've given your answer, and the other person says nothing for three seconds. What's usually the best thing to do?**
**Short:** Wait. They may be thinking about it, and anything you add now can weaken what you said.

Wait. They may be thinking about it, and anything you add now can weaken what you said. If it goes on, ask one short question: "Does that help?" Avoid "but it's up to you, both are fine", which takes your answer back. On a call, check first that you aren't on mute.

---

## 13. Best Practices

- Before a call, write one line: "After this, they should..." Finish the line. That's your point.
- Say the point in the first fifteen seconds. The [daily checklist](../speaking_baseline_and_daily_practice/speaking_baseline_and_daily_practice.md) gives you points for that.
- Learn one frame at a time. Use point, reason, detail, end for a week before you add the next.
- Count the parts before you say "two parts".
- After "it depends", say what it depends on: "on the price", "on whether he's home".
- Never use a promise to come back without a time. Put it in your calendar while you say it.
- Give one detail, the most concrete one. Keep two more in your pocket.
- Plan in any language, and write keywords only.
- When you hear yourself say "which is another story", don't tell it.
- After your last sentence, breathe in. It's hard to speak while you do that.
- Once a day, answer a small question in a whole frame: what to eat, which film, which road. Nobody will notice, and you've practised.

---

## 14. Case Study

**The scene (example).** Farhan builds the search page of a shopping app. He's on a weekly call with Dana, a product manager in Toronto, and two others. Near the end, Dana says, "Farhan, how's search looking?"

**What's in his head:** new ranking since Tuesday. Results better for shoes, worse for books, not sure why. Speed is fine now, 300 milliseconds. Last month it was over a second. The data team changed the feed. A customer complained about books. He wants to switch the ranking off for books until he understands it. Dana's demo for the board is next Wednesday.

**First take, 55 seconds**

> "Yeah, search is, it's good. So on Tuesday we put the new ranking. And before that we were working on the speed, because it was more than one second, you remember, and now it's three hundred milliseconds. The data team also changed their feed, they didn't tell us, actually, that was a whole thing, we found it from the logs, and then we had to... Anyway. The ranking is good for shoes. For books it's a bit, there's some issue. We're looking into it. So yeah. Mostly good."

**What Dana heard.** "It's good", "good for shoes", "mostly good". She planned to search for a book in her demo.

**What went wrong**

- **He answered the wide question as it stood.** "How's search looking?" can mean speed, quality, or the demo.
- **The point is missing.** He wants to switch something off, and he never says it.
- **The detour.** The data team's feed takes almost a third of the words, and nobody on the call can do anything about it.
- **The bad news is wrapped up.** "A bit, there's some issue" is the only warning about books, and she can't tell how bad it is.
- **It fades out.** "Mostly good" is the last thing that she hears, so that's what she keeps.

**Ten seconds of thinking.** Who's asking? Dana, with a demo on Wednesday. What will she do? Search for something in front of the board. The point: books are bad, so we should switch the new ranking off for books. The frame: point, reason, detail, end. The last sentence: a yes today.

**Second take**

> **Farhan:** "Do you mean for your demo, or in general?"
>
> **Dana:** "For the demo, really."
>
> **Farhan:** "Then I'd like to switch the new ranking off for books before Wednesday. It's good for shoes, but for books the wrong titles come up first, and one customer has already complained. I don't know the cause yet. Speed's fine everywhere. The data team did change their... sorry, that's a side story. So what we need is a yes from you today, and then books go back to the old order tomorrow."
>
> **Dana:** "Yes, do it. And I'll demo with shoes."

**What changed**

- One short question turned a wide question into one that he could answer.
- The first sentence is what he wants to do.
- "The wrong titles come up first" replaced "some issue". Dana can picture it.
- He started the same detour, noticed it after half a sentence, and left it. Nobody minded.
- The last sentence has a person, a day, and a result.

He still said "I don't know the cause yet". A clear answer doesn't need a complete one.

**The same facts as a chat message**

> "Hi Dana, before your demo on Wednesday I'd like to switch the new search ranking off for books. The wrong titles come up first there, and I don't know why yet. Shoes are good, and speed is fine. Can you give me a yes today? Books would be back to the old order tomorrow."

**Your turn (4 minutes).** Somebody asks you, "So, how's your week?" It's a colleague who may have to cover for you on Friday. Keep company details out of it.

1. Write down everything about your week that comes to mind, in 30 seconds, in any language.
2. Cross out what changes nothing for this colleague.
3. Write your last sentence. Then your first.
4. Say the answer in 25 seconds. Record only your own voice, or say it to the wall.
5. Check two things: could the colleague tell a third person what you need? Did you stop after the last sentence?
