import { buildLlmsFullTxt } from '@/lib/llms';

/* /llms-full.txt: every live lesson in full, as plain Markdown. Regenerated at most once a minute (see llms.txt). */
export const revalidate = 60;

export function GET() {
  return new Response(buildLlmsFullTxt(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
