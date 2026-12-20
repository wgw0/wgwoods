---
title: 'What your change programme doesn''t know it removes'
description: 'Software engineers have a law for the way users come to depend on accidents. Organisations have the same problem, and change programmes rarely know which accidents they are removing'
pubDate: '2026-12-20'
originalUrl: 'https://wgw0.substack.com/p/what-your-change-programme-doesnt'
topics: [theory, people]
---

I saw a Reddit thread about software where one comment said that when you migrate a system you also migrate its bugs, because somebody or something depends on them. Another reader pointed out that this is called Hyrum's Law, and a third linked [the relevant XKCD](https://xkcd.com/1172/?utm_source=wgwoods.co.uk&utm_medium=referral&utm_campaign=what-your-change-programme-removes&utm_content=xkcd-link).

I read it as a software story until I started wondering whether it works on organisations too. A new system, a new structure and a new process are all migrations. If the old arrangement had accidents that people came to depend on, a change programme would remove them without anyone deciding to.

## What the law says

[Hyrum Wright's own site](https://www.hyrumslaw.com/?utm_source=wgwoods.co.uk&utm_medium=referral&utm_campaign=what-your-change-programme-removes&utm_content=hyrums-law-link) gives it as: "With a sufficient number of users of an API, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody." Wright made the observation while working on large-scale changes at Google. He says on the same page that Titus Winters named it, and it appears in print in [*Software Engineering at Google*](https://abseil.io/resources/swe-book/html/ch01.html).

The Linux kernel is the cleanest example. Its documentation on [handling regressions](https://docs.kernel.org/process/handling-regressions.html) quotes Linus Torvalds saying that "once user space depends on kernel bugs, they become features pretty much by definition". The rule that follows is that the kernel must not break existing user-space programs, even where the program was relying on something the kernel never promised.

Microsoft did something similar for Windows. Raymond Chen [described](https://learn.microsoft.com/en-us/previous-versions/technet-magazine/ff625273(v=msdn.10)) how old applications depended on accidental behaviour in the Windows 95 heap manager, such as reusing memory after it had been freed. When those programs broke on later versions, Microsoft copied the Windows 95 heap manager's source into its compatibility layer so they would keep running.

[XKCD 1172](https://xkcd.com/1172/) makes the same point as a joke. An update stops the CPU overheating when you hold down the spacebar, and a user complains that it has ruined their workflow, because they had set up their editor to treat the rising temperature as a keypress. The absurdity is the point. From the outside, nobody could have known.

## Organisations have users too

An organisation has a documented contract: the org chart, the process maps, the job descriptions, the target operating model. It also has observable behaviour, which is whatever the place does in practice. The people downstream of a team are its users, and they depend on what the team actually does, whether or not anyone wrote it down.

I'll make up an example, since I have no real case to hand and I don't want to pass a composite off as one. Imagine an approval step that everyone agrees is too slow. It adds a week to every request. It also happens to give the team after it a week's warning of what is coming, and they have organised their planning around that. A programme that cuts the step to a day has met its target and removed a dependency nobody had listed. The first sign will be a downstream team that is suddenly always behind, and they'll be described as struggling with the new process.

[G.K. Chesterton's fence](https://en.wikipedia.org/wiki/G._K._Chesterton#Chesterton's_Fence) is the older version of the point. A reformer who can't see the use of a fence should work out why it was built before taking it down. The difference with Hyrum's Law is that the fence has users who may never have thought about it either.

![A metal field gate between two weathered wooden posts, with tall grass in the foreground and a lake and fields behind](../../assets/blog/what-your-change-programme-removes/field-gate-hojbjerg-denmark.jpg)

*A field gate at Højbjerg, near Korsør in Denmark, in July 2013. Nothing in the photo says what it keeps in or out. Photo by Jensfoto, cropped ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)), via Wikimedia Commons.*

## A case from the MoD

The best published case I found is in defence, though I think the pattern is general. [Charles Haddon-Cave's review](https://www.gov.uk/government/publications/the-nimrod-review) of the loss of Nimrod XV230 in Afghanistan on 2 September 2006 includes a long account of how the MoD's airworthiness regime changed in the years before.

The review is blunt about change in general. Paragraph 13.44 says it "can lead to the organisational dilution of safety structures", and adds: "It can change the culture. In this case, it did." The detail is in what was dismantled. In the 1990s, the Chief Engineer RAF and the Director General of Safety Management had an [airworthiness audit team](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/229037/1025.pdf) of a Wing Commander and four Squadron Leaders, permanently visiting units and sampling their work. One witness said the manpower devoted to it "allowed you to do a lot of digging". The audit team reported straight back to the person who delegated the authority, which the review calls "a very tight closed loop".

I should be careful about how much this proves. The things lost in the Nimrod story were mostly formal roles, audits and lines of oversight, not undocumented habits. The review doesn't describe anyone relying on a quirk. What it does show is an organisation assuming it could remove safeguards without loss, because nobody had set out what those safeguards were doing.

Then there is the MoD's own rulebook. Paragraph 13.76 quotes a 2006 amendment to its defence environment and safety policy, JSP 815, which warns that change may cause "loss of established formal and informal environment and safety processes, loss of critical safety culture, knowledge and expertise". That is Hyrum's Law in the organisation's own words. The same paragraph notes that the civil nuclear industry had required an assessment of organisational change since April 2000, after incidents at Dounreay in 1999. The military did not have the requirement until 2006.

## The same thing in a hospital

Koppel and colleagues studied a widely used computerised order-entry system at a US teaching hospital between 2002 and 2004, surveying house staff and following them at work. They found that it [facilitated 22 types of medication error risk](https://doi.org/10.1001/jama.293.10.1197). One example is closer to my argument than the rest: antibiotic renewal notices were placed on paper charts rather than in the electronic system, and were ignored. I read that as the paper chart having done a job, and the move to the new system leaving that job with no owner.

![A nurse in blue scrubs using a laptop on a wheeled hospital computer cart in a ward corridor](../../assets/blog/what-your-change-programme-removes/nurse-mobile-computer-workstation-seattle.jpg)

*A nurse at a mobile computer workstation on a ward at Virginia Mason Hospital, Seattle, in 2010. It is not the system Koppel studied. Photo by Wonderlane, cropped ([CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)), via Wikimedia Commons.*

The authors say plainly that they weren't comparing the system with paper, which had its own errors. It is one system in one hospital, and I wouldn't read it as a verdict on computerised ordering. It does show a paper-era cue failing to survive the move.

## Why programmes miss it

Impact assessments usually start from the documented roles and processes, so they find documented impacts. The people who rely on an accident often can't see that they do, because it is simply how work gets done. It tends not to come up in an interview.

That also changes how early friction reads. Someone who says the new arrangement doesn't work is easy to label as resistant. They may be the first person to notice a loss. Peter Bednar, who researches informatics at Lund and Portsmouth, argues in [a recent retrospective on his Sociotechnical Toolbox](https://ceur-ws.org/Vol-4325/paper43.pdf) that workarounds are often a protective response to a system that makes it hard to do the job safely. Suppressing them, he says, forces them underground and "strips the organization of operational visibility". One of his case groups, 91 community pharmacy projects, found that top-down technical updates undermined "the quiet, implicit safety practices" technicians used to handle daily variation. That is a Hyrum's Law case in a pharmacy. The evidence is his own summary of his own fieldwork, so I'd treat it as a well-placed observation and not an independent test, and I wrote more about it in [sociotechnical systems, revisited](/blog/sociotechnical-systems-revisited/). It is also close to what [sociotechnical systems theory](/blog/an-introduction-to-sociotechnical/) says: the technical and social parts of an organisation change together, and a redesign that deals with only one will find out about the other afterwards.

## Where the analogy breaks

Software can be diffed. You can compare two versions of the code and list what changed. An organisation's old behaviour is hard to see clearly enough to know what you dropped, and by the time you can see it, it is gone.

People also rebuild what they lose. A team that loses its week's warning will probably invent another way to get one. That is resilient, but the replacement may reintroduce exactly what the change was meant to remove, and nobody will have chosen it.

I also don't read the law as an argument for keeping everything. Some accidents are harmful, such as a workaround that bypasses a control. Google's own answer to hash iteration order in Java was to [randomise it](https://eaftan.github.io/hash-ordering) in each process, so that nobody could depend on it again. That is a deliberate decision about a dependency, which is a different thing from finding out by accident.

The practical lesson is in that 2006 rule. Before a significant change, JSP 815 says duty holders must "baseline the existing arrangements for critical environment and safety activities", analyse the impact and justify the changes. A baseline of what people actually do is the hard part to get right, and most programmes would be better off doing it than not. It is also a way of keeping hold of knowledge before the people who carry it move on, which I wrote about in [the organisation that forgets](/blog/the-organisation-that-forgets/).

What I don't know is how you build one. The XKCD user can at least say what broke: the editor stopped working. People in an organisation often can't say what they depend on until it has gone, and asking them in advance gets answers about their job description. Bednar's method is months of repeated interviews and observation with the people who do the job, which is a different question from asking about a role. He is also open about its limit. It needs people to describe their workarounds honestly, and in a punitive culture they can't do that safely, so he says the inquiry can't go ahead. That leaves the organisations where people don't feel able to say what they really do, and they are the ones I'd worry about most. I don't know what the equivalent is for them.
