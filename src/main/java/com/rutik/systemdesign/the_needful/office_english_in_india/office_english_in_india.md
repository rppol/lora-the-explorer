# Office English in India

## 1. Concept Overview

Indian English is a variety of English with its own words, sounds and grammar. The [guide for teachers at San José State University](https://gcp-web.sjsu.edu/wac/docs/Guide%20Indian-English%20Variations.pdf) says that its rules are as stable as those of American or British English. It also says that other speakers understand most of it, and that misunderstandings come from the differences.

This page is about those differences at work. You keep every phrase that you use today. For each one you learn three things: who understands it, what another listener may hear, and what to say to that listener.

**Where it comes from**

- The East India Company got its charter in 1600. From the 1830s public schools taught in English, and the first universities that taught in English opened in 1857 ([Wikipedia, Indian English](https://en.wikipedia.org/wiki/Indian_English)).
- In 1835 Macaulay wrote that the aim was "a class who may be interpreters between us and the millions whom we govern" ([Minute on Education, 1835](https://franpritchett.com/00generallinks/macaulay/txt_minute_education_1835.html)). English came as a tool of rule.
- The Constitution of 1950 gave English 15 more years in official use. Tamil Nadu and other states protested against a switch to Hindi alone. The Official Languages Act of 1963, amended in 1967, kept English next to Hindi ([Wikipedia, Official Languages Act](https://en.wikipedia.org/wiki/Official_Languages_Act,_1963)).
- In the 2011 census 129 million people in India, 10.6%, named English as their first, second or third language. Only 0.02% called it their first ([Wikipedia, Indian English](https://en.wikipedia.org/wiki/Indian_English)).

So English in India is mostly a language between Indians who have different first languages. Its office phrases do that job well.

**Common claims that are wrong**

| Claim | What the sources say |
|-------|----------------------|
| "Please find attached" is an Indianism | Wiktionary labels it formal and gives no region |
| "Do the needful" was made up in Indian offices | Walter Scott used it in the novel *Rob Roy* in 1817. Wiktionary calls it dated in the UK |
| "Prepone" isn't a real word | Wiktionary has it, with the label "chiefly India, Pakistan" and dates this sense to 1913 |

---

## 2. Intuition

**One line:** the phrase isn't right or wrong. It's known or unknown to the person who is listening.

Think of a short name for a server. Your team says "the old box" and everybody knows which one. A new person needs the real name. Nobody made a mistake: the short name works only with people who share it.

"Out of station", "10 lakh" and "revert by evening" are the same. With your team in Pune they're the quick way to say it. A client in Chicago may need the longer one.

**The costly case is the quiet one.** With a new word, such as "prepone", the listener knows that something is missing and can ask. With "revert" or "doubt", the listener thinks that they understood, and carries on with the wrong idea. Work on the second kind first.

**What we don't know.** We found no study that gives a number for how often listeners abroad misunderstand Indian phrases. Where this page says that a listener "may" hear something, that's an inference from the other meaning in the dictionary.

---

## 3. Core Principles

1. **Pick the form for the person who knows least.** On a mixed call, one listener who doesn't know "crore" decides the word for everybody.
2. **Say who, what and when.** Most of the phrases below are short because the team already knows one of the three. A client doesn't.
3. **Change the phrase, not yourself.** Two forms for two rooms is a skill. Sailaja's book on Indian English reports a claim by the linguist Bhatt: speakers of standard Indian English have two grammars, a standard and a non-standard one.
4. **Respect sits in your tone and your timing.** A clear "that won't be ready on Friday" on Tuesday is more respectful than a polite silence until Friday.
5. **Never correct a colleague's Indian English in front of a client.** Say the plain form yourself in your next sentence, and move on.
6. **Fix the words that change the action first:** revert, doubt, the dates and the big numbers. Leave "batchmate" for later.

How sure you are and how firmly you promise is the subject of [hedging, commitment and disagreement](../../soft_skills/hedging_commitment_and_disagreement/hedging_commitment_and_disagreement.md).

---

## 4. Types / Registers / Modes

| Room | Who listens | What to do |
|------|-------------|------------|
| Same team in Pune | People who use the same phrases | Speak as you always do, Hindi or Marathi included if all of you share it |
| Indian colleagues from several states | People who share Indian English, but maybe not your language | Indian English is fine. Mixed Hindi isn't, until you know |
| Mixed call | Indians plus one person or more from elsewhere | Plain English for all, with no second version for "the foreigners" |
| Client in Chicago | Somebody who may not know the Indian forms | Full sentence: who, what, when, with their numbers and their clock |

**Kinds of phrase**

- **May be new abroad:** prepone, lakh, crore, updation, batchmate. The listener can ask. The cost is a question.
- **Known with another meaning:** revert, doubt, pass out, good name, intimate. The listener sees no reason to ask. The cost is a wrong action or a wrong mood.
- **Known, with another tone:** kindly, sir, do the needful. The listener understands but may hear impatience, distance, or an old letter.

---

## 5. Models Diagrammed

The listener picks the form. When you aren't sure who is on the call, take the middle row.

```mermaid
flowchart LR
    who("Who is<br/>listening?") --> pune("Same team,<br/>Pune")
    who --> mixed("Mixed call,<br/>or not sure")
    who --> client("Client in<br/>Chicago")
    pune --> home("The phrase that<br/>you all use")
    mixed --> plain("One plain sentence<br/>for everybody")
    client --> full("Who, what, when,<br/>on their clock")

    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class who io
    class pune,mixed,client req
    class home,plain,full train
```

A word with two meanings gives no warning. Nobody in this example is careless, and Aaron still does the work twice.

```mermaid
sequenceDiagram
    participant R as Rohit, Pune
    participant A as Aaron, Chicago
    R->>A: Kindly revert on the login change today itself
    Note over A: Revert = undo the change
    A->>A: Rolls back the login change
    A->>R: Done, it's reverted
    Note over R: Revert = reply
    R->>A: I only wanted your answer
    A->>A: Puts the change back
```

Bad news has the same order for a director in Mumbai and a client in Chicago. Only the way you address the person changes.

```mermaid
flowchart LR
    sir("Mumbai:<br/>'Sir,'") --> news("The news,<br/>with the date")
    karen("Chicago:<br/>'Karen,'") --> news
    news --> effect("What it<br/>changes")
    effect --> plan("What you're<br/>doing")
    plan --> ask("What you need<br/>from them")

    classDef req fill:#56b6c2,stroke:#0097a7,color:#1a1a1a
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef io fill:#61afef,stroke:#2e86c1,color:#1a1a1a,font-weight:bold
    class sir,karen req
    class news lossN
    class effect mathOp
    class plan train
    class ask io
```

---

## 6. How It Works: Phrases and Drills

### Say who, what and when

An Indian office phrase often leaves out a part that the team can fill in. For another listener, put that part back.

| Phrase | What is missing |
|--------|-----------------|
| Please do the needful | What exactly |
| The concerned person will check | Who |
| Kindly revert at the earliest | By when, and "revert" is unclear |
| I'm out of station | From when to when, and who covers |

So "Please do the needful" becomes "Dana, could you renew the certificate before 3 p.m. today, your time?" It's longer, and Dana doesn't have to ask.

### First take and better

**Asking for work**
- First take: "Hi Dana, the certificate is expired. Kindly do the needful at the earliest."
- Better: "Hi Dana, the staging certificate expired last night. Could you renew it before 3 p.m. today, your time?"
- What changed: one action, one time, one person. "Kindly" became "could you".

**An earlier meeting**
- First take: "Can we prepone the demo? I'm out of station on Thursday."
- Better: "Can we move Thursday's demo to Wednesday, same time? I'm travelling on Thursday."
- What changed: both dates are in the sentence, so it works even if the listener has never heard "prepone".

**A question about a design**
- First take: "I am having one doubt in your design."
- Better: "I have a question about your design. What happens if the queue is full?"
- What changed: "doubt" may sound as if you don't believe the design works. "Question" doesn't, and the question follows at once.

**Bad news to a director in India**
- First take: "Sir, actually, the team is working on it only, there were some small small issues, we're trying our best."
- Better: "Sir, the payment report won't be ready on Friday. You'll have the daily totals on Friday and the full report on Wednesday. The refund figures came in late."
- What changed: the news is in the first sentence. "Sir" stays, and so does the respect. He can now warn his own boss today, not on Friday.

**The same news to a client in Chicago**
- First take: "Dear ma'am, there is a slight delay from our side, kindly adjust."
- Better: "Karen, the payment report will be five days late. You'll get it on Wednesday the 14th. You'll have the daily totals this Friday, so your finance call can go ahead."
- What changed: first name, the size of the delay, the new date, and what she can still do. "Kindly adjust" asks her to accept it. The better version gives her a reason to.

**A no to somebody senior**
- First take: "Yes sir, we'll try, sir."
- Better: "Sir, we can't do both by Friday. We can finish the refund screen or the report. Which one do you want first?"
- What changed: "We'll try" may be heard as a yes. The better answer is a no that ends in a choice. More ways to refuse are in [scope and saying no](../../soft_skills/scope_prioritization_and_saying_no/scope_prioritization_and_saying_no.md).

**A big number**
- First take: "We have some 40 lakh users."
- Better: "We have about 4 million users."
- What changed: the number is ready to use. The listener doesn't have to ask what a lakh is while you go on.

### Numbers: lakh and crore to million

| You think | You say abroad | Digits abroad |
|-----------|----------------|---------------|
| 1 lakh | a hundred thousand | 100,000 |
| 10 lakh | one million | 1,000,000 |
| 1 crore | ten million | 10,000,000 |
| 10 crore | a hundred million | 100,000,000 |
| 100 crore | one billion | 1,000,000,000 |
| 1 lakh crore | one trillion | 1,000,000,000,000 |

Two moves cover most calls:

- **Lakh to million: divide by 10.** 40 lakh is 4 million. 4 lakh is 0.4 million, so say "400,000".
- **Crore to million: multiply by 10.** 2.5 crore is 25 million.

The commas move too. 1,50,000 and 150,000 are the same number, but a reader outside South Asia may take the first for a typing error. In a document for abroad, use groups of three. For money, name the currency: "25 million rupees".

### Dates and times across zones

- India never changes its clocks. Chicago does, in March and in November. From November to March it's 11 hours 30 minutes behind India, and from March to November 10 hours 30 minutes.
- So 7:30 p.m. in Pune is 8 a.m. in Chicago in January, and 9 a.m. in July. A fixed call moves by an hour for one side, twice a year.
- **Say both clocks and a city:** "8 a.m. in Chicago, 7:30 p.m. in Pune". A city is clearer than a short code such as IST or CST.
- "Tomorrow morning" is unsafe late in the day. Your tomorrow may be their today. Say "Wednesday, 9 a.m. your time".
- "End of day" needs an owner: "by 5 p.m. your time on Thursday".
- 03/04 is ambiguous. The [W3C page on date formats](https://www.w3.org/International/questions/qa-date-format) says that the month comes first in the United States, and that most of Europe puts the day first. Say "the third of April", write "3 April".

### Names, sir and ma'am

Bruns and Kranich compared how people address each other in written tasks. They call Indian English conservative. American English moved most clearly towards informal forms, such as "hey" to get attention. The study didn't record offices. Your office is the better guide.

- **In an Indian office,** use what the office uses. Some say "sir" to every manager, some use first names up to the CEO. If you're new, ask a teammate: "Do people here go by first names?"
- **With a manager abroad,** use the name that they sign with. If the email ends with "Karen", call her Karen.
- **When you're not sure,** ask once: "What should I call you?" Then use it.
- **When somebody calls you sir and you'd like your name:** "Please call me Imran. Everybody does."
- **One call, two customs.** You can say "Deshpande sir" to your director and "Karen" to the client in the same minute. If the client looks lost, add the job: "Mr Deshpande, our director".

### Hindi and English in one talk

Mixing two languages in one talk is called code-switching. According to [Wikipedia's summary of the research](https://en.wikipedia.org/wiki/Code-switching), many scholars in the 1950s thought it was poor language, and since the 1980s most see it as normal for people with two languages. It isn't a sign of weak English.

Ahmad and Barner-Rasmussen interviewed 22 people in one Finnish company with offices in many countries. People there said that a switch helps to find a missing word, or lets a colleague with less English take part. Fiset and Bhave studied the other side. People who were shut out by language at work also tended to help their colleagues less.

So the problem isn't the switch. The problem is a person in the room who can't follow, and has not been told what's going on.

1. **Somebody joins who doesn't share the language.** Change to English at once, and say in one sentence what you were talking about.
2. **A colleague is stuck for the words in English.** Ask the others for a minute, let them say it in Hindi, then give the result in English.
3. **You are the one who can't follow.** Ask for the point in English, not for an apology.
4. **Don't assume Hindi among Indians.** A colleague from Chennai or Kohima may not speak it. Ask "Is Hindi okay for everybody?" and leave room for a no.

Example. Rahul and Farida are talking, and Tomás joins from Lisbon.

> **Rahul:** Backup fail ho gaya, kyunki disk full hai.
>
> **Farida:** Hi Tomás. We'll switch to English. The backup failed because the disk is full, and we're choosing what to delete.
>
> **Tomás:** Thanks. How much space do we need?

### Short lines for email and chat

- A request: "Could you check the login page by 4 p.m. your time?"
- A file: "The report is attached. Page 2 has the numbers you asked for." "Please find attached" is also fine.
- A reminder: "A quick reminder about the access request. We need it by Thursday to start the export."
- You got it, the answer comes later: "Got it. I'll reply by noon tomorrow, your time."
- An answer you owe: "Sorry, this is late. The short answer is yes."

Longer updates belong to [upward and async communication](../../soft_skills/upward_and_async_communication/upward_and_async_communication.md).

### Leave, notice, appraisal and salary

- **Leave:** give the dates, the cover, and stop. "I'm on leave from the 5th to the 9th. Gurpreet has the pager." You don't owe your team the reason.
- **Resignation:** say it in the first sentence. "I've accepted another job. My last day will be the 30th of March." The thank you comes after.
- **Notice period:** Indian and foreign contracts can differ a lot, so give a date. "I can start on the 1st of April" is clearer than "I have 60 days' notice".
- **Appraisal:** say what you want to know. "What would I need to show by October to move up a level?" The method is in [performance reviews and promotions](../../soft_skills/performance_reviews_and_promotions/performance_reviews_and_promotions.md).
- **Salary:** say which number you mean, for what period, before or after tax. "That's 4.5 million rupees a year, base salary, before tax." How to ask for more is in [negotiation for engineers](../../soft_skills/negotiation_for_engineers/negotiation_for_engineers.md).

### Phrases: asking somebody to act

The capitals show the stress. The syllable comes from Longman or Wiktionary where they give one. For whole phrases it's our reading.

**do the needful** (do the NEEDful)
- Means: do what is necessary
- Say it: "I've sent you the vendor form, Joseph. Please do the needful."
- Partners: please do the needful, kindly do the needful
- Travels: India. Wiktionary adds the rest of South Asia, Nigeria and Malaysia, and calls it dated in the UK. Elsewhere it may sound vague. Abroad, name the action: "Could you sign the form today?"

**kindly** (KINDly)
- Means: please
- Say it: "Kindly keep your ID card with you on the fourth floor."
- Partners: kindly note, kindly confirm, kindly ignore
- Travels: careful. Longman says that this "kindly" is formal, and that people often use it when they're annoyed. Abroad, say "please" or "could you"

**revert (to somebody)** (re-VERT)
- Means: reply
- Say it: "I'll check with finance and revert by evening."
- Partners: revert by evening, revert with the details, revert to the client
- Travels: careful. Wiktionary says that the sense "reply" began in India and is now global. A developer may still hear "undo the change". Abroad, say "reply" or "get back to you"

**the concerned person** (the conCERNED PERson)
- Means: the person who is responsible for it
- Say it: "I'll forward your ticket to the concerned person in payroll."
- Partners: the concerned team, the concerned department
- Travels: careful. One meaning of "concerned" in Longman is worried, so a listener may think of a person who is unhappy about it. Abroad, say "the right person", or give the name

**intimate (somebody)** (IN-ti-mate, the end like "mate")
- Means: inform, tell officially
- Say it: "Please intimate HR if your address changes."
- Partners: intimate the office, intimate in advance
- Travels: India. In Longman the verb means to hint at something, and the adjective is about close or sexual relations. Abroad, say "tell" or "let them know"

**escalate (something) to your manager** (ES-ca-late)
- Means: take a problem to a person with more power, because it's stuck at your level
- Say it: "The access request has been stuck for a week. I'm going to escalate it to Lindiwe."
- Partners: escalate it to a manager, escalate early
- Travels: everywhere in tech and support work. A person from another field may hear a complaint. "I'd like to bring Lindiwe in on this" is softer

**as per** (as PER)
- Means: according to
- Say it: "As per the contract, support ends in June."
- Partners: as per the policy, as per your request
- Travels: everywhere. It sounds like paperwork. In talk, "the contract says support ends in June" is easier

**please find attached** (please find atTACHED)
- Means: the file is with this message
- Say it: "Please find attached the signed agreement." This one is for email. On a call, say "I've just sent you the file."
- Partners: please find attached the invoice, please find the report attached
- Travels: everywhere. It's formal, and not only Indian. "I've attached the report" is the relaxed version

### Phrases: dates, time and being away

**prepone** (PRE-pone in India, pre-PONE in the UK and US)
- Means: move to an earlier time
- Say it: "The review is preponed to 11, so please join in ten minutes."
- Partners: prepone the meeting, preponed to Tuesday
- Travels: India. Wiktionary adds Pakistan. Abroad, say "Can we move it to Tuesday?" or "Can we bring it forward to Tuesday?"

**today itself** (toDAY itself)
- Means: today for certain, not later
- Say it: "The bank needs the form today itself."
- Partners: today itself, tomorrow itself, now itself
- Travels: India. Abroad, say "today" with a time: "by 5 p.m. today"

**only (after the word it stresses)** (the word before ONLY is the strong one: "MONday only")
- Means: puts weight on the word before it, like "exactly" or "right here"
- Say it: "I'm in the office only. Come to my desk."
- Partners: here only, like that only, Monday only
- Travels: India. A listener abroad may hear a limit, as in "just the office, nothing more". Abroad, let your voice do it: "I'm IN the office", or say "I'm right here"

**out of station** (out of STAtion)
- Means: away from the city where you live or work
- Say it: "Farida's out of station till Monday, so ask me."
- Partners: going out of station, out of station till Monday
- Travels: India. Abroad, say "out of town" or "travelling", with the date you're back

**on leave** (on LEAVE)
- Means: away from work with permission
- Say it: "I'm on leave tomorrow. Gurpreet has the pager."
- Partners: go on leave, take leave, sick leave, casual leave
- Travels: careful. In the US it may suggest a long absence. For a day or two, say "I'm off tomorrow". "Casual leave" is an Indian term

**half day** (HALF day)
- Means: you work the morning or the afternoon, not both
- Say it: "I'm taking a half day on Friday. I'll be online till one."
- Partners: take a half day, a half day on Friday
- Travels: everywhere. Give the hour when you leave or start, because the listener doesn't know which half

### Phrases: questions, tags and small words

**I have a doubt / I am having a doubt** (I have a DOUBT)
- Means: I have a question, there's a point I don't understand
- Say it: "Ma'am, I have a doubt in the second step."
- Partners: clear a doubt, ask a doubt, one small doubt
- Travels: India. In Longman a doubt is a feeling that something may not be true or right, so a designer may hear "I don't trust this". Abroad, say "I have a question about the second step"

**discuss about (something)** (disCUSS about)
- Means: talk about something
- Say it: "Let's discuss about the leave plan after lunch."
- Partners: discuss about the plan, discuss about the issue
- Travels: India. It's easy to understand, so this one can wait. Longman has "discuss something", with no "about". Abroad, say "Let's discuss the leave plan" or "Let's talk about the leave plan"

**isn't it? / no?** (ISN'T it? NO?)
- Means: do you agree?
- Say it: "The build passed yesterday, no?"
- Partners: he's coming, no? You sent it, isn't it?
- Travels: India. One tag fits every sentence, and two linguists quoted in the San José guide say that it softens a request. Other speakers use "no?" too, but "isn't it?" only after "it is". Abroad, "right?" fits every sentence: "The build passed yesterday, right?"

**updation** (up-DAY-tion)
- Means: the act of updating, or one update
- Say it: "Address updation takes two working days."
- Partners: data updation, KYC updation
- Travels: India. Abroad, say "update": "The address update takes two days"

**cum (between two nouns)** (like "come")
- Means: one thing that is also another
- Say it: "We've booked the training cum meeting room." You'll meet it more in notices than in talk.
- Partners: office cum residence, driver cum helper
- Travels: careful. Longman has it, and Wiktionary says that it is official style in India and literary style in the West. The same spelling also has a vulgar sexual meaning, so don't put it in a slide. Say "a training and meeting room"

**same to same** (SAME to SAME)
- Means: exactly alike
- Say it: "Your error and mine are same to same."
- Partners: same to same design, looks same to same
- Travels: India. Abroad, say "exactly the same": "I get exactly the same error"

### Phrases: people

**sir / ma'am** (SIR, MA'AM)
- Means: a polite way to speak to a senior person, a teacher or a customer
- Say it: "Good morning, ma'am. Is this a good time?"
- Partners: yes sir, Deshpande sir, thank you ma'am
- Travels: careful. Longman gives "sir" as polite talk to a man, so it isn't rude. To a manager who uses first names it may sound distant. Abroad, use the name that they sign with

**good name** (good NAME)
- Means: your name, asked with respect
- Say it: "And what's your good name, ma'am?"
- Partners: your good name, may I know your good name
- Travels: India. It's a word-for-word translation of a polite question. In Longman a good name is a reputation. Abroad, say "Sorry, what was your name?" or "Could I get your name?"

**myself Rohit** (mySELF ROhit)
- Means: my name is Rohit
- Say it: "Hello everyone, myself Rohit, from the data team."
- Partners: myself Rohit from Pune
- Travels: India. Wiktionary labels it nonstandard, for India and Pakistan. Abroad, and in an interview, say "Hi, I'm Rohit"

**batchmate** (BATCHmate)
- Means: a person who joined or graduated in the same year as you
- Say it: "Neha and I are batchmates. We joined in the same week."
- Partners: my college batchmate, a batchmate from training
- Travels: India. Wiktionary adds the rest of South Asia and the Philippines. Abroad, say "we were in the same year at college" or "we started together"

**fresher** (FRESHer)
- Means: a person in their first job, or a new graduate who looks for one
- Say it: "We've got two freshers joining on Monday, so keep an hour free for them."
- Partners: hire freshers, a fresher from college
- Travels: careful. In Britain a fresher is a student who has just started university. Abroad, say "a new graduate"

**pass out (of college)** (pass OUT)
- Means: finish college with a degree
- Say it: "I passed out in 2019 and joined here."
- Partners: passed out of college, passed out in 2019, the 2019 pass-outs
- Travels: India. Longman has a British use for military and police colleges. The first meaning there is to become unconscious. Abroad, say "I graduated in 2019"

**cousin brother / cousin sister** (COUSin BROther)
- Means: a male or female first cousin
- Say it: "My cousin brother's getting married in Nashik, so I'm off on Thursday."
- Partners: my cousin brother's wedding
- Travels: India. Wiktionary adds the rest of South Asia. Abroad, say "my cousin". Add "we grew up together" if the closeness is the point

### Phrases: phone and chat

**tell me (when you answer a call)** (TELL me)
- Means: I'm listening, go ahead
- Say it: "Hi Kavya, tell me."
- Partners: yes, tell me
- Travels: careful. We found no dictionary entry for this use. It's warm between colleagues who know it, and it may sound like an order to others. Abroad, say "Hi Karen, how can I help?" or "What's up?"

**give (somebody) a missed call** (give me a MISSED call)
- Means: call and hang up before they answer, so that they see your number or know that you've arrived
- Say it: "Give me a missed call when you reach the gate."
- Partners: give a missed call, got a missed call from you
- Travels: careful. Wiktionary has this sense with no region, and in some African countries people call it beeping. A person who doesn't know the custom may wait for you to call again. Abroad, say "Text me when you get here"

**ping me** (PING me)
- Means: send me a short message
- Say it: "Ping me when the build's green."
- Partners: ping me on Teams, I'll ping you
- Travels: everywhere. Longman calls it informal. It isn't an Indian form

### Phrases: numbers, money and the job

**lakh** (LAKH, with the vowel of "father")
- Means: 100,000, written 1,00,000 in India
- Say it: "The course costs one and a half lakhs."
- Partners: ten lakh users, a few lakhs
- Travels: India. American Heritage calls it chiefly South Asian. Abroad, say "a hundred thousand", or divide by 10 for millions

**crore** (CRORE)
- Means: 10,000,000, written 1,00,00,000 in India
- Say it: "The new office cost six crores."
- Partners: two crore rows, five crore rupees
- Travels: India. American Heritage calls it chiefly South Asian. Abroad, multiply by 10 and say "million": "sixty million rupees"

**CTC (cost to company)** (C-T-C)
- Means: all that an employer spends on you in a year, with benefits and employer payments
- Say it: "The offer's 32 lakhs CTC. How much of that is fixed?"
- Partners: current CTC, expected CTC, fixed and variable
- Travels: India. South Africa has it too. Abroad, call it the "total package", and give the "base salary", which is only the fixed pay, as a second number

**in-hand (salary)** (in-HAND)
- Means: the money that reaches your bank account each month
- Say it: "What's the in-hand after tax and PF?"
- Partners: in-hand salary, monthly in-hand
- Travels: India. We found no dictionary label for it. Abroad, Longman's word is "take-home pay": "What's the take-home pay per month?"

**appraisal** (apPRAIsal)
- Means: the talk with your manager about your work
- Say it: "My appraisal's on Friday, and I haven't written my goals yet."
- Partners: annual appraisal, appraisal cycle, appraisal form
- Travels: everywhere. It means the talk, so don't use it for the money. If you mean the money, say "a raise" or "a pay rise"

**notice period** (NOtice period)
- Means: the time between the day you resign, or are told to go, and your last day
- Say it: "I'm in my notice period, so Ananya's taking over the billing service."
- Partners: serve the notice period, a 60-day notice period, buy out the notice period
- Travels: everywhere. The British government uses it on its own pages. "Serving notice" is different: in Longman, to serve notice is to warn officially. Abroad, give the date: "My last day is the 30th of March"

### Phrases: around the office

**kindly adjust** (KINDly adJUST)
- Means: sorry for the trouble, please make room or accept it
- Say it: "The big meeting room is full today, kindly adjust."
- Partners: please adjust, adjust a little
- Travels: India. Elsewhere you adjust a setting, or adjust to a new life, so the listener may ask what to do. Abroad, say "Sorry about that. Could you move over a little?" or "Could we use the small room today?"

**timepass** (TIMEpass)
- Means: something you do only to fill time
- Say it: "It's not a serious project, just timepass on weekends."
- Partners: for timepass, doing timepass
- Travels: India. Abroad, say "just for fun" or "just to kill time"

**shift (to a new place)** (SHIFT)
- Means: move to another house or office
- Say it: "We're shifting to Baner next month."
- Partners: shift house, shift to Pune, office shifting
- Travels: India. Abroad, say "move": "We're moving to Baner next month"

**bunk (a class, work)** (BUNK)
- Means: stay away without permission
- Say it: "We bunked the afternoon session and went for chai."
- Partners: bunk class, bunk college
- Travels: careful. Wiktionary has it as British and Indian slang, in Britain often "bunk off". Elsewhere, say "skip": "We skipped the afternoon session"

### Say it now

Record only your own voice, and keep names of clients and products out of it. With no recorder, say each drill aloud and check the points from memory.

**Drill 1: three rooms (2 minutes)**
- Prompt: you'll be away from Thursday to Monday, and a review is due on Friday. Say it three times: to your team in Pune, on a mixed call, to a client in Chicago.
- Time: 20 seconds to plan, 20 seconds for each room, then the check.
- Self-check: did the client version have the dates, the name of the person who covers, and no "out of station"? Did the Pune version still sound like you?

**Drill 2: numbers without a pause (1 minute)**
- Prompt: say each one in millions or thousands, aloud: 30 lakh users, 7 crore rows, 2 lakh requests, 1.5 crore rupees, 90 lakh messages.
- Time: 5 seconds for each. Then do the list again from the bottom.
- Self-check: 3 million, 70 million, 200,000, 15 million, 9 million. If you stopped on one, make two more like it.

**Drill 3: bad news, spoken and written (3 minutes)**
- Prompt: the data export will be ready on Thursday, not Tuesday, because your team got database access late. Tell your director in Mumbai, in 20 seconds. Tell the client in Chicago, in 20 seconds. Then write the client version as a chat message.
- Time: one minute for the two talks, two minutes for the message.
- Self-check: is the new date in the first or second sentence, in all three? Is there a "but" before the news? Take it out.
- Model message:

> Hi Karen, the data export will be ready on Thursday, not Tuesday. We got database access later than planned. Is Thursday still okay for you, or should we talk today?

---

## 7. Real-World Examples

**A novel, 1817.** In *Rob Roy*, Walter Scott writes about the storyteller's father, who runs a trading house: "it was his practice to do 'the needful' on every occasion, without wasting words about it" ([Project Gutenberg](https://www.gutenberg.org/ebooks/7025)). Here the phrase is about a man who acts and doesn't talk.

**An Indian newspaper, 2018.** Wikipedia's article on Indian English quotes *The Pioneer*: the chief minister of Uttar Pradesh said that the state government was aware of the situation and would "do the needful". In that sentence the phrase promises action and doesn't say which. A listener who knows the phrase hears both parts.

**An American newspaper, 2003.** *The New York Times* explained the mix to its readers: "Many mix Hindi and English, Hinglish, it is called, often switching in midsentence" (Amy Waldman, quoted in [Wiktionary](https://en.wiktionary.org/wiki/Hinglish), dashes changed to commas). The word "Hinglish" was first recorded in 1967.

**A university guide.** The San José guide puts this Indian sentence next to an American one:

> A copy of the aforesaid report will be forthcoming from the concerned person today itself, after which it would be my greatest pleasure to revert and discuss about the same for your valued feedbacks.

> After she delivers the report today, I would appreciate it if you could give me your feedback.

The first one puts respect into the length. The second puts it into "I would appreciate it". Both are polite.

**An interview in a Finnish company.** One person told Ahmad and Barner-Rasmussen about switching: "You can take it as a problem, or you can just accept that this is how the world is."

---

## 8. Which Form to Choose

| You mean | Same team, Pune | Client in Chicago |
|----------|-----------------|-------------------|
| Please act | "Please do the needful" | "Could you renew it by 3 p.m. your time?" |
| Please answer | "Revert by evening" | "Could you reply by 5 p.m. your time?" |
| Earlier date | "Let's prepone it" | "Can we move it to Tuesday?" |
| I'm away | "I'm out of station" | "I'm travelling until Monday" |
| I have a question | "One doubt" | "I have a question about step two" |
| 40 lakh users | "40 lakh users" | "4 million users" |
| It will be late | "Sir, it won't be ready Friday" | "Karen, it'll be ready Wednesday" |

On a mixed call, take the third column for everybody.

If you have energy for only one habit, take the third column in writing, always. A chat message gets forwarded, and you don't know who the last reader is.

**When two forms are both fine,** keep yours. "Please find attached", "ping me" and "as per" need no change.

---

## 9. When It Travels / When It Does Not

**Keep the Indian form when**
- everybody in the room uses it, and it's the shortest way
- it carries respect or warmth that the plain form loses: "sir" to a director who likes it, "tell me" to a friend
- you quote a person, or name an Indian thing: a rupee amount in an Indian budget, casual leave in an Indian policy

**Change it when**
- one listener may not know it
- the word has a second meaning that leads to another action: revert, doubt, pass out
- a machine or a stranger reads it later: tickets, contracts, commit messages, run books
- it stands in for the exact person, action or time

**Don't change**
- your accent. How to make single words clear is on the page [clear speech and word stress](../clear_speech_and_word_stress/clear_speech_and_word_stress.md)
- your name, or how you say it. Teach it once: "It's Ananya, a-NUN-ya."
- your colleague's English

---

## 10. Common Pitfalls

**A yes that means "I heard you"**

> **Director:** So the report is there on Friday?
>
> **Imran:** Yes sir, yes sir.

- What he understood: the report comes on Friday.
- What it cost: he promised it to the finance head. On Friday two people had to explain.
- Better: "Sir, Friday works for the daily totals, but not for the full report."

**A phrase that hides the owner**

> **Neha:** The concerned team will look into it at the earliest.
>
> **Client:** Okay, great.

- What the client understood: somebody is working on it now.
- What it cost: nobody was. The client asked again four days later, and was angry.
- Better: "I've given it to Joseph on the network team. I'll call you tomorrow at 9, your time, with what he found."

**A question that sounds like an attack**

> **Kavya:** I have a doubt about your caching design.
>
> **Aaron:** What's wrong with it?

- What he understood: she thinks that the design is wrong.
- What it cost: five minutes of defence before he heard the question.
- Better: "I have a question about your caching design. How long do entries live?"

**Two languages, one lost colleague**

> **Rahul:** Toh kya karein, rollback karein ya wait karein?
>
> **Farida:** Wait karte hain, das minute.
>
> **Tomás:** (says nothing)

- What Tomás understood: a decision was made, and nobody told him which. It was "Do we roll back or wait?" and "Let's wait, ten minutes".
- What it cost: he started the rollback by himself.
- Better, from Farida: "Tomás, we're waiting ten minutes before we roll back. Are you okay with that?"

**Too much correction**

> **Rohit:** I'll be out of st... sorry, sorry, out of town, I mean, travelling.
>
> **Karen:** No problem.

- What she understood: he's nervous. She hadn't noticed the phrase.
- What it cost: the date. He forgot to say when he's back.
- Better: finish the sentence. "I'll be out of station until Monday. Neha's covering for me." The date and the name do the work, whichever words come before them.

---

## 11. Sources & Further Listening

**Opened for this page**

- Khan, S. *World Englishes in U.S. Classrooms: Working with Indian English Speakers*. [San José State University](https://gcp-web.sjsu.edu/wac/docs/Guide%20Indian-English%20Variations.pdf). Pairs of Indian and American forms.
- Sailaja, P. (2009). *Indian English*. Edinburgh University Press. Only [excerpts](https://cse.iitk.ac.in/users/amit/books/sailaja-2009-indian-english-dialects.html) were read.
- Labels and meanings: [Longman](https://www.ldoceonline.com/), [Wiktionary](https://en.wiktionary.org/), [American Heritage](https://www.ahdictionary.com/). Volunteers edit Wiktionary, and most of the "India" labels here rest on it.
- History, census, numbers and time: Wikipedia on [Indian English](https://en.wikipedia.org/wiki/Indian_English), the [Official Languages Act](https://en.wikipedia.org/wiki/Official_Languages_Act,_1963), the [Indian numbering system](https://en.wikipedia.org/wiki/Indian_numbering_system), [Indian Standard Time](https://en.wikipedia.org/wiki/Indian_Standard_Time), [Hinglish](https://en.wikipedia.org/wiki/Hinglish), [code-switching](https://en.wikipedia.org/wiki/Code-switching), [cost to company](https://en.wikipedia.org/wiki/Cost_to_company) and the [missed call](https://en.wikipedia.org/wiki/Missed_call).
- Macaulay, T. B. (1835). [Minute on Education](https://franpritchett.com/00generallinks/macaulay/txt_minute_education_1835.html).
- Scott, W. [Rob Roy](https://www.gutenberg.org/ebooks/7025).
- Bruns, H. and Kranich, S. (2022, online 2021). Terms of Address: A Contrastive Investigation of Ongoing Changes in British, American and Indian English and in German. [Contrastive Pragmatics 3(1)](https://doi.org/10.1163/26660393-bja10025). Abstract only.
- Ahmad, F. and Barner-Rasmussen, W. (2019). False foe? When and how code switching practices can support knowledge sharing in multinational corporations. [Journal of International Management 25(3)](https://doi.org/10.1016/j.intman.2019.03.002). One company, 22 interviews.
- Fiset, J. E. and Bhave, D. P. (2021, online 2019). Mind Your Language: The Effects of Linguistic Ostracism on Interpersonal Work Behaviors. [Journal of Management 47(2)](https://doi.org/10.1177/0149206319833445). Abstract only.
- W3C on [date formats](https://www.w3.org/International/questions/qa-date-format), timeanddate.com on [Chicago](https://www.timeanddate.com/time/zone/usa/chicago), and GOV.UK on [giving notice](https://www.gov.uk/handing-in-your-notice/giving-notice).

**Listening.** This app is silent. Alone, record yourself for two minutes as if you were talking to your team, with made-up details. Count the phrases from this page. Then listen to a public talk by an Indian engineer at an international conference, and note which forms they change.

---

## 12. Interview Questions with Answers

### A client's certificate has expired

**Q: The staging certificate expired last night, and only Dana in Chicago can renew it. You need it today. What do you say to her?**
**Short:** "Dana, could you renew the staging certificate before 3 p.m. today, your time?"

Say "Dana, could you renew the staging certificate before 3 p.m. today, your time?" It has the person, the action and the time, which "please do the needful" leaves out. Don't open with a long apology or the history of the certificate. Tip: if you can't name the action, you aren't ready to ask yet.

**Q: The staging certificate has expired. Somebody at the client can renew it, but you don't know who. What do you ask on the call?**
**Short:** "Who on your side looks after the staging certificate? It expired last night."

Say "Who on your side looks after the staging certificate? It expired last night." A question that starts with "who" gets you a name. "Please inform the concerned person" leaves the client to guess, and the task has no owner. Tip: when you get the name, repeat it and ask how to reach that person.

**Q: The client has renewed the staging certificate, and you've tested it. What do you tell them?**
**Short:** "The new staging certificate works. I ran a test order just now, and it passed."

Say "The new staging certificate works. I ran a test order just now, and it passed." It closes the task and says how you know. "Noted" or "Okay, thanks" leaves them unsure if you checked. Tip: name the test, not only the result.

**Q: The staging certificate expired, and your own team is renewing it. The client has nothing to do, but should know. What do you say?**
**Short:** "Just so you know, the staging certificate expired last night. We're renewing it, so there's nothing for you to do."

Say "Just so you know, the staging certificate expired last night. We're renewing it, so there's nothing for you to do." The last part matters most: without it, a client may start work on the same problem. Avoid "for your kind information", which can sound cold abroad. Tip: say when it will be back if they use staging that day.

### A demo on Thursday

**Q: You want Thursday's demo with a client in Chicago to happen one day earlier. How do you ask?**
**Short:** "Can we move Thursday's demo to Wednesday, at the same time?"

Say "Can we move Thursday's demo to Wednesday, at the same time?" With both days in the sentence, nobody needs to know the word "prepone". That word is fine in an Indian team, and Wiktionary labels it chiefly India and Pakistan. Tip: offer one new slot, not "any time earlier".

**Q: Your part isn't ready, and you want Thursday's demo one day later. How do you ask the client?**
**Short:** "Can we move Thursday's demo to Friday? The export page needs one more day."

Say "Can we move Thursday's demo to Friday? The export page needs one more day." The new day comes first and one short reason follows. Don't write "kindly adjust", which asks the client to accept something you haven't explained. Tip: ask as soon as you know, since each day makes it harder for them to move.

**Q: Thursday's demo stays as planned, but you'll be out of station and Neha will run it. What do you tell the client?**
**Short:** "Thursday's demo is still on. I'm travelling that day, so Neha will run it."

Say "Thursday's demo is still on. I'm travelling that day, so Neha will run it." The client's first worry is the demo, so it comes first. "Out of station" may be new to a listener abroad, and "travelling" isn't. Tip: put Neha on the call before Thursday, for two minutes, so they've met.

**Q: You don't know yet if Thursday's demo can happen. The client asks you on Tuesday. What do you say?**
**Short:** "I can't confirm Thursday's demo yet. I'll tell you by noon tomorrow, your time."

Say "I can't confirm Thursday's demo yet. I'll tell you by noon tomorrow, your time." It's honest about today and gives the hour when the answer comes. "We'll try our best" may be heard as a yes. Tip: send the message at noon even if you still don't know.

### A report for a senior director in India

**Q: Your director, whom everybody calls sir, wants the full payment report on Friday. You're sure that it can't be done. What do you say?**
**Short:** "Sir, the full payment report won't be ready on Friday. You'll have the daily totals on Friday and the rest on Wednesday."

Say "Sir, the full payment report won't be ready on Friday. You'll have the daily totals on Friday and the rest on Wednesday." The respect is in "sir" and in the early warning, so the news itself can be plain. "We'll try, sir" may be heard as a promise. Tip: say it on the day you know, not on Thursday evening.

**Q: Your director wants the payment report on Friday. It's possible, but only if another task moves. How do you say it?**
**Short:** "Sir, we can finish the payment report by Friday if the refund screen moves to next week. Is that all right?"

Say "Sir, we can finish the payment report by Friday if the refund screen moves to next week. Is that all right?" You give a yes with its price, and the choice stays with him. A plain "yes sir" hides the price until next week. Tip: name one task that moves, not "some other work".

**Q: In a meeting your director tells a guest that the payment report is finished. It isn't. What do you say?**
**Short:** "Sir, one correction. The payment report isn't finished yet. The refund figures are still missing."

Say "Sir, one correction. The payment report isn't finished yet. The refund figures are still missing." It corrects the fact and not the person. If it can wait ten minutes and the guest won't act on it, tell him right after the meeting. Tip: have the finish date ready, since it's his next question.

**Q: Your director asks for "the payment report" by Friday. There are two, and you don't know which one he means. What do you ask?**
**Short:** "Sir, which payment report do you mean, the daily totals or the monthly one?"

Say "Sir, which payment report do you mean, the daily totals or the monthly one?" Two names make it easy to answer in a word. If you say yes and guess, you may spend the week on the wrong one. Tip: ask in the same conversation. The question looks careful now and careless on Thursday.

### A talk in Hindi and English

**Q: You and Rahul are talking about a failed backup in Hindi. Tomás, who speaks English but no Hindi, joins the call, and from now on you want all three of you to talk. What do you say to Tomás first?**
**Short:** "Hi Tomás, we'll switch to English. We were saying that the backup failed because the disk is full."

Say "Hi Tomás, we'll switch to English. We were saying that the backup failed because the disk is full." One sentence brings him to where you are. Long apologies for the Hindi make him feel that he disturbs you. Tip: the first person who sees the new name on the screen does this.

**Q: On an English call about a failed backup, Rahul can't find the words. You and he share Hindi, and Tomás doesn't. What do you say to Tomás?**
**Short:** "Tomás, can we take a minute in Hindi? Rahul will explain the backup problem, and I'll tell you in English."

Say "Tomás, can we take a minute in Hindi? Rahul will explain the backup problem, and I'll tell you in English." You ask first, set a limit and promise the result. In interviews at one Finnish company, employees described switches like this as a help. Tip: keep the promise, and let Rahul check your English version.

**Q: You're from Chennai and don't speak Hindi. On an English call, two colleagues start to discuss a failed backup in Hindi. What do you say?**
**Short:** "Sorry, I don't follow Hindi. Could you tell me in English why the backup failed?"

Say "Sorry, I don't follow Hindi. Could you tell me in English why the backup failed?" It gives the fact and asks for the exact thing you need. You don't have to explain why you don't speak Hindi. Tip: ask in the first minute, because after ten it's harder for all of you.

**Q: Halfway through an English call about a backup, two colleagues slip back into Hindi. You follow it, but Tomás doesn't. What do you say to your two colleagues?**
**Short:** "Can we stay in English? Tomás needs to hear the part about the backup too."

Say "Can we stay in English? Tomás needs to hear the part about the backup too." The reason is the work, so nobody is blamed for a normal habit. Don't make Tomás ask for it himself. Tip: then say the last point in English yourself, so that he misses nothing.

### Numbers for a client in Chicago

**Q: Your app gets 40 lakh requests a day. How do you say that to a client in Chicago?**
**Short:** "The app gets about 4 million requests a day."

Say "The app gets about 4 million requests a day." To go from lakh to million, divide by 10. American Heritage calls lakh chiefly South Asian, so the client may not know it. Tip: write the converted number next to the original in your notes before the call.

**Q: Your app gets 4 lakh requests a day. How do you say that to a client in Chicago?**
**Short:** "The app gets about 400,000 requests a day."

Say "The app gets about 400,000 requests a day." One lakh is 100,000, so 4 lakh is four hundred thousand, and that's easier to hear than "0.4 million". In writing, group the digits in threes: 400,000 and not 4,00,000. Tip: below one million, use thousands.

**Q: Your app gets 4 crore requests a day. How do you say that to a client in Chicago?**
**Short:** "The app gets about 40 million requests a day."

Say "The app gets about 40 million requests a day." To go from crore to million, multiply by 10. A crore is ten million, and a listener outside South Asia may not know the word. Tip: check yourself with one fixed point, 1 crore = 10 million.

**Q: Your app gets 40 crore requests a day. How do you say that to a client in Chicago?**
**Short:** "The app gets about 400 million requests a day."

Say "The app gets about 400 million requests a day." Multiply the crores by 10 and say "million". For money, add the currency and the period: "400 million rupees a year". Tip: past 100 crore, change to billions, because 100 crore is one billion.

### A message about a login change

**Q: Aaron, a developer in Chicago, has reviewed your login change but hasn't answered your question. You need his answer today. What do you write?**
**Short:** "Aaron, could you answer my question on the login change by 5 p.m. today, your time?"

Write "Aaron, could you answer my question on the login change by 5 p.m. today, your time?" The word "answer" can't be read as "undo". "Kindly revert on the login change" can, because in Longman "revert" means to go back to an earlier state. Tip: put the question again in the same message, so that he needn't look for it.

**Q: Yesterday's login change broke sign-in. You want Aaron in Chicago to undo it. What do you write?**
**Short:** "Aaron, please undo yesterday's login change. Sign-in has been failing since 9 a.m. your time."

Write "Aaron, please undo yesterday's login change. Sign-in has been failing since 9 a.m. your time." Between developers "revert" is right here too, but "undo" is clear to everybody in the channel. The reason in one line tells him how urgent it is. Tip: add the commit ID, so that he undoes the right one.

**Q: Aaron asks you a hard question about your login change. You need until tomorrow to answer. What do you write now?**
**Short:** "Got it, Aaron. I'll answer your question about the login change by noon tomorrow, your time."

Write "Got it, Aaron. I'll answer your question about the login change by noon tomorrow, your time." He knows that you've read it and when the answer comes. "Noted, will revert" may puzzle him twice: when, and undo what? Tip: put the hour in your calendar when you send it.

**Q: You're reviewing Aaron's login change and there's one thing you don't understand. How do you start?**
**Short:** "I have a question about the login change. Does it also sign people out on their phones?"

Say "I have a question about the login change. Does it also sign people out on their phones?" "I have a doubt" means the same in India. In Longman a doubt is a feeling that something may be wrong, so Aaron may start to defend his code. Tip: ask the question straight after the opening, with no pause for him to worry.

### Leaving a job

**Q: Your notice ends on 30 March, and you can start a new job on 1 April. A recruiter in Chicago asks when you're free. What do you say?**
**Short:** "I can start on April 1st. My notice here ends on March 30th."

Say "I can start on April 1st. My notice here ends on March 30th." The recruiter asked for a start date, so that comes first. "I have a 60-day notice period" makes the listener count. Americans say the month first, so "April 1st" is easy for this one. Tip: check your contract and your unused leave before you give the date.

**Q: You've accepted another job, and your notice will end on 30 March. What's the first thing you say to your manager when you're alone with them?**
**Short:** "I've accepted another job. My notice ends on the 30th of March, and I'd like to plan the handover with you."

Say "I've accepted another job. My notice ends on the 30th of March, and I'd like to plan the handover with you." The news comes first, so your manager doesn't have to guess through a long thank you. Keep reasons short, and don't complain. Tip: send the same three facts in an email within the hour, since your contract may ask for it in writing.

**Q: You've already resigned, and your notice ends on 30 March. You'd like to leave two weeks earlier. How do you ask your manager?**
**Short:** "Could my notice end on the 16th of March, two weeks early, if the handover is done by then?"

Say "Could my notice end on the 16th of March, two weeks early, if the handover is done by then?" It has a date, and it answers the worry that your manager has. "Kindly relieve me at the earliest" has neither. Tip: bring the handover list to that talk.

**Q: The team knows that you're leaving, and your notice ends on 30 March. A teammate asks who looks after the billing service from now on. What do you say?**
**Short:** "I do, until my notice ends on the 30th of March. After that, ask Ananya."

Say "I do, until my notice ends on the 30th of March. After that, ask Ananya." It names one person for now and one for later, with the day of the change. "The concerned person will take over" leaves your teammate with nobody to ask. Tip: tell Ananya first, so that she doesn't hear it from the team.

### Meanings, history and tone

**Q: Is "please find attached" an Indianism that you should avoid?**
**Short:** No. It's formal English, and Wiktionary gives it no regional label.

No. It's formal English, and Wiktionary gives it no regional label. You can keep it in formal email in any country. "I've attached the report" is the more relaxed form. Tip: spend the effort on "revert" and on dates, where a real mix-up is possible.

**Q: Where does "do the needful" come from?**
**Short:** It's an old British phrase. Walter Scott used it in the novel Rob Roy in 1817.

It's an old British phrase. Walter Scott used it in the novel Rob Roy in 1817. Wiktionary calls it dated in the UK, and lists South Asia, Nigeria and Malaysia as places that use it. Tip: abroad, replace it for one reason only: it doesn't say what to do.

**Q: A colleague says that Indian English is just English with mistakes. What's a fair answer?**
**Short:** It's a variety with its own stable rules. A phrase can be right and still be new to one listener.

It's a variety with its own stable rules. A phrase can be right and still be new to one listener. The San José State University guide says that its rules are as stable as those of American or British English. A plain form for a client is a choice for that client, not a correction. Tip: judge a sentence by what the listener did next.

**Q: "Kindly" and "please" mean the same. Why can "kindly send the file" sound annoyed to a British or American colleague?**
**Short:** Longman notes that "kindly" is formal and that people often use it when they are annoyed.

Longman notes that "kindly" is formal and that people often use it when they are annoyed. In many Indian offices it's just polite, so the writer and the reader may hear two different moods. "Could you send the file?" is safe in both places. Tip: look at your last five requests and change only the ones that go abroad.

**Q: You tell a new colleague from Toronto, "I passed out in 2019." What may she hear, and what's clearer?**
**Short:** She may hear that you fainted. "I graduated in 2019" is clear everywhere.

She may hear that you fainted. "I graduated in 2019" is clear everywhere. Longman's first meaning of "pass out" is to become unconscious, and its British school use is for military and police colleges. In India it's the normal word for finishing college. Tip: change it in your CV and your introduction first.

**Q: How do you stress the verb "intimate", and what should you say instead abroad?**
**Short:** IN-ti-mate, with the end like "mate". Abroad, say "tell" or "let them know".

IN-ti-mate, with the end like "mate". Abroad, say "tell" or "let them know". The adjective ends more like "mut", and it's about close or sexual relations. In Longman even the verb means to hint, not to inform. Tip: "Please tell HR" is shorter and works in India too.

**Q: Your new manager in Chicago signs her emails "Karen". Should you call her ma'am?**
**Short:** No, call her Karen. Use the name that a person signs with, unless they ask for another one.

No, call her Karen. Use the name that a person signs with, unless they ask for another one. "Ma'am" isn't rude, but it may put a distance between you that she doesn't want. You can still say "sir" to your director in Mumbai in the same meeting. Tip: when there's no signature to go by, ask "What should I call you?"

**Q: Is it unprofessional to mix Hindi and English in a team meeting?**
**Short:** Not when everybody shares both languages. It becomes a problem when one person can't follow.

Not when everybody shares both languages. It becomes a problem when one person can't follow. Most researchers see mixing as normal for people with two languages. In one study, people who were shut out by language at work also tended to help their colleagues less. Tip: ask "Is Hindi okay for everybody?" and make it easy to say no.

**Q: You have a fixed 7:30 p.m. call in Pune with Chicago. Why does it move by an hour for one side twice a year?**
**Short:** Chicago changes its clocks and India doesn't. The gap is 11.5 hours from November to March, and 10.5 hours from March to November.

Chicago changes its clocks and India doesn't. The gap is 11.5 hours from November to March, and 10.5 hours from March to November. 7:30 p.m. in Pune is 8 a.m. in Chicago in January and 9 a.m. in July. Agree on whose clock the call follows. Tip: give both times with the city names in the invitation.

**Q: What's the difference between "I'm in the office only" in Pune and "only" in most other places?**
**Short:** In India "only" can just add weight to the word before it. Elsewhere listeners expect a limit: nothing more than this.

In India "only" can just add weight to the word before it. Elsewhere listeners expect a limit: nothing more than this. "I'm in the office only" means "I'm right here in the office". The San José guide lists it as a focus marker, next to "itself" in "today itself". Tip: abroad, put the stress in your voice and drop the word.

**Q: A recruiter in Chicago asks what you expect to earn in Pune. You want a base of 45 lakhs, not CTC. What do you say, and why not "CTC"?**
**Short:** Give the base in millions: "4.5 million rupees a year, before tax." CTC counts benefits too, and the recruiter may not know it.

Give the base in millions: "4.5 million rupees a year, before tax." CTC counts benefits too, and the recruiter may not know it. "Base salary" names the part that you mean. Tip: when they name a number, ask "Is that base or total package?"

---

## 13. Best Practices

- Change the words that change the action first: revert, doubt, dates, and big numbers.
- In each request to another country, name the person, the action and the time on their clock.
- On a mixed call, use one plain form for everybody.
- Give bad news in the first sentence, to a director and to a client. Keep "sir" if your office does.
- When you say yes to somebody senior, say what you're saying yes to.
- When a colleague joins who doesn't share your language, change to English and give one sentence of summary.
- Convert lakhs and crores before the call, and write them in your notes.
- Use the name that a person signs with.
- Don't stop in the middle of a sentence to fix a phrase. Finish it, and add the date or the name.
- Keep your Indian English. You're adding a form, not giving one up.

Refusing, apologising and softening in global business English is on the page [corporate phrases and tone](../corporate_phrases_and_tone/corporate_phrases_and_tone.md).

---

## 14. Case Study

**Example scene.** Ananya leads a data team in Pune. A client in Chicago needs an export of 1.2 crore rows for its auditors by Thursday. The team can't read one table, because the client has not approved the access. It's a Tuesday in January, 7:30 p.m. in Pune and 8 a.m. in Chicago. Karen is on the call for the client. Mr Deshpande, Ananya's director, listens in.

**First take**

> **Karen:** Morning, everyone. Are we good for Thursday?
>
> **Ananya:** Good evening ma'am. Actually, the export is in progress only. Some 1.2 crore rows are there. One access is pending from your side, so kindly do the needful at the earliest.
>
> **Karen:** Okay. So, Thursday?
>
> **Ananya:** We'll try our level best, ma'am.
>
> **Mr Deshpande:** Ananya, iska approval kaun dega? Unko bola kya?
>
> **Ananya:** Haan sir, bola hai.
>
> **Karen:** Sorry, was that for me?
>
> **Ananya:** No no ma'am. We'll revert.

**What Karen took away**

- The export is running, and Thursday looks fine.
- "One access" is some detail that somebody will handle. She didn't hear that she's the one who must act.
- The number meant nothing to her.
- Two people spoke in Hindi and told her that it wasn't for her. It was. Mr Deshpande had asked who gives the approval and if they'd been told, and Ananya said yes.

On Thursday there was no export. Karen said, "Nobody told me." Ananya was sure that she had.

**Second take**

> **Karen:** Morning, everyone. Are we good for Thursday?
>
> **Ananya:** Hi Karen. Not yet. We need one thing from you today, or the export moves to Friday.
>
> **Karen:** What do you need?
>
> **Ananya:** Access to the payments table. Could your team approve the request before 3 p.m. today, your time? I've just put the link in the chat.
>
> **Karen:** Sure. Is it a lot of data?
>
> **Ananya:** About 12 million rows. It takes most of our night to run, so we have to start as soon as we get access.
>
> **Mr Deshpande:** Ananya, does Karen approve it herself?
>
> **Ananya:** Good question, sir. Karen, is it you, or somebody on your team?
>
> **Karen:** It's Joseph. I'll get him to do it this morning.
>
> **Ananya:** Thank you. I'll message you when it's through.

**What changed**

- "Not yet" answers the question. The rest explains it.
- Karen hears one action, one hour on her clock, and what happens without it.
- 1.2 crore became 12 million.
- "Ma'am" became "Karen", and "sir" stayed "sir". Both people heard what they expect.
- The director's question came in English, so Karen could answer it: Joseph approves the access. In Hindi the same question had been lost.

**The message after the call**

> Hi Karen, Joseph needs to approve access to the payments table by 3 p.m. today, Chicago time. Here's the request: LINK. If he does, you'll have the export on Thursday by 10 a.m. your time. If not, you'll have it on Friday.

**Your turn (3 minutes)**

1. Take a real wait of your own: something that a person in another office owes you. Make up the names and the numbers.
2. Say it once as you'd say it to your team, with every Indian phrase you like.
3. Say it again for a listener in another country, in 20 seconds. Give the action, the hour on their clock, and what happens without it.
4. Check: could the listener act without a question back? If not, find the missing part: who, what, or when.
5. Send yourself the second version as a chat message of at most four sentences.
