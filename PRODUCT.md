# Hamlet Guitar

<!-- impeccable:product-schema 1 -->

## Purpose and audience

A Dutch-language local website for Hamlet, a flamenco guitarist and guitar teacher in Merksem, Antwerpen. It is one site with two pages and two jobs:

- **Home (`/`), live music.** For café and restaurant owners and people organising a party or event. Its one job is a request to book an evening of live flamenco guitar.
- **Gitaarles (`/gitaarles/`).** For beginners and existing players nearby, and the landing page for advertising traffic. Its one job is a request for the free first lesson.

- **Over Hamlet (`/over-hamlet/`).** His story, written around confirmed facts only: 43 years playing, 30 years teaching, Spanish guitar and flamenco, live performances, lessons in Merksem. The flamenco styles named come from his own lesson listing (`docs/sources.md`). It contains no biography that has not been confirmed.

A Russian version is expected later; every font must cover Cyrillic.

## Platform

Static Astro site built with Bun. Repository: `SavaJulian/hamlet-guitar-site`. Hosting: GitHub Pages. The visual direction is “Klankgat”, chosen by Julian on 11 November 2026 from six moodboards.

## Confirmed offer and business facts

- Gitaarlessen Hamlet, Bredabaan 479, 2170 Merksem / Antwerpen.
- Public telephone: +32 483 50 22 20.
- Hamlet performs live flamenco guitar; Julian asked on 11 November 2026 for café and restaurant evenings, shows and events to be the centre of the homepage.
- Lessons for beginners and advanced players, including Spanish guitar and flamenco.
- Hamlet has played guitar for 43 years and taught for 30 years, as corrected by Julian on 11 November 2026 (the earlier figure of 24 years was wrong). The homepage says "43 jaar gitarist"; the lesson page says "30 jaar leservaring". Do not increment the figures automatically.
- The first kennismakingsles is free, confirmed by Julian. Its duration is unspecified; the sourced 60-minute duration applies to regular lessons.
- Lesson rates, performance fees, the length of a performance, technical needs and the region Hamlet travels to are not confirmed. Do not state them.
- Source references, including the attributed student review, are in `docs/sources.md`.
- Julian supplied two more student reviews on 11 November 2026, his own and Artiom's, and stated that both rate Hamlet five stars. Siel's Apprentus review was also five stars.

Do not invent credentials, lesson outcomes, prices, show dates, scarcity or availability.

## Content and identity

- Approved lesson headline and action: “Leer gitaar spelen. Op jouw tempo.” and “Plan je gratis les”. “Maak kennis met Hamlet” also leads to the lesson form.
- The homepage headline “Live flamencogitaar.”, its supporting copy, “Boek een avond” and the video captions “Live op het podium” and “Van dichtbij” are proposals awaiting Julian's approval.
- Julian decided on 11 November 2026: no show agenda on the site, and no FAQ on either page for now (possibly later).
- The identity keeps the six-string H with a lowercase “hamlet.” wordmark in Unbounded. A separate logo selection is still running at `/logo-keuze/`.

## Media

- The photo of Hamlet comes from his show poster, supplied by Julian. The poster's lettering is not site copy. `hamlet-portret.webp` is a crop in which the poster text beside and above his head was painted out of the red backdrop; Hamlet himself is untouched. `hamlet-handen.webp` is a plain crop.
- Three performance videos supplied by Julian: one YouTube video (“Rumba Philip John Lee Played By Hamlet”) and two recordings from his Drive folder, re-encoded for the web. See `docs/media-manifest.json`.
- `hamlet-podiumlicht.webp`, beside the booking form, is a frame from an AI-generated clip in Julian's Higgsfield library. It is an atmosphere image (“Sfeerbeeld” in its alt text), not a photograph of a real performance.
- Earlier assets (`hamlet-hero.mp4`, `hamlet-flamenco.mp4`, `hamlet-performance.webp`, the two conceptual “Sfeerbeeld” images) remain in `public/media/` but are not used by any page.

## Interaction requirements

- Every primary action on a page leads to that page's form: `#boeken` on the homepage, `#contact` on the lesson page. Lesson rows preselect the interest field.
- Video tiles are ordinary links that open in a dialog when scripting is available. The YouTube video is requested from `youtube-nocookie.com` only after the visitor clicks.
- On small screens a floating action appears while neither the hero action nor the form is in view.
- Motion is decoration only and is switched off for visitors who prefer reduced motion.

## Inquiry and privacy

The booking form collects required name or business name, email and telephone, plus an optional note on where and when. The lesson form collects required name and email, plus optional telephone, interest and message. Each is a request, not a confirmed booking or lesson. The telephone remains a fallback.

Both use a native POST to the same activated opaque FormSubmit endpoint, through repository variable `LESSON_FORM_ENDPOINT` and build variable `PUBLIC_LESSON_FORM_ENDPOINT`, with different subjects and thank-you pages (`/bedankt-boeking/`, `/bedankt/`). Local configuration stays in ignored `.env`. The endpoint validator rejects addresses exposed in URLs. The receiving address must remain absent from public source, HTML, documentation and URLs.

The privacy page explains provider processing, the YouTube video and optional Microsoft Clarity analytics. Clarity loads after consent, with both inquiry forms masked. Actual inbox receipt is verified separately from form activation, browser tests or the thank-you pages.
