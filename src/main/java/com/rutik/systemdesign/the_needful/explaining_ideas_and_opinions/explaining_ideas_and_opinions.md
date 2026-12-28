# Explaining Ideas and Opinions

## 1. Concept Overview

You explain the same thing to three people in one week: your aunt, a product manager, and a new developer. If all three get the same words, somebody gets the wrong ones.

This page is about what you do after you've found your point:

- one idea at three depths, and what to cut at each one
- picking a comparison, saying where it breaks, and dropping it
- describing a diagram, a screen, or a demo to somebody who can't see it
- finding out if you were understood
- giving an opinion with a reason, and saying what would change it
- agreeing in part, and changing your mind aloud
- talking about a subject that you know little about
- a story of one minute, with a turn and an end
- five minutes a day that train the thinking itself

Four words have one fixed sense here:

| Word | Meaning on this page |
|------|----------------------|
| Depth | How far into the mechanism you go for this listener |
| Comparison | Something the listener knows already, used to explain something new |
| Break | The place where the comparison stops being true |
| Turn | The moment in a story after which things are different |

**Other pages own the neighbouring subjects:**

- Finding the point, and the order of an answer: [thinking before and while speaking](../thinking_before_and_while_speaking/thinking_before_and_while_speaking.md). Read it first.
- How firmly to disagree, and how to state the other side at its strongest: [hedging, commitment, and disagreement](../../soft_skills/hedging_commitment_and_disagreement/hedging_commitment_and_disagreement.md).
- Stories for a job interview: [story portfolio and STAR frameworks](../../soft_skills/story_portfolio_and_star_frameworks/story_portfolio_and_star_frameworks.md). The stories here are for the lunch table.

---

## 2. Intuition

> An explanation is a map that you draw for one person. Somebody who's driving through needs the main road. Somebody who's moving in needs the side streets too.

**Mental model.** Depth isn't about how clever the listener is. A surgeon who asks how your payment system works gets the same short version as your aunt. She needs it for the same reason: she wants to know what's going on, and she won't have to build it.

**Why it matters.** You can only leave things out on purpose if you know what the listener will do next. Without that, you leave out what's hard to say, or nothing at all.

**Key insight.** Sometimes you find out that you don't understand a thing at the moment you explain it. In a well-known set of studies, people rated how well they understood things like a zipper or a flush toilet. Then they had to write down, step by step, how the thing works. After that they rated their understanding lower ([Rozenblit and Keil 2002](https://pmc.ncbi.nlm.nih.gov/articles/PMC3062901/)). So an explanation that gets stuck may be a thinking problem, and better English won't fix it. Go and look up the missing step.

---

## 3. Core Principles

1. **Ask what they'll do with it.** Nod, decide, or build. That picks the depth.
2. **Cut whole steps. Don't bend them.** "It asks the bank again" is short and true. "It's magic" is short and useless.
3. **Every word that you'd have to explain costs a sentence.** Pay for it only if you'll use the word again.
4. **A comparison carries one property.** Name that property to yourself before you say it aloud.
5. **Say where the comparison breaks** before the listener builds on the broken part.
6. **Give the whole before the parts.** "Three boxes in a row" comes before the first box.
7. **Test the understanding, not the politeness.** A yes to "Is it clear?" tells you very little.
8. **An opinion has three pieces:** what you think, why, and what would change it.
9. **Say the edge of what you know.** "I know how it fails, I don't know what it costs" is a strong sentence.

This is advice from practice. Section 11 names the few claims that have a study behind them.

---

## 4. Types / Registers / Modes

### Three depths

| The listener will | Depth | What goes in | What stays out |
|-------------------|-------|--------------|----------------|
| Nod, or stop worrying | The effect | What it does for them, one everyday comparison | Parts, names, numbers |
| Decide something | The choice | What happens in each case, the cost, what you need from them | How it's built |
| Build it, or check it | The mechanism | Steps in order, limits, the case that still fails | The everyday comparison |

### Kinds of comparison

| Kind | Example | Good for |
|------|---------|----------|
| It works like | "It's like a tailor's slip with your order number" | A mechanism |
| It's about as big as | "About as long as a cricket pitch" | A size that nobody can picture |
| It's the opposite of | "A savings account in reverse" | A thing that the listener knows from the other side |

### Kinds of opinion

| You have | Say |
|----------|-----|
| A view, and you've seen it fail or work | "I'm in favour of it. Here's what I saw." |
| A first feeling | "I'm not convinced yet, and I can't say why. Give me a day." |
| No view | "I don't have an opinion on that. What does it change for you?" |

"No view" is a complete answer. A made-up one has to be defended later.

---

## 5. Models Diagrammed

**What's kept at each depth.** One idea, a payment that isn't charged twice. Each branch keeps what that listener needs, and drops the rest.

```mermaid
flowchart LR
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    idea(["Tap Pay twice,<br/>charged once"])
    idea --> aunt("An aunt<br/>will nod")
    idea --> product("A product manager<br/>will decide")
    idea --> engineer("An engineer<br/>will build")
    aunt --> effect("The effect:<br/>the tailor's slip")
    product --> choice("The choice:<br/>what the screen says")
    engineer --> steps("The steps:<br/>key, record, retry")
    class idea io
    class aunt,product,engineer base
    class effect,choice train
    class steps req
```

**The life of a comparison.** Watch the last two boxes. It's easy to keep the picture after it has done its job.

```mermaid
flowchart LR
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    prop(["Name the one<br/>property"]) --> known("Find it in<br/>their life")
    known --> wrong("What wrong idea<br/>could they get?")
    wrong -->|"a harmful one"| known
    wrong -->|"a small one"| tell("Say the<br/>comparison")
    tell --> brk("Say where<br/>it breaks")
    brk --> drop(["Drop it, use<br/>the real words"])
    class prop,drop io
    class wrong mathOp
    class known,tell train
    class brk lossN
```

**A diagram to describe aloud.** Section 6 puts this one into words for a listener on the phone.

```mermaid
flowchart LR
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    shop(["Shop"]) -->|"order"| waiting("Waiting line")
    waiting --> pack("Packing")
    waiting --> mail("Email to<br/>customer")
    class shop io
    class waiting base
    class pack,mail train
```

**A chart to describe aloud.** The home loan from section 6: 40 lakh rupees, 9 percent a year, 240 monthly payments. The bars show how much of one payment is interest.

```mermaid
xychart-beta
    title "Interest as a share of one payment, percent"
    x-axis "Payment number" ["1", "60", "120", "180", "228"]
    y-axis "Percent" 0 --> 100
    bar [83, 74, 60, 37, 9]
```

**An opinion that can move.** The third box is the one that people leave out. It tells the other person what to bring.

```mermaid
flowchart LR
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    claim(["I think"]) --> because("Because") --> unless("I'd change<br/>my mind if")
    unless --> heard("Did they<br/>bring it?")
    heard -->|"no"| keep("Keep the view")
    heard -->|"yes"| change("Say what<br/>changed it")
    class claim io
    class because,unless train
    class heard mathOp
    class keep,change train
```

---

## 6. How It Works: Phrases and Drills

### The mechanism on one screen

1. **What will this person do next?** Nod, decide, or build.
2. **Say the whole thing in one sentence** at that depth.
3. **Add one step, one comparison, or one number.** Only one before you look up.
4. **Say where the comparison breaks,** if you used one.
5. **Check with a small case.** "So if she presses it again, what happens?"
6. **Go deeper only where they ask.** A question is the best sign of where to go.

### One idea at three depths: the payment that isn't charged twice (example)

Rehana works on an app that sells train snacks. A customer presses **Pay**, the network drops, and she presses **Pay** again. She's charged once. Three people ask Rehana how that works.

**Her aunt, over tea.** She's afraid of paying twice.

> "You won't pay twice. Think of it as a tailor's slip. You hand in the cloth once, and he gives you a number. If you come back and show the same number, he doesn't sew a second shirt. He looks at his book and says, 'Yes, I've got that one.' The app does the same with your order."

**The product manager, Deepak.** He has to decide what the screen says while the app checks.

> "If the network drops after somebody presses Pay, the app can't tell if the payment went through. So it asks again, and our server sees that it's the same order. The customer's charged once. If we still don't know after ten seconds, the screen has to say something, or people press again. I'd write 'Checking your payment, please don't close the app.'"

**The engineer, Sofia.** She'll build the same thing for refunds.

> "The app makes a key when the order's created, and if the network drops, it sends the same key again. We write the key to a table with a unique constraint before we call the bank. If a second request comes in with that key, the insert fails, and we send back the saved result, or 'still in progress'. So the customer's charged once. The weak spot is a crash after the bank says yes and before we save it. For that, a job asks the bank about every payment that's been open for more than a minute."

**What was cut, and why:**

| Piece | Aunt | Deepak | Sofia | Reason |
|-------|------|--------|-------|--------|
| The tailor's slip | In | Out | Out | It calms the aunt. Deepak has a real case in front of him, and Sofia needs the real parts |
| "The network drops" | Out | In | In | The aunt would get a new fear. For the other two it's the reason why all of this exists |
| Ten seconds | Out | In | Out | It tells Deepak when the text has to appear. Sofia will set her own limit for refunds |
| The unique constraint | Out | Out | In | Only the person who builds it can use it |
| The crash after the bank's yes | Out | Out | In | It's rare, and the job handles it. If it could still cost money, Deepak would have to hear it |
| Charged once | In | In | In | It's the idea. It survives at each depth |

Look at the last row. If you can't find the claim that stays true at all three depths, you don't have the idea yet.

### One idea at three depths: why a home loan hardly shrinks at first (example)

Aditi has a home loan of 40 lakh rupees, which is 4 million. It runs for 20 years at 9 percent. She pays about 36,000 rupees each month. After the first payment she owed only about 6,000 rupees less, and she worked out why.

**Her niece, who's eleven.**

> "Say you borrow a hundred rupees from me, and you give me the same amount every month. Part of it is rent, for the rupees that you still owe me. At the start you owe me nearly all of them, so most of what you give me is rent. Later you owe me less, so the rent gets smaller, and you pay the rupees back faster."

**Her brother, who shares the flat.** The loan's a year old, and he got a bonus of two lakhs. He has to decide between paying it into the loan now and paying it in nine years.

> "Pay it in early. In the first payment, thirty thousand out of thirty-six is interest. If we put the two lakhs in now, we're done 27 months sooner, and we save nearly eight lakhs in interest. In nine years, the same two lakhs save less than three. That's if the rate stays at nine percent. And I'd first ask the bank if there's a fee."

**Her colleague, who's building a spreadsheet for his own loan.**

> "Each row is one month. Interest is the balance times the yearly rate, divided by twelve. Take that away from the payment, and the rest comes off the balance. The new balance goes into the next row. Round to whole rupees, and let the last payment take the difference. If the rate changes, either the payment moves or the number of months does, so give the rate its own column."

**What was cut, and why:**

| Piece | Niece | Brother | Colleague | Reason |
|-------|-------|---------|-----------|--------|
| "Rent for the rupees" | In | Out | Out | She knows rent, and doesn't know interest. The other two know the real word |
| Thirty thousand of thirty-six | Out | In | Out | It makes the brother believe the rest. The colleague will see his own numbers |
| Eight lakhs against three | Out | In | Out | It's the choice that he has to make |
| The rate may change | Out | In | In | Without it, the brother has a promise that nobody made, and the sheet goes wrong |
| The rounding | Out | Out | In | It only changes the last payment a little. Only the sheet cares |
| You pay for what you still owe | In | In | In | It's the idea. The words change, the claim doesn't |

The brother doesn't hear "you pay for what you still owe" in those words. He hears its result: early money saves more. That still counts.

### Picking a comparison, and dropping it

Vivek has a flower shop. His orders are in a database with a live copy on a second machine. He thinks that the live copy keeps him safe if somebody deletes an order by mistake. It doesn't, because the delete is copied too.

**Step 1. Name the property.** Each change to the first one is also made to the second one, a moment later.

**Step 2. Find it in his life.** Two tries:

- "It's like a spare tyre." He knows it, but the property is wrong. A spare tyre stays good when the first one is damaged. He'd learn the opposite of the truth.
- "It's like a second order book, and your assistant copies every line as you write it." The property fits. If Vivek crosses out a line, the assistant crosses it out too.

**Step 3. Look for the wrong idea.** He may think that a person does the copying and could stop to ask. That's a small one, and it can be said.

**Step 4. Say it, say the break, drop it.**

> "Think of it as a second order book. Your assistant copies every line as you write it. If the first book burns, you've got the second. But if you cross out a line, he crosses it out too. Here's where that comparison breaks down: he'd ask you 'Are you sure?', and the machine doesn't. So for a mistake, the live copy won't help. You need last night's backup."

From "the live copy" on, the books are gone. If Vivek asks which machine is slower, the answer is about machines. An answer about how fast the assistant can write would send both of them into a story about an assistant.

**Signs that it's time to drop it:** you're adding things to the picture that nobody asked for, the listener argues about the picture ("but my assistant's very careful"), or you're explaining the comparison itself.

### A diagram for somebody who can't see it

The web accessibility guide of the W3C splits a text for a complex image in two: a short part that says what it is, and a long part that gives the essential information ([W3C](https://www.w3.org/WAI/tutorials/images/complex/)). Try the same order in speech.

1. **What it is, and its shape.** "It's four boxes, and it goes from left to right."
2. **Where to start.** "Start on the left, with the shop."
3. **One path, in order.** Say what moves along the arrow.
4. **Then the side path.**
5. **Why they should care.** The one place to look at.
6. **A check.** Ask for something that they can only answer with the right picture.

The four boxes from section 5, on the phone:

> "I'll describe it, it's only four boxes. On the left you'd see the shop. An arrow goes from the shop to the next box on the right, the waiting line. So every order waits there for a moment. From the waiting line, two arrows go out. The upper one goes to packing, and the lower one goes to the email. They don't wait for each other. So if the email's down, packing goes on. Now, if packing stops for an hour, where do the orders pile up?"

The listener says "in the waiting line". He has the picture.

The loan chart from section 5, on the phone:

> "It's a bar chart, and the bars go down like stairs. Each bar is one monthly payment, and it shows how much of it is interest. The first bar's at 83 percent. Halfway through, at payment 120, it's still 60. Then it falls fast, and near the end it's 9. So for the first ten years, most of the money's interest."

Shape, what a bar means, three numbers, and the one thing to remember. You could read out all five numbers. Three are enough to hear the curve.

**Words that help:** on the left, next to it, above, below, in the top right corner, an arrow goes from A to B, it splits in two. **Words that don't:** here, there, this one, as you can see.

### A demo in words

The screen share fails, or a friend is on the phone and has the app open. Give one action, then say what he should see, then wait.

> "Okay, open the bill. At the bottom you'll see a green button, 'Split'. Tap it. *(wait)* Now there's a list of your contacts. Pick the three who were at dinner. *(wait)* You should see 450 next to each name. Do you see 450? Good. If somebody didn't drink, tap the amount and type over it."

- One action for each breath.
- After an action, say what he should see. Then he notices at once when something's different.
- Ask for a detail from the screen: "Do you see 450?" tells you more than "Are you there?"
- For people who only listen, tell it as one person's visit: "Say you've had dinner with three friends. You open the bill, you tap Split..."

### Were you understood?

"Is it clear?" and "Any questions?" ask people to admit that they didn't follow. It's easier to say yes. Health workers use a method called teach-back: the patient explains the information back to them ([Wikipedia, "Teach-back method"](https://en.wikipedia.org/wiki/Teach-back_method)). With colleagues and relatives, a softer form does the same job.

| In place of "Is it clear?" | What you find out |
|----------------------------|-------------------|
| "So if he presses it twice, what happens?" | If she can use the idea on a new case |
| "How would you tell Deepak about it?" | Which parts stayed |
| "Which part did I go through too fast?" | Where it broke. You take the blame for it |
| "What will you do first?" | If the next step is right |

The third one is useful with a shy listener. It assumes that something was too fast, so she only has to say which part.

### An opinion that can change

Three pieces, about fifteen seconds.

> "I'd ship once a week and not once a month. When something breaks, we'd have a week of changes to look through, not four. I'd change my mind if the testers need more than a day for each release."

Then the other person has two honest ways to answer. She can question the reason, or bring the fact that would change it.

**Agreeing in part.** Say the part that you share first, exactly, and then the line where you stop.

> "I'm with you on the price. It's a good offer. I'd still wait, because they haven't told us who pays for the delivery."

"Yes, but" throws the yes away. Naming the part keeps it. How firm the "no" should be, and how to put the other person's case at its best, is in [hedging, commitment, and disagreement](../../soft_skills/hedging_commitment_and_disagreement/hedging_commitment_and_disagreement.md).

**Changing your mind aloud.** Say the old view, the new one, and what did it.

> "Last week I said we should paint it ourselves. I don't think so any more. What changed my mind was the ceiling: it's four metres high."

Without the last sentence, it sounds as if you gave in. With it, people learn what kind of fact you listen to.

### A subject that you know little about

Bluffing goes wrong at the second question. Three moves keep you in the talk without it:

1. **Say what you do know, and where it stops.** "I know how the app talks to the bank. What the bank does after that, I don't."
2. **Bring a question that only an outsider asks.** "I've never bought a flat. What surprised you most?"
3. **Offer a guess as a guess, with its reason.** "This is a guess, but if the pipe's cold, the leak's probably from the cold tap."

Then stop. "I'm no expert" followed by four minutes of advice is still a bluff.

### A story in 60 seconds

Four parts: where we are, what I wanted, the turn, and how it ended. For a story at lunch, the end stays hidden until the end.

> "In March I flew to Kochi for my cousin's wedding. I picked up my suitcase at the airport, grey, medium, and took a taxi to the hotel. An hour before the ceremony, I open it, and it's full of maths books. Thirty copies of the same one. My suit's gone. I call the airline, and nobody picks up. Then I look inside one of the books, and there's a school stamp with a phone number. So I call. A woman answers and says, 'Are you the man with the blue suit?' She was standing in front of her class with my shoes in her hand. I went to the wedding in my uncle's suit. It ended at my elbows. And my suitcase has a yellow ribbon on it now. You can see it from the plane."

- **The start has a time, a place, and a wish.** Two sentences.
- **The turn** is the phone call. Before it, things get worse. After it, they make sense.
- **The end is a picture.** "So yeah, that was funny" would tell people what to feel. The ribbon lets them laugh.
- **It moves to the present** at "I open it". People do that when they tell stories, and then go back to the past for the end. Do it once, at the exciting part, or stay in the past.
- **What was cut:** the flight, the hotel's name, the name of the airline, how the cases were swapped back.

If people look at their phones, jump: "Long story short, I went in my uncle's suit."

### Five minutes that train the thinking

Pick one a day. They're quiet, so a bus is fine, but you get more out of saying them aloud. This is a set of our own. We found no study that tested it.

**1. A news item in three sentences.** What happened, why, what it means for one real person.

> "The city has closed the river bridge for six weeks. They found cracks in two of the pillars. So my neighbour, who drives a school van, has to leave forty minutes earlier."

If the second sentence won't come, you've read the headline and not the story. That's good to know.

**2. The other side, for one minute.** Take an opinion that you hold, and argue against it without a joke or a wink. You think that children shouldn't have phones at school?

> "A phone's how a child gets home when the bus doesn't come. Teachers can lock phones away during lessons. And a rule that parents break every day teaches children that rules don't count."

Self-check: would somebody with that opinion say "yes, that's what I mean"?

**3. An everyday word, exactly.** Say what it is so that the odd cases fall on the right side. Take "late".

> "Late means after the time that was agreed. No, wait. If I come at 7:10 to a party that starts at seven, nobody calls me late. So: late means after the time when people expect you."

The first try is nearly always too wide or too narrow. Look for the case that breaks it, and try again. More work words like this are in [exact words for clear thought](../exact_words_for_clear_thought/exact_words_for_clear_thought.md).

**4. Two things on one property.** Not "which is better", but how they differ on one point.

> "Bus or train: what happens if you miss one? If I miss the bus, I wait ten minutes. If I miss the train, I've lost the ticket and the day."

One property makes you find a real difference. "They both have their pros and cons" can't happen.

### First take and better

**1. Too deep for the listener**

- First take: "Dad, the wifi's on the 5 gigahertz band, and that has a shorter range, so through two walls the signal gets weak."
- Better: "Dad, the wifi's weak behind two walls. Try it in the hall."
- What changed: he wants to watch the cricket. The frequency can't help him with that.

**2. A comparison that needs its own explanation**

- First take: "An API is like a waiter, and the kitchen's the server, and the menu's like the documentation, and the bill's kind of the response."
- Better: "Our app asks the weather service for today's rain, and it sends back a number. The thing that it asks through is called an API."
- What changed: the real case was simpler than the restaurant.

**3. Pointing at something that nobody can see**

- First take: "So this goes here, and then it comes back there, and that's where it's slow."
- Better: "The order goes from the shop to the waiting line. That part's quick. It's slow from the waiting line to packing."
- What changed: each "this" and "there" got a name.

**4. An opinion with no reason and no edge**

- First take: "I just feel the new office is not a good idea, basically."
- Better: "I'm not convinced about the new office. It adds an hour to Lucy's day and to mine. If they run a shuttle from the station, I'm fine with it."
- What changed: now there's something that somebody can fix.

**5. The check that checks nothing**

- First take: "So you water them every second day, and if it rains, you skip one. Clear? Okay, great."
- Better: "So you water them every second day, and if it rains, you skip one. Say it's Tuesday, it's a watering day, and it's raining. What do you do?"
- What changed: the neighbour has to use the rule. If he says "I water them", you explain it again, and you've saved the plants.

### Phrases for a comparison

**think of it as** (THINK of it as)
- Means: use this picture to understand it
- Say it: "Think of it as a waiting room. Everybody gets a seat, but only one goes in at a time."
- Partners: think of it as a, you can think of it as
- Travels: everywhere

**the closest comparison is** (the CLO-sest com-PA-ri-son is)
- Means: this is the nearest thing that I can find, and it isn't a perfect match
- Say it: "The closest comparison is learning to drive. You can't do it from a book."
- Partners: the closest comparison I can think of is, a fair comparison
- Travels: everywhere. Said to a child or a relative, "it's a bit like" is lighter

**where that comparison breaks down** (where that com-PA-ri-son breaks DOWN)
- Means: from this point on, the picture isn't true any more
- Say it: "Here's where that comparison breaks down: a real waiting room gets full, and this one doesn't."
- Partners: that's where it breaks down, the comparison breaks down when
- Travels: everywhere. You'll also hear "breaks" alone, with the same sense

**in plain terms** (in PLAIN terms)
- Means: without special words
- Say it: "In plain terms, they've run out of money."
- Partners: in plain English, put it in plain terms
- Travels: everywhere. Ask "Can you put that in plain terms for me?" for yourself. "Let me put it in plain terms for you" can sound as if the other person is slow

### Phrases for moving through it

**zoom out** (zoom OUT)
- Means: look at the whole for a moment
- Say it: "Can we zoom out for a second? Why are we moving the desks at all?"
- Partners: let's zoom out, if you zoom out a bit
- Travels: everywhere. It comes from cameras, and it's informal

**zoom in on** (zoom IN on)
- Means: look closely at one part
- Say it: "Let's zoom in on the second week. That's when everybody's away."
- Partners: zoom in on one part, zoom in on the numbers
- Travels: everywhere

**let me walk you through** (let me WALK you THROUGH)
- Means: I'll explain it step by step, and you can stop me
- Say it: "Let me walk you through the form. It's three pages, and you can skip the second."
- Partners: walk me through it, walk somebody through the steps
- Travels: everywhere. "Can you walk me through it?" is a polite way to ask for a full explanation

**on the left you'd see** (on the LEFT you'd SEE)
- Means: if you had the picture in front of you, this is where you'd look
- Say it: "On the left you'd see the kitchen, and right behind it the balcony."
- Partners: at the top you'd see, next to that you'd see
- Travels: everywhere. "You'd" fits when they can't see it. When they can, say "On the left you can see"

**does that make sense so far** (does that make SENSE so far)
- Means: stop me here if you're lost
- Say it: "So you pay half now and half in June. Does that make sense so far?"
- Partners: does that make sense, is that making sense
- Travels: everywhere. A "yes" tells you little, so ask for a small case when it matters

**which brings me to** (which BRINGS me to)
- Means: that leads to the next thing on my list
- Say it: "The cake's ordered. Which brings me to the candles: how old is he, actually?"
- Partners: which brings me to my next point, that brings me to
- Travels: everywhere. The two things need a real link. Otherwise say "Next, the candles"

### Phrases for an opinion

**I'm in favour of** (I'm in FA-vour of)
- Means: I support this
- Say it: "I'm in favour of eating first and talking later."
- Partners: all in favour of, be in favour of doing something
- Travels: everywhere. A little formal at home. Friends say "I'm for it". The US spelling is "favor"

**I'm not convinced** (I'm NOT con-VINCED)
- Means: I don't believe it yet, and you could still persuade me
- Say it: "I'm not convinced we need two cars. When did we last use both?"
- Partners: I'm not convinced that, I'm not totally convinced
- Travels: everywhere. It can also be a polite no. Give the reason, or people will guess one

**I see it differently** (I SEE it DIF-ferently)
- Means: I disagree, and I'm not saying that you're silly
- Say it: "I see it differently. He didn't forget, he was afraid to tell you."
- Partners: I see it a bit differently, I see that differently
- Travels: everywhere. Go on at once with how you see it

**I'm with you up to** (I'm WITH you UP to)
- Means: I agree until this point, and not after it
- Say it: "I'm with you up to the last step. Why does he have to sign it twice?"
- Partners: I'm with you up to there, I'm with you so far
- Travels: everywhere. "I'm with you" can mean "I follow" or "I agree". The words after it have to show which

**it's not black and white** (it's not BLACK and WHITE)
- Means: it's more complicated than one side right and the other wrong
- Say it: "It's not black and white. She shouted, but he'd ignored her for an hour."
- Partners: it's not that black and white, a black-and-white view of things
- Travels: everywhere. Then say what the grey part is. On its own, it's a way out

**to be fair to the other side** (to be FAIR to the O-ther side)
- Means: here's something that speaks for the people who've just been criticised
- Say it: "To be fair to the other side, they did call us twice before they cancelled."
- Partners: to be fair, to be fair to him
- Travels: everywhere. In talk, the short form "to be fair" is enough

**what changed my mind** (what CHANGED my MIND)
- Means: this is the fact that moved me from one view to another
- Say it: "I wanted a dog too. What changed my mind was the walk at six in the morning, in July, in the rain."
- Partners: what changed my mind was, you've changed my mind
- Travels: everywhere

### Phrases for the edge of what you know

**correct me if I'm wrong** (cor-RECT me if I'm WRONG)
- Means: I believe this, and you may know better
- Say it: "Correct me if I'm wrong, but doesn't the museum close on Mondays?"
- Partners: correct me if I'm wrong, but
- Travels: careful. When you're unsure, it's modest. When you're sure and the other person has made a mistake, it can sound like a trap

**I stand corrected** (I STAND cor-REC-ted)
- Means: you're right, and I was wrong
- Say it: "Oh, it's open on Mondays? I stand corrected."
- Partners: I stand corrected, well, I stand corrected
- Travels: everywhere. Longman calls it formal and spoken. Among friends, it's said with a smile. "You're right, my mistake" is the plain form

### A phrase for a story

**long story short** (LONG story SHORT)
- Means: I'll skip the middle and tell you how it ended
- Say it: "Long story short, we slept in the car."
- Partners: so, long story short, to cut a long story short
- Travels: everywhere. The full form is "to cut a long story short" in the UK and "to make a long story short" in the US

### Say it now

**Drill 1. One thing, three people (3 minutes).** You need a timer. No recorder is needed.

- Prompt: how does a lift know which floor to go to next? Or take another thing from your day: a pressure cooker, a traffic light, a lost password.
- Tell a child in 30 seconds. Tell the person who has to decide if the building should buy a new one, in 30 seconds. Tell somebody who has to repair it, in 30 seconds. If you don't know the mechanism, say aloud where your knowledge stops.
- Self-check: which claim was in all three? Did the second one contain a choice?

**Drill 2. Draw what I say (2 minutes).** Best with a listener who has a pen. Alone, use the recorder, and record only your own voice.

- Prompt: describe the way from your front door to your bed, as a plan seen from above. Don't use "here", "there", or "this".
- Say the shape first, then one path, then the side rooms.
- With a listener: look at the drawing. Without one: play the recording and draw it yourself, only from what you hear. Without sound: write six keywords, and draw from those tomorrow.
- Self-check: where did the drawing go wrong? The sentence before that place is the one to repair.

**Drill 3. An opinion with an edge, aloud and in writing (3 minutes).** You need a timer.

- Prompt: your building wants to lock the front gate at eleven at night. You're against it, because your flatmate Emre works late shifts, and the guard would have to open it for him each time. You'd agree if everybody got a key.
- Say it to the wall in 20 seconds: what you think, why, what would change it. Then say it again to Mrs Kulkarni, who wants the gate locked because of two stolen bicycles. Start with the part on which you agree.
- Then write the same facts as a message to the residents' group.
- Self-check: did you name the bicycles before you disagreed? Could she answer you with a yes?
- Model answer, spoken: "I'm with you on the bicycles, that has to stop. I'm not convinced about locking the gate at eleven, though. Emre comes home at one, and the guard would have to get up for him each time. If everybody gets a key, I'm in favour of it."
- Model answer, message: "Hello all, I agree that we have to do something about the stolen bicycles. A locked gate at 11 is hard for people on late shifts, and the guard would have to open it each time. Could everybody who lives here get a key? Then I'd support it."

---

## 7. Real-World Examples

Each scene is an example.

### A doctor explains an X-ray by phone

> "I've got the picture in front of me, so I'll describe it. You'd see two long bones side by side. That's your lower arm. The thicker one has a thin line across it, near the wrist, like a hair on a plate. That's the crack. The two halves haven't moved, and that's the good news. So you'll need a cast, and you won't need an operation. Until the cast's on, don't lift anything with that arm. So how will you carry your shopping home?"

The whole, then the place, then a small comparison for the size of the line. She drops the plate at once and says "crack". Her last question checks one thing that he has to do.

### An engineer is asked about hiring law

Aditi's colleague asks her, "You've hired people. Can they just let him go like that?"

> "I've hired four people, and I've never had to let anyone go. So I don't know. What I do know is that there's a notice period in his contract. I'd read that first, and then ask somebody who does this for a living."

She says what she's seen, where it stops, and one useful step. She didn't have to fill the gap.

### Two parents and a school trip

> **Hassan:** "They shouldn't go. It's four hours on a bus, with one teacher."
>
> **Ingrid:** "I'm with you on the teacher. One's not enough. But I'd still like them to go."
>
> **Hassan:** "What if they send a second one?"
>
> **Ingrid:** "Then I'm fine with it. Would that change it for you?"
>
> **Hassan:** "Yes, actually. It was never about the bus."

She said exactly which part she shares. That showed both of them that the bus wasn't the problem.

### A view changes in the middle of a call

> "Hang on. You're saying the shop's open on Sundays? Then I take it back. I wanted to go on Friday because I thought it was closed. Sunday's better, there's no traffic."

Old view, the fact that moved it, new view. It took ten seconds, and nobody lost face.

---

## 8. Which Form to Choose

### Which depth

| You notice | Go to |
|------------|-------|
| "Should I be worried?" | The effect. Answer yes or no first |
| "How long?" "How much?" "Can we...?" | The choice |
| "What happens if two of them come at once?" | The mechanism. He's testing it in his head |
| Silence and a polite nod | One step up. Give the effect again with a small case |
| They finish your sentences | One step down. You may be too slow for them |

### Comparison, or no comparison

| Situation | Do this |
|-----------|---------|
| The listener has never met anything like it, and only needs the idea | Compare |
| The real case is short and concrete | Tell the real case |
| The listener will build or pay on the basis of it | Use the real words. You can start with a comparison, but don't let him build on it |
| The listener is an expert in the thing that you'd compare with | Pick another one. He'll see each fault in it |
| Your comparison is from cricket, and the listener doesn't follow it | Use a kitchen, a queue, or a road |

### What to say with your view

| Your state | Say |
|------------|-----|
| You support it | "I'm in favour of it, because..." |
| You'd support it with one change | "I'm with you up to..." |
| You doubt it, and could be persuaded | "I'm not convinced yet. What would the first week look like?" |
| You disagree | "I see it differently." Then how |
| You've moved | "What changed my mind was..." |
| You don't know enough | "I don't know enough to have a view. What are the two sides?" |

---

## 9. When It Travels / When It Does Not

**Comparisons travel worse than sentences.** Cricket, joint families, local trains, and the plot of a film need a listener who knows them. Water, queues, kitchens, keys, and roads work nearly everywhere. A tailor's slip is fine for an aunt in Nagpur. For a listener in Toronto, a coat check ticket does the same job.

**Numbers need a translation.** "Forty lakhs" is exact in India. Abroad, say "four million rupees". How to say both is in [office English in India](../office_english_in_india/office_english_in_india.md).

**How direct an opinion may be depends on who's listening.** With somebody you don't know yet, use the softer form and give the reason: "I'm not convinced yet, because..." With a team that knows you, "I'd say no, and here's why" is fine.

**With a senior person.** If you can't disagree with him in front of others, put the edge first: "What would we do if the testers need more than a day?" It brings in the same fact as a question. Tell him your view later, alone.

**A check question can feel like an exam.** With an older relative or a client, ask it as your own problem: "I'm not sure I explained that well. How would you tell it to Mark?"

**A story travels if its details do.** "He came with the baraat" needs a sentence of help abroad. "He came on a horse, with his whole family dancing in front" doesn't.

---

## 10. Common Pitfalls

Each scene is an example.

**Down three floors at once.** Pooja's uncle asks what she does at work.

- Transcript: "I'm in platform, so we run Kubernetes clusters for the other teams, and I mostly do the networking layer."
- What the listener understood: something with computers.
- What it cost: the talk. "When you order food on your phone, I'm one of the people who keep that running at dinner time" gets a next question.

**The comparison that wouldn't stop.** Marek compares a team to an orchestra.

- Transcript: "And the testers are like the, um, the drums? Because they're at the back. And the manager's the conductor, but he also plays the violin..."
- What the listeners understood: that he was working it out as he went. Two of them argued about the drums.
- What it cost: five minutes. He'd wanted to say one thing: everybody needs to know when to start.

**A comparison that taught the wrong thing.** Yusuf tells a client that the live copy is "like a spare tyre".

- Transcript: "So whatever happens, you've got the spare one."
- What the listener understood: that a mistake can always be undone.
- What it cost: three days of orders, deleted by accident on both machines. He'd never named the property to himself.

**"Clear?" "Clear."** Leela explains to a new flatmate how the gas is turned off.

- Transcript: "And then you close the valve. Is it clear?" "Yes, yes."
- What the listener understood: that there's a valve. She didn't know which way it turns.
- What it cost: a worried phone call at midnight. "Show me how you'd do it" takes ten seconds.

**A bluff that met an expert.** At dinner, Paul explains how vaccines are cooled. The woman next to him nods.

- Transcript: "They're all kept at minus seventy, basically." "All of them? I run a pharmacy. Most of ours are in a normal fridge."
- What the listener understood: that he says things without knowing them.
- What it cost: she stopped asking him about the subject that he does know. "I read about one that's kept at minus seventy. Are they all like that?" would've started a good talk.

**Fairness as fog.** The family asks Farida if they should sell the flat.

- Transcript: "Well, it's not black and white. There are arguments on both sides, and one has to be fair to everybody."
- What the listener understood: she's against it and won't say so.
- What it cost: the family had the whole discussion again. "I'd keep it. To be fair to the other side, the roof will cost us" has a view and is fair too.

**A story that explains its own joke.** Kabir tells the suitcase story, and adds an end to the end.

- Transcript: "...in my uncle's suit. So it was funny, because the suit was too small. Anyway, so, yeah. You had to be there."
- What the listeners understood: that they should've laughed more.
- What it cost: the laugh that was already coming. He should've stopped at the elbows, or at the ribbon.

---

## 11. Sources & Further Listening

What each source supports, and its limit:

- **Explaining shows you the gaps.** [Rozenblit and Keil 2002](https://pmc.ncbi.nlm.nih.gov/articles/PMC3062901/), open access, read in parts. In the first study, 16 graduate students rated how well they understood devices such as a zipper, a flush toilet, and a helicopter, then wrote step-by-step explanations. Their ratings went down, and 33 undergraduates showed the same pattern. The drop wasn't there for procedures. It's about written explanations of how things work, and it didn't measure speaking.
- **Explaining how a plan works can soften a view, and listing reasons didn't.** [Fernbach, Rogers, Fox and Sloman 2013](https://doi.org/10.1177/0956797612464058), read in the abstract. People who explained in detail how a policy works then held more moderate views on it. People who listed reasons for their view didn't change. It's about political policies.
- **Teach-back.** Read only in the [Wikipedia article](https://en.wikipedia.org/wiki/Teach-back_method). It's a method for patients and health workers. Using it with a colleague is our step.
- **A short part, then a long part.** The [W3C tutorial on complex images](https://www.w3.org/WAI/tutorials/images/complex/) is about text on web pages. Using its order for speech is our step.
- **Login codes.** [RFC 6238](https://www.rfc-editor.org/rfc/rfc6238.html), read in parts, recommends a new code every 30 seconds and a fixed limit for clocks that drift. Accepting one older code is the choice in our example.
- **Meanings.** The Longman Dictionary of Contemporary English: [to be fair](https://www.ldoceonline.com/dictionary/to-be-fair), [in favour of](https://www.ldoceonline.com/dictionary/favour), [bring, "which brings me to"](https://www.ldoceonline.com/dictionary/bring), [black and white](https://www.ldoceonline.com/dictionary/black-and-white), [up to a point](https://www.ldoceonline.com/dictionary/up-to-a-point), [I stand corrected](https://www.ldoceonline.com/dictionary/i-stand-corrected), and [to cut a long story short](https://www.ldoceonline.com/dictionary/to-cut-a-long-story-short). Wiktionary, which volunteers edit, has [long story short](https://en.wiktionary.org/wiki/long_story_short) as a short form of both long versions.
- **The loan figures** are our own sums: 4,000,000 rupees, 9 percent a year, 240 equal payments of 35,989 rupees. The early payment is made right after the 12th or the 120th payment, and the monthly payment stays the same.

The three depths, the comparison steps, the shape of the story, and the five-minute exercises are our choices. We found no test of them as a set.

**To listen.** Take a recorded science programme, or an interview with a researcher. Pause it after each comparison. Say which one property it carries, and where it would break. The app is silent, so play it outside the app. Without sound, do it with a newspaper article on a medical subject.

---

## 12. Interview Questions with Answers

**Q: Your father asks why the bank wants a login code when he already has a password. What do you tell him?**
**Short:** "The login code is a second check. Somebody can steal your password, but they don't have your phone."

Say "The login code is a second check. Somebody can steal your password, but they don't have your phone." It answers the "why", and it uses only things that he can touch. How the code is made would only worry him. If he wants to know more, he'll ask, and then you can go one step deeper.

**Q: Your product manager has to decide how often the app asks for a login code. What do you tell her?**
**Short:** "If we ask for the login code only on a new phone, people see it once per phone. The risk is a stolen phone."

Say "If we ask for the login code only on a new phone, people see it once per phone. The risk is a stolen phone." She gets one option and what it costs, so she can weigh it. How the code is calculated doesn't change her choice. Have the second option ready, a code at every login, with its cost too.

**Q: A new engineer has to write the check for the login code. What does he need to hear?**
**Short:** "There's a new login code every 30 seconds. We also accept the one before it, since the clocks on phones drift."

Say "There's a new login code every 30 seconds. We also accept the one before it, since the clocks on phones drift." He gets a number, a rule, and the reason for the rule. With the reason, he won't "fix" it later. The comparison that you'd use for your father would slow him down.

**Q: You've told your father about the login code, and you want to be sure that he'll never read it out to a caller. What do you ask?**
**Short:** "Say a man calls, says he's from the bank, and asks for the login code. What do you tell him?"

Say "Say a man calls, says he's from the bank, and asks for the login code. What do you tell him?" He has to use the idea on a real case, and that's where you hear if it stuck. "Is it clear?" would get a yes. The answer that you want is "Nothing, I hang up." If you get another one, explain it once more in other words.

**Q: You're on the phone with a colleague who can't open your diagram: three boxes, a shop, a queue, and a warehouse. How do you start?**
**Short:** "The diagram has three boxes in a row. From left to right: the shop, the queue, the warehouse."

Say "The diagram has three boxes in a row. From left to right: the shop, the queue, the warehouse." The number and the shape come first, so he can draw it while you talk. Then he knows how much is coming. Don't start with the arrow that worries you, because he has nowhere to put it yet.

**Q: Your colleague on the phone has your diagram of three boxes in his head. Now you want him to see where it's slow. What do you say?**
**Short:** "In the diagram, look at the arrow between the last two boxes, from the queue to the warehouse. That's the slow part."

Say "In the diagram, look at the arrow between the last two boxes, from the queue to the warehouse. That's the slow part." You give the place first, and then what's wrong with it. Both ends of the arrow have a name. "It's slow here" would leave him searching.

**Q: Halfway through your diagram with three boxes, your colleague on the phone says "Sorry, I'm lost." What do you say?**
**Short:** "No problem. Which of the boxes did you get to in the diagram?"

Say "No problem. Which of the boxes did you get to in the diagram?" You go back only as far as you must. If you start from the beginning, he hears again what he already knows. If he can't name a box, then do start again, with the shape.

**Q: You've described your diagram of three boxes on the phone. You want to know if your colleague has the right picture. What do you ask?**
**Short:** "Say the warehouse stops for an hour. Which of the boxes in the diagram do the orders pile up in?"

Say "Say the warehouse stops for an hour. Which of the boxes in the diagram do the orders pile up in?" He can only answer it with the right picture in his head. The answer is the queue. "Can you picture it?" gets a friendly yes, and you'd find out tomorrow.

**Q: Vivek runs a flower shop and has never heard of a backup. You want to compare it to a photo. How do you start?**
**Short:** "Think of the backup as a photo of your order book, taken every night after you close."

Say "Think of the backup as a photo of your order book, taken every night after you close." The property is that it shows the state at one moment, and a photo does that. He owns an order book, so the picture is his own. Leave the word "snapshot" out until he needs it.

**Q: Vivek likes your picture of the backup as a photo of his order book. But he now thinks that he couldn't work with it after a fire. What do you say?**
**Short:** "That's where the comparison with a photo breaks down. You can't write in a photo, but we can turn a backup into a working order book."

Say "That's where the comparison with a photo breaks down. You can't write in a photo, but we can turn a backup into a working order book." You name the false part and put the true one in its place. If you leave it, he'll make plans on the false part. After this, use the real word.

**Q: You compared a backup to a photo of Vivek's order book. Now he asks if the photo could be blurry, and who holds the camera. You want to drop the comparison altogether. What do you say?**
**Short:** "Let's forget the photo. Your backup is a full copy of your orders, and the computer makes it at two every night."

Say "Let's forget the photo. Your backup is a full copy of your orders, and the computer makes it at two every night." When people ask about the picture itself, it has stopped helping. Drop it in one friendly sentence and say the thing directly. Answering the camera question would only add to a story that isn't real.

**Q: You compared a backup to a photo of Vivek's order book, taken at night. You want to see if he knows what it can't save. What do you ask?**
**Short:** "Say you write down an order at noon, and the book burns at five. Is that order in the backup, the photo from last night?"

Say "Say you write down an order at noon, and the book burns at five. Is that order in the backup, the photo from last night?" The right answer is no, and he can work it out from the picture. A question about the limit is a better test than one about the main idea. If he says yes, go back to "every night".

**Q: At a residents' meeting, you're asked if the street should be closed to cars on Sundays. You're for it. What do you say?**
**Short:** "I'm in favour of closing the street on Sundays. The children have nowhere else to cycle."

Say "I'm in favour of closing the street on Sundays. The children have nowhere else to cycle." Your view comes first, then one reason that people can picture. A list of five reasons gives the others four weak ones to attack. If you like, add what would change your mind.

**Q: Hassan wants the street closed to cars on Saturdays and Sundays. You'd support only one of the two days. What do you tell him?**
**Short:** "I'm with you on Sundays. On Saturdays, the shops in the street get their deliveries, so I'd leave it open."

Say "I'm with you on Sundays. On Saturdays, the shops in the street get their deliveries, so I'd leave it open." He hears exactly what you share and where you stop. "Yes, but" would sound like a no to all of it. Give the reason for the second half only, since you agree on the first.

**Q: You want the street closed to cars on Sundays, and somebody asks if anything could change your mind. What do you say?**
**Short:** "Yes. If ambulances lost time on Sundays, I'd want the street open again."

Say "Yes. If ambulances lost time on Sundays, I'd want the street open again." You name one fact that somebody can check. That tells people that they can talk with you, and what to bring. "I'm open to other views" sounds nice and gives them nothing to do.

**Q: You used to want the street closed to cars on Sundays, and now you don't. What do you say at the next meeting?**
**Short:** "I was for closing the street on Sundays. What changed my mind was Mrs Rao: her taxi can't get to the door."

Say "I was for closing the street on Sundays. What changed my mind was Mrs Rao: her taxi can't get to the door." Old view, then the fact that moved you. Without the fact, it looks as if somebody talked you round. You don't have to apologise for it.

**Q: Emre asks if he should put solar panels on his roof. You know next to nothing about them, but you'd like to help. What do you say?**
**Short:** "I don't know much about solar panels. Is there shade on your roof in the afternoon? I'd find that out first."

Say "I don't know much about solar panels. Is there shade on your roof in the afternoon? I'd find that out first." You say where your knowledge stops, and you still give him something to do. An outsider's question can be more useful than a weak opinion. Don't go on from there into advice.

**Q: Emre says that his solar panels will make as much power on cloudy days as on sunny ones. You think that's wrong, but you're no expert. What do you say?**
**Short:** "Correct me if I'm wrong, but don't solar panels make less power when it's cloudy?"

Say "Correct me if I'm wrong, but don't solar panels make less power when it's cloudy?" You put your doubt on the table and leave him room to know better. "That's wrong" is hard to take back if he turns out to be right. Keep your tone curious, or it sounds like a trap.

**Q: Emre asks what solar panels for his roof would cost. You have no idea. What do you say?**
**Short:** "I have no idea what solar panels cost. Lucy had some put on last year, so ask her what she paid."

Say "I have no idea what solar panels cost. Lucy had some put on last year, so ask her what she paid." It's a plain "I don't know" with a next step. If you name a figure to be polite, he may repeat it at home as a fact. "No idea" sounds more sure of itself than a weak guess.

**Q: You told Emre that solar panels make nothing at all on cloudy days. He shows you last week's numbers from his roof, and you were wrong. What do you say?**
**Short:** "Well, I stand corrected. I thought solar panels made nothing when it's cloudy."

Say "Well, I stand corrected. I thought solar panels made nothing when it's cloudy." You admit it in one short sentence and name what you believed. It's a little formal, so a smile helps. "Yes, but usually" would make you argue with his numbers.

**Q: You're about to tell friends the whole story of how your cat ended up in a neighbour's car, and you don't want to give the end away. What's your first sentence?**
**Short:** "Last Sunday at six in the morning, I rang a neighbour's bell in my pyjamas and asked if he'd seen our cat."

Say "Last Sunday at six in the morning, I rang a neighbour's bell in my pyjamas and asked if he'd seen our cat." It has a time, a place, and a problem, and it doesn't give away the car. "I have a really funny story about my cat" makes people wait and judge. Start inside the scene.

**Q: You're telling friends how you searched for your cat and rang every neighbour's bell. Now comes the turn of the story. What do you say?**
**Short:** "Then our neighbour calls me from Nashik and says, 'I think your cat's in my car.'"

Say "Then our neighbour calls me from Nashik and says, 'I think your cat's in my car.'" After this sentence, everything is different, and that's what makes it the turn. Give his own words and don't sum them up. Pause for a second before you go on.

**Q: You're telling friends how your cat ended up in a neighbour's car, and the food arrives. How do you finish in one sentence?**
**Short:** "Long story short, the cat fell asleep in a neighbour's car and woke up in Nashik."

Say "Long story short, the cat fell asleep in a neighbour's car and woke up in Nashik." You skip the search and give the result, so nobody has to choose between you and the soup. Don't use it at the start of a long version. People take you at your word.

**Q: You've told friends the whole story of how your cat ended up in a neighbour's car. What's a good last sentence?**
**Short:** "So now our neighbour doesn't start his car until he's seen our cat."

Say "So now our neighbour doesn't start his car until he's seen our cat." It shows what's different since then, as a picture. "So yeah, that was crazy" tells people what to feel and lets the story fade. After the last sentence, stop, and let them laugh.

**Q: How do you decide how deep an explanation should go?**
**Short:** By what the listener will do next: nod, decide, or build it. How clever they are doesn't matter.

By what the listener will do next: nod, decide, or build it. How clever they are doesn't matter. A person who nods needs the effect, one who decides needs the cases and the cost, and one who builds needs the steps. If you don't know, ask: "Is this for you, or do you have to set it up?"

**Q: You explain one idea at three depths. How can you tell that it's still the same idea?**
**Short:** One claim is true in all three versions, for example "you're charged once", even if the words change.

One claim is true in all three versions, for example "you're charged once", even if the words change. Everything else may go in or out. If you can't find that claim, you've explained three different things. Write it down before you choose the details.

**Q: What makes "a spare tyre" a bad comparison for a live copy of a database?**
**Short:** It carries the wrong property. A spare tyre survives damage to the first one, while the live copy repeats each mistake.

It carries the wrong property. A spare tyre survives damage to the first one, while the live copy repeats each mistake. The listener would feel safe exactly where he isn't. Before you use a comparison, ask what a sensible person would conclude from it. Then check if that's true.

**Q: In the zipper study, what happened after people had to explain how such things work?**
**Short:** They rated their own understanding lower than before they had tried to explain it.

They rated their own understanding lower than before they had tried to explain it. Rozenblit and Keil had 16 graduate students write step-by-step explanations, and a second group of 33 undergraduates showed the same pattern. So test yourself aloud before a talk. If you get stuck, look up the step before you look for a better word.

**Q: What does the 2013 study on political views suggest if you want to look again at your own opinion?**
**Short:** Explain step by step how the plan would work. In the study, that made views more moderate, and listing reasons didn't.

Explain step by step how the plan would work. In the study, that made views more moderate, and listing reasons didn't. The subject was political policies, so using it for office questions is our step. Before you defend a plan, tell yourself what happens on day one, day two, and day three.

**Q: What does "to be fair" do in "He's always late. To be fair, he lives two hours away"?**
**Short:** It adds something that partly excuses the person who's just been criticised.

It adds something that partly excuses the person who's just been criticised. Longman describes it that way. So a criticism has to come before it. The stress is on "fair". If you start a talk with it, the listener wonders whom you're defending.

**Q: What's the difference between "I'm with you so far" and "I'm with you up to the price"?**
**Short:** The first means "I follow you". The second means "I agree until we come to the price".

The first means "I follow you". The second means "I agree until we come to the price". "With you" can carry both senses, so the words after it have to make it clear. If you only want to show that you're following, "okay, I follow" can't be taken as a yes.

**Q: You practise by comparing two things. Why on one property, and not "which is better"?**
**Short:** One property makes you find a real difference. "Better" lets you escape into pros and cons.

One property makes you find a real difference. "Better" lets you escape into pros and cons. Take a bus and a train, on what happens if you miss one. The answer has to be concrete. It's a drill of our own, and it takes one minute.

**Q: You define "late" as "after the agreed time". How do you test whether the definition is good?**
**Short:** Look for a case that breaks it. A guest who comes to a party ten minutes after the agreed time isn't really late.

Look for a case that breaks it. A guest who comes to a party ten minutes after the agreed time isn't really late. So the definition is too wide. A better one is "after the time when people expect you". Do this with one everyday word a day, and the first try will nearly always break.

---

## 13. Best Practices

- Before you explain, finish this line: "After this, she'll..." The verb gives you the depth.
- Write down the one claim that stays true at every depth.
- Keep three comparisons ready for your own work, each with its break. Test them on a person outside your field.
- Say "here's where that breaks down" in the same breath as the comparison.
- For a picture: shape, start, path, reason to care.
- Delete "here", "there", and "this one" from anything that you describe on a call.
- Replace "Is it clear?" with one small case. Prepare it, because it's hard to invent on the spot.
- With each opinion, say the fact that would change it.
- When you change your mind, name the fact that did it.
- Say "I don't know" in the first five words, and not after two minutes.
- Collect one small story a week. Write down only the turn and the last sentence.
- Once a week, explain one thing from your job to somebody who doesn't work in it. Let them stop you.

---

## 14. Case Study

**The scene (example).** Ishaan looks after a school's app. On the day of the exam results, he gets a call from Mrs Thomas, who runs the school office. Forty parents are waiting to speak to her. She asks, "Why are some parents still seeing last term's marks? And what do I tell them?"

**What Ishaan knows.** To keep the app fast, each marks page is saved as a copy, and a new copy is made every 30 minutes. The new marks went in at 10:00. The last old copies were made at 9:55, so a few parents will see old marks until 10:25. It's 10:10. He can switch the copies off, and then each parent sees the new marks at once. With so many people looking, the app would get slow, maybe ten seconds for a page.

**First take, 45 seconds**

> "Okay, so, that's the cache. We've got a cache in front of the database, with a TTL of thirty minutes, so what they're seeing is stale data. It's like, um, when you go to a library, and the book's been updated, but the library still has the old edition, and then they have to order the new one. It'll expire. I could turn it off, but then all the load goes to the DB. It's not really a bug, it's by design. Is it clear?"

**What Mrs Thomas understood.** Something's old, a library has to order something, and he says that it's not a bug. She said, "Yes, thank you," and told the parents that new marks had been ordered.

**What went wrong**

- **The depth.** She has to do two things: tell parents something, and choose. He explained the mechanism.
- **Three words** that she doesn't know, in the first two sentences: cache, TTL, stale.
- **The comparison carries the wrong property.** In a library, a new edition may take weeks. Here it takes minutes, and by itself.
- **The choice is hidden.** "I could turn it off" is the only thing that she can decide, and it sounds like a side remark.
- **The check.** "Is it clear?" got a yes from a person with forty calls waiting.

**The thinking.** What will she do next? Speak to parents, and decide. So she needs the effect in a sentence that she can repeat, and the choice with its cost. The property for a comparison: a copy that's changed at fixed times. In her world, that's the notice board in the corridor.

**Second take**

> **Ishaan:** "The new marks are in, and they're right. Some parents see an old copy, and it'll change by itself by 10:25. Think of it as the notice board in your corridor: the marks are ready in the office, but somebody only puts up a new sheet every half hour."
>
> **Mrs Thomas:** "So can't somebody run and put it up now?"
>
> **Ishaan:** "Good question, and that's where the comparison breaks down. I can switch the copies off, and then everybody sees the new marks at once. But with this many people, the app gets slow, about ten seconds for a page. So it's your choice: fifteen more minutes of old marks for some, or a slow app for everybody."
>
> **Mrs Thomas:** "What would you do?"
>
> **Ishaan:** "I'd wait. It's only fifteen minutes. I'd change my mind if parents are deciding something on these marks this morning."
>
> **Mrs Thomas:** "No, that's next week. We'll wait."
>
> **Ishaan:** "Okay. So if a parent calls now and sees old marks, what'll you tell him?"
>
> **Mrs Thomas:** "That the new ones are there, and to look again at half past ten."

**What changed**

- The first sentence takes away the worst fear: the marks are right.
- The time that she can repeat, 10:25, is in the second sentence. She made it half past ten, which is even better for a phone call.
- The comparison comes from her own corridor. It carries one property, a sheet that's changed at fixed times. When she built on it, he said where it breaks and went over to the real choice.
- The choice has two sides, each with its cost.
- His opinion has a reason and an edge. She could check the edge in two seconds.
- His last question tested the one thing that mattered: what she'd say on the phone.

He never used the word "cache". If she asks for its name, he can tell her.

**The same facts as a message**

> "Hello Mrs Thomas, the new marks are in the app and they're correct. Some parents still see an old copy until 10:25. Please ask them to look again at 10:30. I can make the new marks show at once, but then the app gets slow for everybody. I'd wait. Is that all right with you?"

**Your turn (5 minutes).** Take one thing from your own work that somebody outside it has asked you about. Keep names and company details out of it.

1. Finish the line: "After this, he'll..." Nod, decide, or build?
2. Write the one claim that has to be true at every depth.
3. Find a comparison in his day. Write its one property, and the place where it breaks.
4. Say it in 40 seconds, with the break. Record it, or say it to the wall.
5. Write the small case that you'd ask at the end. If you can't think of one, you may not know yet what you want him to understand.
