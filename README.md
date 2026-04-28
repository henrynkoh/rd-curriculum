# Kingdom vs Grace Gospel Curriculum App

This Next.js project helps users enter biblical questions in inquiry mode and receive the most relevant KJV verse sets under two lenses:

- Kingdom gospel
- Grace gospel

The app also provides a complete curriculum structure of essential ideas/messages so the content can be studied, expanded, and taught in a systematic way.

## Current Status

- Core app is implemented and running.
- Inquiry mode is active.
- Initial curriculum categories and KJV verse pairs are included.
- Manual, tutorial, quickstarter, and marketing copy are included in this repository.

## Core Features

- **Inquiry mode**: users type a question and get category-matched results.
- **Verse pairing**: each selected category presents KJV verses for both kingdom and grace perspectives.
- **Complete curriculum section**: all categories and reference passages are visible in one place.
- **Simple relevance engine**: keyword/category scoring in `lib/curriculum.ts`.

## Project Structure

- `app/page.tsx`: inquiry interface and curriculum display.
- `lib/curriculum.ts`: curriculum model, keyword map, and inquiry ranking function.
- `docs/manual.md`: user and admin manual.
- `docs/tutorial.md`: guided learning tutorial.
- `docs/quickstarter.md`: fast start checklist.
- `marketing/ads.md`: channel-specific ad/promotional copy.
- `tasks/todo.md`: planning and implementation record.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Documentation

- Start with `docs/quickstarter.md` for a fast setup.
- Use `docs/tutorial.md` for a guided walkthrough.
- Use `docs/manual.md` for detailed operations and extension notes.

## Extend Content

- Add or edit categories in `lib/curriculum.ts`.
- Add KJV verses per category under both `kingdom` and `grace`.
- Expand `categoryKeywords` to improve inquiry matching.
- Add structured source ingestion in a future API route if needed.

## Disclaimer

This project includes seed curriculum content. Final doctrinal validation and completeness review should be performed by qualified ministry leaders before formal publication.
