---
order: 2
title: Group outings in Qatar, from the first tap to the meeting point
company: Rofqa
role: Product design and full-stack development
period: 2026
figure: 120+
figureLabel: screens in Arabic and English
cover: /work/rofqa/cover.jpg
summary: Rofqa is a bilingual iOS and Android app for group outings in Qatar. Ahmad Saleh designed it and built the app, its API, database and admin dashboard.
---

## The problem

In Qatar, students and employees who want company for a coffee, a run on the Corniche or a desert trip often organise it in WhatsApp and Instagram groups. You can’t see who is going before you commit, plans change in a long chat, and the people who organise outings have no way to know who will actually come.

Rofqa is an app for group outings that answers those three things: what is happening near me, who is going, and will they turn up.

## My part

I build Rofqa for a client in Qatar. I designed the product and the design system, and built the iOS and Android app, the API, the database and the admin dashboard.

## What I built

- **Discover.** Outings are found by when they happen: Now (the next two hours), Tonight (until 3 am) and This weekend, as cards or on a map with the seats left on each pin. Filters cover the area, free outings, women-only outings and beginners, with a live count. Evening outings are grouped by Doha’s real sunset time.
- **Trust before booking.** Every outing shows who has booked as a ring of seats, the group’s show-up rate and how many people are verified. Every host has a rating and a show-up rate. Women-only outings are shown to women only.
- **Book and meet.** A checkout built for Apple Pay and cards, with the cancellation terms before paying. Each outing has its own group chat with polls, where phone numbers stay hidden and the chat locks two days after. On the day, a countdown, the meeting point, an “I’m here” button and a Help button that shares the member’s location with the host and their emergency contact.
- **Tools for hosts and venues.** Venues apply for a business account in the app, and the Rofqa team approves them. Hosts create an outing in six steps, manage requests and participants, check people in at the meeting point, and see their payouts by outing.
- **An admin dashboard** in Arabic, for the team that reviews businesses, reports and support messages.

## How it works

The app is React Native with Expo, in TypeScript, with TanStack Query for server data and Zustand for local state. Every call to the server goes through one typed contract of 125 methods. I built the whole app against a mock backend that implements that contract, so the client could test every flow before the server existed. The NestJS API then implemented the same contract, and a check keeps the two in step. A setting switches the app between the mock and the live server.

The API runs on Cloud Run in Google Cloud’s Doha region, with PostgreSQL on Cloud SQL through Prisma and daily backups. It has 142 routes, sign-in with a one-time code by phone or with Apple, and rate limits. Photos are kept in a private storage bucket, notifications go through Expo’s push service to Apple and Google, and scheduled jobs send reminders and weekly picks.

## Decisions

**Host in Qatar.** Qatar’s data protection law (Law No. 13 of 2016) and the guides to it disagree on when personal data can leave the country. Hosting the database and the API in Doha removes the question for the client.

**No Stripe, no in-app purchase.** Stripe doesn’t support businesses registered in Qatar. An outing is a service used outside the app, so Apple’s rules call for Apple Pay or a card rather than in-app purchase. The first payment method will be Apple Pay through a gateway licensed in Qatar, which the client and I are choosing now.

**Show-up rate as the core signal.** Meeting strangers is the hard part, so the number on every profile, host and group is the share of bookings that actually turned up. Hosts record it at check-in, and it updates when the outing is finished.

**Night first.** Most outings happen after sunset, so the app opens in a dark theme. A full light theme can be chosen in settings or follow the phone, and both come from one set of design tokens.

**Arabic first.** Every screen is built for right-to-left first and then mirrored for English, with Arabic-Indic digits and Gulf-dialect copy checked by tests. The app follows the phone’s language until the member picks one in settings.

## Quality

More than 120 screens share 33 components and one set of tokens for two themes and two languages. More than 240 automated tests cover the app and the API, and every change runs the type checks, linting and tests.

## What’s next

Rofqa is in pre-release. Next come a closed test on Google Play, the App Store release, and payments through the chosen gateway.
