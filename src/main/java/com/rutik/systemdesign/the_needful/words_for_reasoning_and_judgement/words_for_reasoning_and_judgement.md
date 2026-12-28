# Words for Reasoning and Judgement

## 1. Concept Overview

Your aunt says that the shop cheated her. The shop says that it didn't. You tell your sister about it in one sentence, and you have to pick a verb: your aunt *says*, *claims*, *points out*. Each verb passes on the same words. Each one also tells your sister whom you believe.

This page is about words like that. You use them when you repeat what somebody said, when you doubt it, when you weigh one thing against another, and when you say that something is fair or that an argument is weak.

Here you'll find:

- the verbs that report what somebody said, and what each one says about your own view
- *imply* against *infer*, and "I doubt that" against "I wonder if"
- *fair*, *reasonable* and *justified*, which are three questions and not one
- how to compare two things in one sentence, so that the listener still knows which is which
- how to call an argument weak without calling the person weak

The scenes come from home, neighbours, news, and work. Three neighbours of this page do another job:

- How sure you are, in words and in numbers, and how to argue against the strongest form of the other view: [hedging, commitment and disagreement](../../soft_skills/hedging_commitment_and_disagreement/hedging_commitment_and_disagreement.md).
- How to give an opinion with a reason, and change it: [explaining ideas and opinions](../explaining_ideas_and_opinions/explaining_ideas_and_opinions.md).
- How a word that you know becomes a word that you use: [exact words for clear thought](../exact_words_for_clear_thought/exact_words_for_clear_thought.md).

---

## 2. Intuition

**One line:** a judging word carries your verdict, so choose the verdict before the word.

Think of a cricket umpire. He sees the ball, he decides, and then he raises a finger. Most of us raise the finger first. "That's so unfair!" comes out, and only then do we ask ourselves what was unfair about it.

**Why it matters.** Say "Ravi claims that he paid", and your listener thinks that he may not have. Perhaps you only wanted to say that you haven't checked. Ravi hears about it in the evening.

**Key insight.** Two people often agree on the facts and still quarrel, because one says "unfair" and means "I don't like the price", and the other hears "he cheated me". Name the test that you're using: the same for everyone, sensible for most people, or a good enough reason.

**You don't always need a verdict.** "He says he paid. I haven't checked" is complete. It keeps you out of it, and it's true.

---

## 3. Core Principles

1. **"Say" is the safe verb.** Use it until you want to add something.
2. **Keep the fact and the verdict apart.** First "He shut the gate at nine", then "I think that's too early".
3. **Judge the argument, the plan or the rule.** "The reason's weak" can be answered. "You're not thinking" can't.
4. **After a judging word, give the reason.** "It's unfair" needs "because the others paid half".
5. **Name the scale before you compare.** Noise, price, distance: one at a time.
6. **Save the strong words.** If each small mistake is "reckless", nobody listens on the day that one is.
7. **Take the spoken word when it does the job.** "The downside" for "the drawback", "way too much" for "disproportionate".

---

## 4. Types / Registers / Modes

**Four jobs, and the question behind each**

| Job | Ask yourself | Words |
|-----|--------------|-------|
| Pass on what somebody said | Do I believe it, and do I want to show that? | say, claim, argue, point out, admit, deny |
| Show doubt | Do I think it's false, or do I just not know? | doubt, wonder, unlikely, far-fetched |
| Weigh | What do I get, and what do I give up? | outweigh, drawback, worth it, on balance |
| Judge | By which test? | fair, reasonable, justified, arbitrary |

**Three registers**

- **Talk:** bound to, worth it, fair enough, "you can take it two ways"
- **Fine in both:** claim, point out, unlikely, biased, reasonable
- **Sounds written:** acknowledge, infer, inconclusive, disproportionate

The words in the last row are good words. In a chat with a friend they may sound like a report. The entries give a spoken partner for each.

---

## 5. Models Diagrammed

One neighbour said one thing: "The lift was already broken." You can report it with six verbs. The arrows show what you add when you choose each one.

```mermaid
flowchart LR
    line("He said: the lift<br/>was already broken") --> say("says")
    line --> claim("claims")
    line --> argue("argues")
    line --> point("points out")
    line --> admit("admits")
    line --> deny("denies<br/>breaking it")
    say --> s2("You add<br/>nothing")
    claim --> c2("It isn't proved,<br/>maybe you doubt it")
    argue --> a2("He gave<br/>reasons")
    point --> p2("It's true, and<br/>others missed it")
    admit --> d2("It's true, and he<br/>didn't want to say it")
    deny --> n2("Somebody<br/>blamed him")

    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef frozen fill:#c678dd,stroke:#8e44ad,color:#fff
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    classDef req fill:#61afef,stroke:#2e86c1,color:#1a1a1a
    class line base
    class say,claim,argue,point,admit,deny frozen
    class s2,a2 req
    class p2,d2 train
    class c2,n2 lossN
```

"That's not fair" can mean three complaints. Ask which test it failed, and the word follows.

```mermaid
flowchart LR
    rule("A rule, a price<br/>or a decision") --> q1("Same for everyone<br/>in the same place?")
    rule --> q2("Would most people<br/>call it sensible?")
    rule --> q3("Is there a good<br/>enough reason?")
    q1 -->|"yes"| fair("fair")
    q1 -->|"no"| unfair("unfair, a<br/>double standard")
    q2 -->|"yes"| reas("reasonable")
    q2 -->|"no"| unreas("unreasonable")
    q3 -->|"yes"| just("justified")
    q3 -->|"no reason at all"| arb("arbitrary")

    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef mathOp fill:#d19a66,stroke:#e67e22,color:#1a1a1a,font-weight:bold
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    class rule base
    class q1,q2,q3 mathOp
    class fair,reas,just train
    class unfair,unreas,arb lossN
```

A comparison gets lost when you say all about the first thing and then all about the second. Take one point, say it for both, and move on.

```mermaid
flowchart LR
    subgraph hard ["Hard to follow"]
        direction LR
        a1("Flat A: rent,<br/>noise, distance") --> b1("Flat B: rent,<br/>noise, distance") --> x1("What was<br/>A's rent?")
    end
    subgraph easy ["Easy to follow"]
        direction LR
        r2("Rent:<br/>A, then B") --> n2("Noise:<br/>A, then B") --> x2("So I'd<br/>take B")
    end
    hard ~~~ easy

    classDef base fill:#e5c07b,stroke:#f39c12,color:#1a1a1a
    classDef lossN fill:#e06c75,stroke:#c0392b,color:#fff,font-weight:bold
    classDef req fill:#61afef,stroke:#2e86c1,color:#1a1a1a
    classDef train fill:#98c379,stroke:#27ae60,color:#1a1a1a
    class a1,b1 base
    class x1 lossN
    class r2,n2 req
    class x2 train
```

---

## 6. How It Works: Phrases and Drills

### The mechanism on one screen

1. Notice the verdict in your own sentence: claims, unfair, stupid, better.
2. Ask: do I mean that verdict, and could I defend it?
3. If not, go back to the plain word: "says", "I don't like it", "it's different".
4. If yes, say the word, then "because", then one fact.
5. Stop there, and let the other person answer.

### First take and better

**Passing on a neighbour's story**
- First take: "Mrs D'Costa is claiming that her tap was off."
- Better: "Mrs D'Costa says her tap was off. I haven't been in to look."
- What changed: "claiming" had already called her a liar. The second sentence says what you really know.

**A price**
- First take: "Six hundred for a haircut? That's very unfair!"
- Better: "Six hundred seems a lot. Is that the price for everybody?"
- What changed: a high price may be fair. The question tests it. If the man in the next chair paid three hundred, you can say "unfair".

**A cousin's plan to sell his car**
- First take: "It's good in one way, but there are some problems also. It depends."
- Better: "The plan has one drawback. You'd have no car in the rainy season. Apart from that, I'd do it."
- What changed: one drawback with a name, and then a verdict. He can plan around that.

**A news story on a call with friends**
- First take: "It's proved now that late dinners make you fat."
- Better: "There's some evidence for it, but that story's about one study of sixty people. I wouldn't change my dinner time for it."
- What changed: "some evidence" is what the story had. "Proved" was too much.

### Verbs that report what somebody said

"Say" and "according to" add nothing of yours. Most other verbs do.

| You say | Your listener hears about your view |
|---------|-------------------------------------|
| She says it's safe | Nothing. You only pass it on |
| She claims it's safe | It isn't proved, and you may doubt it |
| She argues that it's safe | She has reasons. You don't say if you agree |
| She points out that it's safe | You accept that it's true |
| She insists it's safe | Others doubt it, and she keeps saying it |
| She admits it isn't safe | It's true, and she didn't like saying it |
| She denies that it's unsafe | Somebody had said that it was |

Wikipedia warns its writers about exactly this. Its style manual says that "said" and "according to" are almost always neutral, that "claimed" can cast doubt, and that "admit" and "deny" can suggest guilt ([Words to watch](https://en.wikipedia.org/wiki/Wikipedia:Manual_of_Style/Words_to_watch)).

Three patterns that go wrong:

- **Admit and deny take "-ing" or a sentence.** "She denied taking the keys." "He admitted that he forgot." Longman marks "denied to take" and "admitted to make" as wrong.
- **Deny isn't refuse.** You deny that something is true. You refuse to do something. "He refused to come", not "He denied to come".
- **Admit something *to* a person.** "He admitted to me that he forgot", not "He admitted me".

### Imply and infer

The speaker implies. The listener infers.

- "Are you implying that I'm late?" is about what *you* hinted.
- "I inferred from your face that I was late" is about what *I* worked out.

People do use "infer" for "hint", and Wiktionary notes that this is generally seen as a mistake. In talk, you can walk round the pair. For "imply", say "Are you saying that...?" For "infer", say "I guessed from..." or "so I take it that...".

### "I doubt that" and "I wonder if"

"I doubt it'll rain" says no: you think that it won't. "I wonder if it'll rain" says nothing: you don't know.

| You think | Say |
|-----------|-----|
| Probably not | "I doubt they'll open on Sunday" |
| No idea, and I'd like to know | "I wonder if they're open on Sunday" |
| Probably yes, and I'm worried | "I'm afraid they'll be closed on Sunday" |

Two notes on grammar from Longman. "Doubt" isn't normally used in the "-ing" form, so "I doubt it", not "I'm doubting it". After "doubt" you can put "that", "if" or "whether". And "I have a doubt" for "I have a question" is Indian use. It's on the page [office English in India](../office_english_in_india/office_english_in_india.md).

### Fair, reasonable, justified

One example, three tests. A landlord keeps 2,000 rupees of the deposit for a broken window.

- **Is it fair?** He keeps the same amount from everybody who breaks a window. Yes.
- **Is it reasonable?** A new pane costs about that much. Yes, most people would accept it.
- **Is it justified?** You did break the window. If the storm did it, he has no reason to charge you.

A thing can pass one test and fail another. If he charges each tenant 20,000 for a pane, he treats all of them alike, and it's still not reasonable.

"Fair enough" is another thing. It's a phrase from talk for "I accept that", often when you don't fully agree: "You're tired? Fair enough, we'll go tomorrow." Longman marks it as especially British. "OK, that makes sense" works everywhere.

### Two things in one sentence

1. **Say the scale first.** "For noise, the back room's better."
2. **Use names, not "this one" and "that one".** On a call, nobody sees your hands.
3. **Keep the order.** If it's train, then bus, on the first point, it's train, then bus, on the second.
4. **One "than" in a sentence.** "The train's faster than the bus." Then a new sentence for the price.
5. **End with the choice.** "So I'd take the train, unless we have the big suitcase."

Compare like with like, too. "The rent here is lower than Pune" compares a rent with a city. People will understand you. "Lower than in Pune" is what you mean.

### A weak argument, a person who isn't

Say what the argument lacks, and leave the person out of the sentence.

| It attacks the person | It names the hole in the argument |
|-----------------------|-----------------------------------|
| "You haven't thought about this" | "The plan doesn't say what happens at night" |
| "You always exaggerate" | "I think 'every day' is too strong. It was twice" |
| "That's a stupid comparison" | "I'm not sure the two are alike. They have a guard" |
| "You're just biased" | "We only asked people who own a car" |
| "You're wrong" | "That one reason doesn't persuade me. Is there another?" |

Three small things that help:

- Say what's good first, but only if it's true: "The safety point's strong. The cost point is the weak one."
- Use "the" for the argument, not "your": "the reason", "the second point".
- End with a question that lets them mend it: "Do we have a number for that?"

### Entries: how to read them

The capitals show the stress. For single words it follows Longman, and for longer phrases it's our reading. "Travels: everywhere" means that Longman gives no region label for this meaning.

### Entries: passing on what people say

**claim** (CLAIM)
- Means: say that something is true, though nobody has proved it
- Say it: "The bottle claims it works in ten minutes. I've been scrubbing for an hour."
- Partners: claim that, claim to know, a false claim
- Travels: careful. About a person, it can sound as if you call them a liar. If you only haven't checked, use "says"

**argue (that)** (AR-gue)
- Means: say that something is true or right, and give reasons
- Say it: "My sister argues that a dog would get us out of the house. She's got a point."
- Partners: argue that, argue for, argue against
- Travels: careful. "Argue with somebody" is a quarrel. "They argued about the dog" and "they argued for a dog" are two different evenings

**point out** (point OUT)
- Means: tell somebody a fact that they didn't know or hadn't thought of
- Say it: "Joseph pointed out that the shop's closed on Mondays, so we went to the market."
- Partners: point out that, point it out to somebody, as she pointed out
- Travels: everywhere. It says that the fact is true. Don't use it for an opinion that you don't share

**acknowledge** (ac-KNOW-ledge)
- Means: accept openly that something is true
- Say it: "The airline acknowledged the mistake, but they haven't paid us yet."
- Partners: acknowledge a mistake, acknowledge that, acknowledge the need for
- Travels: everywhere. Longman calls it formal in this use. At home, "they agreed it was their mistake" is lighter

**admit** (ad-MIT)
- Means: say that something is true, though you'd rather not
- Say it: "I admit it, I ate the last mango. It was looking at me."
- Partners: admit that, admit doing, I have to admit
- Travels: careful. About another person, it says that they were hiding something. "I must admit" about yourself is friendly

**deny** (de-NY)
- Means: say that something isn't true, usually when somebody has blamed you
- Say it: "He denies scratching the car, and the camera was off, so that's that."
- Partners: deny doing, deny that, deny a rumour
- Travels: everywhere. "I can't deny it" is a friendly way to say yes. For "say no to a request", use "refuse"

**exaggerate** (ex-AG-ge-rate)
- Means: make something sound bigger, better or worse than it is
- Say it: "I'm not exaggerating, the queue went round the building twice."
- Partners: slightly exaggerated, wildly exaggerated, exaggerate the risk
- Travels: careful. "You're exaggerating" can start a quarrel. "Was it really every day?" asks for the same thing

**evidence** (E-vi-dence)
- Means: facts or signs that show that something is true
- Say it: "What's the evidence that he took it? He was in Nashik that day."
- Partners: hard evidence, a piece of evidence, there's no evidence that
- Travels: everywhere. It has no plural: "two pieces of evidence", not "two evidences". Weak evidence is "thin" or "flimsy"

### Entries: what's behind the words

**imply / infer** (im-PLY, in-FER)
- Means: imply is to hint at something without saying it. Infer is to work it out from what you see or hear
- Say it: "I didn't mean to imply that the food was bad. I just wasn't hungry."
- Partners: are you implying that, imply otherwise, infer from
- Travels: everywhere. "Infer" sounds written. In talk, "I guessed from her voice" does the same

**assume** (as-SUME)
- Means: take something as true without a proof
- Say it: "I assumed you had the keys, and you assumed I did. So here we are."
- Partners: assume that, let's assume, safely assume
- Travels: everywhere. "I'm assuming lunch is included?" is a polite way to check

**overlook** (o-ver-LOOK)
- Means: not notice something, or not see that it matters
- Say it: "We overlooked one thing. The hall has no fans."
- Partners: overlook a detail, easy to overlook, overlook the fact that
- Travels: everywhere. It's softer than "forgot". It can also mean forgive a fault, and a room that overlooks the sea has a view of it

**take (something) into account** (take into ac-COUNT)
- Means: think about something too before you decide
- Say it: "Did you take the holiday into account? Half the town will be on that road."
- Partners: take the cost into account, take into account that, fail to take into account
- Travels: everywhere. In quick talk, "allow for" or "think of" does the same: "Did you allow for the traffic?"

### Entries: doubt

**doubt (that)** (DOUBT, the b is silent)
- Means: think that something probably isn't true or won't happen
- Say it: "I doubt she'll come. She's got an exam the next morning."
- Partners: I doubt it, I doubt that, I very much doubt
- Travels: everywhere. It's nearly a no, so don't use it for an open question. For that, say "I wonder if"

**sceptical** (SCEP-ti-cal, the start sounds like "sk")
- Means: slow to believe what you're told
- Say it: "I'm a bit sceptical. If the phone's so good, why's he selling it after a week?"
- Partners: sceptical about, highly sceptical, a sceptical look
- Travels: everywhere. In the US it's spelled "skeptical"

**bound to** (BOUND to)
- Means: almost certain to happen
- Say it: "Take a second charger. One of them's bound to stop working."
- Partners: bound to happen, bound to find out, bound to be late
- Travels: everywhere. Longman says that it's mainly spoken. In writing, people use "certain to"

**unlikely** (un-LIKE-ly)
- Means: probably not going to happen, or probably not true
- Say it: "We're unlikely to get four seats together, but let's ask."
- Partners: highly unlikely, unlikely to happen, it's unlikely that
- Travels: everywhere. If the listener has to plan with it, add [a number](../../soft_skills/hedging_commitment_and_disagreement/hedging_commitment_and_disagreement.md)

**far-fetched** (far-FETCHED)
- Means: so unlikely that it's hard to believe
- Say it: "It sounds far-fetched, but a monkey really did take my glasses."
- Partners: a bit far-fetched, a far-fetched story, a far-fetched excuse
- Travels: careful. Say it about a story or an idea. To the person who told it, "That's hard to believe" is kinder

**inconclusive** (in-con-CLU-sive)
- Means: not giving a clear answer either way
- Say it: "The scan was inconclusive, so they want to do another one on Friday."
- Partners: inconclusive results, inconclusive evidence, prove inconclusive
- Travels: everywhere. It's not bad news and not good news. In easy talk, "it didn't show anything clear"

**ambiguous** (am-BI-gu-ous)
- Means: possible to understand in more than one way
- Say it: "Her message is ambiguous. 'See you after lunch' could be two or four."
- Partners: an ambiguous answer, highly ambiguous, deliberately ambiguous
- Travels: everywhere. Longman gives an everyday version: "You can take it two ways"

### Entries: weighing one thing against another

**compared with** (com-PARED with)
- Means: when you put it next to something else
- Say it: "Compared with last summer, this one's been kind to us."
- Partners: compared with last year, compared to the old one, small compared with
- Travels: everywhere. "Compared to" is just as good here

**outweigh** (out-WEIGH)
- Means: matter more than something on the other side
- Say it: "For me, the short walk to work outweighs the noise."
- Partners: outweigh the risks, the benefits outweigh, far outweigh
- Travels: everywhere. It sounds a little written. "Matters more than" is the spoken version

**on balance** (on BA-lance)
- Means: after thinking about all the good and bad points
- Say it: "On balance, I'm glad we moved. I miss the old market, though."
- Partners: on balance I think, on balance I prefer
- Travels: everywhere. It promises that you've looked at both sides, so have one point from each ready

**drawback** (DRAW-back)
- Means: a disadvantage of something that's good in other ways
- Say it: "It's a lovely room. The only drawback is the temple loudspeaker at five."
- Partners: the main drawback, the only drawback, one drawback of
- Travels: everywhere. "Downside" is more relaxed. For something that's bad all through, it's too kind

**worth it / worth (doing)** (WORTH it)
- Means: you get more from it than it costs you
- Say it: "It's a three-hour drive, but it's worth it for the fish alone."
- Partners: well worth it, worth a try, worth asking
- Travels: everywhere. It's not a verb, so "it worths" doesn't exist. After "worth" comes the "-ing" form: "worth seeing"

**trade (one thing) for (another)** (TRADE)
- Means: give up one thing to get the other
- Say it: "I traded a bigger salary for my evenings, and I'd do it again."
- Partners: trade money for time, trade space for a garden, willing to trade
- Travels: careful. Longman marks "trade" for "exchange" as especially American. "I gave up a bigger salary for my evenings" is clear everywhere. The noun is on the page [tech talk](../tech_talk_verbs_and_phrases/tech_talk_verbs_and_phrases.md)

**disproportionate** (dis-pro-POR-tion-ate)
- Means: too much or too little for what it's about
- Say it: "Calling the police over a cricket ball is a bit disproportionate."
- Partners: a disproportionate reaction, a disproportionate amount, disproportionate to
- Travels: everywhere. It's long for talk. "Way too much for one broken pot" says the same

**on the one hand, on the other hand** (on the ONE hand, on the OTH-er hand)
- Means: here's one side, and here's the opposite side
- Say it: "On the one hand, I'd love the money. On the other hand, I'd never see the kids."
- Partners: but on the other hand
- Travels: everywhere. Longman warns against "on one hand" without "the". In talk, the second half often stands alone: "But on the other hand, it's free"

### Entries: judging

**fair** (FAIR)
- Means: treating people equally, or in the way that's right
- Say it: "You cook, I do the dishes. That's fair, isn't it?"
- Partners: a fair price, a fair share, it's only fair
- Travels: everywhere. "Unfair" says that somebody was treated badly. If you just don't like something, say that

**reasonable** (REA-so-na-ble)
- Means: sensible, and what most people would accept
- Say it: "Ten minutes' notice isn't reasonable. Can we say a day?"
- Partners: a reasonable price, a reasonable request, perfectly reasonable
- Travels: careful. "Be reasonable!" tells people that they aren't. "Reasonable" for quality only means fairly good

**justified** (JUS-ti-fied)
- Means: done for a good enough reason
- Say it: "He shouted, and I think he was justified. The boy ran in front of a bus."
- Partners: fully justified, justified in doing, a justified complaint
- Travels: everywhere. The word asks for the reason, so give it in the next sentence

**biased** (BI-ased)
- Means: leaning to one side in a way that isn't fair
- Say it: "I'm biased, she's my daughter, but I thought she was the best on stage."
- Partners: biased towards, biased against, heavily biased
- Travels: careful. About yourself it's charming and honest. About another person it's a charge, so show what leaned

**arbitrary** (AR-bi-tra-ry)
- Means: decided with no reason that anybody can give
- Say it: "The limit's arbitrary. Why eleven bags, and not ten or twelve?"
- Partners: an arbitrary limit, an arbitrary decision, seem arbitrary
- Travels: everywhere. In easy talk: "They just picked a number"

**short-sighted** (short-SIGHT-ed)
- Means: good for today, and bad for later
- Say it: "Skipping the service to save a thousand is short-sighted. The engine costs forty."
- Partners: a short-sighted decision, a bit short-sighted, short-sighted policy
- Travels: careful. For eyes, it's especially British, and Americans say "nearsighted". For plans, it's understood in both. Say it about the decision, not the person

**double standard** (double STAN-dard)
- Means: one rule for some people and a harder one for others
- Say it: "It's a double standard. When he's late it's traffic, and when I'm late it's laziness."
- Partners: a double standard, apply a double standard, double standards
- Travels: everywhere. It's a strong charge. Put the two cases next to each other, and the listener will see it

**in hindsight** (in HIND-sight)
- Means: looking back, with what you know now
- Say it: "In hindsight, we should have left at six. At the time, seven looked fine."
- Partners: in hindsight, with hindsight, the benefit of hindsight
- Travels: everywhere. It's kind to the person who decided. For your own part, still say what you'll do next time

**give (somebody) the benefit of the doubt** (the benefit of the DOUBT)
- Means: believe somebody, though you can't be sure
- Say it: "He says the bus broke down. It's his first time, so I'll give him the benefit of the doubt."
- Partners: give her the benefit of the doubt, get the benefit of the doubt
- Travels: everywhere. Say it about somebody. Said to their face, it tells them that you have a doubt

**jump to conclusions** (jump to con-CLU-sions)
- Means: decide what happened before you have the facts
- Say it: "Let's not jump to conclusions. Maybe her phone's just dead."
- Partners: let's not jump to conclusions, don't jump to conclusions
- Travels: everywhere. "Let's not" includes you. "Don't" sounds like a telling-off

**beside the point** (beside the POINT)
- Means: true, perhaps, but not what this is about
- Say it: "Whether he's nice is beside the point. Can he drive a truck?"
- Partners: that's beside the point, a bit beside the point
- Travels: careful. It's short and can sting. Go on at once with what the point is

**cherry-pick** (CHER-ry-pick)
- Means: choose only the examples that help you, and leave out the rest
- Say it: "She cherry-picked the good reviews. I scrolled down, and there are forty bad ones."
- Partners: cherry-pick the numbers, cherry-picked examples
- Travels: careful. It hints that somebody did it on purpose. In a software team, it also means to copy one commit to another branch

### Say it now

Record only your own voice, and keep names and company details out. With no recorder, say each drill aloud and check from memory.

**Drill 1: one quote, five verbs (2 minutes)**
- Prompt: a boy next door said, "The window was open when I came." Report it five times to somebody: with "says", "claims", "points out", "admits", and "denies". Change the sentence where the verb needs it. After each one, say what your listener now thinks of the boy.
- Time: one minute for the five sentences, one minute to say two of them again, faster.
- Self-check: did "denies" get an "-ing" form or a full sentence? Did you notice that "admits" makes it sound as if he'd been hiding something?

**Drill 2: compare, then choose (2 minutes)**
- Prompt: pick two ways to get to a place you know, or two shops you both use. Take two points, for example time and price. Say the first point for both, then the second point for both, then your choice with "on balance" or "worth it".
- Time: 30 seconds to plan, 30 seconds to talk, one minute to do it again with other words.
- Self-check: did you use the names each time, and never "this one"? Could a listener who missed the first point still follow the second?

**Drill 3: the weak argument, spoken and written (3 minutes)**
- Prompt: your uncle wants to forbid phones at the family dinner. His reason: "Last Sunday nobody talked." On that day, two of the ten people had a fever. You like the idea, but not the reason. Tell him in 30 seconds. Then write the same to the family group.
- Time: one minute for the talk with one repeat, two minutes for the message.
- Self-check: is there a "you" next to a bad word? Did you name the hole in the argument? Did you leave him a way to agree?
- Model answer, spoken: "I like the idea. I'm just not sure last Sunday proves it. Two of us had a fever, so it was quiet anyway. Could we try it this week, and see if it makes a difference?"
- Model message:

> I'm for putting the phones away at dinner. Last Sunday isn't a great example, since two of us were ill. Shall we try it this Sunday and see how it goes?

In the message, "isn't a great example" does the work of "doesn't prove it". Both speak about Sunday, and not about your uncle.

### Word cues

Cover the lines below the one that you're on. Say the answer within 5 seconds, then use it in a sentence of your own. The letters in brackets are the first letters. How to give points is on the page [speaking baseline and daily practice](../speaking_baseline_and_daily_practice/speaking_baseline_and_daily_practice.md#vocabulary-test-and-how-to-score-it).

Passing on what people say

1. A tea packet says that it cures colds, and nobody has shown it. "The packet ___ to cure colds." [c]
2. Your son broke the vase and tells you at last, looking at the floor. "He ___ it." [a]
3. Your friend notices that your ticket is for tomorrow, not today, and tells you. [p o]
4. The cook says that he never touched the money. "He ___ taking it." [d]
5. "Are you ___ that I can't cook?" you ask, after a certain look at your plate. [i]

Doubt

6. The bus is always late when it rains, and it's raining. "It's ___ be late." [b t]
7. Will they answer an email on Sunday? You really don't think so. "I ___ it." [d]
8. A note says "Come after the party". When is that? The note is this. [a]
9. The test shows neither yes nor no, so the doctor repeats it. The result was this. [i]
10. He's late with his homework because a cow ate it. The excuse sounds a bit this. [f f]

Weighing

11. A great flat with one bad side: no lift. "The only ___ is the stairs." [d]
12. You queued for two hours, and the dosa was so good that you'd do it again. "It was ___." [w i]
13. You've looked at every good and bad point, and now you give your view. "___, I'd stay." [o b]
14. Four fire engines came for one burnt slice of toast. A long word for that reaction. [d]
15. You planned the picnic and forgot that it was a fasting day. "I didn't ___ the fast ___." [t i a]

Judging

16. The limit is 37 minutes, and nobody can say why. The limit is this. [a]
17. He may drink tea at his desk and you may not. [d s]
18. Your friend didn't call. Your brother says, "She's angry!" You ask him to wait for the facts. "Let's not ___." [j t c]
19. The new boy says his alarm didn't go off. You can't know, but you believe him. "I'll give him the ___." [b o t d]
20. Looking back a week later, you see that you should have asked first. "___, I should have asked." [i h]

### Answer key: open after cue 20

- Passing on: 1 claims, 2 admits (or admitted), 3 point out, 4 denies, 5 implying (or insinuating)
- Doubt: 6 bound to, 7 doubt, 8 ambiguous, 9 inconclusive, 10 far-fetched
- Weighing: 11 drawback (or downside, or disadvantage), 12 worth it, 13 on balance, 14 disproportionate, 15 take into account
- Judging: 16 arbitrary, 17 double standard, 18 jump to conclusions, 19 benefit of the doubt, 20 in hindsight

---

## 7. Real-World Examples

**A detective who won't guess.** In "A Scandal in Bohemia", Watson asks Sherlock Holmes what a strange letter means. Holmes answers: "I have no data yet. It is a capital mistake to theorise before one has data. Insensibly one begins to twist facts to suit theories, instead of theories to suit facts" ([Project Gutenberg](https://www.gutenberg.org/ebooks/1661)). Here "capital" means very serious. Today you'd say, "Let's not jump to conclusions." And twisting facts to suit a theory is close to what we call cherry-picking.

**An encyclopedia that prefers "said".** Wikipedia's style manual has a list of verbs to watch, with *point out*, *insist*, *claim*, *admit* and *deny* in it. It says that to write that somebody claimed something "can call their statement's credibility into question" ([Words to watch](https://en.wikipedia.org/wiki/Wikipedia:Manual_of_Style/Words_to_watch)). Its writers have to stay neutral. You don't always have to. But you should know when you've stopped.

**What hindsight does.** Two researchers, Neal Roese and Kathleen Vohs, describe hindsight bias as the feeling that you "knew it all along": an event looks easier to predict once you know how it ended. They write that it can be reduced when people think of other explanations for what happened ([Roese and Vohs 2012](https://doi.org/10.1177/1745691612454303)). So "in hindsight" is a useful pair of words. It reminds you, and your listener, that the view was different before.

---

## 8. Which Form to Choose

| You want to say | Relaxed | In a meeting or a letter |
|-----------------|---------|--------------------------|
| It isn't proved | "They say it works" | "They claim it works, but there's no evidence yet" |
| They agreed it was their mistake | "They said it was their mistake" | "They acknowledged the mistake" |
| It gave no answer | "It didn't show anything clear" | "The result was inconclusive" |
| It can mean two things | "You can take it two ways" | "The wording's ambiguous" |
| Too much for a small matter | "That's way too much" | "That seems disproportionate" |
| It has one bad side | "The downside is the noise" | "The main drawback is the noise" |
| It matters more | "The view matters more to me" | "The benefits outweigh the cost" |
| No reason for the number | "They just picked a number" | "The limit seems arbitrary" |

Start one step lower than you feel: "not very clear" before "arbitrary". You can go up later. Going down needs an apology.

---

## 9. When It Travels / When It Does Not

**Most of these words travel.** The dictionaries in section 11 give only a few notes on region for them:

- "sceptical" is spelled "skeptical" in the US
- "short-sighted" for eyes is especially British, and "nearsighted" is American
- "trade" for exchanging one thing for another is especially American, and "fair enough" is especially British
- in Scotland, "I doubt we'll be late" can mean that we probably will be. Elsewhere it means the opposite

**A judging word helps most when**
- somebody has to decide, and wants to know which test you used
- two people say "unfair" and mean different things
- you retell a story and you want to stay out of it

**Leave it out when**
- the person is telling you how they feel. "I doubt that" is no answer to "I felt alone"
- the matter is over, and nobody can change it
- you only heard one side, and you'll meet the other side at dinner

**With an older relative or your manager's manager,** a question carries the same judgement in a softer way. "Is there a reason it's nine o'clock?" lets him find out for himself that there isn't one. "It's arbitrary" makes him defend it. This is our advice, not a rule about any country.

---

## 10. Common Pitfalls

Each scene is an example.

**A verb that calls somebody a liar**

> **Meghna:** Tanvi claims she sent you the money.
>
> **Oliver:** Oh. So she didn't?

- What he understood: Meghna doesn't believe her.
- What it cost: he sent Tanvi a cold message. The money had come that morning.
- Better: "Tanvi says she's sent you the money. Can you check?"

**"Doubt" for an open question**

> **Shreya:** I doubt the clinic is open today.
>
> **Daniel:** Okay, let's go tomorrow, then.

- What he understood: it's probably closed.
- What it cost: a day of toothache. She wanted him to look it up.
- Better: "I wonder if the clinic's open today. Can you check?"

**A comparison without names**

> **Girish:** This one is cheaper than that one, but that one has more space, and this one's kitchen is better than the other one's.
>
> **Amelia:** Sorry, which one has the kitchen?

- What she understood: there are two flats.
- What it cost: he drew it on paper in the end.
- Better: "The Baner flat's cheaper and has the better kitchen. The Aundh flat has more space."

**"Unfair" for "I don't like it"**

> **Lavanya:** It's unfair that the class starts at seven.
>
> **Coach:** Unfair to whom? Everybody starts at seven.

- What he understood: she accuses him of something.
- What it cost: they talked about fairness for ten minutes, and never about her bus.
- Better: "Seven's hard for me. The first bus gets here at ten past. Could I join at quarter past?"

**A true fact that hits the person**

> **Faisal:** You just cherry-picked the reviews.
>
> **Ingrid:** I did not! I read them for an hour.

- What she understood: he thinks that she cheats.
- What it cost: she defended herself, and the reviews were forgotten.
- Better: "Those three are good. Did you see the ones from this year? They're much worse."

---

## 11. Sources & Further Listening

**Opened for this page**

- **Meanings, stress, grammar notes and region labels:** the [Longman Dictionary of Contemporary English](https://www.ldoceonline.com/), for example [claim](https://www.ldoceonline.com/dictionary/claim), [admit](https://www.ldoceonline.com/dictionary/admit), [deny](https://www.ldoceonline.com/dictionary/deny), [doubt](https://www.ldoceonline.com/dictionary/doubt), [evidence](https://www.ldoceonline.com/dictionary/evidence), [be bound to](https://www.ldoceonline.com/dictionary/be-bound-to), [take into account](https://www.ldoceonline.com/dictionary/take-account-of-something), [on the other hand](https://www.ldoceonline.com/dictionary/on-the-other-hand), [fair](https://www.ldoceonline.com/dictionary/fair), [reasonable](https://www.ldoceonline.com/dictionary/reasonable), [justified](https://www.ldoceonline.com/dictionary/justified) and [short-sighted](https://www.ldoceonline.com/dictionary/short-sighted).
- **Where Longman has no such sense:** Wiktionary, for its usage notes on [infer](https://en.wiktionary.org/wiki/infer) and the Scottish [doubt](https://en.wiktionary.org/wiki/doubt), and for [cherry-pick](https://en.wiktionary.org/wiki/cherry-pick) in an argument. Volunteers edit it.
- **Verbs that take a side:** Wikipedia, [Manual of Style, Words to watch](https://en.wikipedia.org/wiki/Wikipedia:Manual_of_Style/Words_to_watch). It's a rule for its own writers, not a study of listeners.
- **Hindsight:** Roese, N. J. and Vohs, K. D. (2012). Hindsight Bias. [Perspectives on Psychological Science 7(5)](https://doi.org/10.1177/1745691612454303). Abstract only.
- **Holmes:** Doyle, A. C. *The Adventures of Sherlock Holmes*. [Project Gutenberg](https://www.gutenberg.org/ebooks/1661).

The tips on order, on softness, and on "the" against "your" are our advice. We have no study for them.

**Listening.** This app is silent. The Longman pages have a button that plays the word. Alone, listen to a news interview for five minutes, and write down each verb that the reporter uses for "said". Then ask of each one: whose side is it on?

---

## 12. Interview Questions with Answers

### A bicycle and the night guard

**Q: The guard says he locked the bicycle shed at ten. The gate log says midnight. How do you pass on his words and show your doubt?**
**Short:** "The guard claims he locked the bicycle shed at ten, but the log says midnight."

Say "The guard claims he locked the bicycle shed at ten, but the log says midnight." "Claims" tells the listener that his words aren't proved, and the log shows why you picked that verb. Without the log, "says" is fairer to him. Tip: when you use "claim" about a person, have the reason ready.

**Q: At first the guard was silent. Then he told you, unhappily, that he'd left the bicycle shed open. How do you report it?**
**Short:** "The guard admitted that he'd left the bicycle shed open."

Say "The guard admitted that he'd left the bicycle shed open." "Admit" says two things: it's true, and he didn't enjoy saying it. If he came to you by himself, "told me" is kinder. Tip: it's "admitted leaving" or "admitted that he left", never "admitted to leave".

**Q: Somebody blames the guard for the missing bicycle. He says that he never touched it. How do you report that?**
**Short:** "The guard denies taking the bicycle."

Say "The guard denies taking the bicycle." "Deny" fits because somebody has blamed him. It doesn't say who's right. Tip: after "deny" comes the "-ing" form. "Denied to take" is wrong, and "refused to take it" means something else.

**Q: You were sure about the bicycle thief. Then the guard told you a fact that you'd missed: there was no lock on it. How do you pass it on?**
**Short:** "The guard pointed out that the bicycle had no lock on it."

Say "The guard pointed out that the bicycle had no lock on it." "Point out" says that the fact is true, and that others hadn't seen it. It also gives him credit. Tip: don't use it for an opinion that you don't share, since it makes the opinion sound like a fact.

### A ferry in the fog

**Q: The ferry has been late in the fog on each of the last three mornings. Today there's fog again. What do you tell your mother?**
**Short:** "The ferry's bound to be late in this fog. It was late the last three mornings."

Say "The ferry's bound to be late in this fog. It was late the last three mornings." "Bound to" means almost certain, and the three mornings are your reason. "Will definitely be late" is a promise that you can't keep. Tip: it's a phrase for talk. In writing, "certain to" is more usual.

**Q: You think that the ferry probably won't sail in this fog. Your friend is about to leave for the pier. What do you say?**
**Short:** "I doubt the ferry will sail in this fog. Call the pier before you leave."

Say "I doubt the ferry will sail in this fog. Call the pier before you leave." "I doubt" means that you think it won't. The second sentence gives him something to do, since you aren't sure. Tip: don't say "I'm doubting". The verb isn't normally used in that form.

**Q: You have no idea if the ferry sails in fog, and you'd like to know. How do you say that?**
**Short:** "I wonder if the ferry sails in fog. Let me look it up."

Say "I wonder if the ferry sails in fog. Let me look it up." "I wonder if" is open, so nobody will change a plan because of it. "I doubt" would have said no. Tip: said to a person who may know, it works as a polite question.

**Q: The ferry company writes: "Fog, no boats until 9 or later." You can't tell if the 9 o'clock ferry runs. How do you describe the message?**
**Short:** "The ferry message about the fog is ambiguous. The nine o'clock boat may run, or it may not."

Say "The ferry message about the fog is ambiguous. The nine o'clock boat may run, or it may not." "Ambiguous" means that you can read it in more than one way, and then you give both readings. "Confusing" would only say how you feel. Tip: with friends, "You can take it two ways" is easier.

### A cottage far from the station

**Q: You love the cottage, but there's one bad side: the station is an hour away. How do you say it to the family?**
**Short:** "The cottage has one drawback. The station's an hour away."

Say "The cottage has one drawback. The station's an hour away." A drawback belongs to a thing that's good in other ways, so they hear that you still like it. "Problem" would sound as if you'd said no. Tip: "downside" is the relaxed word for the same thing.

**Q: Your flat is five minutes from the station, and the cottage is an hour away. How do you put the two distances in one sentence?**
**Short:** "Compared with our flat, the cottage is far from the station: an hour instead of five minutes."

Say "Compared with our flat, the cottage is far from the station: an hour instead of five minutes." The thing that they know comes first, and then the new one. Both numbers use the same scale. Tip: on a call, say "our flat" and "the cottage" each time, never "this one".

**Q: You've thought about the cottage for a week: far from the station, low rent, big garden. The family asks for your final view. What do you say?**
**Short:** "On balance, I'd take the cottage. The station's far, but the rent's low and the garden's big."

Say "On balance, I'd take the cottage. The station's far, but the rent's low and the garden's big." "On balance" says that you've looked at both sides, and then you show them: one point against, two for. The choice comes first, so nobody has to wait. Tip: don't say it when you've only looked at one side.

**Q: If you move to the cottage, you lose the station nearby and you gain silence. How do you describe that exchange?**
**Short:** "With the cottage, we'd be trading a station round the corner for some silence."

Say "With the cottage, we'd be trading a station round the corner for some silence." "Trade A for B" means that you give up A and get B, so the order matters. It doesn't say yet if that's good. Tip: end with a question, "Do we want that?", and the others can answer.

### A curfew at the hostel

**Q: At the hostel, girls have a curfew at nine and boys at eleven. How do you name what's wrong?**
**Short:** "The hostel curfew's a double standard. It's nine for the girls and eleven for the boys."

Say "The hostel curfew's a double standard. It's nine for the girls and eleven for the boys." A double standard is one rule for some and a harder one for others. The two times prove it, so you don't have to raise your voice. Tip: put the two cases side by side, and stop.

**Q: The hostel curfew is 9:40 for everybody, and nobody can tell you why. How do you describe it?**
**Short:** "The hostel curfew's arbitrary. It's 9:40, and nobody knows where the number comes from."

Say "The hostel curfew's arbitrary. It's 9:40, and nobody knows where the number comes from." "Arbitrary" means decided with no reason that anybody can give. It isn't unfair, because it's the same for all. Tip: to the person who set it, ask "Is there a reason it's 9:40?"

**Q: The hostel moved its curfew to eight after two break-ins this month. You don't like it, but you accept the reason. What do you say?**
**Short:** "The early hostel curfew's justified. There were two break-ins this month."

Say "The early hostel curfew's justified. There were two break-ins this month." "Justified" means that there's a good enough reason, and you have to give it. You can still dislike the rule. Tip: add "for now" if the reason may go away.

**Q: The hostel curfew is eleven for everybody. That leaves time for a film, and the building is quiet at night. What do you say about it?**
**Short:** "The hostel curfew's reasonable. Eleven leaves time for a film, and people can still sleep."

Say "The hostel curfew's reasonable. Eleven leaves time for a film, and people can still sleep." "Reasonable" means sensible, and what most people would accept. You show that it works for both groups. Tip: "perfectly reasonable" makes it stronger. "Quite reasonable" may sound lukewarm.

### An article about coffee

**Q: A coffee article quotes the two studies that suit it. You know nine others that say the opposite. What do you say?**
**Short:** "The coffee article cherry-picks. It has two studies on its side and leaves out nine."

Say "The coffee article cherry-picks. It has two studies on its side and leaves out nine." "Cherry-pick" means to choose only what helps you. The two numbers show it. Tip: it hints at bad intent, so to a friend say, "Did you see the other nine?"

**Q: A coffee company paid for the article, and each line in it praises coffee. What do you say about the article?**
**Short:** "The article's biased towards coffee. A coffee company paid for it, and every line praises coffee."

Say "The article's biased towards coffee. A coffee company paid for it, and every line praises coffee." "Biased" means that it leans to one side. Who paid is a hint, and the praise is what you can see. Tip: a biased text can still be right, so check its facts too.

**Q: The coffee study found six more minutes of energy. The article calls it "a new life". What do you say about the article?**
**Short:** "The article exaggerates. The coffee study found six minutes, not a new life."

Say "The article exaggerates. The coffee study found six minutes, not a new life." There's something true in it, and the article makes it bigger. So "it's a lie" would be too strong. Tip: put the real size next to the big word, and the listener can judge.

**Q: You ask if the coffee article is right. Your friend answers that the writer is handsome. How do you bring him back?**
**Short:** "His looks are beside the point. Is the article right about coffee?"

Say "His looks are beside the point. Is the article right about coffee?" "Beside the point" means that it may be true, but it's not what you're talking about. Then you repeat the question. Tip: say it with a smile, since it's a short phrase and can sound sharp.

### An invitation and a cousin

**Q: Your cousin hasn't answered the invitation, and your brother has already decided that he's angry with the family. How do you ask your brother to wait for the facts?**
**Short:** "Let's not jump to conclusions. Our cousin may not have seen the invitation."

Say "Let's not jump to conclusions. Our cousin may not have seen the invitation." You slow your brother down and give another explanation. "Let's" includes you, so it doesn't sound like a telling-off. Tip: end with the next step, "I'll call him tonight".

**Q: Your cousin says that the invitation never came. You can't check it, but you choose to believe him. What do you tell your brother?**
**Short:** "I'll give our cousin the benefit of the doubt. The invitation may have got lost."

Say "I'll give our cousin the benefit of the doubt. The invitation may have got lost." You say that you aren't sure and that you'll believe him anyway. Say this about him, not to him, since it shows that there's a doubt. Tip: to him, "No problem, these things happen" is enough.

**Q: You only sent your cousin a card. Now you see that a call with the invitation would've been better. How do you say so?**
**Short:** "In hindsight, I should have called our cousin as well as sending the invitation."

Say "In hindsight, I should have called our cousin as well as sending the invitation." "In hindsight" says that you see it now and didn't see it then. "Should have" names the thing you'd do. Tip: don't stop there if you can still repair it. Call him.

**Q: You made the invitation list, and you simply didn't notice that your cousin wasn't on it. How do you say it?**
**Short:** "I overlooked our cousin when I made the invitation list. I'll take him a card today."

Say "I overlooked our cousin when I made the invitation list. I'll take him a card today." "Overlook" means that you didn't notice, so nobody thinks that you left him out on purpose. The second sentence repairs it. Tip: to the cousin himself, a plain "I'm so sorry, I missed you on the list" is warmer.

### Dogs in the park

**Q: A neighbour wants all dogs out of the park. His only proof is one complaint in two years. Which sentence do you say to him about that proof?**
**Short:** "The evidence against dogs in the park is thin. We've had one complaint in two years."

Say "The evidence against dogs in the park is thin. We've had one complaint in two years." "Thin" is about the evidence, so he can bring more of it if he has it. "You're exaggerating" would be about him. Tip: "evidence" has no plural, so it's "one piece of evidence".

**Q: One dog dug up one flower bed. Now they want to shut all dogs out of the park for ever. How do you say that it's too much?**
**Short:** "Keeping all dogs out of the park for one flower bed is disproportionate."

Say "Keeping all dogs out of the park for one flower bed is disproportionate." The size of the answer doesn't fit the size of the harm, and the sentence shows both sizes. In easy talk, "That's way too much for one flower bed" is as good. Tip: offer something smaller, such as a fence.

**Q: The new park rule lets dogs in only at noon, and the plan forgot how hot it gets. How do you point to the gap?**
**Short:** "The plan for dogs in the park doesn't take the heat into account. Noon's too hot for them in May."

Say "The plan for dogs in the park doesn't take the heat into account. Noon's too hot for them in May." You name what's missing from the plan, and not what's wrong with its author. Then one fact shows why it matters. Tip: "allow for the heat" is shorter and works the same.

**Q: You said that somebody's dogs had ruined the park. A neighbour thinks that you hinted at hers, and you didn't. What do you say?**
**Short:** "Sorry, I didn't mean to imply that it was your dogs. I don't know whose dogs were in the park."

Say "Sorry, I didn't mean to imply that it was your dogs. I don't know whose dogs were in the park." You imply something when you hint at it. She inferred it, but telling her that would sound like blame. Tip: say what you do know, or don't know, right after it.

### Differences, grammar and thought

**Q: What's the difference between "imply" and "infer"?**
**Short:** The speaker implies, which means hints. The listener infers, which means works it out.

The speaker implies, which means hints. The listener infers, which means works it out. "She implied that I was late" is about her words. "I inferred that I was late" is about my thinking. Tip: "infer" sounds written, so in talk say "I guessed from her face".

**Q: Why can "she claims she paid" cause trouble when "she says she paid" doesn't?**
**Short:** "Claims" adds that it isn't proved, so people may hear that you don't believe her. "Says" adds nothing.

"Claims" adds that it isn't proved, so people may hear that you don't believe her. "Says" adds nothing. Wikipedia tells its own writers to be careful with "claimed" for that reason. If you do have a doubt, it's better to say what it is. Tip: start with "says", and change the verb only when you want to add a view.

**Q: What does "argue" mean in "she argues that we should wait", and what does it mean in "they're arguing"?**
**Short:** "She argues that" means that she gives reasons for a view. "They're arguing" usually means that they're having a quarrel.

"She argues that" means that she gives reasons for a view. "They're arguing" usually means that they're having a quarrel. "Argue for" and "argue against" also belong to reasons, and "argue with" belongs to the quarrel. Tip: to be safe about a colleague, say "She thinks we should wait, because...".

**Q: Your friend says, "We have two evidences." What would most listeners expect?**
**Short:** "Two pieces of evidence." The noun "evidence" isn't used in the plural.

"Two pieces of evidence." The noun "evidence" isn't used in the plural. Longman marks "the evidences" as wrong. The verb is singular too: "The evidence is clear." Everybody will understand your friend, so there's no need to stop him. Tip: "two reasons" or "two signs" often says it more simply.

**Q: Can a price be fair and still not reasonable?**
**Short:** Yes. If everybody pays the same huge price, nobody's treated worse, but few people would call it sensible.

Yes. If everybody pays the same huge price, nobody's treated worse, but few people would call it sensible. In that case, "fair" tests if people are treated equally, and "reasonable" tests if most would accept it. People do mix the two, since the meanings overlap. Tip: say which test you mean: "It's the same for all of us, but it's far too much."

**Q: You compare two phones on a call, and the listener gets lost. What do you change first?**
**Short:** Take one point at a time and say it for both, by name. Then go to the next point.

Take one point at a time and say it for both, by name. Then go to the next point. "The battery: two days on your phone, one day on mine" is easy to keep in your head. "This one" and "that one" need eyes, and a call has none. Tip: finish with your choice, or the list has no point.

**Q: How do you call an argument weak and leave the person out of it?**
**Short:** Name what the argument lacks, such as a number or a case that it missed, and ask for it.

Name what the argument lacks, such as a number or a case that it missed, and ask for it. "The plan doesn't say what happens at night. Do we know?" gives the other person something to add. "You haven't thought about it" gives them only something to deny. Tip: say "the plan" and "the reason", not "your plan".

---

## 13. Best Practices

- Report with "says" first. Change the verb only when you mean the extra part.
- After "claims", "unfair", "biased" or "arbitrary", say the fact that made you choose the word.
- Use "I doubt" for "probably not", and "I wonder if" for "I don't know".
- Before you say "unfair", ask: not equal, not sensible, or no reason?
- Compare one point at a time, use the names, and end with your choice.
- Give the hole in the argument as a question that can be answered: "Do we have a number for that?"
- Say "in hindsight" about other people's decisions too. They didn't know the end either.

The daily routine and the cards are on [speaking baseline and daily practice](../speaking_baseline_and_daily_practice/speaking_baseline_and_daily_practice.md). When you want to say how you feel about a person, and not what you think of an argument, go to [words for people and feelings](../words_for_people_and_feelings/words_for_people_and_feelings.md).

---

## 14. Case Study

**Example scene.** Sixty families live in Lakeview, a building with two lifts. On Tuesday, the left lift stopped with a bag of rice stuck in its door. On Thursday evening, eleven people sit in the hall downstairs. Mr Pillai has a proposal: people who deliver food and parcels should take the stairs. The building has nine floors. Zubin lives on the seventh. Mrs Joshi leads the meeting.

**First take**

> **Mr Pillai:** These delivery boys have broken the lift. From tomorrow, they take the stairs.
>
> **Zubin:** That's so unfair, uncle! You're not thinking about them at all.
>
> **Mr Pillai:** I'm not thinking? I've lived here for twenty years. Who pays for the lift?
>
> **Zubin:** You're just claiming they broke it. You are biased against them.
>
> **Mr Pillai:** Biased! Did you hear that?
>
> **Mrs Joshi:** Please, please. Let's vote.

The vote was eight to three for the stairs.

**What each of them heard**

- Mr Pillai heard "not thinking" and "biased". So he defended himself, and not his plan.
- The others heard a young man being rude to an older one. Some voted for Mr Pillai because of that.
- Nobody heard what Zubin knew. The repair man had told him that the door sensor was old, and that it had stopped the lift twice in the summer. Nobody had brought a delivery on those days.

**The questions Zubin could have asked himself**

| He said | Question | Fact | Word |
|---------|----------|------|------|
| so unfair | By which test? | The rule hits people who may have done nothing | not justified |
| not thinking | What does the plan miss? | Nine floors, old people who order medicine | take into account |
| you're claiming | What do we know, and from whom? | The repair man named the sensor | evidence |
| biased | Do I need that word? | No | nothing |

**Second take**

> **Mr Pillai:** These delivery boys have broken the lift. From tomorrow, they take the stairs.
>
> **Zubin:** You're right that we can't have the lift stop every month. Can I add one thing about the cause?
>
> **Mrs Joshi:** Go on.
>
> **Zubin:** The repair man pointed out that the door sensor's worn out. It stopped the lift twice in the summer, and there was no delivery on those days.
>
> **Mr Pillai:** And the rice? I saw the rice.
>
> **Zubin:** I saw it too. The bag may have been the last straw. But if the sensor's the cause, the stairs won't help, and it'll stop again.
>
> **Mr Pillai:** Hmm. They do put very heavy things in, though.
>
> **Zubin:** Fair enough. So a limit for heavy bags is reasonable. Nine floors on foot for a box of tablets seems too much, and Mrs Rao on the eighth floor orders hers every week.
>
> **Mrs Joshi:** So what do you suggest?
>
> **Zubin:** On balance, I'd change the sensor first and put up a sign with the weight limit. If the lift stops again after that, we talk about the stairs.
>
> **Mr Pillai:** What does this sensor cost?

They didn't vote that evening. Mrs Joshi asked the repair man for a price, and Mr Pillai offered to write the sign.

**What changed**

- "You're right that we can't have the lift stop" was true, and it was what Mr Pillai cared about.
- "Pointed out" gave the fact to the repair man. Mr Pillai didn't have to lose to Zubin.
- The rice stayed in the story. Zubin didn't deny it. He said how much it explained.
- "Fair enough" accepted one point aloud, and "reasonable" turned it into a rule for everybody.
- "Seems too much" did the work of "disproportionate". Mrs Rao did the work of a long speech.
- There's no "you" next to a bad word in the whole second take.

**The message in the building group**

> Hi all, from tonight's meeting: the repair man says the left lift's door sensor is worn out. Mrs Joshi is getting a price for a new one. Until then, please keep heavy bags out of the left lift, whether they're yours or a delivery. We'll look at it again if it stops after the repair. Zubin

"Whether they're yours or a delivery" is one rule for all. That sentence keeps the double standard out, and it never says the word.

**Your turn (4 minutes)**

1. Take a rule or a decision that annoyed you this month: at home, in your building, at a shop.
2. Say what you'd have said in the first minute of anger, in 15 seconds.
3. Mark each judging word. Next to it, write the test: not equal, not sensible, no reason, or just "I don't like it".
4. Find one thing that's right about the other side, and one fact that they may not know.
5. Say it again in 30 seconds: what's right, the fact, then a smaller step that both of you could accept.
6. Check: did you say "you" next to a bad word? If yes, change it to "the rule" or "the reason", and say that sentence once more.
