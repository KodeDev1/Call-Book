import type { CallDirection } from './types';

/**
 * A browser page cannot place a call over the cellular network by itself.
 * Opening `tel:` hands the number to the phone's real dialer, so the call
 * goes out through the normal calling service and the other person needs
 * nothing installed.
 */
export function placeCall(phone: string) {
  const digits = phone.replace(/[^\d+*#]/g, '');
  window.location.href = `tel:${digits}`;
}

export function formatPhone(phone: string): string {
  return phone;
}

export function formatDuration(seconds: number): string {
  if (seconds <= 0) return '0s';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s}s`;
  return `${m}m ${s}s`;
}

export function formatCallTime(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (sameDay) {
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  if (d.toDateString() === yesterday.toDateString()) {
    return `Yesterday, ${d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
  }
  return d.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function directionLabel(direction: CallDirection): string {
  switch (direction) {
    case 'incoming':
      return 'Incoming';
    case 'missed':
      return 'Missed';
    default:
      return 'Outgoing';
  }
}
