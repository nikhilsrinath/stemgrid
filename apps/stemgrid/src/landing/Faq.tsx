/* Questions people ask before they start. The section is one screen: opening one answer closes the others (name=). Plain <details>, so it works without JavaScript; the same words go out
   as FAQPage structured data for search and AI answers (keep the two in step: they come from one list). */

import s from './faq.module.css';

const FAQ: [string, string][] = [
  ['Who is StemGrid for?', 'Anyone who wants to learn electronics. You don’t need to know anything to begin: Max starts from what a battery does and builds up one small step at a time.'],
  ['Do I need a kit or any parts?', 'No. Everything happens on your screen, and every part behaves like the real thing, so what you learn works when you build with real parts later.'],
  ['How long is a lesson?', 'A few minutes. Each lesson shows you an idea, lets you try it, then asks a few quick questions. A little every day keeps your streak going.'],
  ['What will I learn?', 'Electronics, one universe at a time: batteries, wires, LEDs and resistors are ready now. Next come switches, breadboards, sensors, motors and more, all the way to coding an Arduino.'],
  ['Is it free?', 'You can start for free and play new lessons every day.'],
  ['Does it work on my phone?', 'Yes. StemGrid runs in the browser on phones, tablets and computers. The iPhone and Android apps are coming soon.'],
  ['How do parents follow along?', 'Parents get a report every week with the lessons finished, the streak, the time spent and what was learned.'],
];

export default function Faq() {
  const data = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return (
    <section className={s.faq} data-snap aria-labelledby="faq-h">
      <div className={s.inner}>
        <div className={s.head}>
          <p className={s.eyebrow}>Questions</p>
          <h2 id="faq-h">Good questions</h2>
        </div>
        <div className={s.list}>
          {FAQ.map(([q, a]) => (
            <details key={q} className={s.item} name="faq">
              <summary>{q}<i aria-hidden="true" /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    </section>
  );
}
