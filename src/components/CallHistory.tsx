import { ArrowDownLeft, ArrowUpRight, Phone, PhoneMissed, Trash2 } from 'lucide-react';
import { AVATAR_COLOR_CLASSES, initialsOf, type CallRecord } from '../lib/types';
import { directionLabel, formatCallTime, formatDuration } from '../lib/phone';

interface Props {
  calls: CallRecord[];
  loading: boolean;
  onCall: (number: string) => void;
  onClear: () => void;
}

export default function CallHistory({ calls, loading, onCall, onClear }: Props) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <p className="text-sm font-medium text-slate-500">
          {calls.length === 0 ? '' : `${calls.length} call${calls.length === 1 ? '' : 's'}`}
        </p>
        {calls.length > 0 && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-rose-600 transition hover:bg-rose-50"
          >
            <Trash2 className="h-4 w-4" /> Clear log
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
          </div>
        ) : calls.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
              <Phone className="h-6 w-6 text-emerald-600" />
            </div>
            <p className="font-medium text-slate-900">No calls yet</p>
            <p className="max-w-xs text-sm text-slate-500">
              Every call you place or log will show up here with its time and duration.
            </p>
          </div>
        ) : (
          calls.map((c) => {
            const missed = c.direction === 'missed';
            const color = AVATAR_COLOR_CLASSES.emerald;
            return (
              <button
                key={c.id}
                onClick={() => onCall(c.phone)}
                className="flex w-full items-center gap-3 border-b border-slate-100 px-4 py-3 text-left transition last:border-0 hover:bg-slate-50"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    missed ? 'bg-rose-50 text-rose-500' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {missed ? (
                    <PhoneMissed className="h-4.5 w-4.5" />
                  ) : c.direction === 'incoming' ? (
                    <ArrowDownLeft className="h-5 w-5" />
                  ) : (
                    <ArrowUpRight className="h-5 w-5" />
                  )}
                </div>
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${color.bg}`}
                >
                  {initialsOf(c.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className={`truncate font-medium ${missed ? 'text-rose-600' : 'text-slate-900'}`}>
                    {c.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    {directionLabel(c.direction)} · {formatCallTime(c.created_at)}
                    {c.duration_seconds > 0 && ` · ${formatDuration(c.duration_seconds)}`}
                  </p>
                </div>
                <Phone className="h-5 w-5 shrink-0 text-emerald-600" />
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
