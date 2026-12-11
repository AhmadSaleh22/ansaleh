---
order: 7
title: A studio site where the showreel is a corridor you scroll through
company: Rebel Mind Zone
role: Design and front-end development
period: 2026
figure: 7
figureLabel: services set as camera focal lengths
cover: /work/rebel-mind-zone/cover.jpg
summary: Rebel Mind Zone is a creative identity house in Cairo. Ahmad Saleh designed and built its website, where the showreel is a corridor you walk through by scrolling.
---

## The brief

Rebel Mind Zone is a creative identity house in Cairo that works on strategy, branding, production, digital marketing, web and media coverage. A studio whose work is about standing out can’t have a site that looks like every other agency template, and its showreel couldn’t be a video sitting in a box.

## My part

I designed the site and built its front end in Next.js, hosted on Vercel.

## What I built

- **A corridor instead of a video player.** On the home page the section stays pinned while you scroll, and each step moves you further down a corridor. The showreel plays on every wall, then fills the frame.
- **The brand, one idea at a time.** Six pillars, from vision to promise, each paired with its own portrait and a short statement, with numbered counters and an index on the side.
- **Seven ways of looking.** The services are set as camera focal lengths, from a 24 mm wide shot for strategy to a telephoto for media coverage, on a dial that turns as you scroll.
- **The people.** Seventeen team profiles, each with a line about how they work.
- **All work, by discipline.** One index for the whole portfolio, with a chip and a count for branding, campaigns, digital, and content and production.
- **A page for every project,** told in the same order each time: the brief in the client’s words, what the studio did, then the execution, image by image. Each page links to the next and previous project.
- **A way to start.** The page ends on the clients the studio has worked with and a short form for a new brief.

## Decisions

**Scroll is the camera.** On a studio site, the one thing everyone does is scroll. Tying the corridor, the lens dial and the carousels to the scroll position turns that habit into the main interaction, with no extra buttons to learn.

**Motion that can be stopped.** Everything that changes on its own can be paused, the showreel has a written description, and a Skip services link lets people jump past the lens dial. A site that moves this much has to let people opt out.

**Every case reads the same way.** Branding projects show the logo concept, grid, colours and incorrect usage; campaigns show product shots, social posts and outdoor. The structure stays fixed, so visitors compare work, not layouts.

**Rebuilt for the phone, not shrunk.** On a phone, carousels become swipes, the team profiles are tapped to pin and swiped to move on, and the corridor and the lens dial are fitted to a narrow screen.

## How it is built

The site is one Next.js application on Vercel, with pre-rendered pages for the home page, the showreel and every case study.
