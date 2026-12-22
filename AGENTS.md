# Master’s study platform

Begin with the requested item and the current milestone. Skip introductions and project recaps.

## Where to work

- `materials/` holds the original teaching PDFs and presentations. Use PDF viewer page numbers or PowerPoint slide numbers for references. Keep these files local and outside the deployed app and Git history.
- `study/` is the self-contained React, TypeScript and Vite project. Run npm commands there. Use `npm ci` for setup, `npm run dev` for development, `npm run validate` for content checks, and `npm run build` for a checked production build. Serve that build with `npm run preview`.
- `study/content/` holds the subjects and lessons. `study/src/model.ts` discovers these at build time. Use hash routes so a shared link works on simple static hosting. Keep stored progress keyed by subject, lesson and question IDs, independent of language.
- Lessons normally follow source filename order. For a subject with inconsistent filenames, use the optional `lessonOrder` list in its `subject.json`. Use stable lesson IDs and put introductory material before worked examples.
- `study/src/main.tsx` contains the library and reader. `Practice.tsx` owns the test and flashcard interactions. Interface text must be available in both English and Macedonian.
- Use Tailwind utilities and the shared theme tokens in `study/src/style.css` for styling. Practice styles use the same tokens. Keep selected answers, keyboard focus and inline definitions legible on dark surfaces.

## Adding a lecture

1. Map the lecture’s substantive topics to PDF page ranges. Put objectives, assessment and readings from orientation decks in the subject overview.
2. Add a folder under the subject with a stable lowercase hyphenated lesson ID. Follow either existing lesson. Use the same headings in both scripts in the form `## [section-id] Localized title`. Separate paragraphs with a blank line. Use `[[concept-id|localized term]]` for inline definitions.
3. In `lesson.json`, add localized lesson copy, sections, definitions, resources and questions. Label the resource language and explain what to look for. For multiple choice, the answer key is a zero-based option index. Keep option order and IDs stable once published. Use a new question ID when revising the meaning or changing option order.
4. Distinguish a question reproduced from the lecture (`source`) from a new practice question (`authored`). Check the explanation and page reference against the source. Review the full script and question set in both languages.
5. Validate, build and exercise a direct link to the new lesson at desktop and mobile sizes. Switch language during a test and on a revealed card, reload, and confirm progress. Verify resource destinations. GitHub Pages builds and publishes `study/dist/` through `.github/workflows/pages.yml` on pushes to `main`.

## Milestone checklist

- [x] Added four DevOps lectures, six design-patterns lectures and agile development. Validated all eleven on desktop and mobile under the GitHub Pages project path.

- [x] Added nine mobile and web security lectures, six design-patterns lectures and Software Processes. Verified bilingual reading, quizzes and flashcards at desktop and phone widths.

- [x] Added the ALM and design-patterns materials in both languages and verified the Tailwind dark theme across study modes.

- [x] Subject library and direct lesson links
- [x] Web architecture and software engineering scripts in both languages
- [x] Lifecycle overview, definitions and section resources
- [x] Local reading position, test drafts and flashcard progress
- [x] Build-time checks for content and translations

For the next milestone, add the agreed item here before implementation and mark it complete after verification.

