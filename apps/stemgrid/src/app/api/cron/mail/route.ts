import { NextResponse, type NextRequest } from 'next/server';
import { sendDue } from '@/mail/send';

/* Max's email sender, called every hour by the database (pg_cron's mail-tick job, through pg_net, with
   `Authorization: Bearer <CRON_SECRET>`; migration 20261224100000_mail.sql). The job queues what's due first,
   so this only sends. Safe to call twice: a row is sent once. */
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

async function run(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) return NextResponse.json({ error: 'unauthorised' }, { status: 401 });
  return NextResponse.json(await sendDue());
}
export const POST = run;
export const GET = run;
