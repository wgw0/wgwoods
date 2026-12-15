---
title: 'Why can you see a nuclear base on Google Maps?'
description: 'The fence was never the secret. What needs protecting lives in people''s routines, which makes nuclear security an organisational problem'
pubDate: '2026-12-15'
originalUrl: 'https://wgw0.substack.com/p/why-can-you-see-a-nuclear-base-on'
topics: [strategy, leadership, incentives]
---

If you open Google Maps and look at the Gare Loch, north-west of Glasgow, you can see [HMNB Clyde](https://en.wikipedia.org/wiki/HMNB_Clyde) at Faslane, home of the UK's nuclear-armed submarines. It shows up in satellite view like anywhere else. There's a public road along the edge of the loch, and people live on the other side of the water.

That struck me as odd the first time I looked. Surely the most sensitive military site in the country should be hidden? The longer I thought about it, the more it looked like the wrong question. The location was never the secret. The things that are secret live somewhere else, mostly in people and their habits, and the recent breaches show that much more clearly than any map does.

To be clear from the start, everything in this post is public information. Every fact comes from published news reporting, official government sources or open research, and each one is linked to where it was published. None of it comes from me, and I have no inside knowledge of these sites. What interests me is what these cases say about how organisations work, not the sites themselves.

## Britain used to hide things on maps

For a long time the UK did try to hide sites. Ordnance Survey falsified its published maps for [almost 80 years](https://geospatialworld.net/news/britains-maps-no-longer-censored/), starting with an order meant to keep sensitive sites from German bombers. During the Cold War the Ministry of Defence listed 4,800 "key points" to be left off, and map-makers pointed out the problem quickly: a power station removed from a map still had power lines converging on a suspiciously blank field. The list was cut down to a smaller set of very sensitive sites, Windscale and GCHQ among them. As late as 1989 a minister told the Commons, in a [written answer](https://api.parliament.uk/historic-hansard/written-answers/1989/jul/19/maps-military-installations), that most military installations were on Ordnance Survey maps, and "those that are not are excluded for security reasons". Ordnance Survey stopped the practice in 2006.

By then the blank spaces weren't hiding much. Commercial satellite imagery had made them pointless, and arguably they drew attention to exactly the places they were meant to conceal.

![A Vanguard-class submarine on the surface at dusk, with a Royal Navy destroyer behind it](../../assets/blog/secret-bases-in-plain-sight/hms-vanguard-returns-faslane.jpg)

*HMS Vanguard comes home to HMNB Clyde after a patrol in November 2010, with the destroyer HMS Dragon behind. Where the boats live is public. Where they go is not. Royal Navy photo by CPOA(Phot) Tam McDonald (Crown copyright, Open Government Licence v1.0).*

## Deterrence needs to be seen

There's a more basic reason the location doesn't matter much. A nuclear deterrent only works if the other side believes it exists. A secret deterrent deters nobody.

So a lot of nuclear infrastructure is visible by design, or at least nobody tries very hard to hide it. The UK government publishes its own [explainer on the deterrent](https://www.gov.uk/government/publications/the-uks-nuclear-deterrent-what-you-need-to-know/the-uks-nuclear-deterrent-the-national-endeavour-explained), which says plainly that the four ballistic missile submarines are stationed at HMNB Clyde. Researchers at the Federation of American Scientists have tracked new construction at [RAF Lakenheath](https://fas.org/publication/extent-of-new-construction-at-raf-lakenheath/) in Suffolk using commercial satellite images, down to the security fencing around individual aircraft shelters with storage vaults underneath. Arms control went further still. Until it [expired in February](https://fas.org/publication/the-expiration-of-new-start/), the New START treaty required the US and Russia to declare their facilities to each other and allowed up to 18 on-site inspections a year. Each side wanted the other to know where things were. That was the point.

The same gov.uk explainer gives the line that matters. Since April 1969, the submarines have "covertly patrolled the seas". The base is public. The boat at sea is the secret, and so is when it left, how it's run and who's on it.

## Then where do secrets leak?

If the map isn't the weak point, what is? The last few years give a fairly consistent answer.

In January 2018, an Australian student called Nathan Ruser noticed that the fitness app Strava's public heatmap showed the running routes of soldiers at bases around the world. Bellingcat wrote up [how to read the data](https://www.bellingcat.com/resources/how-tos/2018/01/29/strava-interpretation-guide/): bright loops in otherwise empty desert, laps of perimeters, the daily routine of a base drawn in light.

In May 2021, Bellingcat found that US service members had been [revising nuclear security procedures on public flashcard apps](https://www.bellingcat.com/news/2021/05/28/us-soldiers-expose-nuclear-weapons-secrets-via-flashcard-apps/) such as Quizlet, Chegg and Cram. The cards held details of how weapons storage at several European bases was guarded, which should never have been public. Some appear to have been online for years, and the US Air Force opened an investigation. Nobody stole them. People who had to memorise a large amount of procedure used the tool their generation uses to memorise things.

In January 2025, Le Monde reported that more than 450 crew members of France's ballistic missile submarines had logged runs on Strava from the Île Longue base over about a decade. That was enough for journalists to work out [the dates of at least four patrols](https://www.euronews.com/2025/01/15/french-submarine-crew-accidentally-leak-sensitive-information-through-strava-app). The French armed forces had banned connected devices on military sites since 2018. The watches got through anyway, and the navy put it down to "negligence on the part of the personnel".

![A Ministry of Defence Police boat leads a Trident submarine out from Faslane, with houses and hills along the shore](../../assets/blog/secret-bases-in-plain-sight/mod-police-escort-trident-submarine.jpg)

*A Ministry of Defence Police launch escorts a Trident submarine out of Faslane, with houses on the shoreline behind. Anyone on that shore can see a boat leave. What they can't see is where it goes next. MOD photo by Paul Kemp (Crown copyright, Open Government Licence v1.0).*

## What the security world already learned

This is where my software background kicks in, because computer security went through the same argument a long time ago.

In 1883 a Dutch cryptographer, Auguste Kerckhoffs, set out [a principle](https://en.wikipedia.org/wiki/Kerckhoffs%27s_principle) for military ciphers: the system should still be secure if it falls into enemy hands. Only the key should need to stay secret. Engineers now call relying on hidden designs "security through obscurity", and treat it as a weak foundation. Nuclear bases have ended up in the same place. The site is the design, and it's public. The keys are the routines, timings and procedures, and those are held by people.

The other half came later. In 1999 Anne Adams and Angela Sasse published a study called ["Users are not the enemy"](https://doi.org/10.1145/322796.322806). They found that people broke password rules because the rules clashed with how they actually had to do their jobs, and that security departments responded by treating staff as the problem. Sasse and colleagues later described a ["compliance budget"](https://doi.org/10.1145/1595676.1595684): people have a limited amount of effort they'll spend on security on top of their real work, and once a rule costs more than that, they quietly route around it.

Read the three breaches with that in mind and they look less like negligence. A Strava habit is a soldier doing what the military asks, which is staying fit, with the tool everyone uses. A flashcard set is an airman trying to pass a certification on procedures that are hard to learn any other way. A smartwatch at Île Longue is a sailor who doesn't think of a watch as a phone. In each case the rule existed. What it was competing with was ordinary, well-meant behaviour, and the behaviour won.

That makes nuclear security, at the level where it now fails, a [sociotechnical](/blog/an-introduction-to-sociotechnical/) problem. The fences, cameras and vaults are the technical system. The people, their training, their devices and the culture they work in are the social system, and the leaks happened where the two meet.

![Visitors read an information panel outside the fenced Delta-09 missile silo in South Dakota, on open grassland](../../assets/blog/secret-bases-in-plain-sight/delta-09-silo-visitors.jpg)

*Visitors outside the fence at Delta-09, a decommissioned Minuteman silo that is now part of the [Minuteman Missile National Historic Site](https://www.nps.gov/mimi/index.htm) in South Dakota, June 2015. When it was active it looked much the same: a fenced plot by a road on the open plains. National Park Service photo (public domain).*

## The counterargument

There are fair objections to all this. The first is that obscurity still has value as one layer among several. Not every site is meant to be public, and making an adversary work harder to build a picture is still worth something, even if it isn't the main defence.

The second is that the breaches may not have mattered much. The French science site Futura [argued](https://www.futura-sciences.com/tech/actualites/guerre-futur-departs-force-dissuasion-nucleaire-francaise-demasques-strava-alors-118892/) that knowing roughly when a submarine sailed tells an adversary very little, since finding it at sea is the hard part and the boats are escorted by attack submarines. The French navy said the same. That might well be right for those patrol dates.

But I think it misses the pattern. Each case was found by journalists and open-source researchers with ordinary tools, not by an intelligence service. Each involved information that was supposed to be protected, and each came from routine behaviour that existing rules didn't change. If the same channel had carried something more sensitive, the rule would have been no more effective.

## What the map can't show

Ordnance Survey spent decades leaving sites off its maps, and the power lines still ran straight to them. The effort went into hiding the one thing that couldn't be hidden. The things that could be protected, such as when boats sail, how vaults are guarded and what crews know, were never on a map in the first place. They sit in rotas, training and habits, and the recent leaks came out through exactly those: a run logged after a shift, a revision deck left public on a study app.

That puts the real work somewhere less visible than a fence. It's in whether the secure way of doing a job is also the easy one, and whether anyone asks what a broken rule was competing with before calling it negligence. Both depend on the [culture](/blog/organisational-culture-understanding/) a base runs on much more than on its perimeter. The blank spaces have gone from the maps, and nobody misses them. The habits are harder to see, and that's where the secrets now get out.
