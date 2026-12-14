import { buildLlmsTxt } from '@/lib/llms';

/* /llms.txt: StemGrid for AI assistants, with every live lesson. Regenerated at most once a minute, so a lesson that
   goes live at midnight (IST) is listed within a minute. */
export const revalidate = 60;

export function GET() {
  return new Response(buildLlmsTxt(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
