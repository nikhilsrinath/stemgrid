-- StemGrid is for everyone, not only school students (owner, 13 Dec 2026): /onboarding asks what each person does.
-- The options are in src/lib/profile-details.ts; keep it and this check in step. Class (grade) is now asked of school
-- students only, and `school` holds wherever they are: school, college, company or business.
alter table public.profiles
  add column occupation text check (occupation in
    ('school', 'college', 'working', 'business', 'teacher', 'homemaker', 'jobseeker', 'retired', 'other'));

comment on column public.profiles.school is 'Where they study or work: school, college, company or business name (optional).';
comment on column public.profiles.occupation is 'What they do, from /onboarding.';
