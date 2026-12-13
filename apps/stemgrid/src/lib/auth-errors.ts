/* Supabase Auth's messages, in plain words. Shared by the auth Server Actions and the Google button
   (src/ui/GoogleSignIn.tsx), so it must stay importable from both server and client code. */
export function friendlyAuthError(msg: string) {
  const m = msg.toLowerCase();
  if (m.includes('invalid login')) return "That email and password don't match. Check them and try again.";
  if (m.includes('email not confirmed')) return 'Confirm your email first. Open the link we sent you when you signed up.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'There is already an account with that email. Try signing in.';
  if (m.includes('password') && (m.includes('least') || m.includes('short') || m.includes('weak'))) return 'Pick a longer password: at least 8 characters.';
  if (m.includes('rate limit') || m.includes('too many') || m.includes('security purposes')) return 'Too many tries in a short time. Wait a minute, then try again.';
  if (m.includes('same as the old') || m.includes('different from the old')) return 'Your new password has to be different from your old one.';
  // "provider is not enabled", and signInWithIdToken's 'Provider (issuer "https://accounts.google.com") is not enabled'
  if (m.includes('not enabled') || m.includes('unsupported provider')) return "That sign-in option isn't switched on yet. Use your email for now.";
  // signInWithIdToken: the Google client ID isn't in the Supabase Google provider's list of client IDs
  if (m.includes('audience')) return "Google sign-in isn't set up for this site yet. Use your email for now.";
  if (m.includes('nonce')) return 'That Google sign-in took too long. Try again.';
  if (m.includes('fetch') || m.includes('network')) return "We couldn't reach StemGrid. Check your connection and try again.";
  return 'Something went wrong. Try again in a moment.';
}
