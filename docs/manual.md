# Manual

## 1) Purpose

The app helps users discover KJV verses that best represent:

- Kingdom gospel
- Grace gospel

for each topic/category requested in inquiry mode.

## 2) Who This Is For

- Bible study leaders
- Curriculum builders
- Individual learners comparing gospel-context language

## 3) Main Screens

- **Inquiry Mode**: input area where users type a question.
- **Selected Categories**: ranked categories and paired verses.
- **Complete Curriculum**: all category summaries and references.

## 4) Basic Usage

1. Open the app.
2. Enter a question in inquiry mode.
3. Click **Analyze Inquiry**.
4. Review selected categories and compare kingdom/grace verse sets.
5. Scroll to complete curriculum for broader context.

## 5) Inquiry Best Practices

- Be specific: include topic terms like `repentance`, `mission`, or `identity`.
- Include outcome intent: "for teaching", "for new believers", etc.
- Compare both lenses intentionally before final interpretation.

## 6) Content Management (Admin/Developer)

All core content is in `lib/curriculum.ts`.

- Add a new category:
  - `id`
  - `title`
  - `essentialIdea`
  - `kingdom` verses
  - `grace` verses
- Add/update keyword triggers in `categoryKeywords`.

## 7) Validation Workflow

- Confirm all references are accurate KJV passages.
- Ensure each category has balanced kingdom/grace examples.
- Review wording for theological neutrality and clarity.

## 8) Limitations

- Current scoring is keyword-based, not full semantic AI matching.
- Linked external source content is not auto-ingested if access is restricted.

## 9) Future Enhancements

- Add semantic search and passage-level ranking.
- Add export modes (PDF/Markdown/CSV).
- Add instructor notes and lesson plans per category.
