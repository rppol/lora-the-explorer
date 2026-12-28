# Corporate Phrases and Tone

## 1. Concept Overview

This page has the phrases that people use in offices around the world to ask, refuse, apologise, praise, keep in touch, plan time, and estimate. For each one you learn what it means, how strong it sounds, and where it goes wrong.

You know most of these phrases from email. Three things are harder when you say them:

- **Strength.** "Send me the file" and "I was wondering if you could send me the file" ask for the same thing. One can sound like an order, and the other can sound as if it doesn't matter.
- **Place.** A few phrases tell a listener in London to do one thing and a listener in Boston to do another. "Let's table this" is the best known.
- **Weight.** Some phrases carry no information: "going forward", "at the end of the day". They take time, and a listener may search for a meaning that isn't there.

**What this page doesn't cover**

| Subject | Page |
|---------|------|
| How to refuse work, with options and priorities | [Scope and saying no](../../soft_skills/scope_prioritization_and_saying_no/scope_prioritization_and_saying_no.md) |
| How firmly you promise, how sure you are, how to disagree | [Hedging, commitment, and disagreement](../../soft_skills/hedging_commitment_and_disagreement/hedging_commitment_and_disagreement.md) |
| How to give feedback that somebody can use | [Giving and receiving feedback](../../soft_skills/giving_and_receiving_feedback/giving_and_receiving_feedback.md) |
| Indian office phrases: kindly, revert, prepone | [Office English in India](../office_english_in_india/office_english_in_india.md) |

Those pages decide what to say. This one is about the words you say it with.

---

## 2. Intuition

> A request is like the volume of a speaker: too loud and people pull back, too low and nobody hears it.

**Mental model.** Each request has two parts. The first is the action: send the invoices by four. The second is the wrapping: "could you", "would you mind", "if you have a minute". The wrapping sets the volume. It must never cover the action.

**Why it matters.** When the volume is wrong, nobody tells you. A person who hears an order does the job and likes you a little less. A person who hears "no rush at all" does the job next week. You see the result, not the reason.

**Key insight.** Soften the request, not the facts. "Would you mind sending it by four?" is soft, and four is still four. "Maybe sometime today, if possible" has softened the time, so there's no time left.

---

## 3. Core Principles

1. **Keep the action, the thing, and the time in every version.** Only the words around them change.
2. **Match the softness to the size of the favour.** A link needs "could you". A Sunday needs "would you mind", and a way to say no.
3. **One softener is enough.** "Could you", or "would you mind", or "I was wondering if". Two or three together sound worried.
4. **One sorry is enough.** After it, say what happens next.
5. **Name the thing you praise.** "Nice work on the error messages" beats "great job".
6. **Name the day when you move a meeting.** "Up", "back", and "forward" all have listeners who get them wrong.
7. **When you aren't sure that a listener knows an idiom, say the plain sentence.** It costs you nothing.

---

## 4. Types / Registers / Modes

### One request in four strengths

Arjun has the August invoices. You need them by four, because the audit starts at five.

| Strength | What you say | What Arjun may hear |
|----------|--------------|---------------------|
| Direct | "Send me the August invoices by four, please." | It's an instruction. Fine from a teammate in a hurry, sharp from a stranger |
| Neutral | "Could you send me the August invoices by four?" | A normal request with a time |
| Soft | "Would you mind sending me the August invoices by four? I know you're in the middle of something." | You know that it's a favour, and four is still real |
| Too soft | "Hi, I just wanted to check if maybe you'd had a chance to look at the invoices. No rush at all!" | A question about his day. Nothing to do now |

The third column is our reading, not a measurement. Your team may hear it another way, and a tired listener always hears more than you meant.

**Neutral is the home position.** Use it for most requests, to anybody. Go one step up for speed, with people who know you. Go one step down for a favour. Don't use the fourth.

### Who hears what

| Listener | Start with |
|----------|------------|
| Your own team, in the middle of an incident | Direct: "Arjun, stop the import, please." |
| Another team, a client, a new colleague | Neutral: "Could you stop the import by six?" |
| Somebody who does you a favour | Soft: "Would you mind staying until six?" |
| Someone whose first language isn't English, on a bad line | Neutral, short, no idiom |

### Speech and chat

In speech your voice does half of the wrapping. In chat it's gone. So a line that's friendly on a call can look cold on a screen, and the writer doesn't notice, because the writer still hears the voice. Five experiments on email found that people overrate how well their tone comes through ([Kruger and others 2005](https://doi.org/10.1037/0022-3514.89.6.925), abstract).

---

## 5. Models Diagrammed

The action stays the same at each step. In the last step it has gone, and so has the time.

```mermaid
flowchart LR
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    direct("<b>Direct</b><br/>Send me the<br/>invoices by four") --> neutral("<b>Neutral</b><br/>Could you send me<br/>the invoices by four?")
    neutral --> soft("<b>Soft</b><br/>Would you mind<br/>sending me the<br/>invoices by four?")
    soft --> faint("<b>Too soft</b><br/>Just checking if<br/>maybe you'd had<br/>a chance...")
    class direct base
    class neutral train
    class soft io
    class faint lossN
```

Pick the strength with two questions. The first is about safety and time, the second about the size of the favour.

```mermaid
flowchart LR
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    ask(["You need<br/>something"]) --> urgent("Is something<br/>broken now?")
    urgent -->|"yes"| order("Say it straight:<br/>'Stop the import,<br/>please.'")
    urgent -->|"no"| favour("Is it part of<br/>their job?")
    favour -->|"yes"| could("'Could you...<br/>by four?'")
    favour -->|"no"| mind("'Would you mind...?'<br/>and a way to say no")
    class ask io
    class urgent,favour mathOp
    class order,could,mind train
```

The review is on Wednesday. Each phrase has a direction, and the day removes the doubt.

```mermaid
flowchart LR
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    tue("<b>Tuesday</b><br/>a day earlier")
    wed(["<b>Wednesday</b><br/>the review"])
    thu("<b>Thursday</b><br/>a day later")
    wed -->|"move up (US)<br/>bring forward (UK)<br/>prepone (India)"| tue
    wed -->|"move back<br/>put back<br/>postpone"| thu
    class tue req
    class wed io
    class thu base
```

"Table" gives no warning. Both people agree, and they agree on opposite things.

```mermaid
sequenceDiagram
    participant H as Harriet, London
    participant B as Ben, Boston
    H->>B: Shall we table the hiring plan?
    Note over H: Table = put it up for discussion
    Note over B: Table = leave it for later
    B->>H: Good idea, let's do that
    H->>H: Opens the hiring plan
    B->>B: Goes on to the next item
    H->>B: Sorry, do you want to talk about it now?
```

---

## 6. How It Works: Phrases and Drills

### Why a request can sound like an order

In Hindi, "File bhej dijiye" is polite, and the politeness sits in the verb. Hindi has an intimate, a familiar, and a formal way to ask, and the ending "-iye" is the formal one ([Wikipedia, Hindustani grammar](https://en.wikipedia.org/wiki/Hindustani_grammar)). English has one form, "send", for a child, a friend, and a director. So when you translate word for word, you get "Send the file", and the respect stays behind in Hindi.

In English you put it back with other words: a question ("could you"), a reason, a thank you, a name.

There's one study that fits. Kranich, Bruns and Hampel gave 232 people everyday situations and asked what they'd say. In all groups, most requests were indirect, of the "could you" kind. Direct requests made up 25% to 28% of the answers from Indian speakers of English, about 18% from Americans, and about 12% to 13% from British speakers ([2021](https://angl.winter-verlag.de/data/article/10015/pdf/92101009.pdf)). These were written answers, not office talk. The authors say that a direct request may feel like less pressure to an Indian speaker. So it's a different habit, not bad manners. The listener abroad may not know that.

A second study points at the cost. Dutch learners wrote email requests with few softening words. Native speakers of English then rated the sender's personality lower ([Hendriks 2010](https://doi.org/10.1515/iprg.2010.011), abstract).

### Why "just wanted to check if maybe" hides the request

> "Hi Arjun, I just wanted to check if maybe you'd had a chance to look at the invoices, whenever you get time, no rush."

Look for the request in it. There's none. It asks if he has had a chance, and the honest answer is "not yet". Four things did the damage:

- "just" says that this is small
- "maybe" says that you aren't sure yourself
- "had a chance to look at" puts looking in place of sending
- "no rush" removes the time

Take all four out, put the action back, and stop: "Hi Arjun, could you send me the August invoices by four?"

### First take and better

**An order that you didn't mean**
- First take: "Send me the seating plan. Today only."
- Better: "Could you send me the seating plan by five? I'm printing it tonight."
- What changed: a question, an hour, and a reason. "Today only" may also sound like a sale.

**A no with too many sorries**
- First take: "Sorry, sorry, I'm really so sorry, actually I would have come, but there's a thing at home, I feel very bad, sorry."
- Better: "I'm afraid I can't make it on Saturday. Have a great time, and send me a photo."
- What changed: the no comes first and comes once. The friend doesn't have to comfort you.

**An apology with a next step**
- First take: "Sorry for the inconvenience caused."
- Better: "I sent you the old price list. That's my mistake. The right one's in your inbox now, and the old link is closed."
- What changed: what happened, whose mistake it was, and what's different now. "The inconvenience" names nothing.

**Praise that a person can use**
- First take: "Great job, team, awesome work, keep it up!"
- Better: "Nice work on the error messages, Sana. Two customers fixed their own problem this week."
- What changed: a name, a thing, and what it did. She knows what to do again.

**A meeting that moves**
- First take: "Can we move the review up a bit?"
- Better: "Can we have the review a day earlier, on Tuesday at three?"
- What changed: the direction and the day. Nobody needs to know which way "up" goes.

**A sentence with nothing in it**
- First take: "At the end of the day, going forward, we need to be on the same page about the deliveries."
- Better: "From Monday, the driver calls you before he leaves the depot."
- What changed: a day, a person, and an action. The first version could be about anything.

**A chat line that looks cold**
- First take: "As I already said, use the second form."
- Better: "It's the second form, the one called 'Visitor'. Here's the link."
- What changed: the answer comes again, with the piece that was missing. "As I already said" adds blame and no help.

### Refuse without a sorry chain

Three parts, in this order, and then stop:

1. **The no**, with one softener: "I'm afraid I can't on Saturday."
2. **One reason, if it helps them.** "I'm travelling" is enough. A long reason invites a discussion of the reason.
3. **What you can do**, if there's something: "I could do Sunday morning."

One "sorry" is fine. A row of them doesn't make it easier for the other person. In a set of studies on social rejection, such as telling somebody that they can't join you, people judged a rejection with an apology as more hurtful than one without. They also felt pushed to say "it's okay" when it wasn't ([Freedman and others 2017](https://doi.org/10.3389/fpsyg.2017.01375), abstract). Those were social scenes, not work requests, so take it as a hint.

How to refuse a boss, a peer, or a report, and what to offer each of them, is in [Scope and saying no](../../soft_skills/scope_prioritization_and_saying_no/scope_prioritization_and_saying_no.md).

### Apologise and say what happens next

| Part | Example |
|------|---------|
| What happened | "I gave you the wrong gate number." |
| Your part in it | "I read it off last week's ticket." |
| What happens now | "It's gate 14. I've called the driver." |

Two studies compared apologies with one part and with several. Those with more parts worked better, and some parts counted more than others ([Lewicki and others 2016](https://doi.org/10.1111/ncmr.12073), abstract). The three parts here are our short version, not the list in the study.

If it's not your fault, don't claim that it is. "Sorry about the wait. The card machine's down, and we're taking cash" is kind and correct. Serious mistakes with customers are covered in [Incident communication](../../soft_skills/incident_communication_and_postmortems/incident_communication_and_postmortems.md).

### Tone in chat

- **Don't send "Hi" and wait.** The site [nohello.net](https://nohello.net/en/) asks for exactly that: "please don't say just hello in chat". Put the greeting and the question in one message.
- **Short is fine, bare can look annoyed.** "Fine." may read as anger. "Fine with me, go ahead" doesn't.
- **Give the reason when you say no.** On a call your voice shows that you're sorry. In chat, half a line does it: "Not today, I'm on the night shift."
- **"??" and capitals look like shouting.** Write what you need: "I can't find the address. Is it in the invite?"
- **When a message looks rude, take the kind reading first.** Then ask about the facts, not the mood.
- **Sent something sharp?** Repair it in one line: "That came out sharper than I meant. The form's fine."
- **Two rounds of misunderstanding? Call.** "Can I call you for two minutes? It's quicker than typing."

### UK and US differences that change the action

| Phrase | Two readings | Say this to both |
|--------|--------------|------------------|
| table a topic | UK: discuss it. US: leave it for later | "Let's discuss it now" or "Let's leave it until May" |
| on the table | Offered and open. US also: set aside | "Your offer still stands, right?" |
| quite good | UK often: good, but not very. US often: very good | "It's good. I'd change one thing." |
| move it up | US: earlier. Elsewhere: maybe unclear | "Can we make it Tuesday, a day earlier?" |
| half eight | UK: 8:30. In some countries the same words mean 7:30 | "Eight thirty" |
| momentarily | US: very soon. Otherwise: for a short time | "In a minute" or "for a minute" |
| fortnight | UK, India, and others: two weeks. US: rarely used | "Two weeks" |

The labels come from Longman and Wiktionary. A label is about most speakers in most places. It doesn't tell you what Harriet means. Ask Harriet. Dates such as 03/04 are on the page [Office English in India](../office_english_in_india/office_english_in_india.md).

### Phrases: asking

The capitals show the stress. Single words follow Longman. For whole phrases it's our reading.

**would you mind (doing something)** (would you MIND)
- Means: please do this, and I know it's a favour
- Say it: "Would you mind closing the window? I can't hear her."
- Partners: would you mind waiting, would you mind if I sat here
- Travels: everywhere. The answer "no" means yes: "No, not at all." To be safe, answer "Sure, go ahead"

**could you possibly** (could you POS-si-bly)
- Means: please do this if you can. Softer than "could you"
- Say it: "Could you possibly hold the lift for a second?"
- Partners: could you possibly check, could I possibly borrow
- Travels: everywhere. For a small routine thing, "could you" is enough. Too much weight on POSsibly can sound impatient

**I was wondering if** (I was WON-dering if)
- Means: a very soft start to a request or an invitation
- Say it: "I was wondering if you could swap shifts with me on Sunday."
- Partners: I was wondering if you could, I was wondering if you'd like to
- Travels: everywhere. "Was" doesn't make it past. You're asking now. Say the request in the same breath, or it stays a thought

### Phrases: refusing and disagreeing

**I'm afraid I can't** (I'm a-FRAID I CAN'T)
- Means: no, and I'm sorry about it
- Say it: "I'm afraid I can't make it on Monday. My son's got a dentist appointment."
- Partners: I'm afraid not, I'm afraid we're full, I'm afraid that's all we have
- Travels: everywhere. It has nothing to do with fear. Make the T in "can't" easy to hear, or add "I won't be there"

**I'd love to, but** (I'd LOVE to, but)
- Means: no to an invitation, in a warm way
- Say it: "I'd love to, but I've got family over this weekend."
- Partners: I'd love to join, but; I'd have loved to
- Travels: everywhere. If you never want to go, leave it out, because they'll ask again next week

**that won't work for me** (that won't WORK for me)
- Means: I can't accept this time or plan
- Say it: "Seven in the morning won't work for me. I could do nine."
- Partners: Tuesday won't work for me, would nine work for you
- Travels: everywhere. It's firm. Put another time after it and it sounds helpful

**(a lot) on my plate** (on my PLATE)
- Means: a lot of work or worries to deal with
- Say it: "I've got too much on my plate this week. Can it wait until Monday?"
- Partners: a lot on my plate, enough on her plate
- Travels: everywhere. Longman calls it informal. With somebody new to English, say "I have too much work this week"

**bandwidth (time)** (BAND-width)
- Means: time and energy for more work
- Say it: "I don't have the bandwidth for a second project this month."
- Partners: have the bandwidth for, not enough bandwidth
- Travels: everywhere in offices. Outside them, say "I don't have time this week". What the word hides is on the page [Leadership and org vocabulary](../../soft_skills/leadership_and_org_vocabulary/leadership_and_org_vocabulary.md)

**with all due respect** (with ALL due re-SPECT)
- Means: I'm about to disagree with you
- Say it: "With all due respect, Mr Rao, the bridge was closed that day."
- Partners: with respect, with the greatest respect
- Travels: careful. Longman calls it spoken and formal, said to be polite. It can also sound like the start of an attack. Among colleagues, "I see it differently" is calmer

### Phrases: apologising and answering an apology

**sorry about that** (SOR-ry about that)
- Means: a light apology for a small thing
- Say it: "Sorry about that, I had to get the door. You were saying?"
- Partners: sorry about the noise, sorry about the wait
- Travels: everywhere. It's too light for lost money or a lost night. There, say what you did and what you're doing about it

**my mistake** (MY mi-STAKE)
- Means: I was the one who got it wrong
- Say it: "My mistake, it's platform six, not five."
- Partners: that was my mistake, that's my mistake
- Travels: everywhere. Follow it with the right fact

**drop the ball** (drop the BALL)
- Means: fail at something that was your job
- Say it: "I dropped the ball on the hotel booking. I'm calling them now."
- Partners: drop the ball on something, who dropped the ball
- Travels: careful. About yourself it's honest. "You dropped the ball" is blame, so say "The hotel isn't booked yet. Can you call them today?"

**thanks for your patience** (thanks for your PA-tience)
- Means: thank you for waiting
- Say it: "Your table's ready. Thanks for your patience."
- Partners: thank you for your patience, thanks for waiting
- Travels: careful. Good when the wait is over. In the middle of a long delay with no date, it may sound as if you've decided for them that they aren't angry

**no worries** (no WOR-ries)
- Means: it's fine, or yes, no problem
- Say it: "No worries, I got here two minutes ago myself."
- Partners: no worries at all, no worries if not
- Travels: everywhere. Longman labels it British and spoken, and Wiktionary adds Australia, Canada, and others. It's relaxed. To a serious apology, say "Thank you for telling me"

### Phrases: praising and thanking

**nice work on (something)** (nice WORK on)
- Means: you did this well
- Say it: "Nice work on the labels, Tariq. I found the fuse in ten seconds."
- Partners: nice work on the talk, that was quick work
- Travels: everywhere. Mostly said to people at your level or below. To a director, say what helped: "Your question about cost saved us a week"

**I appreciate (something)** (I ap-PRE-ci-ate)
- Means: I'm grateful for it, and I know what it took
- Say it: "I appreciate you staying late for this. Go home, I'll lock up."
- Partners: I appreciate your help, I'd appreciate it if you could, much appreciated
- Travels: everywhere. Longman lists "I appreciate having your advice" and not "I am appreciating". "I'd appreciate it if you didn't" is a polite warning

**quite good (UK)** (QUITE good)
- Means: in British use often "good, but not very good". In American use, very good
- Say it: "The first half was quite good. The second half needs work."
- Partners: quite good, quite like, quite a good idea
- Travels: careful. A person praised with "quite good" may go home sad in Leeds and happy in Dallas. In Britain, weight on GOOD sounds warmer. When you mean praise, say "really good" and why

### Phrases: keeping people informed

**keep me posted** (keep me POST-ed)
- Means: tell me whenever there's news
- Say it: "I hope your dad's better soon. Keep me posted."
- Partners: keep you posted, keep me posted on the visa
- Travels: everywhere. If you need news at a fixed time, say so: "Text me as soon as you've seen the doctor"

**loop (somebody) in** (LOOP her IN)
- Means: add a person to a talk or a thread that has already started
- Say it: "Let me loop Priya in. She booked the hall."
- Partners: loop in the lawyer, keep me in the loop, out of the loop
- Travels: everywhere. Say why you add the person, or the others may wonder who's checking on them

**touch base (with somebody)** (touch BASE)
- Means: talk for a short time to find out how things are
- Say it: "Let's touch base on Thursday, once you've seen the flat."
- Partners: touch base with the agent, just touching base
- Travels: everywhere. Wiktionary labels it North American, Longman gives no region. It doesn't say what the talk is for, so add it

**circle back (to something)** (circle BACK)
- Means: come back to a topic later
- Say it: "We're short of time. Let's circle back to the parking question on Friday."
- Partners: circle back to this, I'll circle back with you
- Travels: careful. Wiktionary calls it corporate jargon. With no day, it can be heard as a polite no

**take it offline** (take it off-LINE)
- Means: discuss it later, without the whole group
- Say it: "Can we take it offline, Marco? I'll call you at two."
- Partners: take this offline, let's take that offline
- Travels: careful. Longman has "offline" only for computers. If the topic is a server, somebody may switch it off. Say "Can the two of us talk after this call?"

**on the same page** (on the SAME PAGE)
- Means: we understand the plan in the same way
- Say it: "Before we pay the deposit, are we on the same page about the date?"
- Partners: get on the same page, all on the same page
- Travels: everywhere. "Yes" to this question proves little. Ask each person to say the date

**heads-up** (heads-UP)
- Means: a warning in advance, so that nobody is surprised
- Say it: "Just a heads-up: the lift won't be working tomorrow, so allow five more minutes."
- Partners: give me a heads-up, thanks for the heads-up
- Travels: everywhere. Wiktionary labels it chiefly American. As a shout, "Heads up!" warns that something is falling

**just checking in** (just CHECK-ing in)
- Means: I'm asking how you are, or how something is going
- Say it: "Just checking in. How's the knee?"
- Partners: check in with somebody, a quick check-in
- Travels: careful. Kind when you want nothing. When you're waiting for something, it hides the request. Then say "I need the keys by six"

**per my last email** (per my LAST E-mail)
- Means: I already wrote this
- Say it: "Per my last email, the gate closes at nine." You'll see it in writing. Try not to send it
- Partners: as per my last email, as mentioned
- Travels: careful. It may read as "you didn't read what I sent". Say the fact again: "The gate closes at nine"

### Phrases: planning time

**table (a topic)** (TA-ble)
- Means: in British use, put it up for discussion. In American use, leave it for later
- Say it: "The residents want to table the parking rules tonight, so bring the old ones." In London, that means they'll discuss them
- Partners: table a proposal, table a motion
- Travels: careful. The two meanings are opposite. Never use it on a mixed call. Say "discuss it now" or "leave it for later"

**move the meeting up** (move it UP)
- Means: make it earlier
- Say it: "Can we move the meeting up to ten? My train's at one."
- Partners: move it up an hour, moved up to Tuesday
- Travels: US. That's Wiktionary's label. British speakers say "bring it forward", many Indian speakers "prepone". For all of them: "Can we start at ten, not eleven?"

**move the meeting back** (move it BACK)
- Means: make it later
- Say it: "Could we move the meeting back an hour, to four? I'm still at the clinic."
- Partners: move it back a week, put back to next Thursday
- Travels: careful. It means later, but "back" makes some listeners think of an earlier time. Longman has "put back" for the same thing. Add the new hour

**play it by ear** (PLAY it by EAR)
- Means: decide as you go, without a fixed plan
- Say it: "I don't know how long the visa office takes, so let's play it by ear."
- Partners: we'll play it by ear, just play it by ear
- Travels: everywhere. It comes from music. With somebody who needs to book a train, give a time instead

**half eight** (half EIGHT)
- Means: 8:30
- Say it: "The bus leaves at half eight, so be downstairs by quarter past."
- Partners: half six, half ten
- Travels: UK. Longman calls it spoken British English. In some countries the matching words mean half an hour before eight. Say "eight thirty"

### Phrases: estimating and doing the work

**ballpark figure** (BALL-park figure)
- Means: a rough number
- Say it: "I don't need a quote yet, just a ballpark figure for the wedding hall."
- Partners: give me a ballpark, in the same ballpark
- Travels: everywhere. It comes from baseball, and Wiktionary labels it chiefly American. "A rough number" works with anybody. Say how rough: "between 40 and 60 thousand"

**rule of thumb** (rule of THUMB)
- Means: a simple guide from experience, usually right but not exact
- Say it: "My rule of thumb is one cup of rice for two people."
- Partners: a good rule of thumb, as a rule of thumb
- Travels: everywhere

**low-hanging fruit** (low-hanging FRUIT)
- Means: the easy wins that you can get first
- Say it: "Let's start with the low-hanging fruit: old photos, then duplicate files."
- Partners: pick the low-hanging fruit, go after the low-hanging fruit
- Travels: careful. It may puzzle a person who learned English at school. It can also hurt somebody whose hard work you call easy. Say "the quick ones first"

**cut corners** (cut COR-ners)
- Means: do a job badly to save time or money
- Say it: "The builder cut corners on the wiring, and now the lights flicker."
- Partners: cut corners on safety, we can't cut corners here
- Travels: everywhere. It's an accusation, so ask first: "Which checks did we leave out?"

### Phrases that say nothing, and what to say

| You hear | Say this |
|----------|----------|
| at the end of the day | nothing, or "what matters is..." |
| going forward | "from Monday", "from now on" |
| per my last email | the fact, once more |
| let's circle back | "let's decide on Friday" |
| I just wanted to reach out | the reason you're writing |
| sorry for the inconvenience | what went wrong, and what you've done |

You don't need to hunt for them in other people's talk. Everybody uses some. In your own, cut the ones that stand where a date, a name, or an action should be.

**at the end of the day** (at the END of the DAY)
- Means: after everything has been considered, this is what counts
- Say it: "At the end of the day, it's her house and her choice."
- Partners: at the end of the day, it's
- Travels: careful. Longman calls it spoken. "By the end of the day" is a deadline, so don't mix them. Often you can cut it: "It's her house and her choice"

**going forward** (going FOR-ward)
- Means: from now on, in the future
- Say it: "Going forward, the side door stays locked after eight."
- Partners: going forward we'll, moving forward
- Travels: careful. The British government tells its writers to use "from now on" or "in the future". A date is better still: "From Monday, the side door stays locked after eight"

### Say it now

Record only your own voice, and keep names of clients and products out of it. With no recorder, say each drill aloud and check the points from memory.

**Drill 1: one request, three strengths (2 minutes)**
- Prompt: you need the key to the store room by six. Ask a teammate in a hurry, a colleague from another team, and a neighbour who isn't on duty.
- Time: 10 seconds for each. Then do all three again without a stop.
- Self-check: do all three have "key" and "six"? Did you use only one softener in each? If you said "just" or "maybe", say that one again.

**Drill 2: no, once (2 minutes)**
- Prompt: refuse three things: a lift to the airport at 4 a.m., a place on the office cricket team, a loan of your laptop.
- Time: 15 seconds for each.
- Self-check: did the no come in the first sentence? Count the sorries. More than one each is too many. Did you stop after the reason?

**Drill 3: an apology, spoken and written (3 minutes)**
- Prompt: you gave a friend's parents the wrong time for lunch. They came at noon, and the restaurant opens at one. Say it to your friend on the phone in 20 seconds. Then write the same facts as a chat message.
- Time: one minute for the call, two minutes for the message.
- Self-check: what happened, your part, what happens now. Are all three there, in both versions? Does "sorry" come once?
- Model answer, spoken: "Omar, I told your parents noon, and the place opens at one. That's my mistake, I'm sorry. There's a café next door, and I'll be with them in ten minutes."
- Model message:

> Hi Omar, I gave your parents the wrong time: the restaurant opens at one, not noon. My mistake, sorry. I'm meeting them at the café next door in ten minutes, and the table's booked for one.

---

## 7. Real-World Examples

**"Table" in the Second World War.** In volume III of *The Second World War* (1950), Churchill tells how the British staff wanted to "table" a paper because it was urgent. The American staff took that as putting it off, and the two sides argued before they saw that they agreed. The passage is quoted in [Wikipedia's article on the word](https://en.wikipedia.org/wiki/Table_%28parliamentary_procedure%29). We didn't open the book itself.

**"Going forward" in the British government.** The [GOV.UK style guide](https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style) lists "going/moving forward" among the words to avoid, and tells writers to use "from now on" or "in the future", since "it's unlikely we are giving travel directions". On metaphors in general it says that they "do not say what you actually mean and lead to slower comprehension". In the same list, "utilise" becomes "use".

**An apology with a next step.** In 2017 a mistyped command at Amazon took too many servers out of its S3 storage service. The [public statement](https://aws.amazon.com/message/41926/) says what went wrong: the tool "allowed too much capacity to be removed too quickly". It says what's different now: "We have modified this tool to remove capacity more slowly". And it says sorry once, near the end: "we want to apologize for the impact this event caused for our customers". Nowhere does it say "inconvenience".

**Hello, and then nothing.** The page [nohello.net](https://nohello.net/en/) shows Keith, who writes "hi", waits, and gets his answer five minutes later. Dawn writes the greeting and the question together and gets hers in the same minute. The page also says that people who send a bare hello are trying to be polite. That's true, and it's why the habit is hard to see.

**Thanks in place of sorry.** A set of studies on service failures compared "thank you" with "sorry" as the first message to a customer. "Thank you" often left the customer more satisfied ([You and others 2019](https://doi.org/10.1177/0022242919889894), abstract). These were customers and small failures. With a colleague whose evening you spoiled, own the mistake first.

---

## 8. Which Form to Choose

| You want to | Say | Not |
|-------------|-----|-----|
| Ask for normal work | "Could you send it by four?" | "Send it" |
| Ask for a favour | "Would you mind waiting?" | "You have to wait" |
| Remind | "I still need the key by six" | "Just checking in" |
| Refuse | "I'm afraid I can't on Saturday" | "I'll try" |
| Refuse a time | "Seven won't work. Nine would" | "It's a bit difficult" |
| Say sorry for something small | "Sorry about that" | A long story |
| Say sorry for something big | The mistake, and the next step | "Sorry for the inconvenience" |
| Praise | "Nice work on the labels" | "Great job, team" |
| Move a meeting | "A day earlier, on Tuesday" | "Move it up" |
| Give a rough number | "Between 40 and 60 thousand" | "Not too much" |

**When two softeners compete, keep the one that fits the size.** "Could you" for something that takes minutes. "Would you mind" for something that takes an evening. "I was wondering if" when a no would be completely fine.

**When you can't choose between short and polite, add a reason.** "Could you call me before three? I'm on a flight after that" is polite because it explains, with no extra softener.

---

## 9. When It Travels / When It Does Not

**An idiom is safe when**
- the listener has used it in front of you
- you've worked together long enough that they'd ask
- nothing goes wrong if they miss it: "we'll play it by ear" about lunch
- the plain meaning is in the next sentence: "a ballpark figure, so roughly how much"

**Say the plain sentence when**
- the listener learned English as a second language and you don't know which idioms they know
- the line is bad, or several people listen
- the phrase carries a date, an amount, or a decision
- the text goes to a stranger, a machine translation, or a contract

We found no study that says how often listeners miss an office idiom, so this is advice. The people who miss one don't always tell you. A nod after "low-hanging fruit" isn't proof.

**The same rule holds for you.** When somebody uses an idiom that you don't know, ask about the action: "Sorry, what do you need from me?" You don't have to say that you've never heard the phrase.

**What doesn't change with the country**
- the action, the thing, and the time
- the reason in half a sentence
- your own warmth. You don't need British softness to be polite, and you don't need American cheer to praise somebody

**In your own team in India,** "Send me the file, na" between friends is normal and warm. Leave it as it is. Change the form when the listener changes, or when the message leaves the team.

---

## 10. Common Pitfalls

Each scene is an example.

**A request with no request in it**

> **Farida:** Hi Joe, just wanted to check if maybe you'd had a chance to think about the projector.
>
> **Joe:** Not yet, but I will!

- What Joe understood: she's curious, and there's time.
- What it cost: she had a room full of parents at five and no projector. He'd have carried it over at three.
- Better: "Joe, could you bring the projector to the hall by four?"

**A no that turned into a yes**

> **Hassan:** Can you help me move house on Sunday?
>
> **Ritu:** Oh, sorry, sorry, Sunday is a little bit, you know, let me see, I'll try, sorry.
>
> **Hassan:** Great, see you at eight!

- What Hassan understood: she'll come, and she's sorry about something else.
- What it cost: he hired one fewer helper. On Sunday he called her three times.
- Better: "I'm afraid I can't on Sunday. I can lend you my trolley, though."

**"Would you mind", answered the wrong way**

> **Conductor:** Would you mind moving your bag?
>
> **Anil:** Yes.

- What the conductor understood: for a second, that he does mind.
- What it cost: a strange look, until he moved the bag.
- Better: "Sure" or "No, not at all." The question is "Is it a problem for you?", so "yes" means that it is.

**"Take it offline", said about a server**

> **Lars:** The search server's getting too many questions in this meeting. Let's take it offline.
>
> **Pooja:** Okay, doing it now.

- What Pooja understood: switch off the search server.
- What it cost: eleven minutes without search.
- Better: "Let's talk about the search server after this call. Leave it running."

**An apology that explains and doesn't repair**

> **Kiran:** Sorry for the inconvenience caused. There was some miscommunication from our side.
>
> **Mrs Novak:** So do I have a room tonight or not?

- What she understood: something went wrong, and nobody is fixing it.
- What it cost: she booked another hotel while he was still talking.
- Better: "We gave your room away by mistake. I've got you a bigger one, and it's ready now."

**Praise with a British "quite"**

> **Harriet:** Your drawings are quite good.
>
> **Ben:** Thank you so much! So we can print them?

- What Ben understood: she loves them.
- What it cost: 200 copies of drawings that she wanted to change.
- Better: "I like the first two. Could you make the text on the third one bigger before we print?"

**A sharp phrase that was meant to be polite**

> **Dev:** With all due respect, ma'am, per my last email, the hall was never confirmed.
>
> **Mrs Iyer:** Are you saying that I don't read my emails?

- What she understood: an attack, twice.
- What it cost: ten minutes about respect, and none about the hall.
- Better: "Ma'am, the hall isn't confirmed yet. They need the deposit today. Shall I pay it?"

---

## 11. Sources & Further Listening

**Opened for this page, with limits**

- **Requests in Indian, British, American, and German use.** Kranich, S., Bruns, H. and Hampel, E. (2021). [Requests across Varieties and Cultures](https://angl.winter-verlag.de/data/article/10015/pdf/92101009.pdf). Anglistik 32(1), 91-114. Method, results, and conclusion read. 232 people, 1,828 written answers to imagined scenes. The percentages here are for all scenes together.
- **Requests with few softeners.** Hendriks, B. (2010). [An experimental study of native speaker perceptions](https://doi.org/10.1515/iprg.2010.011). Intercultural Pragmatics 7(2). Abstract only. Dutch learners, not Indian speakers.
- **Tone in email.** Kruger, J. and others (2005). [Egocentrism over e-mail](https://doi.org/10.1037/0022-3514.89.6.925). Journal of Personality and Social Psychology 89(6). Abstract only. It's about email. We apply it to chat.
- **Apology in a rejection.** Freedman, G. and others (2017). [When Saying Sorry May Not Help](https://doi.org/10.3389/fpsyg.2017.01375). Frontiers in Psychology 8. Abstract only. Social scenes.
- **Parts of an apology.** Lewicki, R. J., Polin, B. and Lount, R. B. (2016). [An Exploration of the Structure of Effective Apologies](https://doi.org/10.1111/ncmr.12073). Negotiation and Conflict Management Research 9(2). Abstract only.
- **Thank you or sorry.** You, Y. and others (2019). [When and Why Saying "Thank You" Is Better Than Saying "Sorry"](https://doi.org/10.1177/0022242919889894). Journal of Marketing 84(2). Abstract only. Customers of services.
- **Polite verb forms in Hindi.** Wikipedia, [Hindustani grammar](https://en.wikipedia.org/wiki/Hindustani_grammar).
- **Published usage.** The [GOV.UK style guide](https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style), Amazon's [statement on the S3 failure](https://aws.amazon.com/message/41926/), [nohello.net](https://nohello.net/en/), and Wikipedia on [table](https://en.wikipedia.org/wiki/Table_%28parliamentary_procedure%29).
- **Meanings and labels.** [Longman](https://www.ldoceonline.com/), for example [table](https://www.ldoceonline.com/dictionary/table), [quite](https://www.ldoceonline.com/dictionary/quite), [would/do you mind](https://www.ldoceonline.com/dictionary/would-do-you-mind), and [bring forward](https://www.ldoceonline.com/dictionary/bring-forward). [Wiktionary](https://en.wiktionary.org/) for "move up", "circle back", "loop in", "low-hanging fruit", and the regions of "touch base", "ballpark figure", and "heads-up". Volunteers edit it. It also has [offline](https://en.wiktionary.org/wiki/offline) for "outside this meeting", and "check in" for asking how somebody is. We found "per my last email" in none of the dictionaries that we could open, so that entry is our reading.

The four strengths, the order for a refusal, and the three parts of an apology are our choices.

**Listening.** This app is silent. Take a recorded talk or interview with a transcript, and note each request in it. Write down the first three words of each one. Then count: how many start with a bare verb, and how many use two softeners?

---

## 12. Interview Questions with Answers

### Invoices for an audit

**Q: The audit team needs the August invoices today. Leela has them, and it's part of her job. You're asking for the first time. What do you say?**
**Short:** "Could you send me the August invoices by four, Leela? The audit starts at five."

Say "Could you send me the August invoices by four, Leela? The audit starts at five." It's neutral: a question, a time, and a reason. "Send me the invoices" can sound like an order to someone outside your team. Tip: the reason does more for politeness than a second softener.

**Q: It's Leela's day off, and only she can open the folder with the August invoices. The audit can wait until tomorrow if it must. How do you ask?**
**Short:** "Would you mind sending the August invoices from home, Leela? If it's a bother, the audit can wait a day."

Say "Would you mind sending the August invoices from home, Leela? If it's a bother, the audit can wait a day." It's a favour, so she gets a softer question and a real way out. Don't hide the request behind "just checking if you're around". Tip: offer the way out only when you mean it.

**Q: Leela promised the August invoices for this morning. It's eleven, and the audit is waiting. How do you remind her without hiding that they're late?**
**Short:** "Leela, I still need the August invoices from this morning. The audit's waiting, so can I have them by noon?"

Say "Leela, I still need the August invoices from this morning. The audit's waiting, so can I have them by noon?" "Still" and "this morning" say that it's late, with no blame. "Just checking in" would leave her to guess what you want. Tip: if she can't make noon, ask what's missing. Half of the invoices may be enough to start.

**Q: You asked Leela for the August invoices for the audit, and then you found them yourself. She's probably still searching. What do you tell her?**
**Short:** "I've found the August invoices, Leela, so you can stop looking. Thanks for helping with the audit."

Say "I've found the August invoices, Leela, so you can stop looking. Thanks for helping with the audit." The useful part is "you can stop", so it comes right after the news. "Never mind" is shorter but can sound as if you're annoyed. Tip: send it the minute you know, since each minute costs her one too.

### A talk at a college

**Q: A friend asks you to give the campus talk on Saturday. You can't, and you have nothing to offer in its place. How do you refuse?**
**Short:** "I'm afraid I can't do the campus talk this Saturday. Thanks for thinking of me."

Say "I'm afraid I can't do the campus talk this Saturday. Thanks for thinking of me." The no comes once and is easy to hear. A chain of sorries makes your friend comfort you. Tip: if they ask why, one short reason is enough: "I'm away."

**Q: A friend asks you to give the campus talk on Saturday. You're busy that day but free a week later, and you'd like to do it. What do you say?**
**Short:** "This Saturday won't work for me, but I could give the campus talk a week later."

Say "This Saturday won't work for me, but I could give the campus talk a week later." It refuses the date and keeps the talk. If you say only "I can't", they'll ask somebody else. Tip: offer one date that you've already checked.

**Q: You'd like to give the campus talk on Saturday, but you have to leave after an hour. How do you say yes?**
**Short:** "Yes, I'd like to give the campus talk on Saturday. I have to leave by eleven, so could I go first?"

Say "Yes, I'd like to give the campus talk on Saturday. I have to leave by eleven, so could I go first?" The yes is clear, and the limit comes with a solution. If you mention the limit on the day itself, it looks like an excuse. Tip: give the hour when you leave, not "I'm a bit short of time".

**Q: You promised to give the campus talk on Saturday, and now you have to cancel. Neha can stand in for you. What do you tell your friend?**
**Short:** "I have to cancel my campus talk on Saturday, and I'm sorry. Neha knows the subject and can give it."

Say "I have to cancel my campus talk on Saturday, and I'm sorry. Neha knows the subject and can give it." You broke a promise, so one sorry belongs here. Then comes the repair. Tip: ask Neha before you call, or you hand your friend two problems.

### A room for a training session

**Q: You forgot to book the training room, and twenty people are in the corridor. You've found another one upstairs. What do you say to them?**
**Short:** "I forgot to book the training room, and I'm sorry. We've got another one upstairs, so please follow me."

Say "I forgot to book the training room, and I'm sorry. We've got another one upstairs, so please follow me." What happened, whose fault it is, and what happens now, in two sentences. "There was some confusion with the booking" makes people wonder who's hiding what. Tip: start walking. The next step is the best part of the apology.

**Q: A pipe burst, and the building team closed the training room that you had booked. Twenty people are waiting. What do you say?**
**Short:** "The training room's closed because of a burst pipe. Sorry about that. We'll start upstairs in ten minutes."

Say "The training room's closed because of a burst pipe. Sorry about that. We'll start upstairs in ten minutes." "Sorry about that" is light, which fits, since you did nothing wrong. "It's my mistake" would be false, and people may remember it. Tip: give the new time, so that they can get a coffee.

**Q: A colleague apologises because he took the training room by mistake. You hadn't needed it. How do you answer?**
**Short:** "No worries, I didn't need the training room in the end."

Say "No worries, I didn't need the training room in the end." It's quick, and the reason shows that you mean it. A long "it's really okay, please don't worry" makes the thing bigger. Tip: with somebody very formal, "That's all right" does the same.

**Q: A colleague apologises because he took the training room by mistake. It cost your group an hour, and it's the second time. How do you answer?**
**Short:** "Thanks for telling me. We lost an hour, so please check the training room calendar first next time."

Say "Thanks for telling me. We lost an hour, so please check the training room calendar first next time." You accept the apology and still name the cost. "No worries" would tell him that it's fine, and it isn't. Tip: one sentence about the cost, one about next time, and then change the subject.

### A hiring plan on a call with London and Boston

**Q: People in London and Boston are on the call. You want the group to talk about the hiring plan today. What do you say?**
**Short:** "I'd like us to discuss the hiring plan now, for ten minutes."

Say "I'd like us to discuss the hiring plan now, for ten minutes." "Let's table the hiring plan" would say this in London and the opposite in Boston. "Discuss" and "now" have one meaning in both. Tip: name the length too, so that nobody worries about the rest of the list.

**Q: People in London and Boston are on the call. You want to leave the hiring plan until the June meeting. What do you say?**
**Short:** "Let's leave the hiring plan for today and come back to it in the June meeting."

Say "Let's leave the hiring plan for today and come back to it in the June meeting." The month shows that it's a delay and not a no. "Let's table it" would sound right in Boston only. Tip: say who puts it on the list for June.

**Q: On a call with London and Boston, Ben says "Let's table the hiring plan". You don't know which meaning he has in mind. What do you ask?**
**Short:** "Ben, do you mean talk about the hiring plan now, or leave it for later?"

Say "Ben, do you mean talk about the hiring plan now, or leave it for later?" You offer both meanings, so he can answer in one word. Don't guess from his accent. People move, and offices mix. Tip: others may have the same doubt, so ask aloud and not in a private chat.

**Q: The budget is gone, so the hiring plan is dead. People in London and Boston keep it on the list each week. What do you say?**
**Short:** "Let's take the hiring plan off the list for good. There's no budget for it this year."

Say "Let's take the hiring plan off the list for good. There's no budget for it this year." "For good" means permanently, and the reason closes the question. "Let's circle back" would keep it alive for another month. Tip: with listeners who may not know "for good", say "We're not going to do it."

### A guide for new colleagues

**Q: Priya's onboarding guide helped you on your first day. What do you say to her?**
**Short:** "Your onboarding guide saved me a whole morning, Priya. The list of passwords to ask for was the best part."

Say "Your onboarding guide saved me a whole morning, Priya. The list of passwords to ask for was the best part." It names the thing and what it did for you. "Great job!" is kind, but she can't tell what to keep. Tip: say it on the day, while you remember the detail.

**Q: Priya's onboarding guide worked well. Her manager asks you how the first week went. How do you make sure that Priya gets the credit?**
**Short:** "Really well, and that's thanks to Priya. With her onboarding guide, both new people set up their laptops on their own."

Say "Really well, and that's thanks to Priya. With her onboarding guide, both new people set up their laptops on their own." Her name comes with a fact that a manager can repeat. "The team did a great job" would lose her. Tip: tell Priya that you said it.

**Q: Priya asks what you think of her onboarding guide. It's good, but the part about the office Wi-Fi is out of date. What do you say?**
**Short:** "The onboarding guide is easy to follow, Priya. The Wi-Fi part's out of date, so that needs a new page."

Say "The onboarding guide is easy to follow, Priya. The Wi-Fi part's out of date, so that needs a new page." The praise is true and the fix is exact. A "but" between them makes people forget the first half. Tip: avoid "quite good", which can be weak praise in British use.

**Q: Your director praises you for the onboarding guide in front of everybody. Priya wrote most of it. What do you say?**
**Short:** "Thank you, but Priya wrote most of the onboarding guide. I only did the pictures."

Say "Thank you, but Priya wrote most of the onboarding guide. I only did the pictures." You accept the thanks and correct the name in the same breath. If you wait until later, only the director hears it. Tip: keep it light, since a long correction embarrasses her too.

### A travel form in chat

**Q: You've never written to Sofia before. You need to know which cost code goes on the travel form. What's your first chat message?**
**Short:** "Hi Sofia, which cost code do I put on the travel form for a trip to Berlin?"

Write "Hi Sofia, which cost code do I put on the travel form for a trip to Berlin?" The greeting and the question arrive together, so she can answer when she sees it. A bare "Hi" makes her wait while you type. Tip: put in the detail that she'd ask for next, here the city.

**Q: You wrote to Sofia, "I need the travel form, not an explanation." It looks angry, and you weren't. How do you repair it?**
**Short:** "That came out sharper than I meant, Sofia, sorry. Your explanation helped. I'm only missing the travel form."

Write "That came out sharper than I meant, Sofia, sorry. Your explanation helped. I'm only missing the travel form." You name the tone, fix it, and repeat the need. Don't delete the message in silence, since she's probably read it. Tip: do it within minutes. After a day it becomes a big talk.

**Q: You asked Sofia in chat if the new travel form is okay, and she wrote only "Fine." You can't tell if she's unhappy with it. What do you write?**
**Short:** "Thanks, Sofia. Is there anything you'd change on the travel form before I send it out?"

Write "Thanks, Sofia. Is there anything you'd change on the travel form before I send it out?" It asks about the form and not about her mood, so she can answer with a fact. "Are you upset?" puts her on the spot because of one word. Tip: if the next answer is just as short, take it as a yes and go on.

**Q: Sofia has sent you the travel form. You're busy and want to answer in one line without sounding cold. What do you write?**
**Short:** "Got the travel form, Sofia, thanks. That's all I need."

Write "Got the travel form, Sofia, thanks. That's all I need." She learns that it arrived and that her part is over. "K" or "Noted." says the first thing and leaves a chill. Tip: "thanks" and a name cost two words, and they do the work of a friendly voice.

### Painting a flat

**Q: You want to have your flat painted, but you don't know if you can afford it. What do you ask the painter first?**
**Short:** "Could you give me a ballpark figure for painting the whole flat? I just want to see if I can afford it."

Say "Could you give me a ballpark figure for painting the whole flat? I just want to see if I can afford it." He knows that a rough number is enough and that he won't be held to it. If he doesn't know "ballpark", say "roughly how much". Tip: here "just" is correct, because the question really is small.

**Q: The painter gave you a rough number for the flat, and you like it. Before you say yes, you want a price that can't change. What do you ask?**
**Short:** "Could you write down a fixed price for painting the flat, with the paint included?"

Say "Could you write down a fixed price for painting the flat, with the paint included?" "Fixed" and "write down" turn a rough number into an offer. "So it's final, no?" gets you a nod and no paper. Tip: ask what isn't included. That's where the price grows.

**Q: The painter's price for the flat is too high for you. You'd still like him to do part of the work. What do you say?**
**Short:** "That's more than I can spend on painting the flat. What would the two bedrooms cost?"

Say "That's more than I can spend on painting the flat. What would the two bedrooms cost?" It's a no to the price and a yes to him. You don't have to call his price unfair. Tip: stop after the question. The next words should be his.

**Q: The painter's price for the flat is fine, but you don't want him to save money on the walls behind the cupboards. How do you say that politely?**
**Short:** "The price is fine. When you paint the flat, could you do the walls behind the cupboards too?"

Say "The price is fine. When you paint the flat, could you do the walls behind the cupboards too?" You name the exact walls, so he knows what you'll look at. "Don't cut corners" says that you expect him to do bad work. Tip: say it before he starts, not when the cupboards are back in place.

### Meanings, differences, and tone

**Q: Somebody asks "Would you mind if I opened the window?", and you're happy with that. Why is "Yes" on its own confusing?**
**Short:** "Would you mind" asks if it's a problem, so "yes" means that it is. Say "Not at all" or "Go ahead".

"Would you mind" asks if it's a problem, so "yes" means that it is. Say "Not at all" or "Go ahead". Many people answer "sure", and the tone makes it clear. A flat "yes" leaves the other person with a hand on the window. Tip: "Go ahead" is right for any question that asks for permission.

**Q: A British manager says that your draft is "quite good". Should you be pleased?**
**Short:** Perhaps only a little. In British use "quite" often means "fairly", while in American use it means "very".

Perhaps only a little. In British use "quite" often means "fairly", while in American use it means "very". Both senses are in Longman, so the country is a hint and not a proof. Ask for the fact: "What would you change?" Tip: in your own praise, use "really good" and say why.

**Q: A colleague in Manchester says that dinner is at "half eight". When do you arrive, and what do you say to be sure?**
**Short:** At 8:30. Check it with the number: "Eight thirty, right?"

At 8:30. Check it with the number: "Eight thirty, right?" Longman labels "half eight" spoken British English. In some countries the matching words mean 7:30, so a colleague from there may come an hour early. Tip: say times as numbers on any mixed call.

**Q: The review is on Wednesday. Ann in Chicago writes, "Can we move it up a day?" Which day does she want?**
**Short:** Tuesday. In American use, "move up" makes a meeting earlier. "Bring forward" is the British phrase for that.

Tuesday. In American use, "move up" makes a meeting earlier. "Bring forward" is the British phrase for that. "Move back" goes the other way, to Thursday. Tip: answer with the day, "Tuesday at three works", and a mistake shows up at once.

**Q: "File bhej dijiye" is polite in Hindi. Why can "Send the file" sound rude to a colleague abroad?**
**Short:** In Hindi the verb ending carries the respect. English "send" has no polite form, so you need "could you".

In Hindi the verb ending carries the respect. English "send" has no polite form, so you need "could you". The respect gets lost in a word-for-word translation, and you don't hear the loss, because you still hear the Hindi. Tip: check the first word of your requests. If it's a bare verb, add "Could you" for listeners outside your team.

**Q: What's wrong with "I just wanted to check if maybe you'd had a chance to look at it"?**
**Short:** It has no request and no time. The listener can truthfully answer "Not yet" and do nothing.

It has no request and no time. The listener can truthfully answer "Not yet" and do nothing. "Just", "maybe", and "had a chance" each make it smaller, until the action has gone. Say what you need and by when: "Could you sign it by noon?" Tip: use one softener for each request.

**Q: Why should you say sorry only once when you refuse an invitation?**
**Short:** A row of apologies makes the other person comfort you, and it can bury the no.

A row of apologies makes the other person comfort you, and it can bury the no. In studies of social rejection, people judged a rejection with an apology as more hurtful, not less. That was about social life, so take it as a hint for work. Tip: spend the words on a thank you or on another date.

**Q: Your colleague says "By the end of the day" and your boss says "At the end of the day". What's the difference?**
**Short:** "By the end of the day" is a deadline. "At the end of the day" usually means "in the end, what counts is this".

"By the end of the day" is a deadline. "At the end of the day" usually means "in the end, what counts is this". Longman calls the second one spoken English for a final opinion. You can often cut it and lose nothing. Tip: for a deadline, give the hour: "by six today".

**Q: Why is "Let's take it offline" risky when you're talking about a server?**
**Short:** A listener may switch the server off. In a meeting, the phrase means "let's discuss it later in a smaller group".

A listener may switch the server off. In a meeting, the phrase means "let's discuss it later in a smaller group". Longman has "offline" only with its computer meaning. Among engineers, say "Let's talk about it after this call." Tip: name the person and the time, or the talk never happens.

**Q: You want to correct something your client said. Why is "With all due respect" a weak start?**
**Short:** It announces a disagreement before you've said what it is, and some people hear an insult coming. Start with the fact.

It announces a disagreement before you've said what it is, and some people hear an insult coming. Start with the fact. Longman gives it as a polite and formal phrase, and Wiktionary adds that it comes before something that may offend. "I have a different date here" does the job with no warning. Tip: keep the phrase for formal rooms where others use it.

**Q: You and a listener both learned English as a second language. When is an idiom such as "low-hanging fruit" a bad choice?**
**Short:** When the sentence carries a decision, a date, or an amount. Say "Let's do the quick ones first".

When the sentence carries a decision, a date, or an amount. Say "Let's do the quick ones first". A listener may nod at an idiom that they don't know, so you may not notice the gap. In small talk, use it and enjoy it. Tip: if you've already said it, add the plain meaning in the next sentence.

**Q: Where's the stress in "heads-up", and when do you use it?**
**Short:** On UP: heads-UP. Use it to warn people in advance, so that a change doesn't surprise them.

On UP: heads-UP. Use it to warn people in advance, so that a change doesn't surprise them. "Just a heads-up: the lift won't be working tomorrow" is a normal line in chat and in speech. Don't use it for a request, since a heads-up asks for nothing. Tip: if somebody shouts "Heads up!", look above you.

---

## 13. Best Practices

- Start most requests with "Could you", and put a time in them.
- Soften the wrapping and never the time.
- Use one softener for each request and one sorry for each mistake.
- Say no in the first sentence. Then a short reason, or what you can do.
- After an apology, say what happens next.
- When you praise, name the person, the thing, and what it did.
- Move a meeting with a day and an hour, not with "up" or "back".
- Never say "table" on a call with people from the UK and the US.
- Put the greeting and the question in the same chat message.
- Say "from Monday" where you'd say "going forward".
- When a listener may not know the idiom, say the plain sentence, or say both.
- Don't soften your talk with old teammates who like it direct. Change the form when the listener changes.

Verbs for code, incidents, and estimates are on the page [Tech talk verbs and phrases](../tech_talk_verbs_and_phrases/tech_talk_verbs_and_phrases.md). Joining in and interrupting are on [Meetings, calls, and quick replies](../meetings_calls_and_quick_replies/meetings_calls_and_quick_replies.md).

---

## 14. Case Study

**Example scene.** Nandini in Hyderabad is making a printed brochure. Owen in Manchester has the product photos. The printer closes the order on Thursday at noon, UK time. It's Tuesday. They've never spoken before, and Owen isn't on her project.

**First take, in chat**

> **Nandini:** Hi
>
> **Owen:** Hi?
>
> **Nandini:** Send me the product photos. Need today only.
>
> **Owen:** Sorry, who is this?
>
> **Nandini:** Sorry sorry, very sorry for the disturbance. I just wanted to check if maybe you had a chance to look at the photos, no rush, whenever you're free.
>
> **Owen:** Sure, I'll have a look when I get a minute.
>
> **Nandini:** Thank you so much sir. Also can you do the captions?
>
> **Owen:** It's a bit tricky this week, to be honest.
>
> **Nandini:** Ok thanks!

**What each one took away**

- Owen heard an order from a stranger, then a request with no date. He put it at the bottom of his list.
- Nandini heard "sure", and thought that the photos would come that day.
- "It's a bit tricky" was a no. She took it as "a little later". She waited for the captions too.
- Nobody said "Thursday", "noon", or "printer".

On Thursday at eleven she wrote, "Per my last message, still waiting for the photos." Owen was in a meeting until one.

**Second take, on a call**

> **Nandini:** Hi Owen, I'm Nandini. I'm making the new brochure in Hyderabad. Have you got two minutes?
>
> **Owen:** Sure, go ahead.
>
> **Nandini:** Could you send me the six product photos by five tomorrow, your time? The printer closes the order on Thursday at noon.
>
> **Owen:** Tomorrow by five, yeah, I can do that.
>
> **Nandini:** Great, thank you. I've got a favour to ask too, and feel free to say no. Would you mind writing the captions?
>
> **Owen:** It's a bit tricky this week, to be honest.
>
> **Nandini:** That's fine, I'll write them. Could you check them for mistakes on Thursday morning? It's six short lines.
>
> **Owen:** Yeah, no worries. Send them over by nine.
>
> **Nandini:** I will. So that's the photos from you by five tomorrow, and the captions from me by nine on Thursday.
>
> **Owen:** Perfect.

**On Wednesday, a small mistake**

> **Nandini:** Owen, I gave you the wrong size for the photos. It's 3,000 pixels wide, not 300. That's my mistake, sorry. If you've already made the small ones, send me the originals and I'll do the rest.
>
> **Owen:** Ha, I did wonder. Originals are on their way.

**What changed**

- Her name and her reason came first, so the request had an owner.
- The two requests got two strengths. "Could you" was for the photos, which are his job. "Would you mind", with a way out, was for the captions, which aren't.
- She heard "a bit tricky" as a no, and answered with something smaller.
- She repeated the two times at the end, so a mistake would have shown up on Tuesday.
- The apology had three parts: the wrong size, "my mistake", and a way to save his work.

**The message after the brochure was printed**

> Hi Owen, the brochure's back from the printer. Your photo of the blue one is on the cover, and it looks great at that size. Thanks for catching the mistake in caption four. I'm sending you two copies.

It names the photo and the caption. He knows what was good, and he'll answer the next "Could you" a little faster.

**Your turn (3 minutes)**

1. Take a real request that you'll make this week to somebody outside your team. Change the names.
2. Write down three things only: the action, the thing, the time.
3. Say it aloud in the neutral form, in one breath, with a reason after it.
4. Now imagine the answer "It's a bit tricky." Say your next sentence: accept the no, and ask for something smaller.
5. Write the same request as one chat message, with the greeting in it. Check: is there a "just", a "maybe", or a second sorry? Take it out.
