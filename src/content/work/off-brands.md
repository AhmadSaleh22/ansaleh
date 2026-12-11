---
order: 4
title: A fashion store that reads like a magazine, fed by its supplier
company: Off Brands
role: Product design and full-stack development
period: 2026
figure: ~6,000
figureLabel: products synced from a wholesale supplier
cover: /work/off-brands/cover.jpg
summary: Off Brands sells branded fashion for women, men and kids in English, Arabic and Swedish. Ahmad Saleh designed the store and built it end to end, from the storefront to the API.
---

## The problem

Off Brands sells branded fashion for women, men and kids, about 6,000 products from a wholesale supplier. A catalog that size can’t be typed in by hand, and it keeps changing as pieces arrive and sizes sell out. At the same time, a store that only shows rows of product photos doesn’t feel like a place to buy a branded piece.

So the store had to do two things: stay in step with the supplier without anyone retyping it, and read like a fashion magazine rather than a warehouse.

## My part

I designed the store and built it end to end: the Next.js storefront, the NestJS API, checkout, and the integration with the supplier.

## What I built

- **Collections that open like an editorial.** Women, men and kids each open on full-bleed campaign photography with a serif voice, then narrow to categories, houses and the edits.
- **The catalog.** A filter panel, a search field inside the collection, a live count, sorting, and stock badges on the card itself when only a few pieces are left.
- **The product page.** A gallery with a counter, colour and size from the supplier, a size guide, and the delivery and return terms under the button. On the phone, the price and the button stay pinned to the bottom.
- **A brand directory** from A to Z, with search, for shoppers who already know the label they want.
- **A help center** for tracking an order, returns, sizing and contact, followed by the questions people ask most.

## How it works

The catalog comes from the supplier. Scheduled jobs pull brands, products, images, sizes and stock into PostgreSQL, and orders go back to the supplier through the same integration. The NestJS API serves the storefront through fifteen modules, including products, categories, orders, payments, wishlist, reviews, quotes, subscriptions and support, over 23 data models in Prisma.

The storefront is Next.js, with the language in the URL for English, Arabic and Swedish, and Zustand for state in the browser. Images are stored on Google Cloud Storage and email goes out through Resend. Sign-in uses JSON Web Tokens, with one-time codes from an authenticator app as a second step, and checkout supports PayPal and Viva Wallet.

## Decisions

**The supplier is the source of truth.** Nobody edits stock by hand, so the stock badge on a card is what the supplier last reported, not a guess. The cost is a dependency on one feed, so the sync runs as its own jobs, apart from the storefront.

**Editorial first, then the grid.** Shoppers browsing a branded store want to be shown something before they filter. Every collection opens with a story and only then becomes a grid, and the grid itself stays calm: one card style, the count on top, filters in one panel.

**Everything needed to say yes, above the fold.** The product page keeps the photos, the price, the size and the delivery terms together, and moves the details into short sections below.

## Where it is

The store is live at offbrands.net.
