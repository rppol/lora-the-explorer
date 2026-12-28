# The Stand-up Nobody Followed

## Intuition

> A stand-up update is a handover. Each listener should leave with the one thing that they need, and nobody needs your whole day.

This case is about an engineer who knows his subject very well. He finds a difficult fault, repairs it, and then talks about it for three minutes to four people. Every sentence is true. When he stops, one listener has the wrong idea, one takes the wrong action, and the one job that has to be done tonight belongs to nobody.

In the second take he says the same thing in about forty seconds. He doesn't speak faster, and he doesn't use better English. He starts from the listeners and leaves out the search.

You'll see:

- the first take in full, with what each person understood at each point
- which lines did the damage, and which ones look bad and did none
- two minutes of thinking that turn the long version into the short one
- the second take, with the questions that follow it
- a drill with your own next update

Before you read on, it helps to know the four frames from [thinking before and while speaking](../thinking_before_and_while_speaking/thinking_before_and_while_speaking.md) and the short part on stand-ups in [meetings, calls, and quick replies](../meetings_calls_and_quick_replies/meetings_calls_and_quick_replies.md). What belongs in a written status, and in which order, is the subject of [upward and async communication](../../soft_skills/upward_and_async_communication/upward_and_async_communication.md).

---

## 1. The Scene & What Is at Stake

**Everything here is an invented example.**

A team in Pune builds a system for a group of clinics in Colorado. One part of it sends each patient a text message the day before an appointment: the reminder.

It's Thursday, 8 p.m. in Pune and 7:30 a.m. in Denver. Five people are on the daily call. There are fifteen minutes for everybody.

**What's going on**

- Since the first of the month, some patients have been getting the same reminder twice.
- On Monday, two more clinics are supposed to start with the reminders. Somebody has to say if that's still safe.
- The front desks of the clinics are getting phone calls from confused patients.
- Sagar has been on the problem since Tuesday evening. He has found the cause, and his repair works on the test server.

**What has to happen tonight.** The repair needs one last test. The test account sends messages only to US numbers, so a person in Denver has to look at a real phone. If that works, the repair can go live before the clinics open on Friday.

So the update has three jobs. It has to calm one person down, give one person a task, and tell one person what she can promise. None of that is hard to say. It needs about forty seconds. He also has two days of work behind him, and those come out first.

---

## 2. The People and What Each One Hears

| Person | What they know already | What they have to do after the call |
|--------|------------------------|-------------------------------------|
| **Sagar**, developer, Pune | Everything about the fault | Test tonight, go live tomorrow |
| **Monica**, product owner, Denver | Patients complain. No code | Say yes or no to the two new clinics |
| **Trevor**, looks after the front desks, Denver | The phone calls | Tell the desks what to say to patients |
| **Javed**, tester, Pune | The code, and half of the story | Set up the test |
| **Revathi**, runs the call, Pune | That Sagar is good and thorough | Know if anything is stuck |

They listen for different things. When Monica hears a word that she doesn't know, she waits for the next one that she does. Trevor listens for "patients" and "appointments". Javed can follow all of it, so he's the only one who enjoys it.

It's half past seven in the morning for Monica and Trevor. Trevor is on his phone in the car park.

---

## 3. First Take

The times are minutes and seconds from the start of Sagar's turn. A dot in brackets is a short stop, and a number is a longer one, in seconds.

### 0:00, the first idea

> **Revathi:** Sagar, you're next. How are the reminders looking?
>
> **Sagar:** Yeah, hi, good morning, good evening everyone. So, um, reminders. So yesterday I was, no, day before yesterday evening only I started on this, the double message thing. So basically, (.) some patients are getting the same reminder two times. So first I thought it's the, (.) the scheduler, because you know we have two workers now, so I thought both are picking the same job. So I checked the locks, and, um, (2) the locks were fine. So that was, like, half of the day.

What they understood:

- **Monica:** patients get two messages. She knew that. Now something is fine, and something took half a day.
- **Trevor:** two workers are picking the same job. He thinks of two people at a front desk.
- **Javed:** it isn't the locks. Good to know.
- **Revathi:** he's giving the background. The news will come.

### 0:40, the cause

> **Sagar:** Then I went to the logs of the, what do you call it, the provider, the message provider. And there I saw that, (.) see, our call is having a timeout of ten seconds. Okay? And the provider, sometimes it is taking, like, twelve, fifteen seconds, mostly in the morning. I mean your morning. So our side is giving up, and the retry is kicking in. But the first request, it had not really failed, no? It was only slow. So both are going through.
>
> **Monica:** Sorry, so the messages are failing?
>
> **Sagar:** No no, not failing. They are going. Actually they are going twice, that's the problem.

What they understood:

- **Monica:** she heard "giving up" and "failed", and asked. The answer was "not failing", then "that's the problem". She writes: *messages, problem in the morning, provider?*
- **Trevor:** something is slow in the morning. He checks the time.
- **Javed:** the cause. This is the best minute of the update, for him.
- **Revathi:** Monica is lost. She wonders if she should step in, and doesn't.

### 1:20, the detour

> **Sagar:** So, uh, (2) where was I. Yeah, the retry. So there's something called an idempotency key. You send the same key, and they ignore the second one. So I went through their docs, and the docs are, um, they're not so clear. There's v1 and there's v2, and we're on v1, and in v1 the name of the header is different. So first I put the v2 header, and nothing was happening, and I thought, okay, maybe something is cached, and then Javed told me, check the version. So that was also some two, three hours.

What they understood:

- **Monica:** she has stopped trying. She's reading her mail.
- **Trevor:** the documents aren't clear. He wonders which documents, and if the clinics have them.
- **Javed:** he hears his name and smiles.
- **Revathi:** she looks at the clock. Two people haven't spoken yet.

### 1:59, the state and the request

> **Sagar:** And then, um, the fix is, basically it's done. I've raised the PR. It's working on the test server, more or less. Only thing is, (.) the test account, it's sending only to US numbers. So we can't see it on our phones. So somebody should check on, on an actual phone, from that side maybe. And it has to be tested with the slow response, so that also is there.

What they understood:

- **Monica:** "it's done, more or less". She looks up, too late for the first half.
- **Trevor:** somebody should check a phone. He assumes that Sagar means a developer.
- **Javed:** "from that side" means Denver, so it isn't his. "That also is there" might be his. He'll ask later.
- **Revathi:** done, and a test is open. She writes *in progress*.

### 2:29, the rest

> **Sagar:** And, um, one more thing. I was looking at the older data also, and since the first it's, I think, three hundred something patients, three hundred ten, twelve, who got it twice. Appointments are correct, that is fine. And I've also cleaned up the retry code, it was quite messy, it was copied in three places. (2) So yeah. It's in progress. Hopefully by tomorrow. Should be okay for Monday also, if everything goes well. Yeah. That's it, I think. So, yeah.
>
> **Revathi:** Okay. Thanks, Sagar. Javed?

What they understood:

- **Monica:** three hundred patients. "Hopefully", "should be", "if everything goes well". That's a no.
- **Trevor:** three hundred patients got something wrong. The word "appointments" was in there too.
- **Javed:** he's thinking about his own update now.
- **Revathi:** in progress. Hopefully tomorrow.

He stopped at 3:06.

### The next days

- **Trevor** wrote to the front desks: "Some reminders may be wrong. Please check with the patients." One desk spent Friday morning ringing people whose appointments had been right all the time.
- **Monica** put off the two new clinics by a week.
- **Nobody** looked at a phone. Javed thought that Denver had it. Denver didn't know that there was something to have. Sagar waited until eleven at night for a message.
- The repair went live on Tuesday. It would've been ready on Friday.

On Friday, Monica told Revathi, "I never know what Sagar's telling me. Is he struggling with this?" He was the only person who wasn't.

---

## 4. What Went Wrong, Line by Line

### The order

He told it as he had lived it: first idea, wrong, second idea, right, detour, repair, test. The listeners needed the end of that story, and they had to wait for it.

Here is where each useful fact came. One character is about three seconds.

```
 0:00                1:00                2:00                3:00
  |-------------------|-------------------|-------------------|
  .....T..................................D.....P........A....M.   first take, 3:06
  .TAD..P.....M.                                                   second take, about 0:40

  T = some patients get it twice      P = somebody must look at a phone
  A = the appointments are correct    M = what happens on Monday
  D = the fix is ready
```

In the first take, four of the five facts come after about two minutes. By then, Monica was reading her mail.

### Line by line

| He said | What it did |
|---------|-------------|
| "Day before yesterday evening only I started on this" | It opens with his calendar. Nobody can use it, and everybody waits |
| "So first I thought it's the scheduler" | A wrong idea, told as news. For a few seconds, all of them think that it's the scheduler |
| "Two workers", "the locks", "timeout", "retry" | Four words that mean something else, or nothing, to two of the five |
| "Our side is giving up" | It's normal talk between developers. Monica heard that messages get lost |
| "No no, not failing. They are going twice, that's the problem" | She asked if she should worry. He corrected the word and left the worry |
| "It's done", "more or less", "in progress", "hopefully" | Four states for one repair. She kept the weakest |
| "Somebody should check, from that side maybe" | No name, no hour, and a "maybe". It isn't a request yet |
| "That also is there" | Javed's task, but it doesn't say what, when, or that it's his |
| "Three hundred something patients" | The number that people remember, a breath before the sentence that makes it harmless |
| "Appointments are correct, that is fine" | The most important fact for Trevor, in the middle of a list, at the speed of the rest |
| "That's it, I think. So, yeah" | The end comes three times. Nobody knows what to keep |

### What did no harm

- **"Day before yesterday evening only", "is having a timeout", "no?"** These are ordinary Indian English. Monica never got stuck on one of them. She asked about "giving up", which is English from anywhere.
- **"Um", and "where was I".** All of them have heard those a thousand times. He stops, finds his place, and goes on.
- **His accent.** Nobody asked him to repeat a word.

If Sagar decides after this call to work on his grammar, he'll give the same update in cleaner sentences, and Trevor will still write to the front desks.

### What the others could have done

Two minutes in, Revathi could have asked: "Sagar, what do you need from us today?" That one question gets the phone, the name, and the hour. It's kinder than the silence, too. If you run a stand-up, keep it ready.

---

## 5. Second Take

This is the same Thursday, with the same facts. The only new thing is two minutes with a piece of paper before the call.

### The thinking

**The notes, as they come:** *locks fine. 10 seconds, they take 15. v1 header!! Fix works. PR open. US phone. Slow server for the test. 312 since the first. Appointments okay. Retry code cleaned. Monday?*

**Who's listening, and what do they do when I stop?** He writes the names down, and next to each what that person needs. That's where most of his notes fall away.

```mermaid
flowchart LR
    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    safe("Appointments<br/>are correct") --> trevor("Trevor")
    phone("One test<br/>on a US phone") --> trevor
    slow("Slow server<br/>for the test") --> javed("Javed")
    monday("Monday:<br/>answer tomorrow") --> monica("Monica")
    search("Locks, docs,<br/>clean-up") --> later("Not in<br/>this call")
    class safe,phone,slow,monday base
    class trevor,javed,monica io
    class search,later lossN
```

**What's the first sentence?** He tries three.

1. "I've been working on the double messages." That's a subject. If the line drops, they know nothing new.
2. "The retry fix is done, and the PR's up." That's a point, but only for Javed.
3. "Some patients are still getting their reminder twice, and the fix is ready." Everybody can use that.

He takes the third. He keeps "still", because Trevor's desks will get calls today as well.

**What will they worry about when they hear it?** "Twice" sounds as if the times could be wrong. So "the appointments are correct" has to come at once, before the worry starts.

**What's the last sentence?** The clinics on Monday, since that's what Monica will take into her next meeting. He isn't sure about Monday. He *is* sure when he'll know: after tonight's test. So he can promise the answer.

**Is there a "somebody" in it?** Yes, the phone. He looks at the names. Trevor is in Denver, and Trevor has a phone.

He says it once under his breath. It takes about 45 seconds, because "the provider replies late, so our side sends it again" is still in there. Nobody has to act on it, so he takes it out and keeps it for the question that may come.

### The call

> **Revathi:** Sagar, you're next. How are the reminders looking?
>
> **Sagar:** Good morning, good evening. Some patients are still getting their reminder twice. The appointments in it are correct. (.) The fix is ready, and it goes live before the clinics open tomorrow, if one test works today. Trevor, I need your phone for that, because our test account sends only to US numbers. At nine, your time, I'll send you one reminder. If it comes once, we're good. Can you do that?
>
> **Trevor:** Nine o'clock, yeah. I'll look out for it.
>
> **Sagar:** Thanks. Javed, can you keep the test server slow then?
>
> **Javed:** Yes, I'll set it up.
>
> **Sagar:** Monica, about Monday: I'll give you a clear yes or no in tomorrow's call. That's all from me.

His own words take about forty seconds. With the two answers it's a little more.

### The questions that follow

Now Monica and Trevor know enough to ask something.

> **Trevor:** My desks are getting calls about this. What do I tell them?
>
> **Sagar:** Tell them it's the same appointment, sent twice, and the patient can ignore the second one. It's about three hundred patients since the first. I'll send you the list after the call.
>
> **Monica:** And why does it happen?
>
> **Sagar:** The short version is, the message company sometimes replies late. We think it didn't go, so we send it again. From tomorrow, they'll ignore the second one.
>
> **Monica:** Got it. Thanks, Sagar.
>
> **Revathi:** Good. Javed?

At 9:01 in Denver, Trevor writes in the chat: "Got one. Just one." Sagar closes his laptop.

---

## 6. Why the Second Take Works

- **The first sentence has the bad news and the good news in it.** Monica can't leave with only one of them.
- **The fact that calms people comes right after the fact that worries them.** Trevor has no time to think that the appointments are wrong.
- **The request has a name, an hour, and a reason.** Trevor also knows what he should look for: one message or two. And it ends in a question, so he says yes in front of everybody.
- **Sagar waits for the yes.** He asks, and he stops. In the first take he never stopped long enough for a yes.
- **He's exact about what he doesn't know.** "Should be okay, if everything goes well" is a feeling. "I'll give you a clear yes or no in tomorrow's call" is a promise that he can keep, whatever the test shows.
- **The number and the cause wait for a question.** They come in the answers, to the person who wants them. Nothing was hidden.
- **The search is gone from the call.** The locks, the header, and the clean-up are in the pull request. Javed reads it, and the next developer will be glad of it.

### He still sounds like Sagar

He opens with "Good morning, good evening", as he does each day. He says "it goes live before the clinics open tomorrow", with the same rhythm and the same accent as before. There isn't one clever phrase in it.

What did change in his sentences comes from [building sentences aloud](../building_sentences_aloud/building_sentences_aloud.md): the subject and the verb come early, and each sentence ends. "Some patients are still getting their reminder twice" is finished. "The fix is, basically it's done" starts twice.

The pauses moved, too. In the first take they came after "the" and in the middle of an idea. Now there's one after "correct", where Trevor needs it. More about that is in [fluency, pauses, and confidence](../fluency_pauses_and_confidence/fluency_pauses_and_confidence.md).

### What it cost

Two minutes before the call, and the small pain of not telling the best part. He had found a difficult fault through twelve-second replies in a log file, and he wanted somebody to know. That's a fair wish. The stand-up is the wrong place for it. Ten minutes with Javed, or a short talk for the team, is a good one.

---

## 7. Phrases to Keep

The phrases that have a full entry elsewhere are linked to their page.

- **"Some patients are still getting it twice."** "Still" tells people that you know about it and that it isn't over. Leave it out and they may think it's a new fault.
- **"It goes live before the clinics open tomorrow, if one test works today."** The result first, and then one condition. If you have three conditions, you don't have a date yet.
- **"I need your phone for that, because..."** A name in front, a thing, and a reason. Then a time.
- **"If it comes once, we're good."** Say what a good result looks like. The other person can then judge it without you.
- **"I'll give you a clear yes or no in tomorrow's call."** Use it when you don't know the answer but you know when you will.
- **"Tell them it's the same appointment, sent twice."** When somebody has to pass your news on, give them the sentence.
- **"The short version is..."** Use it when a person who doesn't write code asks why. One or two sentences after it, no more. Entry: [fluency, pauses, and confidence](../fluency_pauses_and_confidence/fluency_pauses_and_confidence.md).
- **"That's all from me."** It ends the turn once. Then the name of the next person, if you know it. More on giving the floor away: [meetings, calls, and quick replies](../meetings_calls_and_quick_replies/meetings_calls_and_quick_replies.md).

Two phrases from the first take to use less:

- **"More or less"**, after "it's working". Say what works, and what doesn't yet.
- **"Somebody should"**. Say a name, or ask "Who's taking this?"

---

## 8. The Same Scene in Writing

Suppose the call is cancelled, and Sagar has to write.

**First take, in the team chat**

> Hi all, regarding double reminders, RCA is done. Due to provider latency > timeout, retry was getting triggered. Have implemented idempotency key (v1 header). PR raised. Testing is pending from US side. ETA tomorrow, hopefully. 312 patients impacted.

It's short, and it has the same fault as the spoken version. Trevor can't find his job in it. "Pending from US side" is "somebody, from that side" in fewer letters. And "312 patients impacted" is the last thing that Monica reads.

**Second take**

> Some patients are still getting their reminder twice. The appointments in it are correct, and patients can ignore the second message.
>
> The fix is ready. It goes live before the clinics open on Friday, if one test works today.
>
> @Trevor: could you watch your phone at 9:00 a.m. Denver time today? I'll send you one reminder. Please tell me here if you get one or two.
>
> @Javed: could you keep the test server slow from 9:15 to 9:45 p.m. Pune time?
>
> @Monica: you'll have a yes or no for Monday's two clinics in tomorrow's call.
>
> Cause and code are in the pull request. About 300 patients since the first. Trevor, I'm sending you the list.

**What's different from the spoken version**

- **The names stand at the start of the lines.** In a chat, people look for their own name. On the call, he could wait for each yes.
- **Both times have a city.** 9:00 a.m. in Denver is 9:30 p.m. in Pune in winter. Nobody has to calculate.
- **The sentence for the patients is in the first paragraph,** because nobody can ask him for it now.
- **The number is there, but not as the last word,** and it isn't "impacted".
- **The cause has a place to go.** Those who want it can click.

For a weekly status to a manager, use the order of fields in [upward and async communication](../../soft_skills/upward_and_async_communication/upward_and_async_communication.md). This message is something else: a request to three people for the same day.

---

## 9. Variations

**Only your own team is on the call.** Javed and three other developers listen. Now the cause is useful, so it may come in, in one sentence: "The provider sometimes takes fifteen seconds, we give up after ten and send it again. I've added a key, so they ignore the second one." The order stays the same: state, need, and then the cause.

**There's no news.** Sagar is still searching on Wednesday.

> "Some patients are still getting their reminder twice, and I don't have the cause yet. It isn't the scheduler, I've ruled that out. Today I'm going through the logs of the message company. I don't need anything."

Here one line of the search is news, because it tells Javed where not to look.

**It's stuck, and he needs help.**

> "I'm stuck on the double reminders. I can see it in the logs, but I can't make it happen on the test server. Javed, do you have half an hour after this call?"

"Stuck" is a normal word in a stand-up. "Facing some issues" would leave Javed wondering how bad it is.

**The news is bad.** The test failed.

> "The test didn't work: Trevor got two messages. So patients will still get them twice today, and the appointments are correct. Monica, please don't start the new clinics on Monday. I'll tell you in Monday's call when they can."

The bad result is in the first sentence. Monica gets a clear no, and that's kinder than a "hopefully".

**The host asks a yes or no question.** "Sagar, are the reminders fixed?" Then the first word is the answer: "Not yet. The fix is ready, and it goes live before the clinics open tomorrow, if one test works today."

**You notice in the middle that you're in the history.** Don't go back to the start, and don't apologise. "Anyway, that's how I found it. What we need today is one phone in Denver. Trevor, could that be yours?" The detour cost thirty seconds. The rest is saved.

**A senior person wants the story.** "How did you find that?" Now it's their question, so tell it. Keep it to three steps: what you thought first, what showed that it was wrong, and what it was.

**You have ten seconds.** "The fix is ready. Trevor, I need your phone at nine for a test. The rest is in the chat."

---

## 10. Your Turn

Use your own next update. This takes about twelve minutes. You need a timer and paper. A recorder helps. The app is silent, so without a recorder, say it to a friend or to the wall, and tick the self-check from memory.

Record only your own voice. Change the names of customers and products, and leave figures out if they aren't public.

**1. Talk first (3 minutes).** Set the timer to two minutes and give your update as you would today, without notes. Then write down everything that you said, as keywords, in the order in which it came.

**2. Names (2 minutes).** Write down two or three people who'll be there. Next to each, finish this line: "After my turn, they'll..." If a line stays empty, that's fine. That person only needs the first sentence.

**3. Cross out (1 minute).** Go through your keywords. Cross out each one that doesn't help to finish one of those lines. Mark one of the crossed-out facts with a Q. You keep it ready for a question.

**4. First and last (2 minutes).** Write two full sentences: the first and the last. The first should make sense to the person who knows the least. The last says what happens next, or what you'll tell them and when.

**5. Look for "somebody" (1 minute).** Is there a job in your update for another person? Then write a name, a time, and what a good result looks like. Make it a question.

**6. Say it twice (3 minutes).** Time each one. Aim for less than 45 seconds. If you're over it, take out a fact. Don't speed up.

**Self-check, one point each**

| Check | Point |
|-------|-------|
| The first sentence tells what's true now, and not what you did | |
| The person who knows the least could repeat it | |
| Each request has a name and a time | |
| There's one state for each thing: ready, or not ready, or you'll know by a time | |
| A worrying fact has its calming fact right behind it, if there is one | |
| You stopped once | |

Four or more: use it tomorrow. Fewer: go back to step 4, since most points are lost in the first sentence.

**After the real stand-up,** write one line: what did people ask? If somebody asked "so is it done?", the first sentence wasn't clear. If somebody asked "why?", that's a good sign.

**The 4-minute version for a bad day.** Do step 4 and one round of step 6.

**In writing (optional, 3 minutes).** Turn the same facts into a chat message. Put each name at the start of a line.

---

## 11. Interview Discussion Points

**Q: In the stand-up you report on the label printer of a client's shop. It broke on Monday, and it's been working since this morning. What do you say first?**
**Short:** "The label printer works again. It's printed two hundred labels since this morning, and all of them are clean."

Say "The label printer works again. It's printed two hundred labels since this morning, and all of them are clean." The state comes in the first sentence, and one number shows that it's real. Avoid starting with Monday and what you tried. If somebody wants to know what it was, they'll ask.

**Q: In the stand-up you report on the label printer of a client's shop. You need Kofi, who is in the shop, to print one test label today. What do you say?**
**Short:** "Kofi, could you print one test label before noon, your time? I can't see the label printer from here."

Say "Kofi, could you print one test label before noon, your time? I can't see the label printer from here." It has a name, a small task, an hour, and a reason. Then wait for his yes. "Somebody should print a test label" would leave it with nobody.

**Q: In the stand-up you report on the label printer of a client's shop. Nothing has happened since yesterday, because the spare part is on its way. What do you say?**
**Short:** "No change on the label printer. The spare part comes tomorrow morning, and Kofi will put it in."

Say "No change on the label printer. The spare part comes tomorrow morning, and Kofi will put it in." "No change" is a complete piece of news, and it takes two words. Say what everybody is waiting for, and when it comes. Don't fill the turn with small things that you did in the meantime.

**Q: In the stand-up, the client asks which day the label printer will work again. You can't know before the supplier calls back later today. What do you say?**
**Short:** "I can't give you a day for the label printer yet. The supplier calls back later today, so you'll have one tomorrow."

Say "I can't give you a day for the label printer yet. The supplier calls back later today, so you'll have one tomorrow." You refuse the date and promise an answer, and that's something you can keep. "Hopefully this week" sounds friendlier, and the client writes down Friday. Then really bring the answer tomorrow.

**Q: You're explaining why the sales report reaches Toronto late. The client cuts in: "So the figures are wrong?" They're right. What do you say?**
**Short:** "No, the figures in the sales report are right. It just gets there late, at nine instead of seven."

Say "No, the figures in the sales report are right. It just gets there late, at nine instead of seven." The first word answers the worry, and the second sentence gives the size of the real problem. If you correct only the word "wrong" and go on with the cause, she's still worried. Say it, stop, and let her nod.

**Q: The client asks why the sales report reaches Toronto late. She doesn't write code, and she wants one line. What do you say?**
**Short:** "The sales report waits for the day's exchange rates, and those have been coming in late."

Say "The sales report waits for the day's exchange rates, and those have been coming in late." It says what waits for what, with words that she uses herself. Leave out the name of the job and the timeout. If she wants more, she'll ask, and then you can go one step deeper.

**Q: You're telling the client about the late sales report, and you notice that you've been describing log files for a minute. How do you get back?**
**Short:** "Anyway, that's how I found it. From tomorrow, the sales report will be there at seven again."

Say "Anyway, that's how I found it. From tomorrow, the sales report will be there at seven again." One light sentence closes the detour, and the next one has the news. Don't start your update again from the beginning. A long apology would only be a second detour.

**Q: You've told the client that the late sales report is fixed. Then Ravi, a developer, asks about the lock in your script, with everybody listening. What do you say?**
**Short:** "Good question, Ravi, but that's one for the two of us. Can you stay on after the call? The sales report is safe."

Say "Good question, Ravi, but that's one for the two of us. Can you stay on after the call? The sales report is safe." Ravi gets his answer, only a few minutes later. The last sentence is for the client, who has just heard the word "lock" and may wonder. Don't answer "quickly", because it never is.

**Q: Sagar knows that the appointments in the double reminders are correct. Where does that fact belong in his stand-up update?**
**Short:** Right after the sentence about the double reminders, before anybody starts to worry about wrong times.

Right after the sentence about the double reminders, before anybody starts to worry about wrong times. In the first take it came near the end, in a list, and Trevor missed it. He then told the front desks to check with the patients. When a fact calms people down, put it next to the fact that worries them.

**Q: Sagar lost three hours with the wrong version of the documentation while he worked on the double reminders. Where does that belong?**
**Short:** In the pull request. The next developer can use it, and nobody in the stand-up about the reminders can.

In the pull request. The next developer can use it, and nobody in the stand-up about the reminders can. It isn't worthless. It's only useful to somebody else. Ask of each fact who will do something with it, and then put it where that person looks.

**Q: Sagar knows that about 300 patients have got double reminders. Why does he hold the number back at first in the second take?**
**Short:** It changes nothing for the listeners at first. He says it when Trevor asks about the reminders and can use it.

It changes nothing for the listeners at first. He says it when Trevor asks about the reminders and can use it. In the first take, the number was what people remembered, and it sounded like 300 mistakes. If the number were growing, or if a clinic had to act on it, it would belong in the update.

**Q: Sagar needs a US phone for the last test of the reminders. In the first take, nobody offered one. What was missing?**
**Short:** A name and an hour. "Somebody, from that side maybe" gave the reminders test to nobody.

A name and an hour. "Somebody, from that side maybe" gave the reminders test to nobody. Trevor thought that it meant a developer, and Javed thought that it meant Denver. In the second take Trevor gets a time, a reason, and the result to look for. The question at the end makes him say yes aloud.

**Q: Your update takes three minutes, and you want it to take one. Why isn't it enough to speak faster?**
**Short:** The order is still wrong, so people still wait for the news, and now they have less time to follow.

The order is still wrong, so people still wait for the news, and now they have less time to follow. Take facts out, and say the rest at your normal speed. A good test is to ask what each listener will do after your turn. What helps none of them can go.

**Q: Did Sagar's Indian English make his first take hard to follow?**
**Short:** No. Monica got stuck on "giving up", which is English from anywhere, and on facts in the wrong order.

No. Monica got stuck on "giving up", which is English from anywhere, and on facts in the wrong order. Nobody asked him to repeat a word. The second take keeps his accent, his greeting, and his rhythm. So if people often lose you, look at the order and the names first, and at grammar later.
