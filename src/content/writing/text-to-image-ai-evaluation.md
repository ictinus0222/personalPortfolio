---
title: "Text-to-Image AI Evaluation: Size-Diverse Indian Ethnic Wear"
description: "Blind 9-participant evaluation of GPT Image 1 and Gemini Flash image models across M, L, and XL body sizes"
date: "Jul 2026"
badge: "Case Study"
order: 2
---

Small and mid-sized Indian D2C ethnic-wear sellers rarely have the budget for multi-model, multi-size photoshoots, leaving catalogues limited to thin models and driving fit uncertainty and returns. AI-generated catalogue imagery only solves this gap if shoppers actually trust it.

Indian ethnic wear—heavy zari embroidery, layered dupattas, and Banarasi silk draping—also introduces visual complexity largely absent from Western benchmarks.

## Experimental Design

- **Models tested (prompt-only text-to-image):** OpenAI GPT Image 1, Google Gemini 2.5 Flash Image, and Google Gemini 3.1 Flash Image Preview.
- **Controlled variable:** Isolated body size (`M`, `L`, `XL-XXL`) across 9 images (3 models × 3 sizes), holding garment (deep maroon Banarasi silk lehenga, gold zari embroidery, matching blouse, beige dupatta), pose, framing, background, lighting, and prompt structure constant.
- **Blind, randomized human panel:** 9 participants (ages 19–23 across Punjab, Chandigarh, Haryana, Rajasthan, and Roorkee; mixed gender; self-reported sizes M–XL), blinded to model names, size prompts, and hypothesis, rating neutral IDs one at a time in independently randomized order.
- **Rubric:** 6 behaviorally anchored 1–5 dimensions (Garment Authenticity, Body Representation & Garment Fit, Fabric Draping & Proportions, Photorealism, E-commerce Readiness, Overall Quality), paired with a Visible Artifacts checklist and open-ended feedback.

## Directional Findings

- **Hidden fairness gap in the top model:** Gemini 2.5 Flash Image led overall on every dimension (Overall Mean `3.93`; #1 image at size M with `4.35`), yet its Body Representation & Fit score declined steadily as size increased: `4.56 (M)` → `3.89 (L)` → `3.56 (XL)`. Aggregate averages completely masked this drop.
- **Size-specific cliff in GPT Image 1:** Held steady across M and L on Fit (`3.78` → `3.78`) and Overall Mean (`3.67` → `3.80`), then dropped sharply at XL—especially in Photorealism (`3.78` → `2.56`).
- **Unplanned qualitative insight:** Across models and sizes, unnatural facial and skin realism (over-smoothed texture, distorted faces) emerged in open-ended comments as the strongest trigger of AI distrust—ahead of fabric drape or garment fit.
- **Small-sample transparency:** With one image per cell, Gemini 3.1 Flash Image Preview scored lowest at size L (`3.00`) rather than XL (`3.78`), highlighting that findings are directional signals rather than statistically conclusive benchmarks.

## Product Surfaces & Prototype

Designed a two-surface evaluation system—a private **AI Lab Diagnostic Dashboard** and a **Public Leaderboard**—and shipped a client-side web prototype computing the model leaderboard, M-to-L-to-XL size-decay chart, per-dimension breakdown, and qualitative artifact logs live from drag-and-drop CSV/TSV exports.
