# The Question After the Demo

## Intuition

> A question that you can't answer costs you ten seconds. An answer that you made up costs you the next time that you say yes.

This case is about the minute after a good demo. The speaker is well prepared, the screens work, and the customer likes them. Then somebody asks for the one thing that she never looked at. She freezes. To get out of the silence she says something that sounds right, and one question later she has said yes to something that isn't true.

In the second take she still doesn't know the answer. She says which half she knows, who knows the rest, and when they'll have it. She also asks one question back, and it turns out to be the most useful minute of the call.

You'll see:

- the freeze and the bluff in full, with what each person understood
- how one small "yes" travelled to forty stores
- what goes on in the three seconds before the better answer
- how to go on when the person asks again
- a drill that brings unexpected questions to your own demo

The phrases for "I don't know" and for a guess have their entries on [meetings, calls, and quick replies](../meetings_calls_and_quick_replies/meetings_calls_and_quick_replies.md). This page shows them under pressure. The first ten seconds after a blank are on [fluency, pauses, and confidence](../fluency_pauses_and_confidence/fluency_pauses_and_confidence.md).

---

## 1. The Scene & What Is at Stake

**Everything here is an invented example.**

A team in Chennai has built an app that plans the shifts for a group of supermarkets in Denmark. If somebody calls in sick, the store manager taps on the empty shift, and the app shows three colleagues who could come in. The manager calls the first one.

It's Tuesday, 6:30 p.m. in Chennai and 2 p.m. in Copenhagen. Harini gives the demo. She has built the screens, and she has practised for two evenings.

The demo goes well. She takes a sick call at the bakery counter, taps, and three names come up. Lars says, "That's nice. That's really nice." After 25 minutes she stops sharing her screen and asks if there are any questions.

**What's at stake**

- Lars wants to tell all forty store managers about the app this week. He'll use what he hears in this call.
- Birgit's store starts with it in two weeks. If it goes well, the other 39 follow.
- For the people in the stores, an extra shift is either money or a lost Saturday. Who gets asked first isn't a detail for them.

**What Harini knows, and what she doesn't.** The list shows only people who are free on that day and trained for that counter. She's sure of that, because she tested it. Who comes first in the list, and why, she doesn't know. A colleague, Prakash, wrote that part. She has seen the names in an order and never asked about it.

---

## 2. The People and What Each One Hears

| Person | What they want from the answer | What they listen for |
|--------|--------------------------------|----------------------|
| **Harini**, developer, Chennai | To keep the good feeling of the demo | Danger |
| **Birgit**, manages a store in Aarhus | A sentence that she can say to her staff | "How" and "why", in plain words |
| **Lars**, responsible for all forty stores, Copenhagen | Something for his note to the managers | A yes that he can write down |
| **Nikhil**, Harini's lead, Chennai | A happy customer, and no surprises later | If what she says is true |

Birgit isn't trying to catch anybody. She likes the app. She asks because her staff will ask her on the first day, in the break room, and she'll be standing there alone.

Harini hears something else: *you missed something, and now everybody can see it.* That difference explains most of the first take.

Prakash isn't on the call.

---

## 3. First Take

A dot in brackets is a short stop. A number is a longer one, in seconds.

### The question

> **Harini:** So that's the whole flow. Any questions?
>
> **Birgit:** Yes, one. My staff will ask me this on the first day. When somebody's ill, I get three names. How does it decide who's at the top?
>
> **Harini:** (5)
>
> **Nikhil:** Harini, I think you're on mute.
>
> **Harini:** No no, I'm here, I'm here. Sorry. So, um, that's a, that's a very good question, actually.

What they understood:

- **Birgit:** it's a good question. The answer will come now.
- **Lars:** nothing yet. He's writing "3 names" in his notes.
- **Nikhil:** she doesn't know.
- **Harini:** five seconds felt like a minute, and now they've noticed. In her head there's one sentence: *I built this, I should know this.*

### The fog

> **Harini:** So the, the list is, (.) so basically, how it decides is, um, there's an algorithm.
>
> **Birgit:** An algorithm.
>
> **Harini:** Yes. It takes multiple parameters. Like the, the availability, and the skills, and, (.) and some other factors also. It's quite optimised. So the top one is the, the best match.
>
> **Birgit:** Best in what way? I've got a colleague, Mette. She always says yes. Will she be at the top every time?

What they understood:

- **Birgit:** nothing that she could say in the break room. So she asks again, with a person in it.
- **Lars:** it's optimised. That sounds good.
- **Nikhil:** availability and skills are right. "Some other factors" is new to him.
- **Harini:** the second question is worse than the first. A real name makes "it depends" impossible.

### The yes

> **Harini:** No no, not every time. It takes care of that. It's, like, it's balanced automatically.
>
> **Lars:** So it counts how many extra shifts each person has already done?
>
> **Harini:** (2) Um, yes. Yes, it should be. It considers that.
>
> **Lars:** Great. That's important for us. I'll put it in my note to the stores.
>
> **Harini:** Sure, sure. (.) Any other questions? No? Okay, thank you so much, everyone. Thank you.

What they understood:

- **Birgit:** Mette is safe. She's relieved.
- **Lars:** the app counts extra shifts and shares them out. He has it from the developer.
- **Nikhil:** he isn't sure about that. He types to Harini, "does it??" The call ends before she sees it.
- **Harini:** it's over.

### Where the yes went

The person who lives nearest to the store comes first. The app doesn't count anything. Mette lives across the street.

```mermaid
sequenceDiagram
    participant H as Harini
    participant N as Nikhil
    participant L as Lars
    participant S as Forty stores
    participant B as Birgit
    H->>L: Yes, it should be. It considers that.
    Note over L: Writes down: counts extra shifts
    L->>S: The app shares extra shifts out evenly.
    Note over B: Thinks Mette is safe
    Note over S,B: First three weeks: nine calls to Mette
    B->>L: Why is it always Mette?
    L->>N: Please confirm each line from the demo.
```

Birgit's store started, and Mette was asked nine times in three weeks. The break room had read the note, so people asked Birgit why the app was broken. It worked exactly as it had been built.

Lars had to write to forty managers again. Then he sent Nikhil a list of everything that he'd noted in the demo and asked him to confirm each line. All the other lines were true. Going through them still took two days, and the start in the other stores moved back by a month.

---

## 4. What Went Wrong, Line by Line

### Two different problems

**The freeze** did hardly any harm. Five seconds of silence on a call are awkward, and Nikhil's guess about the mute button was the worst of it. Nobody in Denmark remembered it.

**The bluff** did all of it. And it didn't start with a lie. It grew step by step, and each one was a little more than the one before.

| She said | What it was | What it did |
|----------|-------------|-------------|
| "That's a very good question, actually" | A few seconds of time | Fine once. But it promises an answer |
| "There's an algorithm" | A word in place of an answer | Birgit repeats it. That's a polite way to say "and?" |
| "Multiple parameters, availability, skills" | True. It's the half that she knows | It could have been a good answer. She hides it between two empty words |
| "And some other factors also" | The first thing that she doesn't know | It sounds like more knowledge, and it's a gap |
| "Best match" | A guess | It invites the next question: best in what way? |
| "It's balanced automatically" | A wish | Birgit hears a fact about Mette |
| "Yes, it should be. It considers that" | A yes to something that Lars made up | He writes it down |

### The yes that she didn't notice

Look at the last step again. Lars asked, "So it counts how many extra shifts each person has already done?" That was his idea. He'd tried to make sense of "balanced". She only had to say yes to make it real.

This is the most dangerous kind of question after an unclear answer: the other person finishes it for you, in a clear sentence, and offers it back. It feels like help. If you say yes, their guess has become your statement.

"It should be" is a second trap. She meant "I think so, I'd expect it to". To Lars, who heard "yes" in front of it, it sounded like a yes. If you aren't sure, the unsure word has to come first and stand alone. How words such as "should" and "probably" are heard is the subject of [hedging, commitment, and disagreement](../../soft_skills/hedging_commitment_and_disagreement/hedging_commitment_and_disagreement.md).

### What did no harm

- **"No no, I'm here, I'm here", and the "also" in "some other factors also".** Everyday Indian English, and everybody understood it. The factors did the harm, not the "also".
- **The "um" and the restarts.** They told people that she was looking for something. That was true.
- **Not knowing.** Nobody on the call would've thought less of her. The order of three names was another person's work.

### What Nikhil could have done

He knew after five seconds. He could have come in after "there's an algorithm" with one sentence: "Harini, shall we check that with Prakash and send it to them tomorrow?" It gives her a way out, and it doesn't correct her in front of the customer. A chat message to somebody who's talking comes too late.

---

## 5. Second Take

It's the same demo, and the same question. She doesn't know more than before.

### Three seconds of thinking

**The first thought is the same:** *I built this, I should know this.* She can't stop it from coming. She can leave it there and ask another question: *What does Birgit need?*

Birgit needs a sentence for her staff. A wrong sentence is worse for her than no sentence, since she's the one who'll stand in the break room.

**Then she sorts.** She doesn't look for an answer. She looks for the line between what she knows and what she doesn't.

```mermaid
flowchart LR
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    ask(["Who's at<br/>the top?"]) --> known("What have<br/>I seen?")
    ask --> gap("What have I<br/>not seen?")
    ask --> who("Who knows<br/>the rest?")
    known --> sayKnown("Free that day,<br/>trained for it")
    gap --> sayGap("The order of<br/>the three")
    who --> sayWho("Prakash,<br/>by noon tomorrow")
    class ask io
    class known,gap,who base
    class sayKnown,sayGap,sayWho req
```

The test for "What have I seen?" is a hard one: *have I seen it work, or have I read it in the code?* She has seen that untrained people don't show up in the list. She has never seen anything get "balanced".

**Then the first sentence.** "I know half of that." It tells Birgit what kind of answer is coming, and it stops Harini from filling the other half.

That's a lot for three seconds. It works because she's prepared one part before the call. On her notes there's a line: *How the list is made, data, prices: Prakash knows. Answer by noon next day.* She didn't foresee the question. She only wrote down who knows what she doesn't.

### The call

> **Harini:** So that's the whole flow. Any questions?
>
> **Birgit:** Yes, one. My staff will ask me this on the first day. When somebody's ill, I get three names. How does it decide who's at the top?
>
> **Harini:** Let me think about that for a second. (3) Okay, I know half of that. The app shows only people who are free that day and trained for that counter. You saw it with the bakery. But why one of the three comes first, that I don't know. My colleague Prakash built that part. I'll ask him tomorrow morning, and you'll have the answer by noon, your time.

What they understood:

- **Birgit:** three free, trained people. That's half a sentence for the break room, and she knows when she'll get the rest.
- **Lars:** the order is open. He puts a question mark next to it.
- **Nikhil:** good. He writes "Prakash, order, noon" for himself.
- **Harini:** the hard part took half a minute, and it's done.

### Birgit asks again

> **Birgit:** Hm. It's just, I've got a colleague, Mette. She always says yes. Will she be at the top every time?
>
> **Harini:** I can't rule that out. So let me put it to Prakash exactly like that: does the app look at how often somebody has been asked?
>
> **Lars:** I'd assumed that it does. I was going to tell the stores that it shares the shifts out evenly.
>
> **Harini:** Could you hold off on that line until tomorrow? Everything else that you saw today, you can tell them.
>
> **Lars:** Fair enough.

She doesn't change her answer when the question comes a second time. It gets more exact. "I can't rule that out" is true, it's short, and it warns Birgit without frightening her.

And she stops Lars. That's the bravest line in the scene, and it's also the most useful one, since his note goes to forty stores. She gives him something in return: the rest is safe.

### The question back

> **Birgit:** And if it doesn't look at that?
>
> **Harini:** Then I'll tell you so tomorrow, and we'll see what can be done. I don't want to promise anything today. But tell me one thing, Birgit. What would be fair, for your people? Each one in turn?
>
> **Birgit:** No, not in turn. The one with the fewest extra shifts this month should come first. That's how I do it on paper.
>
> **Harini:** Fewest extra shifts this month. Okay, I've noted it. Nikhil, anything from your side?
>
> **Nikhil:** No, that's right. We'll send it to both of you in writing.

Now Harini has more than a question for Prakash. She has the rule that the stores already use, from the person who uses it.

### The next morning

Prakash says, "It's by distance. Nearest first. It doesn't count anything." Harini feels cold for a moment, because she nearly said something else yesterday. Then she asks him what it would take to sort by extra shifts. The number of shifts is already in the database. He needs three days.

---

## 6. Why the Second Take Works

- **She says what the silence is.** "Let me think about that for a second" costs two seconds, and nobody looks for the mute button. Other ways to buy time are on [thinking before and while speaking](../thinking_before_and_while_speaking/thinking_before_and_while_speaking.md).
- **"I know half of that" comes before the half.** Birgit doesn't have to find the hole by asking.
- **The known half is concrete, and they've seen it.** "You saw it with the bakery" brings back the good demo. The gap stands next to something solid.
- **"That I don't know" is a full sentence with a full stop.** There's no "actually", no laugh, and no reason why she can't know it.
- **The gap has a name and an hour.** With only "I'll check and get back to you", they'd have to trust a phrase. With Prakash and noon, they can plan.
- **She doesn't say yes to Lars's guess.** She turns his sentence into the question for Prakash.
- **The question back is a real one.** She needs the answer. It isn't a trick to win time, and she asks it only after she has given her own answer.
- **She refuses to promise the change.** That's one less guess to repair tomorrow.

### How it sounds

She speaks as she did in the demo, only a bit slower. "Why one of the three comes first, that I don't know" puts the topic in front and picks it up again with "that". It's clear, and it gives the weight to "don't know". She could also say "I don't know why one of the three comes first". Both are fine on this call.

Her sentences are short because she has no time for long ones. "My colleague Prakash built that part." Who does what, and then a full stop. There's more on that in [building sentences aloud](../building_sentences_aloud/building_sentences_aloud.md).

### What if the blank is total?

Sometimes there's no half. Your head is empty, and even the question has gone. Then say that: "Sorry, could you say the question once more? I want to get it right." You get ten seconds, and you'll probably hear it better the second time. It works once.

---

## 7. Phrases to Keep

The phrases that have a full entry elsewhere are linked to their page.

- **"I know half of that."** Use it when you do know a part. Say the part at once, and then the gap.
- **"Why it does that, I don't know. My colleague built that part."** It's a fact about the work and not an excuse. Don't add "so it's not my area" in front of a customer.
- **"You saw it with the bakery."** Point to something that people have seen. It backs up your answer better than an adjective does.
- **"I can't rule that out."** For a worry that may be right. It's weaker than "yes" and more honest than "I don't think so".
- **"Let me put it to him exactly like that."** The person hears that their own question will arrive, and not a softer one.
- **"Could you hold off on that line until tomorrow?"** For somebody who's about to pass on a thing that you haven't checked. Give the time, and say what they can use already.
- **"I don't want to promise anything today."** Say it in a friendly voice, with the next step right after it.
- **"What would be fair, for your people?"** Any short question that makes the other person describe what they need.
- **"Let me think about that for a second."** Entry: [thinking before and while speaking](../thinking_before_and_while_speaking/thinking_before_and_while_speaking.md).
- **"I don't know, but I'll find out."** and **"Off the top of my head"**. Entries: [meetings, calls, and quick replies](../meetings_calls_and_quick_replies/meetings_calls_and_quick_replies.md).

Four that a bluff usually starts with. If you hear one of them in your own voice, stop at the end of the sentence and sort:

- "There's an algorithm for that."
- "It depends on multiple factors."
- "It takes care of that."
- "Yes, it should be."

---

## 8. The Same Scene in Writing

### The answer at noon

This is what Harini sends on Wednesday, at 11:40 in Copenhagen.

> Hi Birgit, hi Lars,
>
> You asked how the app decides who's at the top of the three names. **The person who lives nearest to the store comes first.** The app doesn't look at how many extra shifts somebody has done. So yes, Mette would be at the top almost every time.
>
> Birgit, you said that the person with the fewest extra shifts this month should come first. We can change it to that. Prakash needs three days, so it would be ready before your store starts.
>
> Lars, shall we go ahead? If you say yes by Friday, you can tell the stores that extra shifts are shared out by that rule.
>
> Harini

- **The answer is in the second sentence,** in words for a break room.
- **She doesn't soften the bad part.** "So yes, Mette would be at the top" answers Birgit's own question, with Birgit's own example.
- **The change is an offer with a cost and a date.** On the call she had refused to promise it. Now she knows what it takes.
- **Lars gets the sentence that he can write,** and the condition for it.

### If the noon answer isn't ready

Prakash is ill, and nobody else knows. Write at noon all the same.

> Hi Birgit, hi Lars, I don't have the answer on the three names yet. Prakash is ill today, so I'm reading his code myself. You'll have it by Thursday noon. Lars, please keep that line out of your note until then.

You promised a message by noon, and this is one. If you're silent, they learn that your times don't count.

### If you've already bluffed

This is Harini after the first take, once she has read Nikhil's "does it??".

> Hi Lars, I have to correct something from the demo. I said that the app counts how many extra shifts each person has done. I wasn't sure when I said it, and I should have told you. I'm checking it with Prakash now. Please don't put it in your note yet. You'll have the right answer by noon tomorrow.

Send it within the hour. It's uncomfortable, and it takes two minutes. A few weeks later, it's a second note to forty stores. She says once what was wrong, and she doesn't explain how nervous she was.

---

## 9. Variations

**You have a good guess, and they need something now.** Say the label first, and then the guess: "I'm guessing now: I think it's by distance. Please don't use that until I've checked." If you aren't sure that they'll keep the label, don't give the guess. In a call where somebody is writing a note to forty stores, Harini keeps hers.

**Somebody else on the call knows.** Give it to them with the question, so that they get a moment: "Prakash built that part. Prakash, Birgit's asking what puts one of the three names at the top." Don't just say "Prakash can answer that". He may have been reading his mail.

**The question has nothing to do with your demo.** "Can it also do the holiday plan?" Then say what it does, and pass the wish on: "Not today. It plans shifts, and it doesn't know about holidays. I'll tell the product team that you asked." Don't say "that's in the pipeline" unless it is.

**The question sounds like an attack.** "So you've built this, and you don't know how it works?" Answer the fact in it, not the tone: "I built the screens. The order of the names is Prakash's part, and I should have asked him before today. You'll have it by noon." One "should have" is enough.

**You know the answer, and it's bad.** Then there's nothing to find out, and "let me check" would be a bluff too. "It's by distance, and it doesn't count extra shifts. So Mette would come up every time. I'd like to hear how you do it now."

**Your own lead bluffs for you.** Nikhil jumps in with "Yes, of course it's balanced." Don't contradict him with "No, that's wrong". Try "Let's check that one with Prakash before Lars writes it down." It's about the note, and he can agree with it.

**It's an interview, not a customer.** "How does the garbage collector in that language work?" The same three parts fit: what you know, where it ends, and how you'd find out. "I know that it stops the program for short moments, since I've seen it in our graphs. How it chooses what to clean, I'd have to look up." Nobody expects a message by noon, so the third part is what you'd do next.

**You remember the answer five minutes later.** Go back to it: "Birgit, I can answer your question about the names now." It's fine, as long as you're sure this time.

---

## 10. Your Turn

Use your own work. The first round takes about fifteen minutes. You need a timer and paper. A recorder helps, and a colleague helps more. The app is silent, so it can't ask you the questions. The version without a partner is in step 3.

Record only your own voice. Leave out customer names and anything that isn't public.

**1. Your last demo (2 minutes).** Take something that you've shown, or could show, to people outside your team. Write its name, and three things that it does.

**2. The edges (4 minutes).** For each of the three things, write one question that you couldn't answer today. These starts help:

- "How does it decide...?"
- "What happens if...?"
- "Who else can see...?"
- "How many ... can it take?"
- "Why does it ... and not ...?"

Next to each question, write a name: who would know?

**3. The questions come (4 minutes).** Give the questions to a colleague, who picks three and asks them in any order. Alone, write each one on a slip of paper, turn the slips over, and mix them. Turn one over, read it aloud, and answer at once. Take at most 25 seconds for each:

1. One sentence that says you're thinking, and then up to three seconds of silence.
2. The half that you know, with something that people have seen.
3. The gap, in a full sentence.
4. The name and the hour.
5. Stop.

**4. The push (3 minutes).** Take the same questions again. This time, the colleague offers a guess: "So it does X, right?" Alone, write the guess on the back of the slip before you start, and make it a friendly one that you'd love to say yes to. Don't say yes. Turn the guess into the question that you'll take with you.

**5. The message (2 minutes).** Choose one of them. Write the message that you'd send at the promised hour if you still had no answer.

**Self-check, one point each**

| Check | Point |
|-------|-------|
| Each thing that you called a fact is something that you've seen or read | |
| "I don't know" had a full stop behind it, and no apology | |
| There was a name and an hour | |
| You didn't say yes to the guess | |
| "Algorithm", "multiple factors", and "it should be" didn't turn up | |
| You stopped within 25 seconds | |

Listen to the recording for the first two, because they're hard to judge from memory. Without a recording, ask your colleague: "What do I know, and what don't I know?" If they can tell you both, it worked.

**Then use it.** Find one of the names from step 2 and ask your question. That's one less answer to worry about. Keep the other names on a card next to your screen in the next demo.

**The 4-minute version.** One question from step 2, answered twice, and once with the push.

---

## 11. Interview Discussion Points

**Q: You've shown a parking app to a city office. They ask where the photos of the number plates are stored. You know it exactly: in Frankfurt, for thirty days. What do you say?**
**Short:** "The photos of the plates are stored in Frankfurt, and they're deleted after thirty days."

Say "The photos of the plates are stored in Frankfurt, and they're deleted after thirty days." When you know it, answer and stop. A long talk about safety after a clear answer makes people wonder what's behind it. If they want the exact rule, offer to send it.

**Q: You've shown a parking app to a city office. They ask where the photos of the number plates are stored. You know the place, but not for how long. What do you say?**
**Short:** "I know half of that. The photos of the plates are in Frankfurt. How long we keep them, I'll tell you by four."

Say "I know half of that. The photos of the plates are in Frankfurt. How long we keep them, I'll tell you by four." They get the part that you're sure of, and they can see where it ends. Avoid "for a limited time, I think", because it sounds like an answer. Then write to them by four.

**Q: You've shown a parking app to a city office. Somebody asks if the police can see the photos of the plates. You have no idea, but Olga, who runs the servers, does. What do you say?**
**Short:** "I don't know who can see the photos of the plates. Olga runs the servers. I'll ask her today and write to you by five."

Say "I don't know who can see the photos of the plates. Olga runs the servers. I'll ask her today and write to you by five." The gap has a name and an hour, so it's a plan and not an excuse. On a subject like this, a guess would be the worst answer. "I don't think so" would be written down as a no.

**Q: You've shown a parking app to a city office. You're still checking who sees the photos of the plates. Someone says, "So only the city sees them, right?" and starts to type. How do you stop that note?**
**Short:** "I'd like that to be true, but I haven't checked who sees the photos of the plates. Please don't write it down yet."

Say "I'd like that to be true, but I haven't checked who sees the photos of the plates. Please don't write it down yet." A friendly guess is easy to say yes to, and then it's your statement. Turn it into the question that you take with you. Tell them when they'll have the real answer.

**Q: After your demo of a menu app for school kitchens, you get a question, and your mind is empty. You heard every word, and you need a moment. What do you say?**
**Short:** "Let me think about that for a second. I want to get it right for the kitchens."

Say "Let me think about that for a second. I want to get it right for the kitchens." Now the silence has a reason, and nobody asks if you're on mute. Then be silent and sort: what have I seen, what haven't I, who knows? Avoid "very good question, actually", which promises an answer that you don't have yet.

**Q: After your demo of a menu app for school kitchens, a cook asks something long, and by the end you've lost the start of it. What do you say?**
**Short:** "Sorry, could you say that once more? I got the part about the kitchens, and I missed what came before."

Say "Sorry, could you say that once more? I got the part about the kitchens, and I missed what came before." You show what arrived, so the cook knows what to repeat. Don't answer the half that you heard, because it may be the wrong half. One "sorry" is enough.

**Q: After your demo of a menu app for school kitchens, a cook says angrily, "You built this, and you don't know what it does with allergies?" What do you say?**
**Short:** "I should have checked allergies before I came to you. I'll do it today, and the kitchens will have it by six."

Say "I should have checked allergies before I came to you. I'll do it today, and the kitchens will have it by six." You accept the part that's fair, once, and go on to what happens now. Leave out who built which part, since the cook only needs to know what you'll do. The subject is serious, so check it yourself and send it in writing.

**Q: After your demo of a menu app for school kitchens, a cook asks if it can order the food too. It can't, and there's no plan for it. What do you say?**
**Short:** "No, it can't order food. It only plans the menu. I'll tell our product team that the kitchens would like it."

Say "No, it can't order food. It only plans the menu. I'll tell our product team that the kitchens would like it." You know this answer, so give it. "We're looking into that" would be a small bluff, and the cook would wait for it. Ask how they order today if you have a minute, since it helps the team.

**Q: Harini gets the question about the three names. Which part of her first answer was true and could have been the start of a good one?**
**Short:** The part about the three names being free that day and trained for the counter. She'd tested that herself.

The part about the three names being free that day and trained for the counter. She'd tested that herself. In the first take she put it between "multiple parameters" and "some other factors", so nobody could see that it was solid. In the second take it stands alone, with the bakery as proof. Say what you've seen, and then say where it ends.

**Q: Lars asks Harini if the app counts extra shifts before it shows the three names. Why was her "yes, it should be" the most expensive line?**
**Short:** It turned his guess about the three names into a fact from the developer, and he passed it on to forty stores.

It turned his guess about the three names into a fact from the developer, and he passed it on to forty stores. "Should" meant "I'd expect so" to her. After a "yes", he didn't hear the doubt. When somebody finishes your unclear answer for you, stop and check that sentence before you agree.

**Q: In the second take, Harini asks Birgit what would be fair when the app shows three names. Why isn't that just a way to win time?**
**Short:** She has given her own answer on the three names first, and she needs Birgit's rule to get the change right.

She has given her own answer on the three names first, and she needs Birgit's rule to get the change right. Birgit says that the person with the fewest extra shifts should come first, and nobody in Chennai knew that. If you ask back before you've answered, it sounds like a dodge. If you ask after it, it sounds like interest.

**Q: Harini promised an answer about the three names by noon. It's noon, and Prakash is ill. What does she do?**
**Short:** She writes at noon that she doesn't have the answer on the three names yet, why, and when it will come.

She writes at noon that she doesn't have the answer on the three names yet, why, and when it will come. The promise was a message at noon, and she can keep that part. If she's silent, the next "by noon" is worth less. She also reminds Lars to keep the line out of his note.

**Q: You notice an hour after a demo that you've said yes to something that you weren't sure of. What do you do?**
**Short:** Write now: what you said, that you weren't sure, and when the checked answer comes. Ask them not to use it yet.

Write now: what you said, that you weren't sure, and when the checked answer comes. Ask them not to use it yet. In the first hour, it's one short message to one person. After they've passed it on, it's a correction to everybody. Say it once and leave out how nervous you were.

**Q: What does "I can't rule that out" tell the listener, and how is it different from "yes"?**
**Short:** That it may be true and you haven't checked. "Yes" would say that you know it.

That it may be true and you haven't checked. "Yes" would say that you know it. It's useful when somebody has a worry that could be right, and you don't want to calm them with a guess. Say right after it what you'll do to find out, or it sounds like a shrug.
