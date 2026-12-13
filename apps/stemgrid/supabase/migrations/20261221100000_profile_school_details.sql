-- What /onboarding asks a new learner besides their name (owner's request, 10 Dec 2026): how old they are, which
-- class they are in and, if they like, their school and city. Private like the rest of the profile (RLS: own row
-- only). The options are in src/lib/profile-details.ts; keep it and these checks in step.
alter table public.profiles
  add column age    smallint check (age between 4 and 99),
  add column grade  text check (grade in ('1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', 'college', 'none')),
  add column school text not null default '' check (char_length(school) <= 100),
  add column city   text not null default '' check (char_length(city) <= 60);

comment on column public.profiles.age is
  'Age when they answered. The onboarding offers 7 (shown as "Under 8"), 8 to 17, and 18 (shown as "18+").';
comment on column public.profiles.grade is
  'Class in school: 1 to 12, college, or none (not in school).';
