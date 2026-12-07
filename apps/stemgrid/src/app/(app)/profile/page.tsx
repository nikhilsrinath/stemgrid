import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/supabase/server';
import Shell from '@/learn/Shell';
import Avatar from '@/ui/Avatar';
import ui from '@/ui/ui.module.css';
import s from '@/learn/learn.module.css';
import ProfileForms from './ProfileForms';

export const metadata: Metadata = { title: 'Profile · StemGrid' };

/* Account settings, inside the learner app's frame (src/learn/Shell.tsx). The forms keep their own styles (ui.module.css). */
export default async function ProfilePage() {
  const { supabase, user, profile } = await getSession();
  if (!user) redirect('/login?next=/profile');
  if (!profile) redirect('/onboarding');
  const { data: { user: full } } = await supabase.auth.getUser();
  const usesPassword = (full?.identities ?? []).some(i => i.provider === 'email');
  const name = profile.display_name || profile.username || user.email?.split('@')[0] || '';

  return (
    <Shell name={name} avatarUrl={profile.avatar_url} active="/profile">
      <main className={s.plain}>
        <div className={s.plainIn}>
          <header className={s.profileHead}>
            <Avatar name={name} url={profile.avatar_url} size={84} />
            <div>
              <h1>{name}</h1>
              <p>{profile.username ? `@${profile.username} · ` : ''}{user.email}</p>
            </div>
          </header>
          <div className={`${ui.root} ${s.profileForms}`}>
            <ProfileForms profile={profile} usesPassword={usesPassword} />
          </div>
        </div>
      </main>
    </Shell>
  );
}
