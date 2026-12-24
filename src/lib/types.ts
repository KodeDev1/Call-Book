export type CallDirection = 'outgoing' | 'incoming' | 'missed';

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  company: string | null;
  notes: string | null;
  is_favorite: boolean;
  avatar_color: string;
  created_at: string;
}

export interface CallRecord {
  id: string;
  contact_id: string | null;
  name: string;
  phone: string;
  direction: CallDirection;
  duration_seconds: number;
  created_at: string;
}

export type ContactDraft = Pick<
  Contact,
  'name' | 'phone' | 'email' | 'company' | 'notes' | 'is_favorite' | 'avatar_color'
>;

export const AVATAR_COLORS = [
  'emerald',
  'blue',
  'amber',
  'rose',
  'teal',
  'orange',
  'cyan',
  'lime',
] as const;

export const AVATAR_COLOR_CLASSES: Record<string, { bg: string; ring: string }> = {
  emerald: { bg: 'bg-emerald-600', ring: 'ring-emerald-500/40' },
  blue: { bg: 'bg-blue-600', ring: 'ring-blue-500/40' },
  amber: { bg: 'bg-amber-500', ring: 'ring-amber-500/40' },
  rose: { bg: 'bg-rose-600', ring: 'ring-rose-500/40' },
  teal: { bg: 'bg-teal-600', ring: 'ring-teal-500/40' },
  orange: { bg: 'bg-orange-600', ring: 'ring-orange-500/40' },
  cyan: { bg: 'bg-cyan-600', ring: 'ring-cyan-500/40' },
  lime: { bg: 'bg-lime-600', ring: 'ring-lime-500/40' },
};

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
