# The Refund Call

## Intuition

> Being firm on the phone means that you know what you want next, and that you don't hang up without it.

**Mental model.** The person at the other end can't see your fridge, your bank account, or your three weeks of waiting. He sees one line on a screen, and he has a set of sentences that he's allowed to say. If you argue with his sentences, he says them again. If you give him something that he can type, or ask what his line on the screen means, he has to look.

**Why it matters.** Anger and politeness can both fail in the same way. The angry caller gets "Kindly wait". The polite caller says "Okay, thank you" to "We'll update you shortly". Both hang up with nothing in their hands, and the next call starts from zero.

**Key insight.** You're not trying to win the talk with this agent. You're collecting four things: a number, a date, a name, and the next step. If the first call gives you those, it was a good call, even when the money still isn't there.

---

## 1. The Scene & What Is at Stake

This scene is an example. The people and the shop are made up.

Harpreet ordered a fridge online for 31,490 rupees. It came with a dent in the door. She asked for a return, and on Tuesday 3 November two men collected it. One of them signed a pickup slip and gave her a copy. The website said that the refund takes 7 to 10 working days.

Now it's Wednesday 25 November. There's no refund, no message, and there's a cool box in her kitchen.

**What she has**

- the order number, 582 7706
- the pickup slip, number P4019, with a signature and a date
- the amount and the day of the payment

**What nobody knows yet.** The man who collected the fridge wrote a wrong order number on the slip. The last digit is a 9, and it should be a 6. So the fridge stands in the warehouse under another customer's order. For the system, her fridge never came back.

**What's at stake.** 31,490 rupees, first of all. Also her evenings: each call takes about twenty minutes, and she makes them after work. And there's Lokesh at the other end. He takes calls like this all day, and he didn't lose the fridge.

---

## 2. The People and What Each One Hears

| Person | What they see | What they can do |
|--------|---------------|------------------|
| Harpreet, customer | The slip, and an empty bank statement | Ask, wait, and write things down |
| Lokesh, agent, first call | One line: "Return pending" | Open a complaint and send a question to the warehouse. He can't pay anything out |
| Sunaina, agent, second call | The same line, and the complaint | Fetch a supervisor, if the caller asks |
| Devraj, supervisor | The orders and the warehouse list | Move a return to another order and start a refund |

**What Lokesh hears in the first ten seconds** decides a lot. After "I'm calling about a refund, it was due on the 17th", he opens the refund screen. After "You people are cheaters", he opens the page with the calming sentences. He'll also stop listening for facts, because he's waiting for the shouting to end.

**What Harpreet hears in "Kindly wait"** is "You don't matter". For him it's the sentence that his script gives him for the word "pending". Neither of them chose it.

**What both of them forget:** the slip. It's the only paper in the whole story with the mistake on it. It's lying next to her phone during each call.

---

## 3. First Take

**Wednesday, 5:40 p.m.** She has waited in the queue for eleven minutes.

> **Lokesh:** Thank you for calling customer care, this is Lokesh, how may I help you?
>
> **Harpreet:** Finally! Do you know how long I've been waiting? So I ordered one fridge from you people, in October, for my new flat, and it came with a big dent, and my mother-in-law was also there, and we called the same day only, and then your men came and took it, and it's been three weeks, and there's no refund, nothing. What is this?
>
> **Lokesh:** I apologise for the inconvenience, ma'am. May I have the order number?
>
> **Harpreet:** You don't have it? It's on my account. 582, 7706.
>
> **Lokesh:** Thank you, ma'am. One moment. Ma'am, the refund takes 7 to 10 working days after the pickup. Kindly wait.
>
> **Harpreet:** I HAVE waited! It's three weeks! Don't you have a calendar there?
>
> **Lokesh:** I understand your concern, ma'am. It's showing pending. Do you have the pickup slip?
>
> **Harpreet:** Of course I have it. Your own man signed it. Why should I prove it to you? You've got my fridge, and you've got my money.
>
> **Lokesh:** Ma'am, I'm only trying to...
>
> **Harpreet:** This is cheating. I'll put it on social media, with your name.
>
> **Lokesh:** I'll place you on hold, ma'am.

The hold music plays for six minutes. When Lokesh comes back, the line is bad.

> **Lokesh:** Thank you for ... line, ma'am. The warehouse ... check and ... shortly.
>
> **Harpreet:** What? Hello? What shortly?
>
> **Lokesh:** ... update you ... days, ma'am.
>
> **Harpreet:** How many days? Hello? Hello!

The line's dead.

**What she has after twenty minutes:** nothing. No complaint number, no date, no name that she remembers. "Somebody said something about the warehouse."

**What Lokesh wrote on his screen:** "Customer upset. Informed about timeline. Call dropped."

On Friday she called again. Another agent asked for the order number, and it all started from the beginning.

---

## 4. What Went Wrong, Line by Line

She was right about everything that mattered. She'd paid, she'd waited, and the shop was late. This is about what the call could do for her.

**"Finally! Do you know how long I've been waiting?"**

- She meant: this has already cost me eleven minutes.
- He heard: an angry call. He knew the next five minutes by heart.
- The queue isn't his. And she spent her best sentence, the first one, on something that he couldn't change.

**The story of the fridge**

- She meant: so that you understand how annoying this was.
- He heard: a delivery, a dent, a mother-in-law, a return, a refund. The word that he needed came near the end.
- "I'm calling about a refund that hasn't come" would've put him on the right screen at once.

**"Kindly wait." "I HAVE waited!"**

- He read out what the rule says. She answered as if he had decided it.
- The useful question was open: her ten working days were over on the 17th, so why does the screen still say "pending"? She didn't give him the date, only the anger about it.

**"Do you have the pickup slip?"**

- He meant: read me the number, I can search for it.
- She heard: prove it.
- This was the most expensive moment of the call. The answer to the whole problem was written on that paper. She was too angry to look at it.

**"This is cheating. I'll put it on social media, with your name."**

- She meant: please take me seriously.
- He heard: this person wants to hurt me. So he did what's safe, and put her on hold.
- You can mention a next step, such as a written complaint. Aim it at the company and never at the person who's trying to find your order.

**"Hello? What shortly?"**

- The line broke up, and she lost the one useful sentence of the call. She asked, "What?", and he repeated a piece that broke up again.
- Nobody had said what happens if the line drops. So nothing happened.

The clue passed through four hands. Nobody lied, and nobody looked twice:

```mermaid
sequenceDiagram
    participant H as Harpreet
    participant M as Pickup man
    participant W as Warehouse
    participant L as Lokesh
    M->>H: Copy of the slip, order ends in 9
    Note over H: Real order ends in 6
    M->>W: Fridge, order ends in 9
    Note over W: Filed under another order
    L->>L: Order ends in 6: return pending
    L->>H: Do you have the slip?
    Note over H,L: The digit is never read aloud
```

---

## 5. Second Take

The same Wednesday, the same eleven minutes of music. This time she has used them. On a piece of paper there's the order number, the slip number, the 3rd and the 17th of November, and one line: *what I want: refund started, date*.

### The first call, Wednesday, 5:40 p.m.

> **Lokesh:** Thank you for calling customer care, this is Lokesh, how may I help you?
>
> **Harpreet:** Hi Lokesh, I'm calling about a refund that hasn't come. It's for a fridge that you collected on the 3rd of November. The refund was due by the 17th.
>
> **Lokesh:** I apologise for the inconvenience, ma'am. May I have the order number?
>
> **Harpreet:** Sure. It's 5-8-2, 7-7-0-6.
>
> **Lokesh:** Thank you. Ma'am, the refund takes 7 to 10 working days after the pickup. Kindly wait.
>
> **Harpreet:** I did wait, that's why I'm calling. The ten days were over last week. What does your screen say about the return?
>
> **Lokesh:** It's showing pending, ma'am.
>
> **Harpreet:** Okay. What's it waiting for?
>
> **Lokesh:** One moment. It says the item isn't received at the warehouse.
>
> **Harpreet:** That's strange. I've got a pickup slip here with a signature. Can you add the slip number to my order?
>
> **Lokesh:** ... number, ma'am?
>
> **Harpreet:** You're breaking up, Lokesh. I only heard "number". Do you want the slip number?
>
> **Lokesh:** Yes, ma'am. The slip number.
>
> **Harpreet:** It's P for Pune, 4-0-1-9.
>
> **Lokesh:** P, 4-0-9-0.
>
> **Harpreet:** Not quite. The end is one, nine. 4-0, 1-9.
>
> **Lokesh:** 4-0-1-9. Got it. Ma'am, may I place you on hold? I'll check with the warehouse.
>
> **Harpreet:** Of course. If the line drops, could you call me back on this number?
>
> **Lokesh:** I'll try, ma'am.

The music plays for six minutes. She makes tea.

> **Lokesh:** Thank you for holding, ma'am. The warehouse isn't picking up. I've sent them a request. They'll check and update you shortly.
>
> **Harpreet:** Thanks for trying. When you say "shortly", which day is that?
>
> **Lokesh:** Within 48 hours, ma'am.
>
> **Harpreet:** So by Friday, six in the evening. Will somebody call me, or do I call you?
>
> **Lokesh:** Someone will call you, ma'am.
>
> **Harpreet:** Good. And the complaint number, please?
>
> **Lokesh:** C-2-2-8-6.
>
> **Harpreet:** C-2-2-8-6, and a call by Friday at six. If I don't hear from anybody, I'll call on Saturday morning and ask for a supervisor. That's not about you, you've been helpful. It's just that I've waited three weeks.
>
> **Lokesh:** I understand, ma'am. I'll write that in the notes.
>
> **Harpreet:** Thank you. You sound as if you've had a long day.
>
> **Lokesh:** (laughs) A little long, ma'am. Have a good evening.

She writes under her notes: *Wed 25 Nov, 5:40, Lokesh, C2286, warehouse says not received, call by Fri 6.*

### The second call, Saturday, 10:05 a.m.

Nobody called on Friday.

> **Sunaina:** Good morning, customer care, Sunaina speaking. How may I help you?
>
> **Harpreet:** Good morning. I'm calling about complaint C-2-2-8-6. It's a refund for a fridge. I was promised a call by six yesterday, and nobody called.
>
> **Sunaina:** Let me check, ma'am. It's under process.
>
> **Harpreet:** What's the next step, and who has to take it?
>
> **Sunaina:** The warehouse has to confirm that they've got the item, ma'am.
>
> **Harpreet:** That's where it was on Wednesday. I'd like to speak to a supervisor, please.
>
> **Sunaina:** The supervisor's in a meeting, ma'am. He'll tell you the same thing.
>
> **Harpreet:** He may. I'd still like to ask him. I can hold, or he can call me before noon. Which is easier for you?
>
> **Sunaina:** Please hold, ma'am.

Four minutes of music.

> **Devraj:** Devraj here, ma'am. How can I help you?
>
> **Harpreet:** Hi Devraj, thanks for taking this. I'm Harpreet. You collected a fridge from me on the 3rd, and I've got the signed slip. Your system says that it never reached the warehouse. So my 31,490 rupees haven't come back. I'd like the refund started today.
>
> **Devraj:** Ma'am, without the warehouse I can't release a refund.
>
> **Harpreet:** I see that you need something from them. But your driver signed for it, so it's somewhere on your side. Who can find out where?
>
> **Devraj:** Let me look. Could you read me the order number that's written on the slip?
>
> **Harpreet:** On the slip? Sure. 5-8-2, 7-7-0-9. Oh, wait. Mine ends in 0-6.
>
> **Devraj:** That's it, ma'am. He wrote a nine. Your fridge is here, on somebody else's order.
>
> **Harpreet:** So it's been in your warehouse all this time.
>
> **Devraj:** Since the 4th. I'm sorry about that. Can you send me a photo of the slip?
>
> **Harpreet:** I'm sending it now. Tell me when you've got it.
>
> **Devraj:** Got it. I'll move it to your order, and I'll release the refund right away.
>
> **Harpreet:** Thank you. On which date will it be in my account?
>
> **Devraj:** The bank takes 3 to 5 working days, ma'am.
>
> **Harpreet:** Today's Saturday. So what's the latest day?
>
> **Devraj:** We count from Monday. Friday, the 4th of December.
>
> **Harpreet:** Friday the 4th, 31,490 rupees, to the same card. Is there a reference number for the refund?
>
> **Devraj:** R-F, 6-1-5-3-0.
>
> **Harpreet:** R-F, 6-1-5-3-0. And if it isn't there on the 4th?
>
> **Devraj:** Call us and give that number. You won't have to explain anything again.
>
> **Harpreet:** Perfect. You asked the right question, Devraj. I've had that slip next to my phone for three weeks, and I never saw it. Have a good weekend.

The money came on Thursday the 3rd.

---

## 6. Why the Second Take Works

**The first sentence opens the right screen.** A refund, a fridge, collected on the 3rd, due by the 17th. There's no story, and nothing that he has to answer for himself. She can still tell him about the cool box, if he asks.

**She says "I did wait" once, with a date.** "The ten days were over last week" is a fact that his script has no answer to. So he has to look.

**She asks what the word on the screen stands for.** "What's it waiting for?" turns "pending" into "not received at the warehouse". That's the first real news of the call. Most vague answers can be opened like this, with one question each:

```mermaid
flowchart LR
    pending("'It's pending'") --> what("What's it<br/>waiting for?")
    shortly("'Shortly'") --> day("Which day<br/>is that?")
    someone("'Someone will<br/>update you'") --> call("Will they call me,<br/>and by when?")
    busy("'He's in a<br/>meeting'") --> choice("Shall I hold, or<br/>can he call me?")

    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class pending,shortly,someone,busy lossN
    class what,day,call,choice train
```

**She handles the bad line with the piece that she has.** "I only heard 'number'. Do you want the slip number?" needs a yes, and a yes gets through on the worst line. "What? Hello?" makes him say the whole sentence again, and it breaks again. More of these are on the page [meetings, calls, and quick replies](../meetings_calls_and_quick_replies/meetings_calls_and_quick_replies.md).

**She has a number read back.** The first try had the last two digits wrong. She doesn't say "No, no, listen!" She repeats the part that was wrong, and only that part.

**She plans for the hold.** Before the music she asks what happens if the line drops. He can't promise it. But now both of them have thought about it.

**She turns "shortly" into a day and an hour,** and says them back. She also asks who calls whom. If you both wait for the other one, nothing happens until you lose your patience.

**She says what she'll do next, and it isn't a threat.** "I'll call on Saturday morning and ask for a supervisor." It's dull and exact, and she does it. A threat is something that you hope you won't have to do.

**She keeps Lokesh out of it.** "That's not about you." He'd still tried for six minutes to reach the warehouse at the end of his shift. And he wrote a proper note, which helped on Saturday.

**The second call starts where the first one stopped.** Complaint number, the promise, and the fact that it was broken, in under fifteen seconds. She doesn't retell November.

**She says "He may" to "He'll tell you the same thing".** She doesn't fight about it. She repeats the request, and then offers two ways to do it. Both of them end with the supervisor.

**With Devraj, she says what she wants and lets him find the way.** She came for a refund. He came up with the question about the slip. If she'd spent the call proving that the shop was bad, he wouldn't have got to ask it. The mistake was the shop's, and still the answer was in her hand.

**She isn't finished at "right away".** Date, amount, card, reference number, and what to do if it fails. That takes thirty seconds, and it's the part that saves a third call.

---

## 7. Phrases to Keep

**To open**

- "I'm calling about a refund that hasn't come. It was due by the 17th."
- "I'm calling about complaint C-2-2-8-6. I was promised a call by six yesterday."

**To get behind a vague answer**

- "What's it waiting for?"
- "What's the next step, and who has to take it?"
- "When you say 'shortly', which day is that?"

**On a bad line**

- "I only heard 'number'. Do you want the slip number?"
- "The end is one, nine."
- "If the line drops, could you call me back on this number?"

**To be firm**

- "I'd still like to ask him."
- "I can hold, or he can call me before noon. Which is easier for you?"
- "That's where it was on Wednesday."
- "That's not about you. It's just that I've waited three weeks."

**To close**

- "On which date will it be in my account?"
- "Is there a reference number?"
- "And if it isn't there on the 4th?"

**A way to say "no, I won't wait" without heat:** put a fact in the place of the feeling.

| The feeling | The fact |
|-------------|----------|
| "I'm sick of waiting!" | "It was due on the 17th. Today's the 25th." |
| "Nobody there does any work!" | "I was promised a call yesterday, and nobody called." |
| "You always say that!" | "That's what I was told on Wednesday." |

Numbers are easy to mishear, above all pairs such as fifteen and fifty. How to say and check them is on the page [clear speech and word stress](../clear_speech_and_word_stress/clear_speech_and_word_stress.md).

---

## 8. The Same Scene in Writing

**The email after the first call.** She sends it on Wednesday evening. It fixes what was said on the phone.

> **Subject:** Complaint C2286: refund of Rs 31,490 for order 5827706, due 17 November
>
> Hello,
>
> You collected a damaged fridge from me on 3 November. The pickup slip is P4019, and a photo of it is attached. The refund of Rs 31,490 was due by 17 November and hasn't arrived.
>
> I called today at 5:40 p.m. and spoke to Lokesh. He said that the return shows as "not received", and that somebody would call me by Friday, 27 November, 6 p.m.
>
> Please start the refund, and tell me on which date it will reach my account.
>
> Harpreet Gill
> (phone number)

**What's good about it**

- The subject holds the complaint, the amount, the order, and the due date. Whoever opens it knows the case.
- It says who promised what, and when. It doesn't say what she thinks of it.
- It asks for two things that somebody can do.
- The photo is there. A careful reader could've found the nine on Thursday.

**The chat message on Saturday,** right after the call with Devraj:

> Hi Devraj, thanks for your help just now. To confirm: you've released the refund of Rs 31,490 to my card, the reference is RF61530, and it'll arrive by Friday, 4 December. The photo of slip P4019 is attached again.

If he made a mistake, he'll see it now and not on the 4th.

**What to leave out**

> I am highly disappointed with your pathetic service. Kindly look into the matter on an urgent basis and do the needful at the earliest, failing which I shall be constrained to take strict action.

There's no order number, no amount, and no date in it. A tired person will answer it with a paragraph about valued customers. You may know the last sentence from formal notices. It can make sense there, together with the facts and a date.

---

## 9. Variations

**The agent blames you.** "You must have given the wrong address, ma'am." You don't have to accept it or fight it: "That's possible. Which address do you have there?" If it's right, you've moved on. If it's wrong, you've found the fault.

**The agent is rude.** Say it once, about the talk and not about the person: "I'm staying polite, and I'd like you to do the same. Can we go on with the refund?" If it doesn't help: "I'd like to talk to somebody else, please." You may also hang up and call again.

**You lose your temper.** It happens after three weeks. "Sorry, that wasn't fair to you. I'm annoyed about the refund. Let's go back to the slip." The call can still be saved, and most agents have heard worse.

**You were wrong.** You find the refund in another account while you're on the phone. "Oh. I've just found it. It came on the 12th, to my old card. I'm sorry, and thanks for looking." Nobody will hold it against you.

**The broken promise happens again.** Now change the channel. A third call rarely brings something new. Write to the complaints address with the two dates and the two names, and say what comes next: "If the refund isn't in my account by 4 December, I'll file a consumer complaint." Say it only if you'd do it. Where to file depends on where you live, so look that up first.

**You call from India, and the company is abroad.** "Ma'am" and "sir" may not come back to you, and it isn't rude. Expect first names, and "How are you today?" as a greeting. Money needs the name of the currency, and dates need the name of the month: "the 3rd of November", not "3/11". The page [office English in India](../office_english_in_india/office_english_in_india.md) has more on dates and numbers.

**You call for a parent.** The agent may want to talk to the customer. "I'm calling for my father, and he's sitting next to me. Can he give you his name, and then I'll go on?"

**It's a flight or a broadband line.** The words change, and the order stays: what you're calling about, what was due and when, what the screen says, the next step, the day, the number.

**You are the agent.** Perhaps you're on support this week. Then "shortly" is yours to avoid: "I can't start the refund myself. I've asked the warehouse, and I'll call you by six on Friday, even if I don't have an answer." You'd be surprised how calm people get when somebody names an hour.

---

## 10. Your Turn

About ten minutes, with something that a company or an office really owes you: a refund, a repair, a document, an answer. If nothing's open, take the last time that you were on hold. A partner who plays the agent is best. Alone, read the agent's lines aloud yourself. The app is silent, so a recorder is the only way to hear your tone.

**Step 1. The paper (2 minutes).** Write down

- the order, ticket, or customer number
- what was due, and on which day
- what you want to have at the end of this call, in one line
- the one paper or message that proves your side. Read it once, slowly. Is there anything odd in it?

**Step 2. The first sentence (1 minute).** Say it three times, in at most 12 seconds. "I'm calling about" comes first, and then what was due and when. No history, and no "actually".

**Step 3. The agent's five answers (3 minutes).** Answer each one aloud with one or two short sentences. Try to end with a question. Don't stop between them.

- "Kindly wait for some more time."
- "It's under process."
- "Our team will get back to you shortly."
- "I can't do anything from my side."
- "The supervisor isn't available."

**Step 4. The bad line (1 minute).** The agent says "... number ... again ... please". Ask back with the piece that you heard. Then say your number in groups of two or three digits, and correct one wrong digit without the word "no".

**Step 5. The end (1 minute).** Say it all back: what happens, by which day, the number, and what you'll do if it doesn't happen. At most 20 seconds.

**Step 6. The message (2 minutes).** Write the same facts as a chat message of at most four sentences.

**Check yourself**

- Did your first sentence have a date in it?
- Did you leave one "shortly", "soon", or "somebody" standing?
- Was there a sentence about the agent as a person? Take it out, unless it was a kind one.
- On the recording: did you get louder at "I can't do anything from my side"? Say that answer again, lower and slower.

**Model answers for step 3**

- "I've waited since the 17th. What's it waiting for?"
- "What's the next step, and who has to take it?"
- "Which day will that be? And will they call me?"
- "I understand. Who can?"
- "I can hold, or he can call me before noon. Which is easier?"

---

## 11. Interview Discussion Points

### The refund for an online course

**Q: You cancelled an online course, and the refund was due on Monday. It's Thursday. The agent asks, "How may I help you?" What's your first sentence?**
**Short:** "I'm calling about a refund for a course that I cancelled. It was due on Monday."

Say "I'm calling about a refund for a course that I cancelled. It was due on Monday." The agent knows the subject and sees that it's late, all in one breath. Why you cancelled, and how long you've been on hold, can wait or stay out. Tip: have the order number in your hand, since that's the next question.

**Q: The agent looks up the refund for your cancelled course and says only, "It's pending." What do you ask to find out why it's stuck?**
**Short:** "What's the course refund waiting for, and who has to do it?"

Ask "What's the course refund waiting for, and who has to do it?" "Pending" is a word on a screen, and there's always something behind it. If you say "Still pending?", you only hear the word again. Tip: write the answer down exactly, because the next agent may see only the word.

**Q: The agent promises that the refund for your cancelled course will come "shortly". What do you ask before you say thank you?**
**Short:** "Which day will the course refund be in my account? And is there a reference number?"

Ask "Which day will the course refund be in my account? And is there a reference number?" A day can be checked, and "shortly" can't. The reference number saves you the whole story next time. Tip: say both back, so that the agent can correct you.

**Q: The refund for your cancelled course was promised for yesterday, with a complaint number. It isn't there, and you call again. How do you start?**
**Short:** "I'm calling about complaint 3-3-1-8. The course refund was promised for yesterday, and it hasn't come."

Say "I'm calling about complaint 3-3-1-8. The course refund was promised for yesterday, and it hasn't come." You start where the last call ended. If you tell it all again, the agent may open a second complaint, and the clock starts again. Tip: add the name of the last agent only if somebody asks for it.

### On the line with the electricity office

**Q: You're on the phone with the electricity office about your meter. The line breaks up, and you hear only "... number ...". What do you say?**
**Short:** "You're breaking up. I only heard 'number'. Do you want the meter number?"

Say "You're breaking up. I only heard 'number'. Do you want the meter number?" The answer can be a plain yes, and that gets through on a bad line. "Hello? Hello?" tells them nothing about what you missed. Tip: if it goes on, ask them to call you back, and say your phone number twice.

**Q: You've read your meter number to the electricity office. The agent reads it back with a wrong last digit. What do you say?**
**Short:** "Nearly. The last digit of the meter number is nine, not five."

Say "Nearly. The last digit of the meter number is nine, not five." You name the place and give the right digit, so the rest can stay. If you read out the whole number again, a new mistake can come in. Tip: say long numbers in groups of two or three, with a short stop between them.

**Q: The agent at the electricity office wants to put you on hold to look up your meter. The line has been bad all the time. What do you ask first?**
**Short:** "Sure. If we get cut off while you check the meter, could you call me on this number?"

Ask "Sure. If we get cut off while you check the meter, could you call me on this number?" You agree to the hold and have a plan for the worst case. Without it, you'd start again at the end of the queue. Tip: ask for the agent's name at the same moment.

**Q: The agent at the electricity office can't correct your meter reading, and says that nobody can. You want to talk to a supervisor. What do you say?**
**Short:** "I know that you can't change the meter reading. I'd like to ask a supervisor. Shall I hold?"

Say "I know that you can't change the meter reading. I'd like to ask a supervisor. Shall I hold?" You accept the agent's limit and still ask for the next person. "You're useless, give me your boss" makes the agent slow, and you need him to connect you. Tip: if there's really nobody, ask for a time when the supervisor will call you.

### Reading the call

**Q: Why did Harpreet's question "What's it waiting for?" bring more than "I HAVE waited!"?**
**Short:** The question made Lokesh look at his screen again. The shout only got the next sentence of his script.

The question made Lokesh look at his screen again. The shout only got the next sentence of his script. Both came from the same anger, and only one of them asked for something. Tip: when you feel that you're about to shout a sentence, turn it into a question with "what", "who", or "which day".

**Q: "If I don't hear from anybody, I'll call on Saturday and ask for a supervisor." Why does this work better than a threat?**
**Short:** It names a small step that she's sure to take. The agent can write it down, and nobody has to defend himself.

It names a small step that she's sure to take. The agent can write it down, and nobody has to defend himself. "I'll ruin you on social media" is aimed at a person who can't pay out the money. Tip: say only what you'll really do, and then do it at that hour.

**Q: The mistake was the shop's. Why did it still help that Harpreet was polite to Devraj?**
**Short:** He had room to ask about the slip. In a fight, she wouldn't have read it out, and he wouldn't have asked.

He had room to ask about the slip. In a fight, she wouldn't have read it out, and he wouldn't have asked. In the first take Lokesh did ask about the slip, and she was too angry to read it out. Being polite doesn't mean that you accept the delay. Tip: when somebody asks you for a paper, read it out before you decide that the question is silly.

**Q: Devraj says that he'll release the refund right away. What's still missing before Harpreet can hang up?**
**Short:** The date it reaches her account, the reference number, and what to do if it doesn't come.

The date it reaches her account, the reference number, and what to do if it doesn't come. "Right away" says when he presses the button, not when the money arrives. Tip: write a list of these three things before you call, and tick them off.
