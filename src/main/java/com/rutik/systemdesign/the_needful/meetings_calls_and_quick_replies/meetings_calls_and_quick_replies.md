# Meetings, Calls, and Quick Replies

## 1. Concept Overview

This page is about talk that you can't prepare: somebody else has the floor, the line is bad, or a question arrives that you didn't expect. Here you find:

- how to join a talk that never pauses, keep your turn, and give it away
- how to say your part in a stand-up so that people hear it
- how to follow a fast speaker or an accent that's new to you, and how to ask for the one word that you missed
- what to say when the line breaks, the sound is off, or the screen doesn't show
- how to answer a question that you can't fully answer, and what to say when somebody wants a date from you now
- how to end a call so that each job has a name

Two terms come up often:

| Term | Meaning here |
|------|--------------|
| The floor | The right to speak at this moment. You take it, hold it, or give it away |
| Repair | What people do when something wasn't heard or understood: ask, say it again, check |

**What other pages own.** How to order a thought, and honest ways to buy time, are in [thinking before and while speaking](../thinking_before_and_while_speaking/thinking_before_and_while_speaking.md). A frozen mind is in [fluency, pauses, and confidence](../fluency_pauses_and_confidence/fluency_pauses_and_confidence.md). The tone of a refusal is in [corporate phrases and tone](../corporate_phrases_and_tone/corporate_phrases_and_tone.md). Agendas, status updates, and AI meeting notes are in [upward and async communication](../../soft_skills/upward_and_async_communication/upward_and_async_communication.md).

---

## 2. Intuition

> Joining a call is like merging into fast traffic: you signal early, you take a small gap, and you don't stop at the side of the road to wait for an empty one.

**Mental model.** Every turn does one of four jobs: take the floor, hold it, give it away, or repair what went wrong. If you know which job you're doing, the sentence is short.

**Why it matters.** On a call, silence is hard to read. When you say nothing, the others may think that you agree, that you didn't hear, or that you've left. A half-heard date does more damage, because nobody notices it until that day.

**Key insight.** Ask about the piece that you missed, and show the pieces that you have. In recordings of twelve languages, a question such as "Who?" got a shorter answer than "Huh?", and a guess that the other person only had to confirm got the shortest one ([Dingemanse et al. 2015](https://doi.org/10.1371/journal.pone.0136100)). So "You said drain the orders queue at what time?" works better than "Sorry, come again?"

---

## 3. Core Principles

1. **Don't wait for a long pause.** In ten languages, people avoided talking over each other and also kept the silence between turns very short ([Stivers et al. 2009](https://doi.org/10.1073/pnas.0903616106)). A long gap may never come.
2. **Expect clumsy turns on video.** In one experiment, the average gap between two speakers was 135 milliseconds face to face, and 487 for the same pairs on Zoom ([Boland et al. 2022](https://doi.org/10.1037/xge0001150)). When two people start at once, don't read it as rudeness. One says "go ahead".
3. **Name, topic, then content.** "Greg, on the date" tells people who is speaking to whom, and about what, before the real sentence starts.
4. **Ask small.** Ask for the word, the number, or the name that you missed. Ask for the whole thing only when you missed the whole thing.
5. **Say back what you will act on.** Repeat dates, amounts, names, and who does what. Leave the rest.
6. **Answer the part that you know.** Then say what you don't know, and when you'll have it.
7. **A date on a call becomes a promise** as soon as somebody writes it down. Say which kind of date it is.
8. **No job leaves the call without a name.**

---

## 4. Types / Registers / Modes

### Four jobs of a turn

| Job | You say |
|-----|---------|
| Take the floor | "Can I jump in on the date?" |
| Hold it | "Can I finish my point? One more sentence." |
| Give it away | "That's all from me. Mei, over to you." |
| Repair | "I didn't catch the last word. Drain what?" |

### Four ways to ask again

| What you caught | Kind of question | Example |
|-----------------|------------------|---------|
| Nothing | Open | "Sorry, I missed all of that. Could you say it again?" |
| All but one piece | About that piece | "You said drain it at what time?" |
| Two possible meanings | A choice | "Do you mean the test queue or the live one?" |
| Everything, but it matters | A check | "So I drain it at six, and you restart it. Right?" |

### Who is on the call

| Call | What to change |
|------|----------------|
| Own team, short stand-up | One update in 20 to 30 seconds. No screen sharing |
| Two or three people who know each other | Overlap is fine. Finish each other's sentences if you like |
| Five people from three countries | Names before questions, one speaker at a time, dates said back |
| A customer or a supplier | Say who does what twice: when you agree it, and at the end |
| A shop, a landlord, a clinic | The same repairs. Say back the day, the hour, and the amount |

---

## 5. Models Diagrammed

What you caught decides what you ask. Start at the left each time, even if "sorry?" is quicker.

```mermaid
flowchart LR
    miss("What did<br/>you catch?") --> none("Nothing")
    miss --> most("All but<br/>one piece")
    miss --> two("Two possible<br/>meanings")
    miss --> all("All of it, and<br/>you'll act on it")
    none --> again("Say it<br/>again?")
    most --> piece("At what<br/>time?")
    two --> pick("Do you mean<br/>A or B?")
    all --> back("So I do X and<br/>you do Y?")

    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class miss io
    class none,most,two,all req
    class again,piece,pick,back train
```

Shreya wants in while Greg talks. She doesn't wait for him to finish his list. She uses the end of a sentence, says his name and her topic, and only then her point.

```mermaid
sequenceDiagram
    participant G as Greg
    participant S as Shreya
    participant M as Mei
    G->>M: We'll move the data on Sunday.
    S->>G: Greg, can I jump in on the date?
    Note over S: Name and topic, then wait
    G->>S: Sure.
    S->>G: Sunday clashes with the backup.
    S->>M: Mei, how does Monday look for you?
    Note over S,M: The floor goes to a person by name
```

A question that you didn't expect has two steps before the answer: is it clear, and how much of it do you know?

```mermaid
flowchart LR
    q("Question") --> clear("Is it<br/>clear?")
    clear -->|"no"| narrow("Narrow it:<br/>A or B?")
    clear -->|"yes"| know("What do<br/>you know?")
    know -->|"all"| answer("Answer,<br/>then stop")
    know -->|"part"| part("Say the part<br/>that you know")
    know -->|"none"| say("Say you<br/>don't know")
    part --> when("What you'll find<br/>out, and by when")
    say --> when

    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    class q io
    class clear,know mathOp
    class narrow,part,say base
    class answer,when train
```

---

## 6. How It Works: Phrases and Drills

### The mechanism on one screen

1. **To get in:** breathe in and unmute early. At the end of a sentence, say a name and your topic. Stop for a moment. When they stop, say your point in one or two sentences.
2. **To stay in:** say how much is left. "One more sentence" is easier to grant than "let me finish".
3. **To get out:** finish on your point, then name the next person.
4. **When you miss something:** say what you caught, and ask for the rest.
5. **When you're asked something:** make it narrow if you must, answer the part that you know, and give a time for the rest.
6. **Before the end:** name, job, day. For each job.

### First take and better

**1. Getting in**

- First take: "Hello? Hello, one minute, one minute, I have one point, actually I wanted to say something."
- Better: "Greg, can I jump in on the date? Sunday clashes with the backup."
- What changed: Greg hears his name and the topic, so he knows why he should stop. The point follows at once.

**2. Your part in the stand-up**

- First take: "Yeah, so, yesterday I was working on the login thing, and I looked at some logs, and then there was a call, and, yeah, today I'll continue on that only."
- Better: "The login fix is ready for review. Omar, could you look at it before lunch? Today I'm starting on the password email."
- What changed: the first sentence has the news. The request has a name and a time. The last sentence ends, so the next person can start.

**3. One word lost**

- First take: "Sorry, come again?"
- Better: "I got the orders queue. What time did you say?"
- What changed: Callum has to repeat two words and not the whole plan. He also learns that you got the rest.

**4. A number that you don't have**

- First take: "Um, so, it should be, I think, quite a lot, but I'll have to check, maybe, not sure."
- Better: "I don't know, but I'll find out. You'll have the number by four today."
- What changed: "I don't know" takes one second. The listener remembers the time.

**5. A date on the spot**

- First take: "Friday? Yeah, should be possible. We'll try."
- Better: "I can't say yet. I'll look at the code this afternoon and tell you by five if Friday works."
- What changed: "should be possible" gets written down as Friday. Now the only promise is an answer at five.

**6. The end of the call**

- First take: "Okay, so we'll do that, and somebody will check with the tank people. Fine, bye, bye, bye-bye."
- Better: "Before we wrap up: Joseph will call the tank company by Friday, and Lata will tell all the floors. Is that right?"
- What changed: "we" and "somebody" became two names. The question at the end gives Joseph a chance to say no.

### Take the floor, hold it, give it away

**can I jump in** (can I jump IN)
- Means: may I join the conversation now, before you've finished
- Say it: "Can I jump in for a second? We already tried that in March, and the disk filled up."
- Partners: jump in here, jump in on the date, jump in with a question
- Travels: everywhere. In a formal hearing or a big town hall, raise your hand and wait

**(sorry,) go ahead** (go aHEAD)
- Means: please speak before me
- Say it: "Sorry, go ahead, Mei. Mine can wait."
- Partners: no, you go ahead, go ahead with your question
- Travels: everywhere. It also means "yes, do it", so after "Can I delete this?" it's a permission

**can I finish my point** (can I FINish my point)
- Means: let me say the rest before you answer
- Say it: "Can I finish my point? There's one more cost, and it's the big one."
- Partners: finish my sentence, let me just finish this point
- Travels: careful. Said flat and fast, it can sound angry. Say how little is left: "one more sentence"

**just to add to that** (just to ADD to that)
- Means: I agree with the last speaker, and I have one more fact
- Say it: "Just to add to that, the lift's also out on Tuesday, so the sofa has to come on Wednesday."
- Partners: add to what Mei said, add one thing
- Travels: everywhere. If you repeat what was said and add nothing, people notice

**over to you** (Over to YOU)
- Means: it's your turn to speak or act
- Say it: "That's all from me. Daniel, over to you."
- Partners: over to Mei for the numbers, hand over to somebody
- Travels: everywhere. Put the name first, so that the person can unmute

### Ask for the piece that you missed

**I didn't catch that** (I didn't CATCH that)
- Means: I couldn't hear it
- Say it: "I didn't catch the street name. Is it Hill Road or Mill Road?"
- Partners: didn't catch your name, didn't quite catch the last part
- Travels: everywhere

**could you say that again** (could you say that aGAIN)
- Means: please repeat it
- Say it: "Could you say the last part again? A truck went past."
- Partners: say the date again, say that again more slowly
- Travels: everywhere. "Come again?" is short and informal, and it doesn't tell the speaker what you missed

**do you mean** (do you MEAN)
- Means: you offer one or two readings, and the speaker picks
- Say it: "Do you mean this Friday, or the Friday after?"
- Partners: do you mean the old one, what do you mean by "done"
- Travels: careful. "What do you mean?" alone can sound like a challenge. "What do you mean by 'done'?" is a real question

**so if I understand you right** (if I underSTAND you RIGHT)
- Means: I'll say it back in my words, and you correct me
- Say it: "So if I understand you right, I pay the deposit today and the rest when I get the keys."
- Partners: did I get that right, if I've got this right
- Travels: everywhere. Use it once in a call, for the thing that you'll act on

### When the line, the sound, or the screen fails

**you're breaking up** (you're breaking UP)
- Means: your voice comes in pieces because the connection is bad
- Say it: "You're breaking up. I heard 'hotel', and then nothing."
- Partners: you're breaking up a bit, your line's breaking up
- Travels: everywhere. About a couple, "they're breaking up" means that the relationship is ending

**you're on mute** (you're on MUTE)
- Means: your microphone is off, so nobody hears you
- Say it: "Farah, I think you're on mute."
- Partners: put yourself on mute, come off mute, sorry, I was on mute
- Travels: everywhere. Say the name first, since four people may be on mute

**let me share my screen** (let me share my SCREEN)
- Means: I'm going to show you what's on my computer
- Say it: "Let me share my screen. Can everyone see the blue chart?"
- Partners: can everyone see my screen, stop sharing, share a window and not the whole screen
- Travels: everywhere. Ask about a thing on the screen. "Can you see it?" gets a yes even when they see the wrong window

### Answer when you don't have the answer

**I don't know, but I'll find out** (I don't KNOW, but I'll find OUT)
- Means: I have no answer now, and I take the job of getting one
- Say it: "I don't know, but I'll find out. I'll message you before lunch."
- Partners: find out by Monday, find out from Lukas
- Travels: everywhere. Without a time it's only half an answer

**off the top of my head** (off the TOP of my HEAD)
- Means: said from memory, at once, without checking
- Say it: "Off the top of my head, the ticket's about nine thousand rupees."
- Partners: I don't know off the top of my head, just off the top of my head
- Travels: everywhere. Somebody may still write the number down, so say when the checked one comes

**let me check and get back to you** (let me CHECK and get BACK to you)
- Means: I'll look it up and tell you later
- Say it: "Let me check with the clinic and get back to you by six."
- Partners: get back to you on that, get back to me about the date
- Travels: careful. With no time it may sound like a polite no. Add an hour or a day

### Run the end of the call

**can we park that** (can we PARK that)
- Means: leave a topic for later, on purpose
- Say it: "Can we park the paint colour? We still don't have a date for the painter."
- Partners: park that for now, park it until Thursday
- Travels: everywhere in office talk, and informal. Say when it comes back, or it may sound like "never"

**who's taking this** (who's TAKing this)
- Means: who will do this job
- Say it: "Who's taking this one? Somebody has to call the bank today."
- Partners: I'll take that one, can you take this, Omar
- Travels: everywhere

**before we wrap up** (before we wrap UP)
- Means: one more thing before the meeting ends
- Say it: "Before we wrap up, let me say who's doing what."
- Partners: let's wrap up, wrap up by ten, we're about to wrap up
- Travels: everywhere. "Wrap up warm" is about clothes

**have a hard stop** (a HARD STOP)
- Means: have a time when you really must leave
- Say it: "I've got a hard stop at five, so could we take the budget first?"
- Partners: a hard stop at the half hour, do you have a hard stop
- Travels: everywhere in office talk. Say it at the start of the call. With friends, say "I have to leave at five"

**I'll drop off now** (I'll drop OFF now)
- Means: I'm leaving the call, and the others stay
- Say it: "I'll drop off now. Omar has my notes for the last two points."
- Partners: drop off the call, I need to drop, somebody dropped off
- Travels: careful. On a call it's clear. Elsewhere, "I dropped off" often means "I fell asleep"

### Your part in the stand-up

What belongs in an update is on another page: the order status, change, block, and need is in [the weekly update format](../../soft_skills/upward_and_async_communication/upward_and_async_communication.md). Here is only how to say it.

- **Decide on the first sentence while somebody else speaks.** It's the one with the news. If nothing changed, that's the sentence: "No change on the login fix. I'm still waiting for the certificate."
- **Name the thing, not the ticket number.** "The password email" means something to everybody. "4417" doesn't.
- **Slow down for the name, the number, and the day.** The small words between them can go fast.
- **Put a request on a person.** "Omar, could you look at it before lunch?" and then wait for his yes.
- **End, then give the floor away.** "That's all from me. Farah?" It saves the silence in which everybody waits.
- **If a talk starts between two people,** ask to take it out of the round: "Can we park this until after the round? Omar and I can stay on."

### Follow a fast speaker or a new accent

**Listen for the loud words.** In an English sentence, the stress usually falls on names, numbers, and main verbs. If you catch "drain", "orders", "six", you have the message. In many accents, "the", "of", and "to" are quiet, so don't wait to hear them.

**Know what the quiet words turn into.** In quick, relaxed talk you may hear:

| You hear | It's |
|----------|------|
| gonna | going to |
| wanna | want to, or want a |
| gotta | have got to |
| "shoulda", "should of" | should have |
| "whaddaya" | what do you |

You don't need to talk this way. You only need to know it when you hear it.

**Write nouns and numbers, nothing else.** One word for each point. A list of five nouns lets you ask a good question later.

**Give a new accent a minute.** In one study, native listeners took longer over sentences with a Spanish or Chinese accent at first, and that delay got smaller within one minute ([Clarke and Garrett 2004](https://doi.org/10.1121/1.1815131)). They weren't Indian listeners, but the tip costs nothing. Use the first minute for easy talk: where the person is, what they work on. Don't decide after one sentence that you can't follow.

**Get the sound before the call.** If you know who'll be on it, play two minutes of a talk by a speaker from the same city, with the transcript open. The app is silent, so you need a video site for this. With no sound at hand, read the agenda aloud, so that at least the names aren't new.

**Say what you need, once, at the start.** "I'm new to this topic, so I'll stop you when I miss a word." After that, a question is something you announced.

**Ask in this order:**

1. The piece: "Drain it at what time?"
2. The choice: "Was that 'can' or 'can't'?" In quick speech the end of "can't" is easy to lose, and the meaning flips.
3. The spelling: "Could you type that name in the chat?"
4. The speed: "Could you take the last part a bit slower? I'm writing it down." It gives a reason that isn't about their accent.

If you've asked twice and it still didn't work, change the channel. "Could you put it in the chat?" is better than a third "sorry?"

### Show that you're listening

In one experiment, people told a true story to a listener who had another task to do. Those listeners reacted less, and the stories came out worse ([Bavelas, Coates, and Johnson 2000](https://doi.org/10.1037/0022-3514.79.6.941)). So your small sounds help the speaker.

- **Go on:** "mm-hm", "right", "okay". Say it at the end of a sentence.
- **I got the point:** repeat one word. "Saturday. Okay."
- **It touched me:** "Oh no." "Three hours?" "Nice."
- **I'm still here:** on a call with no video, say something every half minute or so. Mei can't see you nod.
- **I heard you, but I haven't agreed:** say so. "I follow you. I still need to ask my team."

Listeners have different habits. In talks between Japanese and British pairs, the two groups differed in how often they gave such signals and in which ones ([Cutrone 2005](https://doi.org/10.1515/mult.2005.24.3.237)). A quiet listener may simply have quieter habits, so ask before you decide that somebody is bored.

**The yes trap.** Many of us say "yes, yes" or "haan, haan" while we listen. It means "go on". The person at the other end may hear "I agree". Use "mm-hm" or "right" for listening, and keep "yes" for a yes.

### The unexpected question

1. **Narrow it** if it's wide. "Do you want all the customers who opened export, or only the ones who finished one?"
2. **Answer the part that you know,** and name its border. "For India, it's 120 a week. I don't have Europe."
3. **Say what you'll find out, from whom, and by when.** "I'll get that from Lukas by four."
4. **Stop.** The urge to fill the silence is where the guesses come from.

When the room is senior, the same answer works. [Executive communication](../../soft_skills/executive_communication/executive_communication.md) shows what to do when a director interrupts your plan with a question.

### Asked for a date, now

A date can mean three things. [Hedging, commitment, and disagreement](../../soft_skills/hedging_commitment_and_disagreement/hedging_commitment_and_disagreement.md) explains the levels: you'll look into it, you'll have an answer by a day, or the thing itself will be done by a day. On a call, say aloud which one you give.

| What is true | Say |
|--------------|-----|
| You haven't looked | "I can't say yet. I'll tell you by five if Friday works." |
| You have a feeling | "My guess is three to five days. I haven't opened the code, so please don't plan on it." |
| It works if something happens | "Yes, Friday, if Omar reviews it by Thursday noon." |
| It won't work | "Not by Friday. Tuesday is safe." |
| They wrote down more than you said | "One correction: Friday is when I'll know. It isn't the release date." |

If the person pushes a second time, give the same answer in the same words. A new wording sounds like a new offer.

### Say it now

**Drill 1. Ask for the piece (2 minutes).** You need nobody.

- Read each line once, aloud and fast. Cover it. Then ask for the part in brackets, and show what you did catch.
  1. "Bring the blue form to room twelve on Thursday." [the room]
  2. "Siobhan from the Cork office will call you about the invoice." [the name]
  3. "We can't open the gate after nine." [can or can't]
  4. "Move the test data first, then the live data, then call Lukas." [the second step]
- Self-check: does each question hold something that you caught? "Sorry, what?" gets no point.
- Possible answers: "Thursday, with the blue form. Which room?" "Somebody from Cork will call me. Who was that?" "Was that 'can' or 'can't' open the gate?" "Test data first. What comes after that?"

**Drill 2. Three answers to one question (3 minutes).** You need a timer. A recorder helps.

- Prompt: a relative asks, "How much will the trip cost for all six of us?" Answer in 15 seconds, three times:
  1. You don't know at all.
  2. You know the train fare and not the hotel.
  3. You have a rough total in your head.
- Self-check: in 1 and 2, is there a day or an hour? In 3, did you say that it's from memory? Did you stop before 15 seconds?
- Possible answers: "I don't know, but I'll find out. I'll call you tonight." "The train's about six thousand for all of us. I don't have the hotel. Divya's checking, and I'll tell you tomorrow." "Off the top of my head, about thirty thousand. I'll send you the real number on Sunday."

**Drill 3. Close a call, aloud and in writing (3 minutes).** You need a timer.

- Facts: Joseph calls the tank company by Friday. Lata puts a note on every floor. You collect 200 rupees from each flat by the 10th. Nobody has a key for the roof. The lift is a topic for the next meeting.
- Say it as the end of a call, in at most 30 seconds. One item needs a question. Say it again in 20 seconds. Then write it as a chat message.
- Self-check: does each job have a name, and a day where the facts give one? Did you ask who gets the key? Is the lift there as "not today"?
- Model answer, spoken: "Before we wrap up. Joseph will call the tank company by Friday. Lata will put a note on every floor. I'll collect 200 rupees from each flat by the 10th. Who can get us a roof key? And the lift is for next time."
- Model answer, chat: "From today's call: Joseph will call the tank company by Friday. Lata will put a note on every floor. I'll collect 200 rupees per flat by the 10th. Still open: who can get the roof key? The lift is for the next meeting."

---

## 7. Real-World Examples

### A call with five people from three countries (example)

Shreya and Vikram are in Pune, Callum and Fiona in Glasgow, Mei in Singapore. They have 20 minutes to choose a date for moving a database. Shreya runs the call. It's 2 p.m. in Pune, 8:30 a.m. in Glasgow, and 4:30 p.m. in Singapore.

> 1. **Shreya:** Hi all. We need one thing today: a date for the move. I've got a hard stop at half past two, Pune time. Callum, could you start?
>
> 2. **Callum:** Aye, so on the 17th we drain the orders queue at six, copy it, and we're gonna want somebody watching the disk.
>
> 3. **Vikram:** Callum, I got the orders queue and the disk. What time do we start?
>
> 4. **Callum:** Six.
>
> 5. **Vikram:** Six in Glasgow?
>
> 6. **Callum:** Six in Glasgow, aye. Half past eleven at night for you.
>
> 7. **Mei:** Can I ...
>
> 8. **Fiona:** What about ...
>
> 9. **Fiona:** Sorry, go ahead, Mei.
>
> 10. **Mei:** Thanks. Six in Glasgow is two in the morning here. Who's watching the disk at that hour?
>
> 11. **Shreya:** Good point. Fiona, you wanted to come in as well.
>
> 12. **Fiona:** Just to add to that, Callum's away that weekend. So it's me, and I've never done it.
>
> 13. **Shreya:** So if I understand you both right, the hour's bad for Mei, and the weekend's bad for Glasgow. Do you mean any weekend this month, Fiona?
>
> 14. **Fiona:** No, only the 17th.
>
> 15. **Shreya:** Then how about Saturday the 24th, at ten in the morning in Glasgow? That's half past three for us and six in the evening for Mei. Mei?
>
> 16. **Mei:** That works.
>
> 17. **Shreya:** Callum? Fiona?
>
> 18. **Callum:** Fine by me.
>
> 19. **Fiona:** Yes.
>
> 20. **Shreya:** Before we wrap up: we're moving it on Saturday the 24th, at ten in Glasgow. Callum will write the steps by Wednesday. Who's taking the disk?
>
> 21. **Vikram:** I'll take that.
>
> 22. **Shreya:** Thanks. I'll put it in the chat. Bye, everyone.

**What to copy**

| Line | What it does |
|------|--------------|
| 1 | One goal, one time limit, and one name to start. Nobody has to guess who goes first |
| 3 | Vikram shows what he caught and asks for the rest |
| 5 | Three words, and the time gets a city |
| 9 | Two people started at once. Fiona gives way in four words |
| 11 | Shreya remembers who lost the floor and gives it back |
| 13 | She says back two problems, then asks if one of them is as big as it sounds |
| 15 to 19 | One proposal with three clocks. Shreya asks Mei, Callum, and Fiona by name, since silence could mean anything |
| 20 | Date, name, day. The job with no name gets a question |

Callum says "aye" and "gonna", and nobody has to correct him or copy him.

### An ordinary phone call (example)

Devika calls a clinic for her father. The line is bad.

> **Clinic:** Doctor Menon can see him on Tues... at quarter... bring the old...
>
> **Devika:** You're breaking up. I got Tuesday. What time was that?
>
> **Clinic:** Quarter past ten.
>
> **Devika:** Quarter past ten. And bring the old what?
>
> **Clinic:** The old reports.
>
> **Devika:** So Tuesday, quarter past ten, with the old reports. Thank you.

She asks two small questions and says the result back. The whole repair takes ten seconds.

---

## 8. Which Form to Choose

### You want to speak and there's no gap

| Situation | Do this |
|-----------|---------|
| One person has talked for minutes | Name and topic at the end of a sentence: "Greg, on the date" |
| Two people go back and forth | Speak to both: "Can I jump in before we go further?" |
| Many people on a big call | Raise your hand in the app, or write in the chat: "One point on the date" |
| The topic has moved on | "Can I go back to the date for a second?" |
| It isn't urgent, and only one person needs it | Leave it. Message that person after the call |

### Somebody interrupts you

| What they want | Do this |
|----------------|---------|
| They ask what a word means | Answer, then go on |
| They correct a fact that changes everything | Stop, and thank them |
| They start their own topic | "Can I finish my point? One more sentence, then it's yours." |
| They have less time than you | Give your last sentence now, and stop |

### Voice, chat, or later

| You have | Best channel |
|----------|--------------|
| A name, a link, a long number | Chat, while you speak |
| A worry that changes the decision | Voice, now |
| A question for one person | A message after the call |
| A summary | Voice before the end, then chat |

---

## 9. When It Travels / When It Does Not

**These travel.** Longman gives no region label for "jump in", "go ahead", "wrap up", or "off the top of your head". The short ones are the safest: "go ahead", "you're on mute", "can everyone see my screen?"

**"Am I audible?"** It's correct English, and in India you hear it on many calls. For listeners elsewhere, "Can you hear me?" is the everyday form. In the same way, "I can't hear you" is warmer than "You are not audible".

**"Come again?"** Longman lists it for asking somebody to repeat something, so it isn't a mistake, and it isn't Indian only. Its weak point is that it doesn't say what you missed.

**How direct may an interruption be?** Teams differ. In some, people talk over each other and mean nothing by it. In others, everybody waits for the host. Watch one meeting before you decide. "Can I jump in?" with a name works in both.

**Silence.** Nobody can say what silence means for a whole country. On a call, ask by name: "Mei, does that work for you?" Give her a few seconds. The line is slow, and she may be on mute.

**When not to interrupt.** Somebody is telling you about a loss or an illness. Somebody shy has started to speak at last. Somebody is reading out a number that others are writing down.

**When not to ask again.** If the lost word changes nothing that you'll do, let it go. If it's a date, an amount, a name, or a "not", ask every time.

---

## 10. Common Pitfalls

Each scene is an example.

**Saying yes to end the discomfort.** Rohan didn't follow the fast speaker and was too shy to ask a third time.

- Transcript: "So ... take the old card out tonight, okay?" "Yes, yes. Sure."
- What the listener understood: that Rohan had taken the point.
- What it cost: he took the old card out. The first word had been "don't". A lost word at the start of an instruction is worth a third question.

**Waiting politely for a gap.** Lakshmi knew that the backup ran on Sundays.

- Transcript: 14 minutes of Greg. Then: "Great, Sunday it is. Thanks, all."
- What the listeners understood: that nobody had a problem with Sunday.
- What it cost: the move started, met the backup, and was stopped. In the review somebody asked why she hadn't said anything.

**Repeating "hello".** The line dropped for a moment.

- Transcript: "Hello? Hello? Hello, can you hear? Hello?"
- What the listener understood: only that something was wrong. Each "hello" also covered the answer.
- What it cost: a minute, and the start of the next sentence. Say one line and wait: "You're breaking up. I'll call you back."

**A guess with no label.** A manager asked how long the export takes.

- Transcript: "Two hours."
- What the listener understood: a measured number.
- What it cost: she told a customer. It took five. "Off the top of my head, two hours. I'll check it today" would've cost four seconds.

**Echoing everything.** After reading a page like this one, Pranav said back each sentence.

- Transcript: "So you're saying it's Tuesday. So you're saying it's upstairs. So you're saying I need a pen."
- What the listener understood: that he wasn't following, or that he was making fun of her.
- What it cost: her patience, and ten minutes. Say back once, at the end, and only what you'll act on.

**Leaving a call three times.** Everybody was done at four.

- Transcript: "Okay, bye. Oh, and one thing. No, leave it. Actually, just quickly."
- What the listeners understood: that the last thing couldn't be important.
- What it cost: it was the date. Half of them had left. Say it before "bye".

---

## 11. Sources & Further Listening

What each source supports, and its limit:

- **Specific questions.** [Dingemanse et al. 2015](https://doi.org/10.1371/journal.pone.0136100), open access. Informal talk in 12 languages. People used open questions such as "Huh?" more when there was noise or overlap, and chose a more specific one when they could. The study describes habits. It didn't test meetings, or learners of English.
- **Short gaps between turns.** [Stivers et al. 2009](https://doi.org/10.1073/pnas.0903616106), read in the abstract. Ten languages. The average gap differed between languages, but within 250 milliseconds of the overall mean.
- **Video calls.** [Boland et al. 2022](https://doi.org/10.1037/xge0001150), read in the abstract. Zoom only, unscripted talk between two people. Larger groups weren't measured in the part that we cite.
- **Getting used to an accent.** [Clarke and Garrett 2004](https://doi.org/10.1121/1.1815131), read in the abstract. Native English listeners, Spanish and Chinese accents, and the speed of processing. [Bradlow and Bent 2008](https://doi.org/10.1016/j.cognition.2007.04.005), also read in the abstract, found that listeners who had heard several speakers with a Chinese accent did better with a new one. No Indian listeners in either.
- **What a listener does to a speaker.** [Bavelas, Coates, and Johnson 2000](https://doi.org/10.1037/0022-3514.79.6.941), read in the abstract. 63 pairs of strangers, face to face, one story each.
- **Listening signals differ.** [Cutrone 2005](https://doi.org/10.1515/mult.2005.24.3.237), read in the abstract. Eight talks between Japanese and British speakers.
- **Meanings.** Longman for [jump in](https://www.ldoceonline.com/dictionary/jump-in), [go ahead](https://www.ldoceonline.com/dictionary/go-ahead), [catch](https://www.ldoceonline.com/dictionary/catch), [come again?](https://www.ldoceonline.com/dictionary/come-again), [off the top of your head](https://www.ldoceonline.com/dictionary/off-the-top-of-your-head), [get back to somebody](https://www.ldoceonline.com/dictionary/get-back-to), [wrap up](https://www.ldoceonline.com/dictionary/wrap-up), [drop off](https://www.ldoceonline.com/dictionary/drop-off) in the sense of falling asleep, [gonna](https://www.ldoceonline.com/dictionary/gonna), [wanna](https://www.ldoceonline.com/dictionary/wanna), and [gotta](https://www.ldoceonline.com/dictionary/gotta). Wiktionary, which volunteers edit, for [break up](https://en.wiktionary.org/wiki/break_up) on the phone, [park](https://en.wiktionary.org/wiki/park) a topic, [hard stop](https://en.wiktionary.org/wiki/hard_stop), [shoulda](https://en.wiktionary.org/wiki/shoulda), and [whaddaya](https://en.wiktionary.org/wiki/whaddaya).

The stress marks on whole phrases, the notes on tone, and the advice on "Am I audible?" are our own judgment. No opened source measured how well listeners abroad follow Indian speakers on calls, or how Indian engineers follow others.

**To listen.** Take a recorded panel talk with three or more speakers and a transcript. Play five minutes. Write down each way in which somebody takes the floor, and each way in which the host gives it away.

---

## 12. Interview Questions with Answers

**Q: On a call about a database move, Greg talks without a pause and is about to settle on Sunday. You know a problem with Sunday. How do you get in?**
**Short:** "Greg, can I jump in on the database move? Sunday clashes with the backup."

Say "Greg, can I jump in on the database move? Sunday clashes with the backup." The name makes him listen and the topic tells him that it can't wait. Start at the end of one of his sentences, and leave a moment after "move" so that he can stop. A long silence may never come, so don't wait for one.

**Q: On a call about a database move, you and Mei start to speak about the date at the same moment. Yours can wait. What do you say?**
**Short:** "Sorry, go ahead, Mei. I'll add my bit about the database move after you."

Say "Sorry, go ahead, Mei. I'll add my bit about the database move after you." It gives her the floor and also books your turn. Without a name, both of you may stop, and then both start again. One short sorry is enough.

**Q: On a call about a database move, Greg cuts in while you explain the date. You have one sentence left. What do you say?**
**Short:** "Can I finish my point on the database move? One more sentence, Greg, and then it's yours."

Say "Can I finish my point on the database move? One more sentence, Greg, and then it's yours." It's easy to grant, because he knows how long he has to wait. Then really stop after one sentence. "Please don't interrupt me" may be fair, but it starts a second discussion.

**Q: On a call about a database move, you've said all that you have on the date, and Mei hasn't spoken yet. How do you hand over?**
**Short:** "That's all from me on the database move. Mei, over to you. How does Sunday look in Singapore?"

Say "That's all from me on the database move. Mei, over to you. How does Sunday look in Singapore?" The name comes before the question, so she can unmute and knows what to answer. "Any thoughts, anyone?" often gets silence. A question for one person gets an answer.

**Q: Callum in Glasgow tells you fast which queue to drain and when. You heard all of it except the hour. What do you ask?**
**Short:** "I got the orders queue, Callum. What time do I drain it?"

Say "I got the orders queue, Callum. What time do I drain it?" He repeats two words and knows that the rest arrived. "Sorry, come again?" makes him say everything again, at the same speed. A question about one piece also shows that you were listening.

**Q: Callum in Glasgow tells you fast which queue to drain and when. A truck drives past your window and you hear none of it. What do you say?**
**Short:** "Sorry, Callum, a truck went past and I missed all of that about the queue. Could you say it again?"

Say "Sorry, Callum, a truck went past and I missed all of that about the queue. Could you say it again?" Here a full repeat is what you need, so ask for it. The reason tells him that it's the noise and not his accent or your English. An open question is right when you caught nothing.

**Q: Callum in Glasgow tells you fast which queue to drain and when. You think you have it all, but a mistake would lose orders. What do you say?**
**Short:** "So if I understand you right, Callum, I drain the orders queue at six, and then you restart it. Is that it?"

Say "So if I understand you right, Callum, I drain the orders queue at six, and then you restart it. Is that it?" He only has to say yes or fix one word. Say the action, the thing, the hour, and who does the next step. Keep this for things that you'll act on.

**Q: Callum in Glasgow tells you fast to drain "the queue" at six. You heard every word, but there's a test queue and a live one. What do you ask?**
**Short:** "Do you mean the test queue, Callum, or the live one?"

Say "Do you mean the test queue, Callum, or the live one?" You offer both readings and he picks. "What do you mean?" is too wide, and it can sound like a challenge. Ask even if you're nearly sure, since draining the wrong queue costs more than the question.

**Q: On a video call about a hotel for the family, Nisha's voice comes in pieces and it goes on. What do you tell her?**
**Short:** "You're breaking up, Nisha. I heard 'hotel', and then nothing. Could you switch your video off?"

Say "You're breaking up, Nisha. I heard 'hotel', and then nothing. Could you switch your video off?" She learns what's wrong, where to start again, and what to try. Repeating "hello, hello" covers the few words that do get through. If it doesn't help, change to a phone call.

**Q: On a video call about a hotel for the family, you see Nisha talking, but there's no sound at all. What do you tell her?**
**Short:** "Nisha, I think you're on mute. We can see you talking about the hotel, but we can't hear you."

Say "Nisha, I think you're on mute. We can see you talking about the hotel, but we can't hear you." The name comes first, because others may be on mute too. "I think" leaves room for another fault, such as a wrong microphone. She'll know that she has to start from the beginning.

**Q: On a video call about a hotel for the family, your own connection keeps failing. The others are fine. What do you tell Nisha?**
**Short:** "It's my line that's bad, Nisha. Carry on with the hotel, and I'll dial in by phone in a minute."

Say "It's my line that's bad, Nisha. Carry on with the hotel, and I'll dial in by phone in a minute." It says whose problem it is, so nobody else starts to change settings. The others can go on. When you're back, ask one person what was decided, not the whole group.

**Q: On a video call about a hotel for the family, Nisha froze for ten seconds, and now she's clear again. She doesn't know that you missed something. What do you tell her?**
**Short:** "You froze for a moment, Nisha. The last thing I heard was the price of the hotel. What came after that?"

Say "You froze for a moment, Nisha. The last thing I heard was the price of the hotel. What came after that?" She knows exactly where to pick up. If you say only "I lost you", she has to guess, and may repeat two minutes. Say it at once, because in five minutes nobody will know what was in the gap.

**Q: In a review, Helena asks how many customers use the export button. You have no idea. What do you say?**
**Short:** "I don't know, but I'll find out. You'll have the number of customers who use export by four today."

Say "I don't know, but I'll find out. You'll have the number of customers who use export by four today." The honest part is short, and she can plan around the time. Avoid a guess that sounds like a fact. Then send it by four, even if the message is only that you need until tomorrow.

**Q: In a review, Helena asks how many customers use the export button. You remember a figure from last month, unchecked, and she needs a rough size now. What do you say?**
**Short:** "Off the top of my head, about two hundred customers a week use export. I'll check it and send you the number by four."

Say "Off the top of my head, about two hundred customers a week use export. I'll check it and send you the number by four." She gets a size to think with, and the label says that it's from memory. Put the label before the number. After it, she may already have written the number down.

**Q: In a review, Helena asks how many customers use the export button. You have the figure for India and nothing for Europe. What do you say?**
**Short:** "In India, 120 customers a week use export. I don't have Europe. I'll get that from Lukas by four."

Say "In India, 120 customers a week use export. I don't have Europe. I'll get that from Lukas by four." She can use the first half now, and she knows where it ends. If you give only the 120, she may take it for the total. If you say only "I'll check", she leaves with nothing.

**Q: In a review, Helena asks how many customers use the export button. You have two figures, and they answer different questions. What do you say?**
**Short:** "Do you want all the customers who opened export, or only the ones who finished one?"

Say "Do you want all the customers who opened export, or only the ones who finished one?" It narrows the question before you answer, and either choice gets a number at once. Give two or three options, no more. "It depends what you mean" gives her no way to choose.

**Q: On a call, Tanya asks if the email change can be live by Friday. You haven't looked at it yet, and you don't want to guess. What do you say?**
**Short:** "I can't say yet, Tanya. I'll look at the email change this afternoon and tell you by five if Friday works."

Say "I can't say yet, Tanya. I'll look at the email change this afternoon and tell you by five if Friday works." You promise an answer and not the change itself. "Should be possible" is weaker and more dangerous, since it's heard as a yes. Then answer by five, whatever you found.

**Q: On a call, Tanya asks if the email change can be live by Friday. You've checked: it works, as long as Omar reviews it in time. What do you say?**
**Short:** "Yes, the email change will be live on Friday, if Omar reviews it by Thursday noon."

Say "Yes, the email change will be live on Friday, if Omar reviews it by Thursday noon." It's a real yes, and the one condition has a name and an hour. Tanya can now help by asking Omar. A list of five conditions would sound like a no.

**Q: On a call, Tanya accepts that you haven't studied the email change. She still wants a rough size, today. What do you say?**
**Short:** "My guess is three to five days for the email change. I haven't opened the code, so please don't plan on it."

Say "My guess is three to five days for the email change. I haven't opened the code, so please don't plan on it." A range with its reason tells her how soft the number is. Don't add a date, because three to five days turns into Friday very quickly. Offer a better number and say when.

**Q: On a call, you said that you'd know on Friday if the email change can be done. Tanya's notes say "email change done Friday". What do you say?**
**Short:** "One correction, Tanya. Friday is when I'll know about the email change. It isn't the release date."

Say "One correction, Tanya. Friday is when I'll know about the email change. It isn't the release date." Correct it on the call, while everybody still remembers. Don't blame her for the note, because the two sentences sound alike. Ask her to change the line, and check it in the summary.

**Q: Five neighbours agree on a call that the water tank must be cleaned. Everybody says "we should call the company", and nobody offers. What do you say?**
**Short:** "Who's taking this one? Somebody has to call the water tank company by Friday."

Say "Who's taking this one? Somebody has to call the water tank company by Friday." It turns "we should" into a job that a person can take. If it stays quiet, ask one of them by name, or take it yourself. Silence after "somebody should" means that nobody will.

**Q: Five neighbours have settled everything about cleaning the water tank, and people start to say goodbye. What do you say first?**
**Short:** "Before we wrap up: Joseph will call the water tank company by Friday, and Lata will tell every floor. Is that right?"

Say "Before we wrap up: Joseph will call the water tank company by Friday, and Lata will tell every floor. Is that right?" Each job gets a name and, where it matters, a day. The question lets Joseph object while everybody can hear. Then put the same two lines in the group chat.

**Q: Five neighbours are choosing a day to clean the water tank, and two of them start to argue about the lift. What do you say?**
**Short:** "Can we park the lift until the next meeting? We still need a day for the water tank."

Say "Can we park the lift until the next meeting? We still need a day for the water tank." You don't call the lift unimportant, and you say when it comes back. The second sentence shows what's still missing today. Without an "until", parking a topic can sound like dropping it.

**Q: Five neighbours are still talking about cleaning the water tank, and you have to leave the call. What do you say?**
**Short:** "I have to drop off now. I'm collecting the money for the water tank, and Lata knows the rest."

Say "I have to drop off now. I'm collecting the money for the water tank, and Lata knows the rest." It says which job is yours and who can answer for you. Do it at the end of somebody's sentence, in one go. If you know the time before the call, say it at the start.

**Q: Marek explains the new support shifts on the phone. You follow, and you want him to go on. What do you say?**
**Short:** "Right, Marek, so Gdańsk takes the night shifts. Okay, go on."

Say "Right, Marek, so Gdańsk takes the night shifts. Okay, go on." One repeated fact proves that you're with him, and it takes two seconds. He can't see you nod. A string of "yes, yes, yes" is weaker, because he may take it as agreement.

**Q: Marek explains the new support shifts on the phone, and takes your "yes, yes" for agreement. You haven't agreed. What do you say?**
**Short:** "I follow the plan for the night shifts, Marek, but I haven't agreed to it yet. I need to ask my team first."

Say "I follow the plan for the night shifts, Marek, but I haven't agreed to it yet. I need to ask my team first." It separates hearing from agreeing, and gives the reason. Say it as soon as you notice, because he may announce it today. Next time, use "mm-hm" while you listen.

**Q: Marek explains the new support shifts on the phone. After the part about the nights, you got lost. What do you say?**
**Short:** "I followed you up to the night shifts, Marek, and then you lost me. Could you go over the weekends once more?"

Say "I followed you up to the night shifts, Marek, and then you lost me. Could you go over the weekends once more?" He knows where to start again. Say it early, since the next part probably builds on this one. "I didn't understand" is honest, but it sends him back to the beginning.

**Q: Marek explains the new support shifts on the phone, and then stops: "Are you still there?" You were taking notes. What do you say?**
**Short:** "Yes, still here, Marek. I was writing down the times for the night shifts. What's next?"

Say "Yes, still here, Marek. I was writing down the times for the night shifts. What's next?" It explains the silence and gives him the floor back. On a call without video, a small "mm-hm" every half minute or so would've saved the question. You can also say at the start that you'll be taking notes.

**Q: Your colleague says "Sorry, come again?" on calls with people abroad. Is it wrong?**
**Short:** It's normal informal English. Its weak point is that it doesn't tell the speaker what you missed.

It's normal informal English. Its weak point is that it doesn't tell the speaker what you missed. Longman lists "come again?" for asking somebody to repeat something. Keep it for times when you caught nothing. Otherwise name the piece: "I got Tuesday. What time?"

**Q: Why does "At what time?" usually work better than "Sorry?" when you missed one detail?**
**Short:** The speaker repeats only the missing piece and can see that you caught the rest.

The speaker repeats only the missing piece and can see that you caught the rest. In a study of 12 languages, answers were longest after open questions such as "Huh?" and shortest after a guess that needed only a yes. In all twelve languages, people tended to be as specific as they could. So say what you have, then ask.

**Q: Why do two people start to speak at the same time so often on a video call?**
**Short:** The sound arrives a little late, and that upsets our timing. It needn't be bad manners.

The sound arrives a little late, and that upsets our timing. It needn't be bad manners. In one experiment, the average gap between speakers was 135 milliseconds face to face and 487 on Zoom, for the same pairs. The study measured gaps and not collisions, so the link is our reading. Say "go ahead" with a name, and leave a small gap before you start.

**Q: What does "off the top of my head" tell the listener, and where is the stress?**
**Short:** That you say it from memory and haven't checked it. The stress is on "top" and "head".

That you say it from memory and haven't checked it. The stress is on "top" and "head". It's useful in the negative as well: "I don't know off the top of my head." Put it before the number, and say when the checked number comes.

**Q: Your new customer has an accent that you've never heard. After her first sentence you're lost. What's a good plan for the next minute?**
**Short:** Ask easy questions about her city and her work, and let your ear get used to her before the details.

Ask easy questions about her city and her work, and let your ear get used to her before the details. In one study, listeners were slower with a new accent at first, and the delay got smaller within a minute. Those were native listeners, so treat it as a tip. For names and numbers, ask her to type them in the chat.

**Q: In a stand-up, which words do you say slowly, and how do you end?**
**Short:** Slow down for the name, the number, and the day. End with "that's all from me" and the next person's name.

Slow down for the name, the number, and the day. End with "that's all from me" and the next person's name. The words in between can go fast, since nobody writes them down. Without a clear end, everybody waits to see if you've finished. Start with the news, and leave the story of yesterday out.

**Q: You end a call with "Let me check and get back to you." What is missing, and how may it sound?**
**Short:** The time is missing. Without one, it may sound like a polite no.

The time is missing. Without one, it may sound like a polite no. "Let me check and get back to you by six" is an answer that people can plan around. If you don't know how long it takes, promise a message: "I'll write to you by six, even if I don't have it yet."

**Q: What can happen when you say "yes, yes" while you're listening to somebody abroad?**
**Short:** You mean "go on", and the speaker may hear "I agree". Use "mm-hm" or "right" for listening.

You mean "go on", and the speaker may hear "I agree". Use "mm-hm" or "right" for listening. Then your yes keeps its meaning. If you notice that it was taken for agreement, correct it in the same call: "I follow you, but I haven't agreed yet."

---

## 13. Best Practices

- Write your one point on paper before the call. Say it in the first ten minutes, because it gets harder later.
- Keep your hand near the mute key while you wait for the end of a sentence.
- Say a name before each question on a call with more than three people.
- Test your sound and your screen two minutes before, not in front of everybody.
- Announce your end time at the start, not at the end.
- When you hear a date, say it back with the weekday: "Thursday the 14th".
- Answer a question first and explain after. If the answer is enough, don't explain.
- Keep a promise to "find out by four" even when the news is that you need more time.
- Thank the person who asks the basic question. Others may have wanted to.
- After each call, write down one phrase that somebody else used well. Use it in the next one.

---

## 14. Case Study

**Example scene.** Farhan runs the software for a small warehouse in Nagpur. He's on a call with Dougie, who works for the supplier of the hand scanners in Aberdeen. Dougie speaks fast. Jyoti, the warehouse manager, listens in. She needs working scanners before the sale starts on Monday the 19th.

**First take**

> **Dougie:** Right, so what's happened is the new software's no good on your older ones, the black ones, so we're gonna send you fifteen, and you'll wanna put the old software back on the rest, but don't do it before the fifteen turn up, right?
>
> **Farhan:** Yes, yes.
>
> **Dougie:** So that's you till, what, Thursday?
>
> **Farhan:** Sorry, come again?
>
> **Dougie:** Thursday. They'll be with you Thursday, if the paperwork's done.
>
> **Farhan:** Okay, okay. Thursday.
>
> **Jyoti:** Will it all work by Monday?
>
> **Farhan:** Yes, should be possible.
>
> **Dougie:** Great stuff. Cheers, bye.

**What went wrong, line by line**

- "Yes, yes" meant "I'm listening". Dougie heard "I understand and I'll do that". Farhan had caught "old software" and "the rest". He had lost "don't do it before".
- "Come again?" brought back only the delivery: "Thursday, if the paperwork's done". What Farhan needed was the order of the steps, and he didn't say so.
- "If the paperwork's done" went past him. Nobody asked whose paperwork it was.
- "Should be possible" became a promise. Jyoti told her boss that everything would work on Monday.
- The call ended with no names and no jobs.

That evening Farhan started to put the old software back. A scanner is out of use while that runs, and the fifteen new ones weren't there to fill the gap. For a day, nobody in the warehouse could scan a box. The parcel came on Saturday, because a customs form was waiting for a signature. It was Jyoti's to sign.

**Second take**

> **Dougie:** Right, so what's happened is the new software's no good on your older ones, the black ones, so we're gonna send you fifteen, and you'll wanna put the old software back on the rest, but ...
>
> **Farhan:** Dougie, can I jump in? I got the fifteen new ones. What do I do with the rest?
>
> **Dougie:** Put the old software back on. But not before the fifteen turn up.
>
> **Farhan:** Not before. Okay. So I wait for the fifteen, and then I change the rest. Is that it?
>
> **Dougie:** Spot on. They'll be with you Thursday, if the paperwork's done.
>
> **Farhan:** Whose paperwork do you mean, yours or ours?
>
> **Dougie:** Yours. There's a customs form. Somebody has to sign it.
>
> **Jyoti:** I'll take that. Send it to me and I'll sign it today.
>
> **Dougie:** Will do.
>
> **Jyoti:** Farhan, will it all work by Monday?
>
> **Farhan:** I can't say yet. If the parcel comes on Thursday, I need Friday for the change. I'll tell you on Friday at four if Monday's safe.
>
> **Farhan:** Before we wrap up: Dougie, you'll send the form now, Jyoti will sign it today, and the fifteen come on Thursday. I'll change the rest on Friday, and not before. Is that right?
>
> **Dougie:** That's it. Cheers, all.

**What changed**

- He came in after the first piece that he had lost, not at the end. By the end there would've been four.
- "I got the fifteen new ones" showed Dougie where to go on. The answer was one short sentence, and it was easy to follow.
- He said "not before" back at once. It's a small word that turns a step around.
- "Yours or ours" found the form. That one question moved the parcel from Saturday to Thursday.
- Jyoti got a time for an answer and not a guess about Monday. She could tell her boss exactly that.
- Dougie still spoke as fast as before. Nobody asked him to change his accent.

**The message after the call**

> Hi both, from today's call: Dougie will send the customs form now, and Jyoti will sign it today. The 15 new scanners arrive on Thursday. I'll put the old software back on the other black ones on Friday, not before. I'll tell you on Friday at 4 p.m. if we're ready for Monday.

**Your turn (4 minutes)**

1. Take a call from last week in which you missed something. Change the names.
2. Write down the piece that you missed, in one word: a time, a name, a "not", a step.
3. Say the question that you'd ask now. It has to hold one thing that you did catch.
4. Say the end of that call in 20 seconds: name, job, and day for each person.
5. Check: is there a "we" or a "somebody" left? Put a name there, or make it a question.
