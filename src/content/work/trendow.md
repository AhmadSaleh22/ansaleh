---
order: 1
title: One sale, nine effects: a restaurant operating system
company: TRENDOW
role: Founder and tech lead
period: 2026
figure: 212
figureLabel: functional requirements, each traceable
cover: /work/trendow/cover.jpg
summary: TRENDOW runs a restaurant's sales, kitchen, stock, costing, cash and tax as one system, Arabic first and built to keep selling offline. Case study by Ahmad Saleh, founder and tech lead.
---

## The problem

Many restaurants run sales, the kitchen, stock, the books and tax in separate tools. A sale rung up at the till then has to be matched again in each of them, and what the food really cost shows up long after the month’s decisions were made.

TRENDOW is one system for all of it, written in Arabic first and in English as a full second language.

## My part

I founded TRENDOW and lead it. I designed the product and built it: the management console, the point of sale and kitchen display, the API behind them, and the bilingual product site at the live link.

## What I built

- **The console.** 82 screens for menu and recipes, inventory, purchasing, costing, finance, reports, and the organisation and its permissions.
- **The terminals.** A touch point of sale, a closing screen for the till, and a kitchen display where a ticket is cleared by holding it, so a stray tap can’t clear an order.
- **Sign-in.** Six screens: login, multi-factor, branch selection, sign-up and password reset.
- **The API.** NestJS and Prisma on PostgreSQL, with 147 data models and OpenAPI documentation generated from the code.
- **The product site.** It explains the system to a buyer by showing it work rather than listing features.

## How it works

TRENDOW is a modular monolith: seventeen modules with clear boundaries, deployed as one application. A sale is one transaction that moves through the business in order. The cashier rings it up, the ticket goes to the kitchen, stock and cost are updated, the cash and tax records are written, and the change is added to the audit log.

The product site shows exactly that. Its home page follows one dine-in order from a Downtown branch, paid while the internet was down, and lists the nine things that sale changes: sales, kitchen, inventory, costing, cash, tax, workforce, audit and loyalty, each tagged with the requirement it comes from. A replay button runs the sequence again, effect by effect.

## Decisions

**A specification before screens.** Every page traces back to one specification: 212 functional and 148 non-functional requirements, each with an ID a buyer can check. The architecture and quality pages of the site are taken from it.

**Guarantees written as numbers.** “Works offline” is an adjective. The target is a number: at least 72 hours fully cut off, with no committed sale lost and no financial effect recorded twice. The same goes for the audit log, where every change is chained with SHA-256 and the chain is verified on a schedule, and for integrations, where each connector sits behind a circuit breaker and an idempotency key so one failure stays local.

**A modular monolith, not microservices.** It was the first architecture decision record. One deployable application keeps a sale a single atomic transaction, while the module boundaries keep the code apart.

**A calculator instead of a claim.** Instead of saying the product saves money, the site lets an owner drag their own monthly revenue and see what food-cost drift costs them per month and per year, using the worked example from the specification.

**Arabic is the default.** Layouts, icons and arrows are designed right to left first and mirrored for English. Arabic screens use Arabic-Indic digits, and the language switch is remembered on the device.

## Quality

There are 379 test files across the app and the API: 118 in the frontend and 261 in the backend, including tests for fiscal readiness with Egypt’s Tax Authority. Passwords are hashed with Argon2, and the API sets secure headers, limits request rates and exposes Prometheus metrics. Usability requirements are written to be testable, for example a three-line order in six interactions and 48 dp touch targets.

## What’s next

TRENDOW is in progress. The product site is live, and the console, terminals and API are built against the specification, with requirements ranked by priority and a written list of what is out of scope for the first phase.
