import { useState } from 'react';
import {
  Edit,
  Mail,
  MessageSquare,
  MoreVertical,
  Phone,
  Search,
  Star,
  Trash2,
  Building2,
  Plus,
} from 'lucide-react';
import { AVATAR_COLOR_CLASSES, initialsOf, type Contact } from '../lib/types';

interface Props {
  contacts: Contact[];
  loading: boolean;
  error: string | null;
  onCall: (contact: Contact) => void;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
  onToggleFavorite: (contact: Contact) => void;
  onAdd: () => void;
}

export default function ContactList({
  contacts,
  loading,
  error,
  onCall,
  onEdit,
  onDelete,
  onToggleFavorite,
  onAdd,
}: Props) {
  const [query, setQuery] = useState('');
  const [menuFor, setMenuFor] = useState<string | null>(null);

  const filtered = contacts.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      (c.company ?? '').toLowerCase().includes(q)
    );
  });

  const favorites = filtered.filter((c) => c.is_favorite);
  const others = filtered.filter((c) => !c.is_favorite);

  const renderRow = (c: Contact) => {
    const color = AVATAR_COLOR_CLASSES[c.avatar_color] ?? AVATAR_COLOR_CLASSES.emerald;
    return (
      <div
        key={c.id}
        className="group relative flex items-center gap-3 border-b border-slate-100 px-4 py-3 transition last:border-0 hover:bg-slate-50"
      >
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${color.bg}`}
        >
          {initialsOf(c.name)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate font-medium text-slate-900">{c.name}</p>
            {c.is_favorite && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span className="truncate">{c.phone}</span>
            {c.company && (
              <span className="hidden items-center gap-1 sm:inline-flex">
                <Building2 className="h-3 w-3" />
                <span className="truncate">{c.company}</span>
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {c.email && (
            <a
              href={`mailto:${c.email}`}
              className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 sm:hidden"
              aria-label={`Email ${c.name}`}
            >
              <Mail className="h-5 w-5" />
            </a>
          )}
          <button
            onClick={() => onCall(c)}
            className="rounded-full bg-emerald-50 p-2 text-emerald-600 transition hover:bg-emerald-100"
            aria-label={`Call ${c.name}`}
          >
            <Phone className="h-5 w-5" />
          </button>
          <button
            onClick={() => setMenuFor(menuFor === c.id ? null : c.id)}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            aria-label={`More actions for ${c.name}`}
          >
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>

        {menuFor === c.id && (
          <>
            <button
              className="fixed inset-0 z-10 cursor-default"
              onClick={() => setMenuFor(null)}
              aria-label="Close menu"
            />
            <div className="absolute right-4 top-full z-20 mt-1 w-48 overflow-hidden rounded-2xl border border-slate-100 bg-white py-1 shadow-xl">
              <button
                onClick={() => {
                  onToggleFavorite(c);
                  setMenuFor(null);
                }}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
              >
                <Star className={`h-4 w-4 ${c.is_favorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                {c.is_favorite ? 'Remove from favorites' : 'Add to favorites'}
              </button>
              <button
                onClick={() => {
                  onEdit(c);
                  setMenuFor(null);
                }}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
              >
                <Edit className="h-4 w-4" /> Edit
              </button>
              <a
                href={`sms:${c.phone}`}
                onClick={() => setMenuFor(null)}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
              >
                <MessageSquare className="h-4 w-4" /> Send message
              </a>
              <button
                onClick={() => {
                  onDelete(c);
                  setMenuFor(null);
                }}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-rose-600 transition hover:bg-rose-50"
              >
                <Trash2 className="h-4 w-4" /> Delete
              </button>
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="border-b border-slate-100 p-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, number, or company"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
        <button
          onClick={onAdd}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 font-medium text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99]"
        >
          <Plus className="h-5 w-5" /> Add contact
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
          </div>
        ) : error ? (
          <div className="m-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>
        ) : contacts.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
              <Phone className="h-6 w-6 text-emerald-600" />
            </div>
            <p className="font-medium text-slate-900">No contacts yet</p>
            <p className="max-w-xs text-sm text-slate-500">
              Save someone's number once and call them with one tap, from any device.
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-slate-500">No matches for "{query}"</p>
        ) : (
          <>
            {favorites.length > 0 && (
              <>
                <p className="px-4 pb-1 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Favorites
                </p>
                {favorites.map(renderRow)}
              </>
            )}
            {others.length > 0 && (
              <>
                <p className="px-4 pb-1 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  All contacts
                </p>
                {others.map(renderRow)}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
