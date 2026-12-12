import 'server-only';
import { asset, BLUE, button, gap, hero, note, p, shell } from './ui';

/* 01 Confirm your email and 02 Reset password, as Supabase Auth templates: Supabase sends these itself (through
   Resend's SMTP, supabase/config.toml), filling in {{ .ConfirmationURL }} and {{ .Email }}. `pnpm mail:auth` (or
   /dev/mail?k=auth_confirm / auth_recovery) writes them to supabase/templates/; then `supabase config push`. */

export const AUTH_SUBJECTS = { confirmation: 'is this you? 👀', recovery: 'forgot your password? same tbh' };

export function confirmTemplate() {
  const body = hero({ bg: '#fff4e0', color: '#1f1a17' }, 'one quick thing', 'is this you? 👀',
    'Someone (hopefully you) just made a StemGrid account with <b>{{ .Email }}</b>.', { src: asset('max-surprised.png') })
    + gap(10) + p('Tap below and your bench is ready. Your progress saves from now on, on every device.', 'text-align:center')
    + button('yep, that’s me', '{{ .ConfirmationURL }}')
    + note('Wasn’t you? Ignore this email and nothing happens.');
  return shell({ preview: 'one tap and your bench is ready', body, account: true });
}

export function recoveryTemplate() {
  const body = hero({ bg: '#efeafd', color: '#1f1a17' }, 'password reset', 'forgot it? same tbh.',
    'Happens to the best of us. Even robots. Here’s a fresh start.', { src: asset('max-thinking.png') })
    + gap(10) + button('pick a new password', '{{ .ConfirmationURL }}', BLUE)
    + note('Didn’t ask for this? Ignore it, your account is safe.');
  return shell({ preview: 'here’s a fresh one, zero judgement', body, account: true });
}
