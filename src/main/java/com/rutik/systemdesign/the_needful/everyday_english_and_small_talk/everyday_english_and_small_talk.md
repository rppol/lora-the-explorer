# Everyday English and Small Talk

## 1. Concept Overview

At work you know the subject before you open your mouth. In a lift, at a clinic, or on the phone with a bank, you often don't. The talk is short, nobody has an agenda, and the other person decides half of it.

This page covers those talks:

- chats: how they start, how they go on, and how you leave
- calls: the first sentence, the wait, and an agent who doesn't help
- errands: bank, refund, repair, landlord, doctor, and pharmacy
- travel: cab, hotel, airport, and asking the way
- people: invitations, a kind no, being late, thanks, congratulations, and condolences
- two talks that many engineers would rather avoid: the lift with a senior person, and dinner with colleagues from abroad

**What small talk is.** Longman defines it as polite, friendly talk about unimportant subjects. The anthropologist Malinowski gave this kind of talk a name in 1923, *phatic communion*, which Wikipedia explains as "bonding by language" ([Phatic expression](https://en.wikipedia.org/wiki/Phatic_expression)). So "How's it going?" is mostly a greeting. The content matters less than the fact that you answered.

**What it does at work.** One study asked employed adults about their small talk each day for three weeks. On days with more of it they had more positive feelings and more well-being at the end of the day. It also disturbed their concentration ([Methot and others](https://doi.org/10.5465/amj.2018.1474)). So a short chat is worth having, and so is a way to end it.

Two neighbours of this page: Hindi and English in one talk, and Indian phrases such as "tell me" and "good name", are on [office English in India](../office_english_in_india/office_english_in_india.md). Soft requests such as "would you mind" are on [corporate phrases and tone](../corporate_phrases_and_tone/corporate_phrases_and_tone.md).

---

## 2. Intuition

**One line:** in a chat, give the other person something to hold. On an errand, give them what they need to act.

Think of a chat as throwing a ball. "Good, thanks" catches the ball and puts it in your pocket. "Good, thanks. I tried to make biryani and burnt the pot. How was yours?" throws it back, and it's easy to catch.

An errand is the opposite. The person at the clinic doesn't want a ball. They want a place, a time, and a number, in that order, so that they can do something.

**Why "I have nothing to say" isn't the real problem.** You don't need an interesting life. You need one small detail that's true. A burnt pot is enough, because it gives the other person four questions to choose from.

**Where people get stuck.** They use the errand form in a chat, and it dies after two words. Or they use the chat form on an errand, and the bank agent hears two minutes of story before the problem.

---

## 3. Core Principles

1. **Answer, add one hook, ask back.** A hook is a detail that somebody can ask about: a place, a dish, a small failure.
2. **Ask about what they just said.** In three studies of live conversations, people who asked more questions, and follow-up questions above all, were liked better by their partners ([Huang and others 2017](https://doi.org/10.1037/pspi0000097)). A new topic each time feels like a form to fill in.
3. **On a call, say why you're calling in the first sentence.** Your name and your history can wait ten seconds.
4. **Say the problem as what happens, not as what's wrong with them.** "The money left my account and the ticket didn't come" gets further than "Your app is useless".
5. **A no has three parts:** thanks, the no, and something friendly. It doesn't need a long reason.
6. **If you don't know a topic, say so and ask.** Nobody minds "I don't follow cricket. What happened?"
7. **Sad news needs one short sentence.** You can't repair it, so don't try.
8. **Let the other person open a private subject.** If they tell you about their children, you can ask about them.

---

## 4. Types / Registers / Modes

| Mode | Example | What the other person needs |
|------|---------|-----------------------------|
| Greeting in passing | "How's it going?" in a corridor | Two seconds and a smile |
| Chat | Waiting for a meeting, the lift, the chai counter | An answer with a hook, and a question back |
| Errand | Bank, landlord, clinic, hotel desk | The facts in an order that they can act on |
| Occasion | An invitation, a promotion, a death | A short, warm sentence, and no lecture |

**Which topics are safe?** It depends on who's listening, and neither side has the wrong habit.

| Question | Among people in India | With somebody from abroad whom you've just met |
|----------|----------------------|--------------------------------------------------|
| Are you married? Any children? | Often a friendly start. One [guide for business visitors](https://www.commisceo-global.com/resources/country-guides/india-guide) tells them that Indian colleagues may ask this to show interest | May feel private. The Cultural Atlas advises visitors to Britain not to ask new people about [relationships or money](https://culturalatlas.sbs.com.au/british-culture/british-culture-do-s-and-don-ts) |
| What's your salary? What's your rent? | Many people ask and answer it, others don't like it | May feel very private. In some countries a talk about salary is [taboo](https://en.wikipedia.org/wiki/Small_talk) |
| How old are you? | Common, also to know how to address somebody | May feel private. This row is our advice, since we found no good source for it |
| Weather, food, travel, sport, films | Fine | Fine |

Reserve isn't coldness, and interest isn't rudeness. A person from Bristol who says "Oh, it's complicated" isn't angry. A colleague in Nagpur who asks about your parents isn't spying. The guide above also says that expectations in India vary between people and generations, so the left column isn't a rule either.

**In hiring it's more than manners.** British [government guidance](https://www.gov.uk/employer-preventing-discrimination/recruitment) says that employers must not ask candidates if they're married or have children, or plan to. If you interview somebody for a job there, don't use these questions to break the ice.

---

## 5. Models Diagrammed

**A chat that stops and a chat that goes on.** The question is the same. Look at what Hannah has to work with after each answer.

```mermaid
sequenceDiagram
    participant H as Hannah
    participant Y as You
    H->>Y: How was your weekend?
    Y->>H: Good, good.
    Note over H,Y: Nothing to ask about, so it stops
    H->>Y: How was your weekend?
    Y->>H: Good. I burnt a whole pot of biryani. Yours?
    H->>Y: A whole pot? What did you eat then?
    Note over H,Y: The burnt pot is the hook
```

**A call to customer service.** Take the next step only when the one before it has failed. Each step has one sentence.

```mermaid
flowchart LR
    say("Why you call,<br/>one sentence") --> tried("What you've<br/>already tried")
    tried --> ask("The one thing<br/>you want now")
    ask --> solved(["Repeat the<br/>answer back"])
    ask --> boss("Ask for the<br/>supervisor")
    boss --> ref(["Number, name,<br/>and a date"])

    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class say io
    class tried,ask req
    class boss mathOp
    class solved,ref train
```

**Pain, in the order that helps a doctor.** It's a short form of a list that health workers use to ask about pain, which also starts with the place ([SOCRATES](https://en.wikipedia.org/wiki/SOCRATES_%28pain_assessment%29)). Say the first three without being asked.

```mermaid
flowchart LR
    place("Where:<br/>left knee") --> since("Since when:<br/>Saturday")
    since --> strong("How strong:<br/>6 out of 10")
    strong --> worse("Worse when:<br/>on stairs")
    worse --> taken("Taken so far:<br/>one tablet")

    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class place io
    class since base
    class strong lossN
    class worse mathOp
    class taken train
```

---

## 6. How It Works: Phrases and Drills

### Question, short answer with a hook, question back

| They ask | Answer and hook | Question back |
|----------|-----------------|---------------|
| "How was your weekend?" | "Quiet. I finally fixed my bike." | "Did you go anywhere?" |
| "Seen anything good?" | "I started a show about chess, and now I'm up till two." | "What are you watching?" |
| "Hot today, isn't it?" | "Awful. I've moved my desk next to the AC." | "Is it like this back home?" |
| "Where do you go for lunch?" | "The dosa place behind the bank. Go before one." | "Do you like it spicy?" |

The hook has to be true and small. You don't need to be funny.

Wikipedia's page on [small talk](https://en.wikipedia.org/wiki/Small_talk) describes work by Klaus Schneider on strangers who meet by chance. If somebody says "Lovely weather, isn't it?", a bare "Yes" is less polite than "Yes, very mild for the time of year". The extra words add no news. They show that you'd like to talk.

**When you don't follow the topic.** The team is talking about last night's cricket, and you don't watch it. Say so once and ask about the people or the moment, not the rules: "I don't follow cricket. What was the best bit?" If you're the fan and the guest from Ohio is silent, turn it round: "We're talking about last night's cricket, sorry. Do you follow any sport?"

**When you want to leave.** Give a reason or a next step, then thank them, then go: "I'd better get going, I've got a call at three. It was nice talking to you." Backing away slowly takes longer and feels worse.

### First take and better

**1. Monday morning by the coffee machine**
- First take: "Fine, fine. Same as usual only. You tell."
- Better: "Good, thanks. My cousin's kids came over and broke the TV remote. How was yours?"
- What changed: one detail that she can laugh about, and a question that she can answer.

**2. Calling the bank**
- First take: "Hello, good morning, my name is Pranav, I'm having an account since eight years, and actually yesterday what happened is I was sitting at home and..."
- Better: "Hi, I'm calling about a card payment that I didn't make. It's 4,999 rupees, from last night."
- What changed: the agent can start to search after ten seconds. "I've had an account for eight years" can come later, if it matters at all.

**3. At the clinic**
- First take: "Doctor, there's some problem in my leg, it's paining a lot."
- Better: "I've had a pain in my left knee since Saturday. It's worst on the stairs."
- What changed: a place, a day, and a moment. "It's paining" is common in India. Elsewhere, say "it hurts" or "I've got a pain in my knee".

**4. Saying no to an invitation**
- First take: "I'll try to come." (You know that you won't.)
- Better: "Thanks for asking me! I can't make it on Saturday, but I'd love to see the new place some other time."
- What changed: they can plan the food. The Cultural Atlas says that in India a direct no may seem harsh, and that ["maybe" or "I'll do my best"](https://culturalatlas.sbs.com.au/indian-culture/indian-culture-communication) can stand for it. A host from another place may put a plate out for you.

**5. A noisy hotel room**
- First take: "Your room is very bad. I can't sleep. Do something."
- Better: "Hi, I'm in 304. It's right above the bar, and I can't sleep. Is it possible to change to a quieter room?"
- What changed: the number, the reason, and a request that the person at the desk can say yes to.

### Phrases to start and keep a chat

The capitals show the stress as we'd say the whole phrase. No dictionary gives it for most of them.

**how's it going?** (how's it GOing)
- Means: hello, how are you?
- Say it: "Morning, Bilal. How's it going?"
- Partners: how's it going with the new flat, how's everything going
- Travels: everywhere. Wiktionary calls it informal. In a corridor it's a greeting, so "Good, you?" is a full answer

**not too bad** (not too BAD)
- Means: fairly good, a relaxed answer to "how are you?"
- Say it: "Not too bad, thanks. I actually slept last night."
- Partners: not too bad, thanks, not too bad at all
- Travels: careful. The Cultural Atlas says that from a British speaker ["not bad"](https://culturalatlas.sbs.com.au/british-culture/british-culture-communication) can mean quite good. Don't hear it as a complaint

**long time no see** (LONG time no SEE)
- Means: we haven't met for a long time
- Say it: "Farah! Long time no see. Are you still in Hyderabad?"
- Partners: hey, long time no see
- Travels: everywhere. Wiktionary says that it may be a word-for-word translation from Chinese. It's for people you know. For a customer, say "It's been a while. Good to see you again"

**what have you been up to?** (what have you been UP to)
- Means: what have you been doing since we last spoke?
- Say it: "I haven't seen you since Diwali. What have you been up to?"
- Partners: what have you been up to lately, what did you get up to at the weekend
- Travels: careful. With a friendly voice it's warm. "What are you up to?" in a sharp voice can sound as if you suspect something. "At the weekend" is British, and Americans say "on the weekend"

**any plans for the weekend?** (any PLANS for the WEEKend)
- Means: what will you do on Saturday and Sunday?
- Say it: "Any plans for the weekend, or are you just sleeping?"
- Partners: any plans for the holidays, any plans for tonight
- Travels: everywhere. It can sound as if an invitation or a request is coming. If you want a favour, ask for the favour

**how was your weekend?** (how was your WEEKend)
- Means: a Monday greeting, and an offer to chat
- Say it: "How was your weekend? Did the rain spoil the match?"
- Partners: how was your trip, how was the wedding
- Travels: everywhere. You can answer without private news: "Quiet, just what I needed. Yours?"

**what do you do?** (what do you DO)
- Means: what's your job?
- Say it: "So what do you do, when you're not at weddings?"
- Partners: what do you do for a living, what does your sister do
- Travels: careful. In Longman it's the normal question about a job. Somebody between jobs may not enjoy it, so "How do you know Nikhil?" is a softer start at a party

**where are you based?** (where are you BASED)
- Means: in which city do you live and work?
- Say it: "Where are you based, Lena? I can hear birds."
- Partners: I'm based in Pune, a team based in Dublin
- Travels: everywhere. It asks about now. "Where are you from?" asks about origin, and some people are tired of that one

**that reminds me** (that reMINDS me)
- Means: what you said has made me remember something
- Say it: "That reminds me, I've still got your umbrella."
- Partners: oh, that reminds me, that reminds me of my first job
- Travels: everywhere. It's also a polite way to change the subject

**speaking of (something)** (SPEAKing of)
- Means: you've mentioned it, and I have something to add
- Say it: "Speaking of food, has anyone booked a table for Friday?"
- Partners: speaking of holidays, speaking of which
- Travels: everywhere. Wiktionary calls it colloquial. Use it only if there's a real link, or it sounds like a trick

**no way!** (NO WAY)
- Means: I'm so surprised that I can hardly believe it
- Say it: "No way! You were at the same school as my brother?"
- Partners: no way, really?
- Travels: careful. With friends it's surprise. As an answer to a request it's a hard no: "Can I borrow your bike?" "No way"

**that sounds great** (that sounds GREAT)
- Means: I like your suggestion
- Say it: "Dosa at one? That sounds great. I'll meet you downstairs."
- Partners: sounds good, sounds like fun
- Travels: everywhere. It's a yes. If you aren't sure, add it: "That sounds great. Let me check with home first"

### Phrases to end a chat

**I'd better get going** (I'd better get GOing)
- Means: I should leave now
- Say it: "It's nearly eleven. I'd better get going, or I'll miss the last metro."
- Partners: I'd better be going, I should get going
- Travels: everywhere. The "d" in "I'd" is "had", so say "I'd better go", not "I'd better to go"

**it was nice talking to you** (it was NICE TALKing to you)
- Means: a friendly end to a talk, often with somebody new
- Say it: "That's my floor. It was nice talking to you, Yusuf."
- Partners: it was nice meeting you, nice chatting with you
- Travels: everywhere. "Nice to meet you" opens the first meeting, and "nice meeting you" can close it

### Phrases for phone calls

Say why you call in the first sentence. If the person who picks up can't help, you both find out at once.

**I'm calling about (something)** (I'm CALLing about)
- Means: this is the subject of my call
- Say it: "Hi, I'm calling about a parcel. The app says it's delivered, and it isn't here."
- Partners: I'm calling about my order, I'm calling to ask if
- Travels: everywhere

**could you put me through to (somebody)?** (put me THROUGH to)
- Means: please connect my call to that person or team
- Say it: "Could you put me through to the loans team, please?"
- Partners: put me through to billing, I'll put you through
- Travels: everywhere. "Could you transfer me to billing?" works too

**hold on** (hold ON)
- Means: wait a moment
- Say it: "Hold on, I'll find a pen. Okay, go ahead."
- Partners: hold on a second, hold on a minute, can you hold on
- Travels: everywhere. On its own it can sound short, so to a customer say "Could you hold on for a moment?" "Hang on" is the British informal form

**the line's busy** (the line's BUSy)
- Means: the person you're calling is on another call
- Say it: "I've tried the clinic four times, and the line's busy."
- Partners: the line's still busy, I keep getting a busy signal
- Travels: everywhere. Longman marks this "busy" as mostly American. In Britain you'll also hear "the line's engaged"

**I'd like to book (something)** (I'd like to BOOK)
- Means: please reserve this for me
- Say it: "I'd like to book a table for six, on Friday at eight."
- Partners: book an appointment, book a room, book a cab
- Travels: everywhere. Put the number, the day, and the hour in the same breath. In the US you'll also hear "make a reservation"

**is it possible to change (something)?** (is it POSSible to CHANGE)
- Means: may I change what we agreed?
- Say it: "I've got a ticket for the 6.40. Is it possible to change to the later train?"
- Partners: is it possible to change the date, is it possible to get a window seat
- Travels: everywhere. It leaves room for a no, so it's good when you have no right to the change

**An agent who doesn't help.** You're allowed to be firm. You stay polite because the agent didn't cause it and can still help you.

- They read a script: "I've already restarted it twice. What's the next step after that?"
- They blame you: "I may have missed something. Where does it say that?"
- They can't do it: "I understand that you can't change it yourself. Who can?"
- They say "within a few days": "Which day will that be? And could I have the complaint number?"
- They speak too fast: "Sorry, the last part again, slowly? I'm writing it down."
- They ask for your PIN or a one-time code: "I don't give that out on the phone." If they called you, hang up and call the number on your card.

### Phrases for shops, the bank, and the landlord

**I'd like a refund** (I'd like a REfund)
- Means: please give me my money back
- Say it: "This kettle stopped working on the first day. I'd like a refund, please."
- Partners: ask for a refund, a full refund, get a refund
- Travels: everywhere. The noun has the stress on RE. If an exchange is fine for you, say so, since shops agree to it more easily

**it's not working properly** (it's not WORKing PROPerly)
- Means: it works in part, or badly
- Say it: "The card reader's not working properly. It takes three tries."
- Partners: the AC's not working properly, it isn't charging properly
- Travels: everywhere. Then say what it does: "It switches off after ten minutes"

**how much do I owe you?** (how much do I OWE you)
- Means: what do I have to pay you?
- Say it: "Thanks for getting the lunch. How much do I owe you?"
- Partners: what do I owe you, I still owe you for the cab
- Travels: everywhere. It suits friends and small jobs. In a restaurant, ask for the bill

**the tap's leaking** (the TAP's LEAKing)
- Means: water comes out when the tap is turned off
- Say it: "The tap in the bathroom's leaking. We've got a bucket under it."
- Partners: the roof's leaking, the pipe has sprung a leak
- Travels: everywhere. In the US, say "the faucet's leaking". Longman gives "tap" as mostly British

**when is the rent due?** (when is the RENT DUE)
- Means: by which date do I have to pay?
- Say it: "When is the rent due, the first or the fifth?"
- Partners: the rent's due on Monday, the bill was due yesterday
- Travels: everywhere. "Due" is only the date. "Overdue" means that the date has passed

### Phrases for the doctor and the pharmacy

Say where, since when, and how strong. Then say what makes it worse and what you've taken.

**I've had a fever since (Monday)** (I've had a FEVer since MONday)
- Means: the fever began on Monday, and it's still here
- Say it: "I've had a fever since Monday night. It was 39 this morning."
- Partners: I've had a cough for a week, she's running a fever
- Travels: everywhere. "Since" takes a start, "for" takes a length. In Britain people also say "I've got a temperature". Say Celsius or Fahrenheit: 38 and 100.4 are the same

**it hurts when (I do something)** (it HURTS when)
- Means: this movement brings on the pain
- Say it: "It hurts when I swallow, but not when I talk."
- Partners: it hurts when I bend it, it hurts here
- Travels: everywhere. "It's paining" is common in India. Abroad, say "it hurts"

Useful at the pharmacy:

- "What can I take for a sore throat? I'm already taking tablets for blood pressure."
- "Do I take it before or after food? And for how many days?"
- "Will it make me sleepy? I have to drive."
- "I'm allergic to penicillin."
- Names change: the medicine called paracetamol in India and Britain is acetaminophen in the US. The British word for the shop is "chemist", and the American one is "drugstore" or "pharmacy".

These lines help you to describe a problem. They aren't medical advice.

### Phrases for cabs, tables, and seats

**drop me off** (drop me OFF)
- Means: take me by car to a place and leave me there
- Say it: "Could you drop me off just after the traffic lights, on the left?"
- Partners: drop me off at the gate, drop off a parcel, drop the kids off
- Travels: everywhere. With no person or thing after it, "drop off" has two other meanings: fall asleep, and become less

**pick (somebody) up** (pick you UP)
- Means: collect a person or a thing, usually by car
- Say it: "My train gets in at nine. Can you pick me up, or shall I take a cab?"
- Partners: pick up the kids, pick up a parcel, pick me up at the station
- Travels: careful. With a stranger in a bar, it means trying to start something romantic. "I'll pick you up at eight" to a friend is fine

**keep the change** (KEEP the CHANGE)
- Means: I don't want the coins back
- Say it: "Here's two hundred. Keep the change."
- Partners: here you go, keep the change
- Travels: everywhere. It's about cash. How much people tip differs from country to country, so ask somebody who lives there

**could I get the bill?** (could I get the BILL)
- Means: please bring me the paper, I want to pay
- Say it: "Could I get the bill, please? And could we split it three ways?"
- Partners: could we have the bill, split the bill
- Travels: everywhere. In the US it's "the check"

**is this seat taken?** (is this seat TAKen)
- Means: does somebody already sit here?
- Say it: "Hi, is this seat taken? It's the only one near a plug."
- Partners: is anyone sitting here, this one's taken, sorry
- Travels: everywhere. "No" means that you can sit down. If you get only a nod, ask "So it's free?"

More for the road, by place:

| Place | Say |
|-------|-----|
| Cab, you can't find each other | "I'm at gate two, next to the pharmacy, in a blue shirt. What can you see?" |
| Cab, another road | "The map shows a left here. Is the other way faster?" |
| Cab, another price | "The app says 420. What's the extra for?" |
| Hotel desk | "I've got a room booked for two nights. The name's Kulkarni. Shall I spell it?" |
| Hotel, a late flight | "My flight's at nine tonight. Could I leave my bag here till six?" |
| Airport, a missed connection | "My flight from Mumbai was late, and I've missed the one to Oslo. What's the next one you can put me on?" |
| Airport, a lost bag | "My bag hasn't come. It's a grey case with a red strap. Where do I report it?" |
| Street, asking the way | "Excuse me, which way is the station?" |

Ask "Which way is the station?" and not "Is the station this way?" The Cultural Atlas advises [open questions](https://culturalatlas.sbs.com.au/indian-culture/indian-culture-communication) in India, since some people answer yes to be polite. It's a safe habit anywhere. Then say it back: "So left at the temple, and it's opposite the bank?"

One floor can cost you ten minutes: in Britain the first floor is above the ground floor, and in the US the first floor is the ground floor.

### Phrases for plans: yes, no, and late

**make it (to something)** (MAKE it)
- Means: be able to come
- Say it: "I'm so glad you could make it. Come in, come in."
- Partners: I can't make it on Sunday, can you make it by eight
- Travels: everywhere. It also means arrive in time: "If we run, we'll make it"

**I'll pass this time** (I'll PASS THIS time)
- Means: no thanks, but do ask me again
- Say it: "Karaoke? I'll pass this time, my throat's gone. Have fun!"
- Partners: I think I'll pass, I'll pass on dessert
- Travels: everywhere. It's for small, casual offers. For a wedding, say "I'm so sorry, I can't make it". Americans may say "I'll take a rain check", which means not today, but maybe another time

**can we reschedule?** (can we reSCHEDule)
- Means: can we do this at another time?
- Say it: "My daughter's ill, so I can't leave home. Can we reschedule? I'm free on Thursday."
- Partners: reschedule for Thursday, reschedule the appointment
- Travels: everywhere. Bring a new date with it, or the other person has to do the work

**I'm running late** (I'm RUNning LATE)
- Means: I won't be there at the agreed time
- Say it: "I'm running late, sorry. I'll be there at twenty past."
- Partners: running ten minutes late, the doctor's running late
- Travels: everywhere. The new time matters more than the sorry. "Five minutes" that become thirty cost you more than an honest thirty

**I'm stuck in traffic** (STUCK in TRAFFic)
- Means: I'm on the road and hardly moving
- Say it: "I'm stuck in traffic near the flyover. Start without me, I'll be fifteen minutes."
- Partners: stuck in a meeting, stuck behind a truck
- Travels: everywhere. Say it only if you've left home

What counts as late isn't the same everywhere. The Cultural Atlas says that guests at an Indian home may well arrive [15 to 30 minutes after](https://culturalatlas.sbs.com.au/indian-culture/indian-culture-etiquette) the time given, but that people are on time for formal meetings and doctors. If you invite people from different places, say what you mean: "Come any time after seven, we'll eat at eight."

### Phrases for good news and bad news

**congratulations on (something)** (congratuLAtions on)
- Means: I'm happy about your success
- Say it: "Congratulations on the new job, Teresa! When do you start?"
- Partners: congratulations on passing your test, congratulations on the baby
- Travels: everywhere. It takes "on", not "for", and an "s" at the end. Add a question, so that they can tell you more

**I'm sorry for your loss** (I'm SORry for your LOSS)
- Means: I feel with you, because somebody close to you has died
- Say it: "I'm so sorry for your loss, Joy. Your mother was very kind to me."
- Partners: so sorry for your loss, I'm sorry to hear about your father
- Travels: everywhere. To a friend, name the person: "I'm so sorry about your dad". "Condolences" is formal and fits a card. Leave out "at least he didn't suffer" and "be strong"

**get well soon** (get WELL SOON)
- Means: I hope that you're healthy again quickly
- Say it: "Get well soon, Kenji. We've got the release, so don't open your laptop."
- Partners: hope you feel better soon, a get-well card
- Travels: careful. It's for a cold or a broken leg. If the illness is serious, say "I'm thinking of you"

**Thanks that says something.** Add what the person did and what it changed: "Thanks for waiting with me at the hospital. I'd have been lost on my own." Three words of thanks for a big favour sound like a reflex.

### Two talks that people avoid

**In the lift with a senior person.** You have six floors. Nobody expects a report.

1. They say "How's it going?" You say one true thing about your week, and ask one thing back.
2. If they don't know you, give your first name and your work in words that a neighbour would understand.
3. If you want something from them, don't ask for it there. Ask for the way to ask: "Could I send you a short note about it?"
4. A silent lift is also fine. "Good morning" on the way in and "Have a good day" on the way out is a complete talk.
5. A planned briefing is another thing: see [executive communication](../../soft_skills/executive_communication/executive_communication.md).

An example, from the ground floor to the sixth:

> **Vandana:** Morning. How's it going?
>
> **Faisal:** Good, thanks. We turned on the new search page yesterday, and nobody's shouted yet. How was Singapore?
>
> **Vandana:** Humid. Is that the page with the photos?
>
> **Faisal:** That's the one. This is me. Have a good day!

**Dinner with colleagues from abroad.** Section 14 has the whole evening. The points in short:

- Ask before you book: "Is there anything you don't eat?" Don't guess from a passport.
- Say what's on the table and how hot it is: "The yellow one's mild. Go slowly with the green one."
- When the table slides into Hindi or into old office stories, one of you brings the guest back in.
- Offer once more, then believe the no. In India a first no to food may be [taken for politeness](https://culturalatlas.sbs.com.au/indian-culture/indian-culture-etiquette). A guest from abroad may mean the first one.
- Settle who pays early and quietly: "This one's on us."

### Say it now

Record only your own voice, and leave real names and amounts out. With no recorder, say it aloud and check the points from memory.

**Drill 1: a hook for each answer (2 minutes)**
- Prompt: answer each question with one true detail and a question back. "How was your weekend?" "Seen anything good lately?" "What's the food like where you live?" "How's it going?"
- Time: 10 seconds for each answer. Do the round three times, with other details.
- Self-check: could a stranger ask something about each answer? If it was "nothing much" or "all good", do that one again.

**Drill 2: the first sentence of a call (2 minutes)**
- Prompt: say only the first two sentences of each call. A parcel that's marked as delivered and isn't there. A dentist's appointment that you have to move. A hotel that charged you twice.
- Time: 10 seconds for each call, then all three again without stopping.
- Self-check: did you say "I'm calling about" or "I'm calling to" before your history? Did you name the thing that you want?

**Drill 3: a kind no, spoken and written (3 minutes)**
- Prompt: Marta invites you to dinner at her flat on Friday at eight. Your parents arrive that evening. You like Marta, and you'd like to be asked again. Say it to her at her desk, in 15 seconds. Say it again in 10. Then write it as a chat message.
- Time: one minute for the two talks, two minutes for the message.
- Self-check: is there a clear no in the first two sentences? Is there only one reason? Did you leave out "I'll try"?
- Model answer, spoken: "Oh, that's so nice of you. I can't make it on Friday, my parents are getting in that evening. Can I come another time? I'll bring dessert."
- Model answer, chat:

> Thanks so much for the invitation, Marta! I can't make it on Friday, because my parents are arriving that evening. I'd love to come another time, and I'll bring dessert. Have a great evening!

---

## 7. Real-World Examples

**"Not bad" from a British speaker.** The Cultural Atlas uses this as its example of understatement: "not bad" means that something is, in fact, quite good. If your British lead tastes your cooking and says "Not bad at all", you can be pleased.

**A greeting that looks like a question.** Wikipedia's page on phatic expressions says that "How are you?" in British English is often only a greeting between people who know each other. It can also be meant seriously, for example after bad news, and the listener has to tell from the situation. A slow voice and a pause after it usually mean that the person wants to know.

**A private question on a public list.** The British guidance for employers lists "are married" and "have children or plan to have children" among the things that you must not ask a candidate. The US agency for equal employment gives [similar advice](https://www.eeoc.gov/pre-employment-inquiries-and-marital-status-or-number-children): employers should generally not ask about marital status or children. The same two questions are friendly at a wedding in Indore. The room makes the difference.

**One call from start to end (example).** Pranav calls his bank.

> **Agent:** Thank you for calling. How may I help you?
>
> **Pranav:** Hi, I'm calling about a card payment that I didn't make. It's 4,999 rupees, from last night.
>
> **Agent:** Have you tried restarting the app, sir?
>
> **Pranav:** I have. The payment's still there, and it isn't mine. I'd like you to block the card and open a complaint.
>
> **Agent:** Hold on, please. Okay, the card's blocked. The team will get back to you shortly.
>
> **Pranav:** Thanks. Which day should I expect that? And could I have the complaint number?
>
> **Agent:** By Thursday. The number's 4-4-7-1-0.
>
> **Pranav:** 4-4-7-1-0, by Thursday. Thanks for your help.

He says the problem in one sentence. He says once what he wants. He ends with a number and a day.

---

## 8. Which Form to Choose

| Situation | Friend | Stranger, desk, or senior person |
|-----------|--------|----------------------------------|
| Hello | "How's it going?" | "Good morning. How are you?" |
| Wait | "Hang on" | "Could you hold on for a moment?" |
| No to an offer | "I'll pass this time" | "That's very kind. I can't make it, I'm afraid" |
| Late | "Running late, ten minutes" | "I'm running ten minutes late. I'm sorry" |
| A death | "I'm so sorry about your dad" | "I'm very sorry for your loss" |
| Paying | "What do I owe you?" | "Could I get the bill, please?" |
| Leaving | "I'd better get going" | "It was nice talking to you" |

**British or American?** Use the word of the place where you are, if you know it.

| Meaning | British | American |
|---------|---------|----------|
| Paper that says what you pay in a restaurant | bill | check |
| Water comes out of it | tap | faucet |
| It carries you up | lift | elevator |
| Shop for medicine | chemist | drugstore, pharmacy |
| Phone line in use | engaged | busy |
| Floor at street level | ground floor | first floor |

In India you'll mostly hear the British word. You'll be understood with either, except for the floors.

---

## 9. When It Travels / When It Does Not

**Travels well**
- weather, food, travel, a film, a pet, a hobby, the building that you're both in
- one honest line about a topic that you don't know
- thanks with a reason

**Needs a look at the listener**
- **Marriage, children, salary, rent, and age.** Normal between many people in India, and private for many people elsewhere. If you're asked and you don't want to answer, a light sentence is enough: "Enough for biryani on Fridays. How about you, how's the new role?"
- **Politics and religion.** The Cultural Atlas calls religion a possible sensitive topic in the [US](https://culturalatlas.sbs.com.au/american-culture/american-culture-do-s-and-don-ts) and warns against divisive political subjects with people you don't know well. In a mixed group the same care does no harm.
- **Looks and weight.** "You've lost weight" can be a compliment or a worry. Try "You look well".
- **"Have you eaten?"** In many Indian homes it's a kind hello. A visitor may think that you want to go for lunch. That isn't a bad result either.

**How to go there anyway.** Tell something about yourself first, and leave a door: "My son's just started school, so my mornings are chaos. How are yours?" The other person can talk about children, or about the train.

**When somebody asks you too much,** they're rarely trying to be rude. You can answer a neighbouring question, or ask one back. You don't have to explain your country's manners to them.

---

## 10. Common Pitfalls

Each scene is an example.

**The interview by the coffee machine**

> **Rakesh:** Where are you from? Are you married? How many children? Which company before this?
>
> **Hannah:** Er, Leeds. No. None. Sorry, I've got a call.

- What she understood: he's filling in a form about her.
- What it cost: she takes the other coffee machine now.
- Better: one question, then talk about the answer. "Leeds? Is it as rainy as people say?"

**A story before the reason**

> **Lata:** So I bought it on Tuesday, my husband said don't buy online, but I thought, okay, and then the box came...
>
> **Agent:** Ma'am, is it a return or an exchange?

- What the agent understood: nothing that he could type into the form.
- What it cost: two minutes, and he was already impatient when the real problem came.
- Better: "I'm calling to return a mixer. The jar's cracked."

**A yes that was a no**

> **Ben:** So you're coming on Saturday?
>
> **Sneha:** I'll try my best.

- What Ben understood: yes, unless something happens.
- What it cost: he cooked for her and waited until nine.
- Better: "I can't make it on Saturday, Ben. Save me some cake?"

**Comfort that hurts**

> **Colleague:** Everything happens for a reason. At least he had a long life.
>
> **Joy:** Hmm. Thanks.

- What she understood: please stop being sad.
- What it cost: she told nobody else in the team.
- Better: "I'm so sorry, Joy." Then stay quiet, or ask what he was like.

**A pitch in the lift**

> **Faisal:** Sir, one minute, actually our team has been asking for two more people since March, and nobody is approving...
>
> **Director:** (looks at the floor numbers) Send me a mail.

- What he understood: a complaint, and no question that he could answer.
- What it cost: the mail starts with a bad memory.
- Better: "We need a decision on hiring for search. Could I have ten minutes with you this week?"

---

## 11. Sources & Further Listening

**Conversation**

- Huang, K., Yeomans, M., Brooks, A. W., Minson, J. A. and Gino, F. (2017). It doesn't hurt to ask: Question-asking increases liking. [Journal of Personality and Social Psychology 113(3)](https://doi.org/10.1037/pspi0000097). Abstract only. Talks between two people who were getting to know each other, online and at speed dating, not at work.
- Methot, J. R., Rosado-Solomon, E., Downes, P. E. and Gabriel, A. S. Office Chitchat as a Social Ritual. [Academy of Management Journal 64(5)](https://doi.org/10.5465/amj.2018.1474). Abstract only. People reported on their own days.
- Wikipedia on [small talk](https://en.wikipedia.org/wiki/Small_talk) (Schneider's findings, salary as a taboo in some countries) and on [phatic expressions](https://en.wikipedia.org/wiki/Phatic_expression) (Malinowski).

**What people ask, and where**

- The Cultural Atlas on India ([communication](https://culturalatlas.sbs.com.au/indian-culture/indian-culture-communication), [etiquette](https://culturalatlas.sbs.com.au/indian-culture/indian-culture-etiquette)), Britain ([communication](https://culturalatlas.sbs.com.au/british-culture/british-culture-communication), [do's and don'ts](https://culturalatlas.sbs.com.au/british-culture/british-culture-do-s-and-don-ts)) and the [US](https://culturalatlas.sbs.com.au/american-culture/american-culture-do-s-and-don-ts). It's written for visitors and speaks about whole countries. Your colleague is one person.
- Commisceo Global, [India guide](https://www.commisceo-global.com/resources/country-guides/india-guide). A training company, not a study.
- GOV.UK on [questions when recruiting](https://www.gov.uk/employer-preventing-discrimination/recruitment), and the US EEOC on [marital status and children](https://www.eeoc.gov/pre-employment-inquiries-and-marital-status-or-number-children).

**Words and health**

- Meanings and British or American labels: Longman, for example [make it](https://www.ldoceonline.com/dictionary/make-it), [put through](https://www.ldoceonline.com/dictionary/put-through), [busy](https://www.ldoceonline.com/dictionary/busy), [the first floor](https://www.ldoceonline.com/dictionary/the-first-floor), and [take a rain check](https://www.ldoceonline.com/dictionary/take-a-rain-check-on-something).
- Wiktionary, which volunteers edit: [long time no see](https://en.wiktionary.org/wiki/long_time_no_see), [how's it going](https://en.wiktionary.org/wiki/how%27s_it_going), [rain check](https://en.wiktionary.org/wiki/rain_check), and [speaking of](https://en.wiktionary.org/wiki/speaking_of).
- The NHS page on [fever in adults](https://www.nhs.uk/conditions/fever-in-adults/): 38 °C or above usually counts as a high temperature.
- Wikipedia on [SOCRATES](https://en.wikipedia.org/wiki/SOCRATES_%28pain_assessment%29), the list for asking about pain, and on [paracetamol](https://en.wikipedia.org/wiki/Paracetamol), for its two names.

Which phrase is warm and which is cold, where we give no link, is our advice.

**Listening.** The app is silent. Take a talk show or a podcast with two hosts whom you like, and listen to the first two minutes only. Write down the first question, the detail in the answer, and the question back. Without sound, do the same with the first page of a transcript.

---

## 12. Interview Questions with Answers

### Monday, after the trek

**Q: On Monday Hannah asks how your weekend was. You went on a trek, and you're happy to chat for a minute. What do you say?**
**Short:** "Good, thanks. I got completely soaked on a trek near Lonavala. How was your weekend?"

Say "Good, thanks. I got completely soaked on a trek near Lonavala. How was your weekend?" It has an answer, one detail that she can ask about, and a question back. "Good, good" gives her nothing. Tip: think of your one detail on the way to work on Monday.

**Q: On Monday Hannah tells you that she went on a weekend trek in heavy rain. You'd like her to go on. What do you say?**
**Short:** "A weekend trek in that rain? How did you get back down?"

Say "A weekend trek in that rain? How did you get back down?" You repeat a piece of what she said and ask about it. In one set of studies, people who asked follow-up questions were liked better by their partners. Avoid jumping in with your own trek, or the talk is now about you. Tip: questions with "how" bring longer answers than questions with "did".

**Q: On Monday Hannah is in the middle of the story of her weekend trek, and your call starts in one minute. What do you say?**
**Short:** "I want to hear how your weekend trek ended, but I've got a call now. Tell me at lunch?"

Say "I want to hear how your weekend trek ended, but I've got a call now. Tell me at lunch?" The interest comes first, so the interruption doesn't feel like boredom. Looking at your phone until she stops says the opposite. Tip: name a real time, and then ask her at that time.

**Q: On Monday Hannah asks about the weekend trek you'd planned. It didn't happen, for a reason you'd rather not discuss. What do you say?**
**Short:** "The weekend trek didn't work out, so I stayed at home. What did you do?"

Say "The weekend trek didn't work out, so I stayed at home. What did you do?" It's true, it's short, and the question moves the talk to her. You don't owe anybody the reason. A long "actually, it's a bit complicated" makes people ask more. Tip: say it in a light voice and go straight on to the question.

### The cricket final

**Q: At lunch everybody talks about last night's cricket final. You don't follow the game, but you want to join in. What do you say?**
**Short:** "I don't follow cricket, but you all look tired. What made the final so good?"

Say "I don't follow cricket, but you all look tired. What made the final so good?" One honest line is enough, and fans like to explain. If you pretend, the second question will catch you. Tip: ask about the best moment, not about the rules.

**Q: At lunch you're all talking about last night's cricket final, and Owen from Ohio has been silent for five minutes. What do you say to him?**
**Short:** "Sorry, Owen, we're still on last night's cricket final. Do you follow any sport yourself?"

Say "Sorry, Owen, we're still on last night's cricket final. Do you follow any sport yourself?" He learns what the talk is about and gets an easy way in. Explaining the rules for ten minutes is a lecture, unless he asks for it. Tip: "any sport" leaves room for "Not really, I paint", and that's a topic too.

**Q: You recorded last night's cricket final and haven't watched it yet. Owen walks up to you with a big smile. What do you say?**
**Short:** "Don't tell me who won! I recorded the cricket final, and I'm watching it tonight."

Say "Don't tell me who won! I recorded the cricket final, and I'm watching it tonight." The request has to come first, because the result fits into two words. If you start with "So, about the cricket, I was at a wedding", it's too late. Tip: promise the talk for later. "Ask me tomorrow" keeps it friendly.

**Q: You're running a review at two. It's five past, and people are still discussing the cricket final. What do you say?**
**Short:** "I could talk about that cricket final all day, but let's start. We've got three things to decide."

Say "I could talk about that cricket final all day, but let's start. We've got three things to decide." You take part for half a sentence, and then you turn. "Can we please focus?" makes a normal chat sound like bad behaviour. Tip: go straight to the first item, or the cricket comes back.

### A payment that isn't yours

**Q: You call the bank about a card payment of 4,999 rupees that you didn't make. The agent says "How may I help you?" What do you say first?**
**Short:** "I'm calling about a card payment that I didn't make. It's 4,999 rupees, from last night."

Say "I'm calling about a card payment that I didn't make. It's 4,999 rupees, from last night." The agent now knows which team, which screen, and which day. Your eight years as a customer don't help him to find it. Tip: have the amount and the time in front of you before you call.

**Q: The bank agent has told you three times to restart the app, and the card payment that you didn't make is still there. What do you say?**
**Short:** "I know this isn't your fault, but a restart won't remove a card payment. Could you put me through to your supervisor?"

Say "I know this isn't your fault, but a restart won't remove a card payment. Could you put me through to your supervisor?" It takes the pressure off the agent and still moves the call on. Shouting makes the agent defend himself. Tip: tell the supervisor the story from the start, in one sentence.

**Q: The bank agent has opened a complaint about the card payment and says "We'll get back to you shortly." What do you ask before you hang up?**
**Short:** "Could I have the complaint number, please? And by which day will I hear about the card payment?"

Say "Could I have the complaint number, please? And by which day will I hear about the card payment?" "Shortly" isn't a day. With a number and a date, your next call takes two minutes. Tip: say both back to the agent, and write down the time of the call.

**Q: Somebody calls, says that he's from your bank, and wants a one-time code to cancel a card payment. What do you say?**
**Short:** "I don't give out codes on the phone. I'll call the bank about the payment myself, on the number on my card."

Say "I don't give out codes on the phone. I'll call the bank about the payment myself, on the number on my card." Then hang up. You don't have to be polite any longer than that, or prove that he's lying. Tip: if he says that there's no time, that's one more reason to hang up.

### The bathroom tap

**Q: The bathroom tap in your rented flat has been leaking since Sunday. What do you tell the landlord first?**
**Short:** "The bathroom tap's been leaking since Sunday. Could you send somebody this week?"

Say "The bathroom tap's been leaking since Sunday. Could you send somebody this week?" He gets the place, the start, and the request. "There's some water problem" makes him call back with questions. Tip: send a photo with it, and say when you're at home.

**Q: The landlord said that somebody would fix the bathroom tap on Tuesday. Nobody came. What do you say on Wednesday?**
**Short:** "Nobody came about the bathroom tap yesterday. What time can they be here tomorrow?"

Say "Nobody came about the bathroom tap yesterday. What time can they be here tomorrow?" It's a fact and a question, with no "you always". Asking for the hour gets a firmer answer than "Please look into it". Tip: ask for the number of the repair person and call them directly.

**Q: The bathroom tap has just broken off, and water is running over the floor. The landlord picks up. What do you say?**
**Short:** "The bathroom tap's broken off, and there's water everywhere. Where do I turn off the main supply?"

Say "The bathroom tap's broken off, and there's water everywhere. Where do I turn off the main supply?" You ask for the one thing that helps in the next minute. Who pays can wait until the floor is dry. Tip: ask where the main valve is on the day you move in.

**Q: The landlord is slow, and a plumber can fix the bathroom tap today for 600 rupees. You'd pay him yourself. What do you ask the landlord?**
**Short:** "A plumber can fix the bathroom tap today for 600 rupees. Is it okay if I take that off the rent?"

Say "A plumber can fix the bathroom tap today for 600 rupees. Is it okay if I take that off the rent?" He can say yes in one word, since the price and the day are there. If you pay first and tell him later, you may argue about it. Tip: get the yes in a message, and send him the receipt.

### A painful knee

**Q: You've had knee pain for some days. The doctor asks "What brings you in?" What do you say first?**
**Short:** "I've had a pain in my left knee since Saturday. It's about six out of ten."

Say "I've had a pain in my left knee since Saturday. It's about six out of ten." Where, since when, and how strong come first, without waiting for three questions. "Some problem in my leg" makes the doctor start from zero. Tip: use "since" with a day and "for" with a length: "for three days".

**Q: The doctor knows where your knee pain is and when it started. Now she asks "What sets it off?" What do you say?**
**Short:** "The knee pain comes when I go down stairs. On flat ground it's fine."

Say "The knee pain comes when I go down stairs. On flat ground it's fine." The movement that hurts and the one that doesn't are both useful to her. "It hurts all the time" is often not true, and it hides the clue. Tip: before the visit, notice two things that make it worse and one that makes it better.

**Q: The doctor has explained the tablets for your knee pain fast, and you're not sure that you got it all. What do you say?**
**Short:** "So one tablet for the knee pain, twice a day, after food. For how many days?"

Say "So one tablet for the knee pain, twice a day, after food. For how many days?" You say back what you have and ask only for the piece that's missing. Nodding and looking it up later is how people take the wrong dose. Tip: ask for it in writing too.

**Q: The doctor is about to write down a tablet for your knee pain. An earlier one gave you a rash. What do you say?**
**Short:** "Before you write that, the last tablet I took for knee pain gave me a rash."

Say "Before you write that, the last tablet I took for knee pain gave me a rash." The words "before you write that" stop the pen. Don't wait to be asked, and don't decide alone that it isn't important. Tip: keep a photo of the pack on your phone, because names are hard to remember.

### Divya's housewarming

**Q: Divya invites you to her housewarming on Saturday. You're free, and you want to go. What do you say?**
**Short:** "I'd love to come to the housewarming, Divya, thank you! What can I bring?"

Say "I'd love to come to the housewarming, Divya, thank you! What can I bring?" It's a clear yes, and the question shows that you've already started to look forward to it. If she says "Just yourself", bring something small anyway. Tip: ask about the time too, since "evening" can mean six or nine.

**Q: Divya invites you to her housewarming on Saturday. You can't go, and you want her to ask you again. What do you say?**
**Short:** "Thanks for asking me to the housewarming, Divya! I can't make it on Saturday, but I'd love to see the place soon."

Say "Thanks for asking me to the housewarming, Divya! I can't make it on Saturday, but I'd love to see the place soon." Thanks, a clear no, and something friendly. "I'll try to come" may be a polite no between two people who both know the code, and a yes to everybody else. Tip: give one reason or none. Three reasons sound invented.

**Q: Divya invites you to her housewarming on Saturday. It depends on your sister's train, and you'll know on Thursday. What do you say?**
**Short:** "I'd like to come to the housewarming, Divya, but I won't know until Thursday. Can I tell you then?"

Say "I'd like to come to the housewarming, Divya, but I won't know until Thursday. Can I tell you then?" She knows that it's open, and for how long. "Let's see" leaves her counting plates. Tip: put a reminder on Thursday, and tell her even if the answer is no.

**Q: You're on your way to Divya's housewarming and you'll be half an hour late. What do you tell her on the phone?**
**Short:** "Divya, I'm running late for the housewarming, sorry. I'll be there at half past eight, so please start without me."

Say "Divya, I'm running late for the housewarming, sorry. I'll be there at half past eight, so please start without me." The new time is what she needs, and the last part lets everybody eat. "On the way, five minutes" from your own sofa is a joke that hosts know. Tip: add ten minutes to your guess, then be early.

### The lift with Vandana

**Q: Vandana, a vice president who knows that you work on search, steps into the lift and says "How's it going?" You have six floors, and you'd like to tell her one good thing about your work. What do you say?**
**Short:** "Good, thanks, Vandana. We turned on the new search page yesterday, and it's holding up. How was your trip?"

Say "Good, thanks, Vandana. We turned on the new search page yesterday, and it's holding up. How was your trip?" One true thing about your week is plenty for six floors. "Fine, ma'am" is polite, but she learns nothing about you. Tip: decide on your one thing on Monday, and use it all week.

**Q: Vandana, a vice president, is in the lift and says "I don't think we've met." You work on search. What do you say?**
**Short:** "No, we haven't. Hi Vandana, I'm Faisal. I work on search, the part that guesses what you're typing."

Say "No, we haven't. Hi Vandana, I'm Faisal. I work on search, the part that guesses what you're typing." She can picture that. "I'm an SDE-2 in platform relevance" means nothing to somebody outside your area. Tip: test your one line on somebody in your family.

**Q: You're in the lift with Vandana, a vice president, and you'd like her view on an idea for search. What do you say?**
**Short:** "Vandana, I've got an idea for search that needs ten minutes of your time. Could I send you a note about it?"

Say "Vandana, I've got an idea for search that needs ten minutes of your time. Could I send you a note about it?" You ask for a small yes and keep the idea for a better place. A full pitch between two floors gets cut by the door. Tip: send the note the same day, while she remembers your face.

**Q: Vandana, a vice president, asks you in the lift why search was down last week. The answer is long, and your floor is next. What do you say?**
**Short:** "Search ran out of disk space, Vandana. The rest takes longer than this lift, so I'll send it to you today."

Say "Search ran out of disk space, Vandana. The rest takes longer than this lift, so I'll send it to you today." She gets a real answer now and the detail later. Holding the door and explaining for three minutes traps everybody else. Tip: if you don't know the reason, say who does.

### Samuel's news

**Q: Samuel comes to your desk with the news that he got the promotion he's been working for. What do you say?**
**Short:** "That's great news, Samuel! Congratulations on the promotion. When do you start?"

Say "That's great news, Samuel! Congratulations on the promotion. When do you start?" It's "congratulations on", and the question lets him enjoy it for another minute. "Party when?" is a normal friendly tease in many Indian offices, but say congratulations first. Tip: if you know what he did for it, name it.

**Q: You've just heard the news that Samuel's father has died, and you meet Samuel at the door. What do you say?**
**Short:** "I heard the news, Samuel. I'm so sorry about your father."

Say "I heard the news, Samuel. I'm so sorry about your father." Then stop, and let him choose if he wants to talk. "At least he had a long life" asks him to feel better for your sake. Tip: write again after two weeks, when most people have stopped.

**Q: You call Samuel about work, and he gives you the news that he's in bed with the flu. What do you say?**
**Short:** "Oh no, Samuel, I hadn't heard the news. Get well soon, and don't worry about work. I'll take care of it."

Say "Oh no, Samuel, I hadn't heard the news. Get well soon, and don't worry about work. I'll take care of it." A wish and one less job is what he can use. "Get well soon, just one quick question" cancels the wish. Tip: for a serious illness, say "I'm thinking of you", since "soon" may not be true.

**Q: Samuel's news is that he came second for a job after four interviews. He looks flat. What do you say?**
**Short:** "Ah, Samuel, that's tough news after four interviews. Do you want to get a coffee?"

Say "Ah, Samuel, that's tough news after four interviews. Do you want to get a coffee?" You say that it's bad, and you offer company, not a plan. "Something better will come" may be true, but he can't hear it today. Tip: ask about the interviews tomorrow, not now.

### Chai with Emma

**Q: Emma from Bristol joined the team today. You're standing next to her at the chai counter and want to start a chat. What do you ask?**
**Short:** "Hi Emma, I'm Gauri. Have you tried the chai here yet, or are you more of a coffee person?"

Say "Hi Emma, I'm Gauri. Have you tried the chai here yet, or are you more of a coffee person?" It's about something that you can both see, so nobody has to share anything private. Marriage and family are friendly questions for many people in India. She may find them early on day one. Tip: a question with two choices is easier to answer than "So, how's India?"

**Q: Over chai you asked Emma from Bristol if she's married, and she went quiet. How do you put it right?**
**Short:** "Sorry, Emma, you don't have to answer that. Shall we get another chai?"

Say "Sorry, Emma, you don't have to answer that. Shall we get another chai?" One light sentence closes the subject, and the next one shows that all is well. A long explanation of Indian customs keeps her in the uncomfortable place. Tip: you did nothing terrible, so use your normal voice.

**Q: Over chai a colleague asks Emma from Bristol what she earns. She looks at you for help. How do you stop him with a joke and give her another subject?**
**Short:** "Let Emma finish her chai first! Emma, tell him about the monkey on your balcony."

Say "Let Emma finish her chai first! Emma, tell him about the monkey on your balcony." A joke and a new subject help her without making him look bad. Many people in India talk about pay quite freely, and in some countries it's taboo. Tip: tell him later, in private, that she may find the question too personal.

**Q: Over chai Emma from Bristol asks you why everybody wants to know if she's married. What do you say?**
**Short:** "It's only friendly chai talk, Emma. Say 'Not yet' or 'Long story' and ask about their family."

Say "It's only friendly chai talk, Emma. Say 'Not yet' or 'Long story' and ask about their family." She gets the meaning and a sentence to use. Don't apologise for a whole country, and don't tell her to get used to it. Tip: add that she can say "I'd rather not say" to anyone, and that it's fine.

### Meanings, differences, and reasons

**Q: You say "I'd better to go now." What's wrong with it, and what's the right form?**
**Short:** Drop the "to": "I'd better go now." The "d" stands for "had", and a plain verb follows.

Drop the "to": "I'd better go now." The "d" stands for "had", and a plain verb follows. The friendlier long form is "I'd better get going". It means that you should leave, often because it's late. Tip: say it as one group with the weight on GO.

**Q: Your British lead tastes the lunch you cooked and says "Not bad at all." How do you take it?**
**Short:** As praise. British speakers often say less than they mean, and "not bad" can mean quite good.

As praise. British speakers often say less than they mean, and "not bad" can mean quite good. The Cultural Atlas uses this phrase as its example of British understatement. Say "Thanks, it's my mother's recipe", and don't start to apologise for the salt. Tip: listen to the voice. A flat "not bad" and a second helping are two different reviews.

**Q: A friend from the US says "I'll take a rain check" when you suggest dinner. What does he mean?**
**Short:** Not today, but he'd like to do it another time. It's mostly an American phrase.

Not today, but he'd like to do it another time. It's mostly an American phrase. It comes from tickets for a baseball game that rain had stopped, which people could use again. Longman labels it informal. Tip: suggest a new day, since the phrase leaves the date open.

**Q: You've had a cough. When do you say "since", and when do you say "for"?**
**Short:** "Since" goes with the start, "since Monday". "For" goes with the length, "for five days".

"Since" goes with the start, "since Monday". "For" goes with the length, "for five days". Both take "I've had", because the cough is still there: "I've had a cough since Monday". "I'm having a cough since five days" is a common form in India, and a doctor elsewhere will still understand it. Tip: learn one of each as a whole sentence.

**Q: Why do you ask a stranger "Which way is the station?" and not "Is the station this way?"**
**Short:** A yes-or-no question can bring a polite yes. "Which way" makes the person point.

A yes-or-no question can bring a polite yes. "Which way" makes the person point. The Cultural Atlas gives this advice to visitors in India, where some people avoid a flat no. It works in any city, since a stranger may be guessing. Tip: repeat the way back, "Left at the temple?", and watch their face.

**Q: You're asked "How are you?" in a corridor by somebody who doesn't stop walking. What does the person expect?**
**Short:** Only a greeting back, such as "Good, you?" It isn't a real question about your health.

Only a greeting back, such as "Good, you?" It isn't a real question about your health. If the person stops, looks at you, and waits, it may be a real one, for example after bad news. Nobody finds you cold for a short answer in passing. Tip: smile and say it while you keep walking.

**Q: You want to book a dinner for a guest from abroad whom you hardly know. What do you ask, and why?**
**Short:** "Is there anything you don't eat?" It covers religion, health, and taste, and asks for no reason.

"Is there anything you don't eat?" It covers religion, health, and taste, and asks for no reason. "Are you vegetarian?" gets you one fact, and the allergy comes out at the table. Guessing from the country is worse, since people differ. Tip: ask about spice too: "How hot do you like it?"

---

## 13. Best Practices

- Keep one true detail ready each week. Use it with everybody who asks.
- Write the first sentence of a call on paper before you call.
- End a call to a company with a number, a name, and a day.
- For the doctor, note where, since when, and how strong before you go in.
- Say yes, no, or a date by which you'll know. Leave out "I'll try" if you mean no.
- On sad news, say one sentence and stay.
- With somebody new from abroad, start with something that you can both see. Let them bring up family and money.
- At a table with one guest, look at that guest every few minutes. If they've stopped talking, bring them in.
- Practise in places that don't matter: the guard, the shop, the person behind you in the queue.

---

## 14. Case Study

**Example scene.** Lucas has come from São Paulo to work with the team in Pune for a week. On his second evening, Shreya, Harish, and Zubin take him to dinner. They all like him, and they all want it to go well.

**First take**

> **Harish:** Lucas, you have to try this. It's not spicy at all.
>
> **Lucas:** (coughs) Wow. Okay.
>
> **Shreya:** So, are you married?
>
> **Lucas:** Er, no. It's... no.
>
> **Shreya:** Oh. Why not?
>
> **Lucas:** (drinks water)
>
> **Zubin:** Arre, Harish, woh Friday wala build yaad hai? (They laugh for four minutes about a build that broke in 2019.)
>
> **Harish:** Have more, have more! You've eaten nothing.
>
> **Lucas:** No, thank you, really. I'm full.
>
> **Harish:** Come on, just one more!

**What Lucas took away**

- He can't trust "not spicy".
- Something about his private life was wrong. In fact he had just come out of a long relationship, and Shreya only wanted to be friendly.
- There was a very funny story, and he'll never know it.
- His no doesn't count here. Harish was being a good host. At his mother's table, a first no is only politeness.

He was tired, he said, and went back to the hotel at nine.

**Second take**

It starts with a message in the afternoon.

> **Shreya:** Hi Lucas, we'd like to take you to dinner tonight. Is there anything you don't eat? And how hot do you like it?

Then, at the table:

> **Harish:** The yellow one's mild. The red one makes me cry, and I grew up with it.
>
> **Lucas:** Then I'll start with the yellow one.
>
> **Shreya:** What's a normal Tuesday dinner at home for you?
>
> **Lucas:** Rice and beans, every day. My grandmother would like this place.
>
> **Shreya:** Did she teach you to cook?
>
> **Lucas:** She tried. I burnt her favourite pan.
>
> **Zubin:** Harish, that's your Friday build! Sorry, Lucas, old story. In 2019 he broke the build on a Friday evening and went to a wedding with his phone switched off.
>
> **Lucas:** No way! Who fixed it?
>
> **Zubin:** The bride. She was on our team.
>
> **Harish:** More dal, Lucas?
>
> **Lucas:** I'm full, thank you. It was great.
>
> **Harish:** Good. Then let me get the bill. This one's on us.

**What changed**

- The question about food came before the booking, so nobody had to guess.
- Harish gave a scale, not a promise. Lucas chose for himself.
- Shreya asked about dinner on a Tuesday. Family came up anyway, because Lucas brought in his grandmother. Then she followed his detail, not her own list.
- The old story got one sentence of background in English, and Lucas could ask the best question of the evening.
- One offer, one no, and that was that.

**The message the next day**

> Morning, Lucas! It was good fun last night. If you'd like to see the old city, Zubin and I are going on Saturday at ten. No pressure if you'd rather sleep in.

It's an invitation with a day and an hour, and with an easy way to say no.

**Your turn (4 minutes)**

1. Think of a guest from another country. Give them an invented name.
2. Say aloud, in one breath, how you'd invite them to dinner and ask what they don't eat.
3. Describe three dishes from your home in one sentence each. Say what's in it and how hot it is.
4. Take a funny story from your office that needs background. Tell it in 20 seconds to somebody who knows none of the people.
5. Check step 4: did you say who, when, and why it was funny? If the story needs more than one sentence of background, choose another story.
