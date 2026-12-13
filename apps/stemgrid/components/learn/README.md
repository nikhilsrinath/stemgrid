# Lesson components

These are the only MDX components a lesson in `content/learn/` may use. The quality gate
(`pnpm validate:learn`) reads the table below: a component that is not listed here fails the gate, and so does a
lesson that leaves out any component marked `required`. Every lesson also needs at least one component marked
`interactive`.

To add a component, build it, then add a row. Keep the name in backticks in the first column and the kind
(`required`, `interactive` or `optional`) in the second.

| Component | Kind | What it does |
| --- | --- | --- |
| `Hook` | required | Opening scene that sets up the question the lesson answers. |
| `QuickAnswer` | required | Shows `quickAnswer` from the front matter as the short answer near the top. |
| `AppPreview` | required | A picture of the same idea inside the StemGrid app, with a link to try it. |
| `Quiz` | required | Shows the 3 questions from `quiz` in the front matter. |
| `FAQ` | required | Shows `faq` from the front matter and writes its FAQPage JSON-LD. |
| `UnitPath` | required | Where the lesson sits in its unit, with the previous and next lesson. |
| `TryCircuit` | interactive | A small circuit the reader can change and watch respond. |
| `ColourCode` | interactive | Pick resistor bands and read the value, or the other way round. |
| `Figure` | optional | A picture with a caption. Needs `src` and a meaningful `alt`. |
| `Note` | optional | A short aside in a box. |
