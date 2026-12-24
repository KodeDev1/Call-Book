import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AVATAR_COLORS, AVATAR_COLOR_CLASSES, type Contact, type ContactDraft } from '../lib/types';

interface Props {
  open: boolean;
  editing: Contact | null;
  onClose: () => void;
  onSave: (draft: ContactDraft) => Promise<void> | void;
}

const emptyDraft: ContactDraft = {
  name: '',
  phone: '',
  email: '',
  company: '',
  notes: '',
  is_favorite: false,
  avatar_color: 'emerald',
};

export default function ContactForm({ open, editing, onClose, onSave }: Props) {
  const [draft, setDraft] = useState<ContactDraft>(emptyDraft);
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setDraft(editing ? { ...editing } : emptyDraft);
      setValidationError(null);
    }
  }, [open, editing]);

  if (!open) return null;

  const set = (patch: Partial<ContactDraft>) => setDraft((d) => ({ ...d, ...patch }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim() || !draft.phone.trim()) {
      setValidationError('Name and phone number are required.');
      return;
    }
    setSaving(true);
    setValidationError(null);
    await onSave({
      ...draft,
      name: draft.name.trim(),
      phone: draft.phone.trim(),
    });
    setSaving(false);
    onClose();
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            {editing ? 'Edit contact' : 'New contact'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Name</label>
            <input
              className={inputClass}
              value={draft.name}
              onChange={(e) => set({ name: e.target.value })}
              placeholder="Jane Cooper"
              autoFocus
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Phone number</label>
            <input
              className={inputClass}
              value={draft.phone}
              onChange={(e) => set({ phone: e.target.value })}
              placeholder="+1 555 123 4567"
              inputMode="tel"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
              <input
                className={inputClass}
                value={draft.email ?? ''}
                onChange={(e) => set({ email: e.target.value })}
                placeholder="jane@example.com"
                inputMode="email"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Company</label>
              <input
                className={inputClass}
                value={draft.company ?? ''}
                onChange={(e) => set({ company: e.target.value })}
                placeholder="Acme Inc."
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Notes</label>
            <textarea
              className={`${inputClass} min-h-[72px] resize-none`}
              value={draft.notes ?? ''}
              onChange={(e) => set({ notes: e.target.value })}
              placeholder="Anything worth remembering..."
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Color</label>
            <div className="flex flex-wrap gap-2">
              {AVATAR_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => set({ avatar_color: color })}
                  className={`h-8 w-8 rounded-full transition ${AVATAR_COLOR_CLASSES[color].bg} ${
                    draft.avatar_color === color
                      ? 'ring-2 ring-offset-2 ring-slate-900 scale-110'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`Choose ${color} color`}
                />
              ))}
            </div>
          </div>

          {validationError && (
            <p className="rounded-xl bg-rose-50 px-4 py-2.5 text-sm text-rose-700">{validationError}</p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-xl bg-emerald-600 px-4 py-2.5 font-medium text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
            >
              {saving ? 'Saving...' : editing ? 'Save changes' : 'Save contact'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
