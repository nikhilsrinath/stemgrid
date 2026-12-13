/* The details /onboarding asks for (age, what they do, class, where, city): their options and limits, shared by the page
   and the server action (src/app/(app)/actions.ts). Keep them in step with the profiles table's checks in
   supabase/migrations/20261221100000_profile_school_details.sql and 20261222100000_profile_occupation.sql. */

/** The age tiles. The ends stand for a range: 7 is "Under 8", 18 is "18+". */
export const AGES: { value: number; label: string }[] = [
  { value: 7, label: 'Under 8' },
  ...Array.from({ length: 10 }, (_, i) => ({ value: i + 8, label: String(i + 8) })),
  { value: 18, label: '18+' },
];
export const AGE_MIN = 4, AGE_MAX = 99;

/** "What do you do?" One of these, for everyone: StemGrid is not only for school students.
    org: the follow-up asking where (the answer is kept in profiles.school); none means it isn't asked.
    adult: offered only from 18. */
export const OCCUPATIONS = [
  { value: 'school', icon: 'backpack', label: 'School student', org: { tab: 'Your school', ask: 'What’s your school name?', label: 'School name', hint: 'e.g. Sunrise Public School' } },
  { value: 'college', icon: 'cap', label: 'College student', org: { tab: 'Your college', ask: 'Which college are you at?', label: 'College name', hint: 'e.g. Anna University' } },
  { value: 'working', icon: 'briefcase', label: 'Working', adult: true, org: { tab: 'Your work', ask: 'Where do you work?', label: 'Company or organisation', hint: 'e.g. Acme Technologies' } },
  { value: 'business', icon: 'shop', label: 'Business owner', adult: true, org: { tab: 'Your business', ask: 'What’s your business called?', label: 'Business name', hint: 'e.g. Raman Traders' } },
  { value: 'teacher', icon: 'board', label: 'Teacher', adult: true, org: { tab: 'Where you teach', ask: 'Where do you teach?', label: 'School or institute', hint: 'e.g. Sunrise Public School' } },
  { value: 'homemaker', icon: 'house', label: 'Homemaker', adult: true },
  { value: 'jobseeker', icon: 'search', label: 'Looking for work', adult: true },
  { value: 'retired', icon: 'tree', label: 'Retired', adult: true },
  { value: 'other', icon: 'sparkles', label: 'Something else' },
] as const;
export type Occupation = (typeof OCCUPATIONS)[number]['value'];

export const occupation = (value: string) => OCCUPATIONS.find(o => o.value === value);
/** The ones offered at this age. */
export const occupationsFor = (age: number) => OCCUPATIONS.filter(o => age >= 18 || !('adult' in o));
/** profiles.role for each answer (changeable on /profile). */
export const roleFor = (o: Occupation) => (o === 'school' || o === 'college' ? 'student' : o === 'teacher' ? 'teacher' : 'maker');

/** The class dropdown, for school students. */
export const GRADES: { value: string; label: string }[] =
  Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: `Class ${i + 1}` }));

export const SCHOOL_MAX = 100, CITY_MAX = 60;
