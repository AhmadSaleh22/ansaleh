---
order: 1
title: Group outings in Qatar, designed around who shows up
company: Rifqa
role: Product Designer & Engineer
period: 2026
figure: 120+
figureLabel: screens, designed and built in Arabic and English
cover: /work/rofqa/cover.jpg
summary: Rifqa is a bilingual iOS and Android app for group outings in Qatar. Ahmad Saleh designed the product, its brand and design system, then built the app, its API and admin dashboard.
---

## The problem

In Qatar, students and employees who want company for a coffee, a run on the Corniche or a desert trip often organise it in WhatsApp and Instagram groups. You can’t see who is going before you commit, plans change in a long chat, and the people who organise outings have no way to know who will actually come.

Rifqa is an app for group outings that answers those three things before anyone books: what is happening near me, who is going, and will they turn up.

## My part

I work on Rifqa for a client in Qatar. I designed the product from end to end: the flows, the brand, the design system and every screen, in Arabic and English, in a night theme and a light one. Then I built the iOS and Android app, the API, the database and the admin dashboard.

## What people told us

A first survey collected 19 responses on 22 and 23 November 2026, mostly from women and residents of Qatar. It is direction, not proof, and each finding has a part of the design that answers it.

- **16 of 19** would rather go to an event with company, yet the same number go out alone when no friend is free. Every outing is a small group with a host, a clear plan and limited seats.
- **10 of 19** named the main problem as no activity that matches their interests or level. Interests, areas and times shape the suggestions, and every outing shows its level.
- **10 of 19** chose a rating that shows who actually turns up as the most important safety feature, ahead of verified accounts. That became the show-up rate on every member, host and group.
- **6 of the 14 women** chose women-only activities, and 8 people chose hidden phone numbers. Women-only outings are shown to verified women only, and people talk inside the app.

Most people find outings through friends (14) and Instagram, TikTok or Snapchat (11), not event apps (2), so every outing and profile has an invite link and a share card.

![Four findings, and the part of the design that answers each one](/work/rofqa/slide-03.webp "wide")

## Four rules behind every screen

**Trust is shown, not claimed.** Every outing shows who has booked as a ring of seats, with the group’s show-up rate and how many people are verified. Every host has a rating and a show-up rate.

**Night first.** Most outings start after sunset, so the app opens in a dark theme. A full light theme follows the phone or a setting, and both come from one set of design tokens.

**Arabic first.** Every screen is laid out right to left first, then mirrored for English from the same components, with Arabic-Indic digits and Gulf-dialect copy.

**Clear before you pay.** The price, the refundable hold and the cancellation terms are on screen before the pay button, and the states that can go wrong have their own screens: a declined card, the last seat taken, a cancelled outing.

![The four rules, each shown on the screen that carries it](/work/rofqa/slide-04.webp "wide")

## Brand

The mark is five people around a sun, the shape of a small group at a kashta. The Arabic wordmark is set in Rifqa Display, a cut of Readex Pro, with the Latin name beneath it. The same geometry draws the loading mark, the only thing in the interface that moves.

The first palette, cream and terracotta, felt borrowed, and the product owner found it flat. Burgundy, pearl and gold replaced it, and the night background stayed.

![The mark, the lockup on night and pearl, the app icon and the palette](/work/rofqa/slide-05.webp "wide")

## Design system

The tokens live in one file in the design system and are generated into the app’s code: 38 colours for each theme, 18 text styles in Almarai for Arabic and Latin, 13 spacing steps on a 4-point base, 11 radii and 3 levels of elevation, with shadows tinted by the ink colour in the light theme. A colour or a radius changes in one place, and the screens follow.

![Colour, type, radius and spacing tokens, as they are in the code](/work/rofqa/slide-06.webp "wide")

## What I designed

The app follows one journey, from finding an outing tonight to rating it the day after. Five tabs carry it: Home, Explore, My outings, Messages and Profile, and venues and organisers get a sixth, New outing.

![Discover, decide, book, coordinate, meet, rate](/work/rofqa/slide-07.webp "wide")

**Getting started.** A phone number and a six-digit code by WhatsApp or text, then interests, areas and times, so the first screen already has outings that fit. People can also look around without an account.

![From the welcome screen to the first picks](/work/rofqa/slide-08.webp "wide")

**Discover.** Outings are found by when they happen: Now (the next two hours), Tonight and This weekend, as cards or on a map with the seats left on each pin, plus search and a view of the week ahead.

![Home, Explore, search and the week ahead](/work/rofqa/slide-09.webp "wide")

**The outing.** The date, the price and the seats left at the top, the host’s record, the meeting point, who is going, rides and who brings what, with the booking button always in reach.

![The outing page and the four screens behind it](/work/rofqa/slide-10.webp "wide")

**Booking.** A checkout designed for Apple Pay and cards, a refundable hold for outings that need one, and a screen for each result: booked, declined, the last seat taken, cancelled.

![Checkout, the hold, and every result](/work/rofqa/slide-11.webp "wide")

**On the day.** A countdown, “I’m here”, who has arrived, and a Help button that shares the member’s location with the host and their emergency contact. Afterwards, a rating, a shared album and reviews.

![The day, the outing chat, the rating, the album and reviews](/work/rofqa/slide-12.webp "wide")

**Chat and clubs.** A chat for every outing, with polls, where phone numbers stay hidden and the chat locks two days after. Clubs keep the regulars together with a weekly meetup.

![Messages, group info, clubs, a weekly meetup and a host’s profile](/work/rofqa/slide-13.webp "wide")

**Trust and safety.** Verification in four steps, a show-up rate everyone can see and the way it is worked out, a safety centre with Qatar’s emergency number one tap away, and reports that stay confidential.

![Verification, the ID check, the show-up rate, the safety centre, reports and privacy](/work/rofqa/slide-14.webp "wide")

**Hosts and venues.** Venues and the organisers they invite create an outing in six steps and see exactly what members will see before it is posted. They manage requests, check people in at the meeting point and see their payouts by outing. Venues apply for an account in the app, and the team approves them.

![An outing in six steps, then the review](/work/rofqa/slide-15.webp "wide")


![Requests, announcements, check-in, stats and payouts](/work/rofqa/slide-16.webp "wide")


![A partner venue, its offers, the member perk and court booking](/work/rofqa/slide-17.webp "wide")

## Two languages, two themes

Every screen exists in Arabic and English, in the night theme and the light one, from the same components and tokens.

![The outing and Home, in English and Arabic](/work/rofqa/slide-18.webp "wide")


![The outing and its chat, at night and in the light theme](/work/rofqa/slide-19.webp "wide")


![121 captures of the running app](/work/rofqa/slide-20.webp "wide")

## How it is built

The screens on this page are captures of the app itself, not separate mock-ups. The app is React Native with Expo, in TypeScript. Every call to the server goes through one typed contract of 125 methods, and I built the app against a mock server that follows that contract, so the client could test every flow before the server existed. The NestJS API then implemented the same contract on Cloud Run in Google Cloud’s Doha region, with PostgreSQL on Cloud SQL.

More than 240 automated tests cover the app and the API, and every change runs the type checks, linting and tests.

## What’s next

Rifqa is in pre-release and in testing on TestFlight. Next come a closed test on Google Play, the App Store release, and payments through a gateway licensed in Qatar.
