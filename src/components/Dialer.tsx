import { useState } from 'react';
import { Delete, Phone, Star } from 'lucide-react';
import type { Contact } from '../lib/types';

interface Props {
  contacts: Contact[];
  onCall: (number: string) => void;
}

export default function Dialer({ contacts, onCall }: Props) {
  const [digits, setDigits] = useState('');

  const match = contacts.find((c) =>
    digits.length >= 4 && c.phone.replace(/\D/g, '').endsWith(digits.replace(/\D/g, '')),
  );

  const keys: [string, string][] = [
    ['1', ''],
    ['2', 'ABC'],
    ['3', 'DEF'],
    ['4', 'GHI'],
    ['5', 'JKL'],
    ['6', 'MNO'],
    ['7', 'PQRS'],
    ['8', 'TUV'],
    ['9', 'WXYZ'],
    ['*', ''],
    ['0', '+'],
    ['#', ''],
  ];

  const press = (key: string) => {
    setDigits((d) => d + key);
    if ('sessionId' in navigator) {
      navigator.vibrate?.(10);
    }
  };

  return (
    <div className="flex flex-1 flex-col justify-between overflow-y-auto p-4">
      <div className="flex flex-col items-center pt-6">
        <div className="min-h-[56px] text-center">
          <p className="text-3xl font-light tracking-wide text-slate-900">{digits || <span className="text-slate-300">Enter a number</span>}</p>
          {match && (
            <p className="mt-1 flex items-center justify-center gap-1 text-sm font-medium text-emerald-600">
              <Star className="h-3.5 w-3.5 fill-emerald-600" /> {match.name}
            </p>
          )}
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-xs grid-cols-3 gap-3">
        {keys.map(([key, sub]) => (
          <button
            key={key}
            onClick={() => press(key)}
            className="flex h-16 w-full flex-col items-center justify-center rounded-full bg-slate-100 text-slate-900 transition hover:bg-slate-200 active:scale-95"
          >
            <span className="text-2xl font-medium leading-none">{key}</span>
            {sub && <span className="mt-0.5 text-[10px] font-semibold tracking-widest text-slate-400">{sub}</span>}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-5 flex w-full max-w-xs items-center justify-center gap-8 pb-4">
        <div className="w-16" />
        <button
          onClick={() => digits && onCall(digits)}
          disabled={!digits}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-700 active:scale-95 disabled:opacity-30 disabled:shadow-none"
          aria-label="Call this number"
        >
          <Phone className="h-7 w-7" />
        </button>
        <button
          onClick={() => setDigits((d) => d.slice(0, -1))}
          className="flex h-16 w-16 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 active:scale-95"
          aria-label="Delete last digit"
        >
          <Delete className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
