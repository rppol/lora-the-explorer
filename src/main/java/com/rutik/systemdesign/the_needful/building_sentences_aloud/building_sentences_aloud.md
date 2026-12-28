# Building Sentences Aloud

## 1. Concept Overview

On paper you can go back and fix a sentence. Aloud you can't, so the plan has to be smaller. This page is about two things:

- how to finish the sentence that you began
- the grammar that a listener notices in speech, with one test for each point that you can use while you talk

You know this grammar. In an email you'd get most of it right. In speech you have a second to choose, and the first form that comes is often an old habit. So each rule below is cut down to one question that you can ask yourself in the middle of a sentence.

**Three groups of forms**

| Group | Example | What to do |
|-------|---------|------------|
| A pattern of Indian English | "I have bought it yesterday" | Nothing wrong with it at home. Choose another form for a listener abroad |
| A slip | "He told that he's late" | Change it everywhere |
| Fine, but different by region | "Did you eat yet?" (US) | Know it when you hear it |

The first group follows a [guide to Indian English from San José State University](https://gcp-web.sjsu.edu/wac/docs/Guide%20Indian-English%20Variations.pdf). It lists the patterns next to the American ones and treats them as features of a variety, not as mistakes. If a form on this page is in that guide, we say so. We call a form a slip when the guide doesn't list it and Longman or a grammar page rules it out. That's our way of sorting. A linguist who studies Indian English may draw the line somewhere else.

"Discuss about", "I am having a doubt" and the one-size "isn't it?" have their entries on [office English in India](../office_english_in_india/office_english_in_india.md). How to cut a written sentence is in [technical writing for engineers](../../soft_skills/technical_writing_for_engineers/technical_writing_for_engineers.md).

---

## 2. Intuition

**One line:** say a short sentence that's already complete, then decide if it needs one more part.

**Mental model.** Think of small commits. Each one works by itself, and you can stop after any of them. A long spoken sentence is one big change that works only when the last line is in.

Compare what the listener has after four words:

- "The chairs that we..." Nothing yet. They have to hold the chairs in mind and wait.
- "The chairs haven't come." The news. You could stop here.

**Why sentences break.** You start with a noun, hang a "which" on it, then a "who" on that, and by then the verb is a long way off. You forget which noun it belongs to. The problem isn't a missing word. The start was too heavy.

**Why grammar slips cluster there.** When you're holding a long sentence together, you have less attention left for "since" or "for". So work on the sentence length first. Try it: many small slips have less chance to happen in a sentence of eight words.

**Key insight.** The listener needs the subject and the verb. Give those two first, and nearly any end will do.

---

## 3. Core Principles

1. **Main clause first.** Who or what, plus the verb: "The lift's broken." Time, reason, and history come after it.
2. **One idea, then one addition.** One joining word per sentence is a good limit: "because", "so", "but", "when", or "if".
3. **Stop at the joint.** Say the clause in one go and pause after it. In [a study of learner speech](https://doi.org/10.1017/S0142716417000534), silence inside a clause was what went most strongly with lower fluency ratings.
4. **If you're lost, close and restart.** Leave the broken sentence, and say a short new one. Don't try to rescue the old one with "which is why, because".
5. **Repair only what changes the meaning.** "By Friday, not until Friday" is worth a repair. A missing "the" isn't. Across [22 studies](https://doi.org/10.1111/modl.12706), corrections were only weakly linked with how fluent people sound.
6. **Work on one grammar point a week.** Nobody can watch eleven things and talk.
7. **Pick the form for the listener.** At home, keep your own patterns. On a call with another country, take the form that both sides know.

---

## 4. Types / Registers / Modes

**Four sentence shapes that you can finish**

| Shape | Example |
|-------|---------|
| One clause | "The lift's broken." |
| Clause, then reason or result | "The lift's broken, so use the stairs at the back." |
| Clause, then time or condition | "I'll call you as soon as he gets here." |
| Opener, then clause | "What happened was, the cable snapped." |

The last shape buys a second. The opener is ready-made, so you can plan the clause while you say it.

**How much grammar care each talk needs**

| Talk | Care about |
|------|-----------|
| Tea with your team | Finishing the sentence. Nothing else |
| Stand-up, status call | Which time you mean: done, running, or planned |
| A call with another country | Time words, question order, "by" and "until" |
| An interview or a recorded talk | All of these, but only in practice. On the day, think about the content |

---

## 5. Models Diagrammed

**Building one sentence.** You can stop at the first green box. If you go on, add one part and stop there.

```mermaid
flowchart LR
    main("Main clause:<br/>The chairs<br/>haven't come") --> more("Need one<br/>more fact?")
    more -->|"no"| stop1("Stop")
    more -->|"yes"| join("One joining word:<br/>because, so,<br/>but, when")
    join --> clause("One clause:<br/>so we'll borrow<br/>some")
    clause --> stop2("Stop.<br/>New sentence")

    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class main io
    class more mathOp
    class join,clause req
    class stop1,stop2 train
```

**Which past?** Ask about the time, not about the name of the tense.

```mermaid
flowchart LR
    act("Something<br/>happened") --> when("Finished time,<br/>said or meant?")
    when -->|"yes"| past("It arrived<br/>yesterday")
    when -->|"no"| on("Still<br/>going on?")
    on -->|"yes"| been("It's been raining<br/>since six")
    on -->|"no, done"| perf("It's arrived,<br/>so we can start")

    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class act io
    class when,on mathOp
    class past base
    class been req
    class perf train
```

**Four small time words.** `=` is time that the sentence fills. `X` is one moment that counts.

```
                      Mon   Tue   Wed   Thu   Fri
                       |     |     |     |     |
 back by Friday        ?.....?.....?.....?.....X     any moment, Friday at the latest
 away until Friday     ==========================X   the whole time, then it stops
 away since Monday     X===================> now     from a point, still true
 away for three days   ===================> now      a length, no start named
```

**A, the, or nothing?** Go through it with the noun in your next sentence.

```mermaid
flowchart LR
    noun("Your<br/>noun") --> which("Does the listener<br/>know which one?")
    which -->|"yes"| the("the key")
    which -->|"no"| one("Can you say<br/>'two' of it?")
    one -->|"yes, one"| a("a key")
    one -->|"yes, many"| none("keys")
    one -->|"no"| some("feedback, or<br/>some feedback")

    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class noun io
    class which,one mathOp
    class the,a,none,some train
```

---

## 6. How It Works: Phrases and Drills

### The mechanism on one screen

1. Before you open your mouth, find the subject and the verb. Two or three words are enough: "chairs, not come".
2. Say them as a full clause: "The chairs haven't come."
3. Pause. Nobody minds a pause after a complete sentence.
4. Add one thing, with one joining word: "so we'll borrow some from the canteen".
5. Drop your voice and stop. The next idea gets its own sentence.
6. Lost in the middle? Say "I'll put that more simply", and go back to step 1.

A test for step 1: can you say who does what in five words? If you can't, you aren't ready to start, and one more second of silence is cheap.

### First take and better

**1. The verb comes too late**

- First take: "The chairs that we ordered in March from the shop near the metro that Farah's cousin runs, they are, that is still pending."
- Better: "The chairs haven't come. We ordered them in March, from Farah's cousin."
- What changed: the news is in the first four words. The history got its own sentence, and "near the metro" went.

**2. Too many joining words in one breath**

- First take: "I couldn't come because the train was late and then I thought I'll take a cab but it was raining so there were none, so that's why."
- Better: "I couldn't come. The train was late, and I couldn't get a cab in the rain."
- What changed: the main fact stands alone. Two reasons share one sentence, and it ends.

**3. The time is mixed**

- First take: "I have spoken to the bank yesterday and they are telling it will take two days."
- Better: "I spoke to the bank yesterday. They said it'll take two days."
- What changed: "yesterday" goes with "spoke". What they said is a past fact too, and the two days are still ahead, so "it'll" can stay.

**4. A question with its order turned round**

- First take: "Can you tell me where is the meter room and it is locked or what?"
- Better: "Can you tell me where the meter room is? And do you know if it's locked?"
- What changed: after "can you tell me", the words go in the order of a statement. Two questions became two sentences.

**5. An if-sentence about last week**

- First take: "If you would have told me, I would come early."
- Better: "If you'd told me, I'd have come earlier."
- What changed: there's no "would" next to "if". "I'd have come" says that it's over and that it didn't happen.

**6. A sentence that got lost**

- First take: "So the form, which they've changed it, the one that, if you're a tenant, which I am, so..."
- Better: "I'll put that more simply. They've changed the form. Tenants need a new one."
- What changed: the broken sentence was left alone. Two short ones did the job.

### Grammar that listeners notice, with a test for each

**Past simple or present perfect**

- Say it: "I did it yesterday." "I've done it, so you can go home."
- Test: could you add "yesterday" or "at six" to what you mean? Then there's no "have".
- "I have done it yesterday" is in the San José guide as a pattern of Indian English, so colleagues at home won't notice. In American and British grammar, a finished time takes the past form, and Longman rules out "I've started a new job a few weeks ago". On a call abroad, drop the "have" or drop the "yesterday".
- In the US you'll also hear "Did you eat yet?" and "I ate already". That's informal American speech. "Have you eaten yet?" is fine in both countries.

**Know, have, want**

- Say it: "I know him." "We have two keys." "She wants a refund."
- Test: can you do it for ten minutes on purpose? You can cook for ten minutes. You can't know somebody for ten minutes on purpose. So: "I know".
- "She is knowing the answer" is in the guide as an Indian pattern. A listener abroad understands it and notices it. Choose the plain form there.
- "Have" is different when it's an action: "I'm having lunch" and "we're having a party" are fine everywhere. And Longman notes that in speech people sometimes say "I'm wanting" for a feeling at this moment.

**Since and for**

- Say it: "I've been here since nine." "I've been here for two hours."
- Test: can you point at it on a clock or a calendar? Use "since". Can you count it? Use "for".
- The verb matters as much: "have been", not "am". "I am here since two hours" has both parts wrong. The guide doesn't list it, and Longman marks both halves as "Don't say", so change it at home too.

**By and until**

- Say it: "Send it by Friday." "I'm away until Friday."
- Test: put "no later than" in its place. If that works, say "by". If you mean "all the time up to then", say "until", or "till" in relaxed speech.
- This one can cost you a day. "I need the car by Friday" and "I need the car until Friday" are both good English, so nobody will ask what you meant.

**A, the, or nothing**

- Say it: "There's a leak. The leak's behind the sink." "I need advice."
- Test: would the listener ask "which one?" If they already know, say "the". If it's one of many, say "a". If you can't count it, say neither, or "some".
- A dropped article ("what is wrong with paper?") and "one" in place of "a" ("she gave me one book") are both in the guide as Indian patterns. "One" sounds to a listener abroad as if the number matters: one book, not two.
- Don't stop a sentence to repair an article. Fix this one in practice, not in the meeting.

**Small words after common work verbs**

Learn each verb with "it" behind it. Then put your noun in the place of "it".

| Say the short form | Then in a sentence |
|--------------------|--------------------|
| discuss it | "Let's discuss the budget." |
| explain it to me | "Could you explain the bill to me?" |
| request it | "I've requested a new card." |
| reply to it | "She hasn't replied to my email." |
| answer it | "Nobody answered my question." |
| wait for it | "I'm waiting for the electrician." |
| depend on it | "It depends on the weather." |
| ask her | "I'll ask the landlord." |

- Test: say the short form first, in your head. "Explain me" fails, since there's no "it".
- "Discuss about" is an Indian pattern with [its own entry](../office_english_in_india/office_english_in_india.md). "Explain me the bill", "I'm waiting the bus" and "ask to him" aren't in the guide, and Longman marks each of these patterns as "Don't say". Change them everywhere.
- "Request" as a noun does take "for": "I've put in a request for a new card."
- "It is depending on the weather" follows the same habit as "I am knowing". Say "it depends". "Depending on the weather" at the start or end of a sentence is fine.

**Word order in questions**

- Say it: "Where is it?" "Can you tell me where it is?"
- Test for the direct question: the helper verb comes before the person. "When will you be there?"
- Test for the indirect one: cut off "can you tell me". What's left should end like a statement: "it is", "he went", "they open". And "do", "does" and "did" go away: "Do you know when they open?"
- "When you will be there?" is in the guide as an Indian pattern. "Can you tell me where is it?" isn't, and a grammar page counts that order as wrong in an indirect question. Work on the second one first.

**If: a plan, and something that didn't happen**

- A plan: "If it rains, we'll eat inside."
- It didn't happen: "If it had rained, we'd have eaten inside."
- Test: in a condition, no "will" and no "would" right after "if". Both live in the other half. When "if" means "whether", they're fine: "Do you know if he'll come?"
- "When", "until" and "as soon as" work like the plan: "I'll call you when he gets here", not "when he will get here".
- "If I would have known" is a special case. It's widespread in spoken American English, though writers there tend to avoid it. You'll hear it. "If I'd known" is safe everywhere.
- Polite "if you'd like some tea" is fine. There, "would" belongs to "like".

**Tag questions**

- Say it: "He's coming, isn't he?" "You sent it, didn't you?" "They haven't paid, have they?"
- Test: take the first helper verb, turn yes into no or no into yes, add the pronoun. No helper verb? Use "do", "does" or "did".
- The one tag for everything ("they're coming, isn't it?") is a regular pattern of Indian English, and [the entry](../office_english_in_india/office_english_in_india.md) says how it softens a request.
- The easy way out is "right?" It never changes, and it's common in India, the UK and the US.
- If you really want to know, let your voice go up. If you're sure and only want a nod, let it go down.

**Saying what somebody said**

- Say it: "She said she was ill." "She told me she was ill." "She asked if I was ill."
- Test for the verb: is there a person right after it? Then it's "told". No person? Then it's "said".
- Test for the time: move the words one step back. "I'm" becomes "she was", "I will" becomes "she would".
- If it's still true, you can leave the time alone: "He said the shop's closed on Mondays."
- "He told that he's late" and "he said me" aren't in the guide, and Longman marks them. Change them everywhere. "She asked me where was I" is the question order from above. Say "she asked me where I was".

**Words that you can't count**

- Say it: "Thanks for the feedback." "I need some information." "It's good software."
- Test: put "two" in front. "Two feedbacks" is out, so there's no "a" and no "s" either.
- To count them, count pieces: "one piece of feedback", "two pieces of equipment", "a bit of advice". For "software", count programs or tools.
- They take "is": "The equipment is in the van." "The information is wrong."
- "Feedbacks", "informations" and "equipments" are in the guide as Indian patterns. They're everyday words at home. Abroad, take off the "s". It costs you nothing, and these words come up in nearly every work call.
- "Advices" and "softwares" aren't in the guide's list. "Advice" with an "s" is marked in Longman, and "software" is uncountable there.

### Patterns that start a sentence you can finish

**what happened was (that)** (what HAPpened was)
- Means: here comes the story, in order
- Say it: "What happened was, I locked the door and left the key inside."
- Partners: what happened was that, so what happened was, what they did was
- Travels: everywhere. Use it once per story. Then say the events in the past form

**the reason is that** (the REAson is that)
- Means: I'm about to say why
- Say it: "The reason I'm calling early is that the bank closes at one today."
- Partners: the reason I'm asking is that, the main reason is that, the reason for the delay
- Travels: everywhere. You've already said "the reason", so go on with "that" and not with "because"

**it turns out (that)** (it turns OUT)
- Means: we found out in the end, and it's a surprise
- Say it: "It turns out the shop's been closed since March."
- Partners: it turns out that, it turned out to be, as it turns out
- Travels: everywhere

**do you happen to know** (do you HAPpen to KNOW)
- Means: do you know, by any chance? It's a soft start for a question
- Say it: "Do you happen to know when the canteen opens?"
- Partners: do you happen to know if, do you happen to have a charger
- Travels: everywhere. After it, use statement order: "when it opens", not "when does it open"

### Patterns that add one more idea

**so that** (SO that, "that" is weak)
- Means: with the aim that
- Say it: "I've put the bins outside so that they don't miss us again."
- Partners: so that I can, so that nobody has to
- Travels: everywhere. In speech "that" often drops out: "so they don't miss us"

**even though** (even THOUGH)
- Means: one thing is true, and the other is true all the same
- Say it: "She came to work even though she had a fever."
- Partners: even though it's late, even though I told him
- Travels: everywhere. Don't add "but" to the second half. "Even though it was late, but he called" has one joining word too many

**as soon as** (as SOON as)
- Means: at once, when the other thing happens
- Say it: "I'll call you as soon as I land."
- Partners: as soon as I can, as soon as possible, as soon as he gets here
- Travels: everywhere. No "will" after it: "as soon as I land"

**whether or not** (WHEther or NOT)
- Means: in both cases, it makes no difference
- Say it: "We're leaving at six, whether or not he's ready."
- Partners: whether or not it rains, whether he's ready or not
- Travels: everywhere

### Patterns for time

**have been working on (something)** (I've been WORKing on it)
- Means: I started it before now, and I'm still busy with it or only just stopped
- Say it: "I've been working on the visa form since breakfast, and I'm on page two."
- Partners: have been waiting for, have been trying to, have been looking for
- Travels: everywhere. "I'm working on it since morning" leaves out the start of the verb. Say "I've been"

**since / for** (since NINE, for two HOURS)
- Means: "since" gives the start, "for" gives the length
- Say it: "The lights have been off since nine, so for about two hours."
- Partners: since Monday, since I joined, for ages, for the last two weeks
- Travels: everywhere. After "since", an event is in the past form: "since I joined"

**by Friday / until Friday** (by FRIday, unTIL FRIday)
- Means: "by" is the last moment for something, "until" is how long something goes on
- Say it: "I'm away until Thursday, but I'll send it by Friday."
- Partners: by the end of the day, by the time you get here, until further notice, until you hear from me
- Travels: everywhere. "The shop's open until six" and "I'll be there by six" are both about six, but only one of them fills the time before it

**I was going to** (I was GOing to)
- Means: I had a plan, and it changed or somebody was faster
- Say it: "I was going to call you, but my battery died."
- Partners: I was going to ask you, I was just going to say, we were going to leave at five
- Travels: everywhere. Let the reason follow. Without one, it can sound like an excuse

### Patterns for habits and plans

**used to (do something)** (I USED to, said "yoost to")
- Means: it was true often or all the time in the past, and it isn't now
- Say it: "I used to cycle to work, but the new office is too far."
- Partners: there used to be a shop here, didn't use to, like we used to
- Travels: everywhere. It's only for the past. For today's habit, say "I usually cycle"

**get used to (something)** (get USED to it)
- Means: something new slowly feels normal
- Say it: "It took me a month to get used to the night shift."
- Partners: get used to waking up early, I'm used to the noise, you'll get used to it
- Travels: everywhere. After it comes a noun or a word with "-ing": "used to living here", not "used to live here"

**be supposed to** (supPOSED to)
- Means: it's the rule or the plan, and often it isn't what happened
- Say it: "The cab was supposed to be here at four. Where is he?"
- Partners: I'm supposed to, you're not supposed to, it was supposed to be easy
- Travels: everywhere. "You're supposed to sign here" is a soft way to give a rule. "You were supposed to call" is a complaint

**end up (doing something)** (end UP)
- Means: get to a result that you didn't plan
- Say it: "We couldn't get a table, so we ended up eating in the car."
- Partners: end up paying twice, end up in the wrong place, end up with two of them
- Travels: everywhere

**keep (doing something)** (KEEP doing it)
- Means: do it again and again, or don't stop
- Say it: "The tap keeps dripping, even when it's turned off."
- Partners: keep trying, keep forgetting, it keeps happening
- Travels: everywhere. Longman rules out "keep to do". About a person it can carry some annoyance: "He keeps calling"

**I'd rather** (I'd RAther)
- Means: I'd prefer to
- Say it: "I'd rather walk than wait for another bus."
- Partners: I'd rather not, I'd rather wait, I'd rather you didn't tell him
- Travels: everywhere. No "to" after it: "I'd rather walk". When it's about another person, use the past form: "I'd rather you came on Sunday"

### Say it now

Record only your own voice, and keep company details out of it. Without a recorder, do each drill twice and check the points from memory.

**Drill 1. One clause, then one addition (2 minutes).** You need a timer.

- Prompt: name five things in your home or office that don't work as they should.
- For each one, say a clause of at most five words. Stop for a second. Then add one part with "so", "because", "but", "when" or "if". For example: "The bell's broken. [pause] So people call me from the gate."
- Self-check: did each first clause have its verb? Did you use only one joining word each time?

**Drill 2. Six times, one job (2 minutes).** You need nothing.

- Prompt: take one job, such as paying the rent, mending a bag, or booking a train. Say six true sentences about it, one for each start: "I ... yesterday", "I've ... so", "I've been ... since", "I was going to ... but", "If ..., I'll", "If I'd ..., I'd have".
- Then do the six again with another job, in half the time.
- Self-check: did "have" stay away from "yesterday"? Did "will" and "would" stay away from "if"?
- A model for the first job: "I paid the rent yesterday. I've paid it, so don't worry. I've been paying by app since March. I was going to pay in cash, but he wanted a transfer. If he calls, I'll send him the receipt. If I'd waited, I'd have paid a late fee."

**Drill 3. Tell a call, aloud and in writing (3 minutes).** You need a timer.

- Prompt: yesterday you called a repair shop about your fridge. The woman there said three things. They're closed on Monday. A man can come on Tuesday. She needs the model number. You also asked about the price, and she didn't know. Tell your flatmate in 30 seconds.
- Say it again in 20 seconds. Then write the same facts as a chat message.
- Self-check: did the talk start with what your flatmate has to know? Is "told" followed by a person each time? Is the question about the price in statement order?
- Model answer, spoken: "Somebody can come on Tuesday. I called the shop yesterday, and she said they're closed on Monday. She asked for the model number, so could you read it off the back? I also asked how much it would be, but she didn't know."
- Model answer, chat: "Fridge: they can come on Tuesday (closed Monday). They need the model number. Can you send me a photo of the label on the back? No price yet."

---

## 7. Real-World Examples

**A man on the moon, July 1969.** Neil Armstrong described the ground about half a minute after his first step. This is from the transcript in the [Apollo 11 Lunar Surface Journal](https://apollojournals.org/alsj/a11/a11.step.html):

> "Yes, the surface is fine and powdery. I can kick it up loosely with my toe. It does adhere in fine layers, like powdered charcoal, to the sole and sides of my boots. I only go in a small fraction of an inch, maybe an eighth of an inch, but I can see the footprints of my boots and the treads in the fine, sandy particles."

Look at the starts: "the surface is", "I can kick", "it does adhere", "I only go in". Each sentence has its subject and verb at once. The details hang on the end. The last sentence is the longest, and it has one word that joins two clauses: "but". You could cut the talk after any full stop, and it would still be complete.

A few seconds before the step he said "I'm going to step off the LM now." That's one clause: what comes next, and when.

**Pairs from the San José guide.** It says that its examples come from former students and from published sources. The first line of each pair is the Indian form, the second the American one.

> "I have bought the book yesterday."
>
> "I bought the book yesterday."

> "When you will be there?"
>
> "When will you be there?"

> "I was not knowing this."
>
> "I did not know this."

In each pair the meaning gets through. What changes is how much the listener abroad notices the form and not the news.

**Everyday lines from Longman.** The dictionary gives these as examples of use:

- "I'll be home by 6.30, I promise." One end point, so "by".
- "The meeting was supposed to take place on Tuesday, but we've had to postpone it." The plan, then the news.
- "I would rather you didn't say that." A request not to do something, with a past form in it.

**Two countries, one question.** [Wikipedia's page on verb forms](https://en.wikipedia.org/wiki/Uses_of_English_verb_forms) sets "Have you eaten yet?" next to informal American "Did you eat yet?" So if an American colleague drops the "have", it isn't a slip.

---

## 8. Which Form to Choose

**The time is the choice**

| What's true | Say |
|-------------|-----|
| It's over, and you name or mean a time | "The parcel came on Monday." |
| It's over, and the result matters now | "The parcel's come. It's at the desk." |
| It started before now and goes on | "I've been waiting since ten." |
| It was the plan | "It was supposed to come on Monday." |
| It never happened | "If it had come on Monday, I'd have been home." |

**Home or abroad**

| At home, if you like | For a listener abroad |
|----------------------|-----------------------|
| "I've sent it yesterday" | "I sent it yesterday" |
| "I'm not having the key" | "I don't have the key" |
| "When you will come?" | "When will you come?" |
| "Any feedbacks?" | "Any feedback?" |
| "She gave me one form" | "She gave me a form" |
| "It would be ready tomorrow" | "It'll be ready tomorrow" |

The last line is worth a second look. The guide says that Indian English uses "would" for the future where American English uses "will", perhaps because it feels more polite. A listener abroad may wait for the "if": it would be ready tomorrow, if what?

**Change these everywhere**

| Slip | Say |
|------|-----|
| "I am here since two hours" | "I've been here for two hours" |
| "Explain me the rule" | "Explain the rule to me" |
| "He told that he's late" | "He said he's late" |
| "Can you tell me where is it?" | "Can you tell me where it is?" |
| "If I will see him, I'll ask" | "If I see him, I'll ask" |
| "I'm used to work late" | "I'm used to working late" |

If you have energy for only one habit, take the full stop. Two short sentences with a slip are easier to follow than one long one without.

---

## 9. When It Travels / When It Does Not

**What travels everywhere:** short main clauses, "by" and "until", "since" with "have been", past forms with a finished time, statement order after "can you tell me". A colleague in Chennai hears nothing foreign in them either. So you don't need two sets of grammar. If you change one of these, you can change it for everybody.

**What stays at home by choice:** "today itself", "no?" at the end of a sentence, the "-ing" form of "know" and "have". They mark you as one of the group, and there's nothing to repair. Never correct them in a colleague.

**What varies abroad too**

- "Did you eat yet?" and "I already ate" are informal American. "Have you eaten yet?" is understood everywhere.
- "If I would have known" is heard a lot in American speech. Don't copy it into an interview.
- "The team are happy" is possible in British English, where a group can take a plural verb. American English generally takes "is".

**When not to think about grammar.** In an incident, in bad news, or when somebody is upset, say short sentences and leave the rest. If a listener understood you, there's nothing to go back for. We found no study that measured how much each of these slips costs an Indian speaker in understanding, so treat the order of work on this page as advice.

---

## 10. Common Pitfalls

Each scene is an example.

**The sentence that never lands.** Harish answers "Is the hall booked?"

- Transcript: "So the hall, which we'd seen last time, not the big one, the one that Grace had liked, the man who handles it, he was saying, so basically, that is what we're waiting on."
- What the listener understood: somebody is waiting for something.
- What it cost: she asked again, twice. "Not yet. The manager's calling me at four" takes three seconds.

**"Have worked" for a job that's over.** Ishaan is in an interview.

- Transcript: "I have worked at a bank for two years, in the card team."
- What the listener understood: he works there today. With "for" and no end, the present perfect usually says that it goes on.
- What it cost: the next question was "So what's your notice period?" He'd left a year ago. "I worked at a bank for two years, until last spring" closes the time.

**"Until" for "by".** Zoya asks the office desk for a projector. Her talk is on Friday.

- Transcript: "I need the projector until Friday."
- What the listener understood: she needs it from today to Friday.
- What it cost: the desk said no, since somebody had it on Wednesday. "I need the projector by Friday morning" would've been fine.

**"Told" with nobody after it.** Mei passes on what the plumber said.

- Transcript: "He told to close the valve before six."
- What the listener understood: the plumber has to close it, or maybe Mei does.
- What it cost: nobody closed it. "He told us to close the valve before six. Can you do it?" has a person in both places.

**"Would" for a fixed plan.** Omar gives a customer in Leeds a time.

- Transcript: "Your car would be ready at five."
- What the listener understood: it depends on something. She waited to hear on what.
- What it cost: a second call to check. "It'll be ready at five" needs none.

**Repairing everything.** Lotte's new colleague stops at each slip.

- Transcript: "I have called, I called him yesterday, and he told, he said, he is, he was on the leave, on leave."
- What the listener understood: the parts, with effort.
- What it cost: the message, "he's on leave", came last and in pieces. Repair a slip only if it changes who, what, or when. Keep the others for the drill at home.

---

## 11. Sources & Further Listening

**Indian English**

- Khan, S. *World Englishes in U.S. Classrooms: Working with Indian English Speakers*. [San José State University](https://gcp-web.sjsu.edu/wac/docs/Guide%20Indian-English%20Variations.pdf). Sections on verbs, questions, plurals, articles and prepositions. A form that isn't in this short guide can still be common in India.
- Sailaja, P. (2009). *Indian English*. Edinburgh University Press. Only [excerpts](https://cse.iitk.ac.in/users/amit/books/sailaja-2009-indian-english-dialects.html) were read. They report work by the linguist Bhatt: the non-standard features follow regular rules, and speakers of standard Indian English have both grammars.

**Grammar, from the notes in the Longman Dictionary of Contemporary English**

- Time: [ago](https://www.ldoceonline.com/dictionary/ago), [since](https://www.ldoceonline.com/dictionary/since), [until](https://www.ldoceonline.com/dictionary/until), [by](https://www.ldoceonline.com/dictionary/by), [when](https://www.ldoceonline.com/dictionary/when), [if](https://www.ldoceonline.com/dictionary/if).
- Verbs that stay plain: [know](https://www.ldoceonline.com/dictionary/know), [have](https://www.ldoceonline.com/dictionary/have), [want](https://www.ldoceonline.com/dictionary/want), [depend](https://www.ldoceonline.com/dictionary/depend).
- The small word after a verb: [discuss](https://www.ldoceonline.com/dictionary/discuss), [explain](https://www.ldoceonline.com/dictionary/explain), [request](https://www.ldoceonline.com/dictionary/request), [reply](https://www.ldoceonline.com/dictionary/reply), [wait](https://www.ldoceonline.com/dictionary/wait), [ask](https://www.ldoceonline.com/dictionary/ask).
- Reports: [say](https://www.ldoceonline.com/dictionary/say), [tell](https://www.ldoceonline.com/dictionary/tell).
- Words that you can't count: [feedback](https://www.ldoceonline.com/dictionary/feedback), [information](https://www.ldoceonline.com/dictionary/information), [equipment](https://www.ldoceonline.com/dictionary/equipment), [advice](https://www.ldoceonline.com/dictionary/advice), [software](https://www.ldoceonline.com/dictionary/software).
- Patterns: [used to](https://www.ldoceonline.com/dictionary/used-to), [be supposed to](https://www.ldoceonline.com/dictionary/be-supposed-to-do-be-something), [end up](https://www.ldoceonline.com/dictionary/end-up), [keep](https://www.ldoceonline.com/dictionary/keep), [rather](https://www.ldoceonline.com/dictionary/rather), [happen to](https://www.ldoceonline.com/dictionary/happen-to-do-something).

**Grammar, from Wikipedia** (volunteers edit it, so take it as a summary)

- [Uses of English verb forms](https://en.wikipedia.org/wiki/Uses_of_English_verb_forms): past and perfect, reports.
- [Articles](https://en.wikipedia.org/wiki/English_articles), [inversion in questions](https://en.wikipedia.org/wiki/Subject%E2%80%93auxiliary_inversion), [tag questions](https://en.wikipedia.org/wiki/Tag_question), [conditional sentences](https://en.wikipedia.org/wiki/English_conditional_sentences).
- [American and British grammar](https://en.wikipedia.org/wiki/American_and_British_English_grammatical_differences): "already" and "yet", "if I would have", group nouns.

**Practice**

- [Kahng 2018](https://doi.org/10.1017/S0142716417000534), abstract only: silence inside a clause and fluency ratings. Ratings, not understanding.
- [Suzuki, Kormos and Uchihara 2021](https://doi.org/10.1111/modl.12706), abstract only: self-corrections and judged fluency.
- [Thai and Boers 2016](https://doi.org/10.1002/tesq.232), abstract only: three tellings in the same time brought modest gains in accuracy, inside one task, with 20 learners.

**Listening.** The app is silent. The page of the [Apollo 11 journal](https://apollojournals.org/alsj/a11/a11.step.html) has links to audio clips next to the transcript. Play one minute and count the joining words in each sentence. Then record one minute of your own and count again.

The limit of one joining word, the tests, and the three drills are our advice. Nobody has tested them as a set.

---

## 12. Interview Questions with Answers

### A backup that somebody asks about

**Q: Sunil's asking about the database backup. It finished yesterday evening, and he wants the time for his report. What do you tell him?**
**Short:** "The database backup finished at six yesterday evening."

Say "The database backup finished at six yesterday evening." He asked for a time, so the time is in the sentence, and a finished time takes the past form without "have". "It has finished at six" is a regular pattern in Indian English, and a listener abroad will notice it. Tip: if you can add "yesterday", drop the "have".

**Q: Sunil's asking about the database backup. He doesn't care when it ran. He wants to know if he can start his restore now. What do you tell him?**
**Short:** "Yes, the database backup's finished, so you can go ahead with your restore."

Say "Yes, the database backup's finished, so you can go ahead with your restore." "Has finished" links the past to now: the job is done and he can act. The clock time would only make him work out the rest. Tip: when "so" fits after the sentence, the form with "have" is usually the one that you want.

**Q: Sunil's asking about the database backup. It started at nine, it's now noon, and it's still busy. He wants to know how long it's taking. What do you tell him?**
**Short:** "The database backup's been running since nine, so that's three hours already."

Say "The database backup's been running since nine, so that's three hours already." "Since" gives the start, and "has been running" says that it isn't over. "It is running since nine" has the right word for the start and the wrong verb. Tip: with "since" or "for" up to now, begin with "has been" or "have been".

**Q: Sunil's asking about the database backup. It failed last night, and he wants to know what would have saved it. What do you tell him?**
**Short:** "The database backup would've finished if we'd given it a bigger disk."

Say "The database backup would've finished if we'd given it a bigger disk." It says two things at once: it didn't finish, and the disk was too small. Keep "would" out of the part with "if". Tip: say "would've" and "we'd", since the full forms sound heavy and take longer.

### A training room in a building you don't know

**Q: You're visiting another office and you're looking for the training room. How do you ask at the desk where it is?**
**Short:** "Excuse me, could you tell me where the training room is?"

Say "Excuse me, could you tell me where the training room is?" After "could you tell me", the words go in statement order, so "is" comes last. "Where is the training room?" is right too, and a little more direct. Tip: cut off the polite start and check that the end sounds like "the room is here".

**Q: You're visiting another office. You've found the training room, but you don't know if anybody's using it at three. What do you ask at the desk?**
**Short:** "Do you know if the training room's free at three?"

Say "Do you know if the training room's free at three?" For a yes-or-no question inside another question, use "if" and then a statement. "Do you know is it free" keeps the order of the direct question and trips the listener. Tip: practise with "do you know if" and five things in your building.

**Q: You're visiting another office. The training room's locked, and the person at the desk may not know who can open it. What do you ask?**
**Short:** "Do you happen to know who's got the key to the training room?"

Say "Do you happen to know who's got the key to the training room?" "Happen to" tells them that it's fine not to know, so nobody feels tested. Here "who" is the subject, so the order doesn't change at all. Tip: keep this start for things outside the other person's job.

**Q: You're visiting another office with Grace. You're almost sure she booked the training room for three, and you want her to confirm it. What do you say?**
**Short:** "You've booked the training room for three, haven't you?"

Say "You've booked the training room for three, haven't you?" Let your voice go down at the end, since you only want a yes. The tag repeats the first helper verb with "not": have, haven't. Tip: if the right tag doesn't come in time, "right?" works in India and abroad.

### A laptop at a repair shop

**Q: You're leaving your laptop at a repair shop, because the screen flickers. You fly on Friday evening and have to have it with you. What do you tell the man?**
**Short:** "I need the laptop back by Friday noon, with the screen fixed. Can you manage that?"

Say "I need the laptop back by Friday noon, with the screen fixed. Can you manage that?" "By" names the last moment that works, and any earlier one is fine too. "Until Friday" would tell him that you need it from now to then. Tip: add the hour, since a shop's Friday can end at nine in the evening.

**Q: You're leaving your laptop at a repair shop, because the screen flickers. You're away all week and won't need it before Friday, so he can take his time. What do you tell the man?**
**Short:** "No rush with the screen. I'm away until Friday, so keep the laptop as long as you need this week."

Say "No rush with the screen. I'm away until Friday, so keep the laptop as long as you need this week." "Until" covers the whole time up to Friday, and that's what he can use. "By Friday" would sound like a deadline. Tip: test yourself with "all the time up to". If it fits, you want "until".

**Q: You're leaving your laptop at a repair shop, because the screen flickers. The man asks how long it's been like that. You've counted two weeks. What do you say?**
**Short:** "The laptop screen's been flickering for two weeks, mostly in the evening."

Say "The laptop screen's been flickering for two weeks, mostly in the evening." You can count two weeks, so it takes "for". "Since two weeks" is a slip that Longman marks, and it's worth fixing at home too. Tip: "since" needs a point on the calendar, such as "since the tenth".

**Q: You're leaving your laptop at a repair shop, because the screen flickers. The man asks if anything happened to it just before that began. You dropped it. What do you say?**
**Short:** "Yes, the laptop screen's been flickering since I dropped it on the stairs."

Say "Yes, the laptop screen's been flickering since I dropped it on the stairs." "Since" points at the event, and the event stands in the past form: "I dropped". The flicker goes on, so it keeps "has been". Tip: an honest cause saves him an hour, so say it before he opens the case.

### A call about chairs

**Q: You called Lotte at the furniture shop about the chairs. She gave you a delivery day. What do you tell your team?**
**Short:** "Lotte said the chairs would be here on Monday."

Say "Lotte said the chairs would be here on Monday." There's no person after the verb, so it's "said". Her "will" moved one step back to "would", and "will" is fine too if Monday is still ahead. Tip: name the person who promised, so that the team knows whom to call.

**Q: You called Lotte at the furniture shop about the chairs. She asked which floor they go to, and you didn't know. What do you tell your team?**
**Short:** "Lotte asked which floor the chairs were for. Is it the third or the fourth?"

Say "Lotte asked which floor the chairs were for. Is it the third or the fourth?" The reported question has statement order: "the chairs were", not "were the chairs". Then a direct question to your team follows, with the order turned. Tip: a report that ends in your own question gets an answer at once.

**Q: You called Lotte at the furniture shop about the chairs. She gave your team a job for Monday: the lift has to be free. What do you tell your team?**
**Short:** "Lotte told us to keep the lift free on Monday for the chairs."

Say "Lotte told us to keep the lift free on Monday for the chairs." An instruction goes with "told", a person, and "to". "She told to keep it free" leaves out the person, and nobody knows whose job it is. Tip: put a name on it right away: "Ishaan, can you do that?"

**Q: You called Lotte at the furniture shop about the chairs, as you'd promised this morning. Nobody picked up. What do you tell your team?**
**Short:** "I called Lotte about the chairs, but nobody answered. I'll try her again at two."

Say "I called Lotte about the chairs, but nobody answered. I'll try her again at two." Past form for the call that's over, "will" for the next one, and a time. "I have called" alone would leave them asking what she said. Tip: a report of no news is complete when it has the next step in it.

### A leaking water tank

**Q: Your building's water tank leaks, and you're speaking at the residents' meeting. You want money for the repair. What's your first line?**
**Short:** "The water tank's leaking, and I'd like us to approve four thousand rupees to repair it."

Say "The water tank's leaking, and I'd like us to approve four thousand rupees to repair it." Two short clauses, one "and", and everybody knows why you stood up. If you begin with the year when the tank was bought, they have to wait for the verb. Tip: learn this one line by heart and leave the rest to keywords.

**Q: Your building's water tank leaks, and you're speaking at the residents' meeting. Halfway through a long sentence you've lost the verb. What do you say?**
**Short:** "I'll put that more simply. The water tank's leaking at the bottom, near the pipe."

Say "I'll put that more simply. The water tank's leaking at the bottom, near the pipe." You drop the broken sentence and give a complete one, so nobody has to repair it for you. Going on with "which is why, because" only adds to it. Tip: say the rescue line at normal speed, without a sorry.

**Q: Your building's water tank leaks, and you're speaking at the residents' meeting. Someone asks why it still leaks after last month's repair. What do you say?**
**Short:** "What happened was, the plumber patched the water tank from outside, and the patch came off in a week."

Say "What happened was, the plumber patched the water tank from outside, and the patch came off in a week." The opener tells them that a short story is coming and gives you a second to plan it. After it, every verb is in the past form. Tip: two events are enough for an answer. Stop there.

**Q: Your building's water tank leaks, and you're speaking at the residents' meeting. Someone wants to buy a new one, and you prefer a repair for now. What do you say?**
**Short:** "I'd rather repair the water tank now and look at new ones after the rains."

Say "I'd rather repair the water tank now and look at new ones after the rains." "I'd rather" gives your choice without calling theirs wrong. There's no "to" after it: "I'd rather repair". Tip: say when the other option comes back, and it stops being a no.

### A concert on Saturday

**Q: You and three friends are going to an outdoor concert on Saturday. Rain is possible, and then you'd change the scooters for a bus. How do you tell them?**
**Short:** "If it rains on Saturday, we'll take the bus to the concert and leave the scooters at home."

Say "If it rains on Saturday, we'll take the bus to the concert and leave the scooters at home." A real plan has the present form after "if" and "will" in the other half. "If it will rain" is a slip that Longman marks. Tip: say the likely case first and the "if" second when you want people to relax about it.

**Q: You and three friends are going to an outdoor concert on Saturday. You're going in any weather, and one of them keeps checking the forecast. What do you say?**
**Short:** "We're going to the concert on Saturday whether or not it rains, so pack a raincoat."

Say "We're going to the concert on Saturday whether or not it rains, so pack a raincoat." "Whether or not" closes the question: the weather changes nothing. "If it rains" would open it again. Tip: after "whether or not", use the present form and no "will".

**Q: You and three friends are going to an outdoor concert on Saturday. The good seats are gone, because nobody booked them in May. How do you say so, without blame?**
**Short:** "If we'd booked in May, we'd have better seats for the concert on Saturday."

Say "If we'd booked in May, we'd have better seats for the concert on Saturday." "We" shares the fault. "Had booked" puts the chance in the past, and "we'd have" is the result now. "If we would have booked" is common in American speech, but "if we'd booked" is right everywhere. Tip: say it once, then talk about the seats that you've got.

**Q: You and three friends are going to an outdoor concert on Saturday. You'd wanted to buy the tickets last night, but the site was down. What do you say?**
**Short:** "I was going to buy the tickets for Saturday's concert last night, but the site was down."

Say "I was going to buy the tickets for Saturday's concert last night, but the site was down." "Was going to" says that you had the plan and that it didn't work. Give the reason in the same sentence, or it sounds like an excuse. Tip: add the new time: "I'll do it at lunch".

### Comments on your design

**Q: Omar has sent you comments on your poster design, and they helped. You want to thank him and hear about the colours as well. What do you say?**
**Short:** "Thanks, your feedback on the poster design was really useful. Have you got any on the colours?"

Say "Thanks, your feedback on the poster design was really useful. Have you got any on the colours?" "Feedback" takes "was" and "any", with no "s", even when he sent ten comments. "Feedbacks" is common in Indian offices, and a listener abroad will notice it. Tip: if you want to count, count comments: "all ten comments".

**Q: Omar has sent you comments on your poster design. You'll follow all of them except the one about the font. What do you say?**
**Short:** "I'll use all your feedback on the poster design except one piece, the one about the font."

Say "I'll use all your feedback on the poster design except one piece, the one about the font." You can't count "feedback", so you count pieces. "One feedback" has a number on a word that doesn't take one. Tip: give your reason next, in one clause: "the client chose that font".

**Q: You're stuck on the layout of your poster design. You want Omar to tell you what he'd do, before you draw anything more. What do you ask?**
**Short:** "Could you give me some advice on the poster design before I go on with the layout?"

Say "Could you give me some advice on the poster design before I go on with the layout?" Advice is what somebody would do, feedback is what they think of what you did. "Advice" has no "a" and no "s": "some advice" or "a bit of advice". Tip: the noun ends like "ice", the verb "advise" ends like "eyes".

**Q: Omar wants your poster design today, but he hasn't told you its size or how many copies he needs. What do you say?**
**Short:** "I'm missing some information for the poster design: the size and the number of copies."

Say "I'm missing some information for the poster design: the size and the number of copies." "Some information" stays without an "s", and then you name the two things. "Informations" is an Indian pattern that a listener abroad may notice. Tip: list what's missing in the same breath, or he'll ask "what information?"

### Meanings, differences and reasons

**Q: Why does this page tell you to say the main clause before the reason and the history?**
**Short:** The listener has the news at once, and you can stop after any part without leaving a broken sentence.

The listener has the news at once, and you can stop after any part without leaving a broken sentence. With a long start, both of you have to hold the noun until the verb comes. This is advice from the page, not the result of a study. Tip: check it on a recording. Count the words before the first verb.

**Q: What's the difference between "I used to work at night" and "I'm used to working at night"?**
**Short:** The first is over: I don't do it now. The second means that night work feels normal to me.

The first is over: I don't do it now. The second means that night work feels normal to me. The form after them differs too: "used to work", but "used to working". "I'm used to work at night" mixes the two, and Longman marks it. Tip: put "to it" at the end. "I'm used to it" works, "I used to it" doesn't.

**Q: "I have bought it yesterday": how does the San José guide treat this sentence, and what do you say to a client abroad?**
**Short:** The guide lists it as a pattern of Indian English. To a client abroad, say "I bought it yesterday."

The guide lists it as a pattern of Indian English. To a client abroad, say "I bought it yesterday." So it's a choice by listener. American and British grammar put a finished time with the past form. Tip: the shorter form also works in every Indian office, so you can use it all day.

**Q: Which one needs "for": "I've requested a refund" or "I've put in a request for a refund"? Why?**
**Short:** Only the noun: a request for a refund. The verb takes the thing directly, with no "for".

Only the noun: a request for a refund. The verb takes the thing directly, with no "for". Longman gives "request something" as the pattern of the verb and "request for" as the pattern of the noun. Tip: "ask" is the everyday verb, and it does take "for": "I asked for a refund".

**Q: What does "He was supposed to be here at four" tell the listener that "He'll be here at four" doesn't?**
**Short:** Four o'clock was the plan, and he probably wasn't here by then.

Four o'clock was the plan, and he probably wasn't here by then. Longman says that it's used for what was expected, especially when it didn't happen. About the listener it turns into a complaint: "You were supposed to call me." Tip: keep it for plans and rules, and say "I expected him at four" when you only mean your own hope.

**Q: You hear an American colleague say "If I would have known". Is it a mistake, and what do you say yourself?**
**Short:** It's widespread in American speech, but writers often avoid it. Say "If I'd known".

It's widespread in American speech, but writers often avoid it. Say "If I'd known". That form is right in every country, and it's shorter. There's no need to correct your colleague. Tip: say "If I'd known, I'd have come" five times quickly. The two "I'd" stand for different words, "had" and "would", and nobody minds.

**Q: Why is "Could you explain me the invoice?" a slip, and how do you fix it?**
**Short:** "Explain" takes the thing first and the person after "to". "Could you explain the invoice to me?"

"Explain" takes the thing first and the person after "to". "Could you explain the invoice to me?" The habit may come from "tell me" and "show me", which do take the person at once. Longman marks "explain me" as something not to say, and the San José guide doesn't list it. Tip: learn "explain it to me" as one piece.

---

## 13. Best Practices

- Find the subject and the verb before you start. The rest can come while you speak.
- Stop after a complete clause, even if you had more planned. Somebody will ask for the part that they need.
- Take one grammar point a week. Write one test on a card and put it where you take your calls.
- Choose the point from your own recording. Fix the one that comes up most, not the one that annoys you most.
- Repair who, what, and when. Let a missing "the" go.
- Learn verbs with their small word: "explain it to me", "wait for it", "reply to it".
- Use the short forms: "I've", "I'd", "it's", "didn't". They leave you more time for the content.
- On the accuracy day of the [daily practice](../speaking_baseline_and_daily_practice/speaking_baseline_and_daily_practice.md), tell one topic three times in the same time and fix one sentence between tellings. In [one small study](https://doi.org/10.1002/tesq.232), that kind of repeat brought modest gains in accuracy.
- Never correct a colleague's grammar in a meeting. If you want to help, use the other form in your own next sentence.

---

## 14. Case Study

**The scene (example).** Devika hands a job to Tomasz in Warsaw at the end of her day. Customer addresses have to be moved to a new system. It's Thursday evening in Pune. She has one minute, and he'll work on it for the next six hours.

**First take**

> "So Tomasz, the addresses which we were moving, the ones that were in the old system, I have started it yesterday and it is running since morning, but the thing is some of the addresses they are not having the postcode. So I have asked to Farah and she told that she will be sending the list until tomorrow. If I would know this before, I would not start it. Can you check what is the status, and kindly see that the remaining should get completed."

**What Tomasz has when she stops**

- Something about addresses is running. He isn't sure if it's yesterday's job or a second one.
- Farah is sending a list. "Until tomorrow" tells him that she'll be sending things all night.
- He doesn't know what to do. "Check the status" isn't the same as "finish the rest".

**Line by line**

| First take | What goes wrong | Second take |
|------------|-----------------|-------------|
| "The addresses which we were moving, the ones that..." | 14 words and still no main verb | "The address move is about half done." |
| "I have started it yesterday" | Finished time with "have": fine in Pune, noticed in Warsaw | "I started it yesterday." |
| "It is running since morning" | "Since" needs "has been" | "The second half's been running since this morning." |
| "They are not having the postcode" | An Indian pattern, clear but noticed | "About two hundred addresses don't have a postcode." |
| "I have asked to Farah and she told that" | "Asked" and "told" each have the wrong next word | "I asked Farah, and she said" |
| "Until tomorrow" | It means the whole night, not a deadline | "By ten tomorrow, your time" |
| "If I would know this before" | It doesn't help him, right or wrong | Left out |

**Second take**

> "Hi Tomasz. The address move is about half done. I started it yesterday, and the second half's been running since this morning. There's one problem. About two hundred addresses don't have a postcode, so the job skips them. I asked Farah for the missing ones, and she said she'd send a list by ten tomorrow, your time. Could you check at eight tonight that the job has finished? If it has, there's nothing else to do. If it's stopped, please start it again from the last batch."

**Why it works.** Each sentence has its subject and verb at the start. The longest one has three short clauses, and each of them is complete. The times are clear: over ("I started"), still going ("the second half's been running"), and ahead ("by ten tomorrow"). The two if-sentences are plans, so there's no "would" in them. She also cut the one line that was only about herself.

Small slips can stay. If she drops a "the" in the second take, Tomasz still knows what to do at eight.

**The same facts as a chat message**

> Address move: about half done. The second half has been running since this morning. Around 200 addresses have no postcode and get skipped. Farah will send the missing ones by 10:00 tomorrow, Warsaw time. Could you check at 20:00 tonight that the job has finished? If it's stopped, please restart it from the last batch.

**Your turn (4 minutes).** Take a job that somebody could take over from you today. Something at home works well: a cake in the oven, a booking, a child's school form.

1. Write three keywords: what's done, what's running, what's next.
2. Say it in 45 seconds. Record it.
3. Listen for three things only: the words before the first verb, "since" or "for", and "by" or "until".
4. Fix one sentence, say it twice, and tell the whole thing again.
5. Write it as a chat message of at most five lines.
