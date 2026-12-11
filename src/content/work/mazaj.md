---
order: 6
title: A bilingual home for a Cairo café chain, and the admin behind it
company: Mazaj
role: Product design and full-stack development
period: 2026
figure: 54
figureLabel: screens, 40 of them in the admin
cover: /work/mazaj/cover.jpg
summary: Mazaj serves specialty coffee, desserts, spices and nuts in three Cairo branches. Ahmad Saleh designed and built its site in English and Arabic, and the admin and ordering system behind it.
---

## The problem

Mazaj serves specialty coffee, desserts, spices and nuts in three branches in Cairo, and belongs to a group founded in 1972. Its site had to put ordering by phone or WhatsApp one tap away, read as well in Arabic as in English, and give the people running the branches one place to manage menus, orders and tables.

## My part

I designed the site and built it, together with the admin and the ordering flow behind it.

## What I built

- **A menu built for ordering by phone.** Fourteen chapters, each opening on a signature drink with Call and WhatsApp buttons. A numbered rail jumps straight to any chapter, and prices are in Egyptian pounds, with “Price varies” where the size changes it.
- **Two languages, each laid out for how it reads.** Every page exists at /en and /ar, and the Arabic side runs right to left, from the navigation to the buttons. The language switch keeps you on the same page.
- **Branches you can find.** Each branch has its address and hours written the way people give directions in Cairo, buttons that open the phone dialer and Google Maps, and its own page with its own menu.
- **The group’s story.** The group in six figures, its milestones since 1972 and its goals for 2030, then the house brands and the group’s food and retail brands.
- **An admin of 40 screens** for branches and their menus, orders and the kitchen, tables, promos, users, an audit log and research for new locations.
- **Ordering at the table.** A QR code on the table opens that branch’s menu, the order is paid through Paymob, it appears on the kitchen screen, and the customer gets a link to track it.

## How it works

It is one Next.js application for the public site, the admin and the ordering flow, deployed on Cloudflare Workers through OpenNext. Data lives in PostgreSQL on Supabase and is queried through Drizzle ORM with typed schemas. A Capacitor shell wraps the live site for iOS and Android, with web push notifications.

## Decisions

**Call and WhatsApp first.** Every featured drink has Call and WhatsApp buttons, and the header has a call button on every page.

**One page, two languages.** Both languages render from the same routes and components, so a change ships to both at once, and switching language never sends you back to the home page.

**Directions the way people give them.** Each branch’s address is written the way people give directions in Cairo, with Google Maps a tap away.

**One visual language.** Red for action, warm white for reading, and one grid that carries the home page, the fourteen-chapter menu and the group’s story.

## What’s next

The site is live at bah.eg, and the admin also tracks research and leads for new locations.
