/* The school details /onboarding asks for (age, class, school, city): their options and limits, shared by the page
   and the server action (src/app/(app)/actions.ts). Keep them in step with the profiles table's checks in
   supabase/migrations/20261221100000_profile_school_details.sql. */

/** The age tiles. The ends stand for a range: 7 is "Under 8", 18 is "18+". */
export const AGES: { value: number; label: string }[] = [
  { value: 7, label: 'Under 8' },
  ...Array.from({ length: 10 }, (_, i) => ({ value: i + 8, label: String(i + 8) })),
  { value: 18, label: '18+' },
];
export const AGE_MIN = 4, AGE_MAX = 99;

/** The class dropdown. */
export const GRADES: { value: string; label: string }[] = [
  ...Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: `Class ${i + 1}` })),
  { value: 'college', label: 'College' },
  { value: 'none', label: 'I’m not in school' },
];

export const SCHOOL_MAX = 100, CITY_MAX = 60;
