---
title: "DrunkDiary"
description: "Letterboxd for alcohol — solo-built mobile app live on Google Play (Open Beta)"
date: "Nov 2025 — Present"
badge: "Case Study"
order: 1
links:
  - label: "Google Play (Open Beta)"
    url: "https://play.google.com/store/apps/details?id=com.drunkdiary.app"
  - label: "Website"
    url: "https://drunkdiary.com"
  - label: "Product Requirements Doc"
    url: "https://docs.google.com/document/d/15Vlys_En1KmZwuODzXu0zWQ1k98tnmy439_Now-n0AI/edit?usp=sharing"
  - label: "User Research Notes"
    url: "/writing/how-students-choose-alcohols"
---

Before trying alcohol for the first time, I researched VAT 69 thoroughly—tasting notes, origin, reviews. When I finally tried it, party crashers interrupted the night and I hated the drink. Having nowhere to log what I drank, rant honestly, or read real community takes sparked the idea for **DrunkDiary**: *Letterboxd for alcohol*.

I owned 100% of product strategy, UX/UI, the design system, data modeling, and system architecture, shipping 5+ open beta releases (`v1.0.4` through `v1.3.0`) to the Google Play Store using Flutter, Firebase, and AI-assisted development workflows.

## Verified Traction & Funnel Metrics

Measured via Firebase Analytics across 2026 (Jan 1 – Dec 4, 2026) with **$0 paid marketing spend**—driven purely by organic social content, campus testing, and live pitches:

- **Reach:** Peak **42 Monthly Active Users** (early June 2026), peak **26 Weekly Active Users**, peak **10 Daily Active Users** (launch week), **83 first opens**, and **~75 total users across 7 countries** (India, US, Brazil, Canada, Hungary, Kenya, Philippines).
- **Engagement:** **76+ drink logs** recorded and **26 wishlist additions**.
- **Onboarding-to-First-Log Funnel:** **17 of 20** event-level handoff (**85%**) from completed onboarding to a completed first drink log (and 4 of 4 in the Nov–Dec cohort).
- **Lean Catalog Curation:** Evaluated third-party alcohol databases and rejected them for poor imagery and bloated metadata. Manually curated **75+ bottles** in Firestore and instrumented zero-result search events to decide which bottles to add next.

## Key Product & Design Decisions

- **9-Step Cinematic Onboarding:** Built 5 education screens, a legal 18+ age gate, unique username claim, taste preferences, and a final CTA that auto-launches the logging screen 800ms after landing on Home—capturing users at the exact moment they are having a drink.
- **Unified Logging ("Under 5 Seconds"):** Supports both curated catalog bottles and custom drinks (cocktails, mocktails) with quick *Loved / Liked / Nah* reactions, photo capture, and a formally separated 0–5 star Review flow.
- **Privacy-First Social Layer:** Built for a sensitive category—friend requests, session-based *Cheers* reactions with optimistic UI and haptic pop, and **Shared Logs** that let users tag friends with accept/decline flows and 30-day expiry. Private profiles stay discoverable in search while locking logs, reviews, and shelves behind mutual friendship and excluding private logs from community feeds.
- **Personal Shelf, Wishlist & Search:** Added personal Shelf aggregation (sortable by A–Z, High Rating, Most Consumed), a bucket-list Wishlist with quick-log buttons and category recommendations, and 300ms debounced unified search across People and Bottles.
- **In-App Beta Feedback & Design System (v1.0):** Built a sticky beta bar that hides itself to capture clean screenshots with device/screen metadata straight to Firestore, and documented a nocturnal dark-mode design system (`#0F0F0F` / `#1A1A1A` surfaces, `#FFC107` amber accent, DM Sans, 8pt spacing grid, WCAG AA contrast, Reduced Motion support).

## Architecture Highlights

- **Stack:** Serverless Flutter (Dart 3.5+, Riverpod) and Firebase (Auth with Google Sign-In, Cloud Firestore, Storage, Analytics, Crashlytics, Remote Config).
- **Data Integrity:** Transactional username claims on a dedicated `usernames` collection, deterministic document IDs to prevent duplicate reviews/sessions/friend requests, denormalized privacy indices with composite indexes, zero-downtime client-side schema migrations, and full Right-to-be-Forgotten account deletion across Firestore, Storage, and Auth.

## Honest Tradeoffs & What's Next

- **Launch-spike retention:** Monthly active users cooled after the June launch peak before rebuilding in December—highlighting the need for stronger post-first-log loops and habit triggers.
- **Event taxonomy discipline:** Early analytics event names drifted across releases, reinforcing the value of defining a strict event schema upfront.
- **Stability & scalability:** Actively investigating `v1.3.0` Crashlytics exceptions and planning to replace the Shelf screen's N+1 bottle fetch with batched reads or denormalization as usage grows.
