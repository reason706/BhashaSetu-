/** The name every new profile is stored with. It is a placeholder, not the learner's name. */
const PLACEHOLDER = 'Anisha Sharma';

/** The learner's own name, or '' when they have not set one. */
export function ownName(userName?: string | null, accountName?: string | null): string {
  const saved = (userName || '').trim();
  if (saved && saved !== PLACEHOLDER) return saved;
  return (accountName || '').trim();
}
