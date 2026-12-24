import { useState } from 'react';
import { Clock, Phone, User } from 'lucide-react';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import Dialer from './components/Dialer';
import CallHistory from './components/CallHistory';
import ActiveCall from './components/ActiveCall';
import { useCallHistory, useContacts } from './lib/data';
import { placeCall } from './lib/phone';
import type { Contact, ContactDraft } from './lib/types';

type Tab = 'contacts' | 'dialer' | 'history';

interface ActiveCallState {
  contact: Contact | null;
  number: string;
}

export default function App() {
  const [tab, setTab] = useState<Tab>('contacts');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Contact | null>(null);
  const [activeCall, setActiveCall] = useState<ActiveCallState | null>(null);

  const {
    contacts,
    loading: contactsLoading,
    error,
    addContact,
    updateContact,
    deleteContact,
    toggleFavorite,
  } = useContacts();
  const { calls, loading: callsLoading, logCall, clearHistory } = useCallHistory();

  const startCall = (contact: Contact | null, number: string) => {
    placeCall(number);
    setActiveCall({ contact, number });
  };

  const callFromContact = (contact: Contact) => startCall(contact, contact.phone);
  const callFromNumber = (number: string) => {
    const match = contacts.find(
      (c) => c.phone.replace(/\D/g, '').endsWith(number.replace(/\D/g, '')),
    );
    startCall(match ?? null, number);
  };

  const endCall = async (durationSeconds: number) => {
    if (!activeCall) return;
    await logCall({
      contact_id: activeCall.contact?.id ?? null,
      name: activeCall.contact?.name ?? activeCall.number,
      phone: activeCall.number,
      direction: 'outgoing',
      duration_seconds: durationSeconds,
    });
    setActiveCall(null);
  };

  const handleSave = async (draft: ContactDraft) => {
    if (editing) {
      await updateContact(editing.id, draft);
    } else {
      await addContact(draft);
    }
    setEditing(null);
  };

  const handleDelete = (contact: Contact) => {
    if (window.confirm(`Delete ${contact.name}? This cannot be undone.`)) {
      void deleteContact(contact.id);
    }
  };

  const tabs: { id: Tab; label: string; icon: typeof Phone; badge?: number }[] = [
    { id: 'contacts', label: 'Contacts', icon: User },
    { id: 'dialer', label: 'Keypad', icon: Phone },
    { id: 'history', label: 'Recent', icon: Clock, badge: calls.length },
  ];

  return (
    <div className="mx-auto flex h-screen max-w-md flex-col bg-slate-50 sm:my-0 sm:h-screen">
      <header className="border-b border-slate-100 bg-white px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600">
            <Phone className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold leading-tight text-slate-900">CallBook</h1>
            <p className="text-xs text-slate-500">Your contacts, safe and ready to call</p>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col overflow-hidden">
        {tab === 'contacts' && (
          <ContactList
            contacts={contacts}
            loading={contactsLoading}
            error={error}
            onCall={callFromContact}
            onEdit={(c) => {
              setEditing(c);
              setFormOpen(true);
            }}
            onDelete={handleDelete}
            onToggleFavorite={toggleFavorite}
            onAdd={() => {
              setEditing(null);
              setFormOpen(true);
            }}
          />
        )}

        {tab === 'dialer' && <Dialer contacts={contacts} onCall={callFromNumber} />}

        {tab === 'history' && (
          <CallHistory
            calls={calls}
            loading={callsLoading}
            onCall={callFromNumber}
            onClear={() => {
              if (window.confirm('Clear the entire call log?')) void clearHistory();
            }}
          />
        )}
      </main>

      <nav className="flex border-t border-slate-100 bg-white">
        {tabs.map(({ id, label, icon: Icon, badge }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`relative flex flex-1 flex-col items-center gap-0.5 py-3 text-xs font-medium transition ${
              tab === id ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Icon className="h-5 w-5" />
            {label}
            {badge ? (
              <span className="absolute right-1/2 top-2 translate-x-4 rounded-full bg-emerald-600 px-1.5 text-[10px] font-semibold text-white">
                {badge > 99 ? '99+' : badge}
              </span>
            ) : null}
          </button>
        ))}
      </nav>

      <ContactForm
        open={formOpen}
        editing={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />

      {activeCall && (
        <ActiveCall
          contact={activeCall.contact}
          number={activeCall.number}
          onEnd={endCall}
        />
      )}
    </div>
  );
}
