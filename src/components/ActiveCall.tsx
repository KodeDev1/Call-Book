import { useEffect, useState } from 'react';
import { Mic, MicOff, PhoneOff, Volume2 } from 'lucide-react';
import { AVATAR_COLOR_CLASSES, initialsOf, type Contact } from '../lib/types';

interface Props {
  contact: Contact | null;
  number: string;
  onEnd: (durationSeconds: number) => void;
}

export default function ActiveCall({ contact, number, onEnd }: Props) {
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  const displayName = contact?.name ?? number;
  const color = AVATAR_COLOR_CLASSES[contact?.avatar_color ?? 'emerald'] ?? AVATAR_COLOR_CLASSES.emerald;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-slate-900 px-6 py-14 text-white">
      <div className="flex flex-col items-center gap-5 pt-10">
        <div
          className="relative flex h-28 w-28 items-center justify-center rounded-full"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/30" />
          <div className={`flex h-28 w-28 items-center justify-center rounded-full text-3xl font-semibold ${color.bg}`}>
            {initialsOf(displayName)}
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-semibold">{displayName}</h2>
          <p className="mt-1 text-slate-400">{contact?.phone ?? number}</p>
          <p className="mt-3 tabular-nums text-emerald-400">
            {mm}:{ss}
          </p>
          <p className="mt-6 max-w-xs text-xs leading-relaxed text-slate-500">
            Your phone's dialer is handling the audio for this call. This screen tracks the call and saves it to your history.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 pb-6">
        <div className="flex items-center gap-6">
          <button
            onClick={() => setMuted((m) => !m)}
            className={`flex h-14 w-14 items-center justify-center rounded-full transition ${
              muted ? 'bg-white text-slate-900' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
            aria-label={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          </button>
          <button
            onClick={() => onEnd(seconds)}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-600 shadow-lg shadow-rose-600/40 transition hover:bg-rose-700 active:scale-95"
            aria-label="End call"
          >
            <PhoneOff className="h-7 w-7" />
          </button>
          <button
            onClick={() => setSpeaker((s) => !s)}
            className={`flex h-14 w-14 items-center justify-center rounded-full transition ${
              speaker ? 'bg-white text-slate-900' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
            aria-label={speaker ? 'Speaker on' : 'Speaker off'}
          >
            <Volume2 className="h-6 w-6" />
          </button>
        </div>
        <p className="text-xs text-slate-500">Tap the red button when the call is over</p>
      </div>
    </div>
  );
}
