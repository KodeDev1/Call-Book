import { useCallback, useEffect, useState } from 'react';
import { supabase } from './supabase';
import type { CallRecord, Contact, ContactDraft } from './types';

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setError(null);
    const { data, error: err } = await supabase
      .from('contacts')
      .select('*')
      .order('name', { ascending: true });
    if (err) {
      setError('Could not load your contacts. Please try again.');
      return;
    }
    setContacts(data ?? []);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      await refresh();
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [refresh]);

  const addContact = useCallback(
    async (draft: ContactDraft): Promise<string | null> => {
      const { data, error: err } = await supabase
        .from('contacts')
        .insert(draft)
        .select()
        .maybeSingle();
      if (err || !data) {
        setError('Could not save the contact. Please try again.');
        return null;
      }
      setContacts((prev) =>
        [...prev, data as Contact].sort((a, b) => a.name.localeCompare(b.name)),
      );
      return data.id;
    },
    [],
  );

  const updateContact = useCallback(async (id: string, draft: ContactDraft) => {
    const { data, error: err } = await supabase
      .from('contacts')
      .update(draft)
      .eq('id', id)
      .select()
      .maybeSingle();
    if (err || !data) {
      setError('Could not update the contact. Please try again.');
      return;
    }
    setContacts((prev) =>
      prev
        .map((c) => (c.id === id ? (data as Contact) : c))
        .sort((a, b) => a.name.localeCompare(b.name)),
    );
  }, []);

  const deleteContact = useCallback(async (id: string) => {
    const { error: err } = await supabase.from('contacts').delete().eq('id', id);
    if (err) {
      setError('Could not delete the contact. Please try again.');
      return;
    }
    setContacts((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const toggleFavorite = useCallback(async (contact: Contact) => {
    const next = !contact.is_favorite;
    setContacts((prev) =>
      prev.map((c) => (c.id === contact.id ? { ...c, is_favorite: next } : c)),
    );
    const { error: err } = await supabase
      .from('contacts')
      .update({ is_favorite: next })
      .eq('id', contact.id);
    if (err) {
      setContacts((prev) =>
        prev.map((c) =>
          c.id === contact.id ? { ...c, is_favorite: contact.is_favorite } : c,
        ),
      );
      setError('Could not update the favorite status. Please try again.');
    }
  }, []);

  return { contacts, loading, error, setError, refresh, addContact, updateContact, deleteContact, toggleFavorite };
}

export function useCallHistory() {
  const [calls, setCalls] = useState<CallRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const { data, error: err } = await supabase
      .from('call_history')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);
    if (err) return;
    setCalls(data ?? []);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      await refresh();
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [refresh]);

  const logCall = useCallback(
    async (record: {
      contact_id: string | null;
      name: string;
      phone: string;
      direction: CallRecord['direction'];
      duration_seconds: number;
    }) => {
      const { error: err } = await supabase.from('call_history').insert(record);
      if (err) return;
      await refresh();
    },
    [refresh],
  );

  const clearHistory = useCallback(async () => {
    const { error: err } = await supabase.from('call_history').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    if (err) return;
    setCalls([]);
  }, []);

  return { calls, loading, logCall, clearHistory, refresh };
}
