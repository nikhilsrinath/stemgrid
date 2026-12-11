import { readFileSync } from 'node:fs';
import path from 'node:path';
import Markdown from 'react-markdown';
import Footer from './Footer';
import TopBar from './TopBar';
import s from './legal.module.css';

/* A legal page (/privacy, /terms): one Markdown file from content/legal/ between the landing's top bar and footer.
   Edit the .md file, not the page. Pages using this are prerendered at build, so their HTML carries the whole text with no
   JavaScript; in development the file is re-read on every request. The proxy keeps these paths on stemgrid.in (HOME_PAGES). */
export default function LegalDoc({ file }: { file: string }) {
  const text = readFileSync(path.join(process.cwd(), 'content/legal', file), 'utf8');
  return (
    <div className={s.page}>
      <TopBar />
      <main className={s.main}>
        <article className={s.doc}><Markdown>{text}</Markdown></article>
      </main>
      <Footer />
    </div>
  );
}
