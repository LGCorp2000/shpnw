import { useEffect, useState } from 'react';
import { MessageSquare, Eye, X, Clock } from 'lucide-react';
import { supabase, type ContactSubmission } from '../../lib/supabase';

const statusColors: Record<string, string> = {
  new: 'bg-amber-100 text-amber-700',
  read: 'bg-blue-100 text-blue-700',
  replied: 'bg-emerald-100 text-emerald-700',
};

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ContactsPage() {
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<ContactSubmission | null>(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  async function fetchContacts() {
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setContacts(data);
    }
    setLoading(false);
  }

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase
      .from('contact_submissions')
      .update({ status })
      .eq('id', id);

    if (!error) {
      setContacts(contacts.map((c) => (c.id === id ? { ...c, status } : c)));
      if (selectedContact?.id === id) {
        setSelectedContact({ ...selectedContact, status });
      }
    }
  }

  async function viewContact(contact: ContactSubmission) {
    setSelectedContact(contact);
    if (contact.status === 'new') {
      await updateStatus(contact.id!, 'read');
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Contact Messages</h1>
        <p className="text-slate-600">View and respond to customer inquiries</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100">
        {contacts.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                onClick={() => viewContact(contact)}
                className={`p-6 cursor-pointer hover:bg-slate-50 transition-colors ${
                  contact.status === 'new' ? 'bg-amber-50/50' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <p className="font-semibold text-slate-900">{contact.name}</p>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[contact.status || 'new']}`}>
                        {contact.status || 'new'}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mb-1">{contact.email}</p>
                    <p className="font-medium text-slate-800 mb-1">{contact.subject}</p>
                    <p className="text-slate-600 text-sm line-clamp-2">{contact.message}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm text-slate-500">{formatDate(contact.created_at!)}</p>
                    <button className="mt-2 inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-medium text-sm">
                      <Eye className="h-4 w-4" />
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <MessageSquare className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600">No messages yet</p>
          </div>
        )}
      </div>

      {selectedContact && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Message Details</h2>
              <button
                onClick={() => setSelectedContact(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-slate-900 text-lg">{selectedContact.name}</p>
                  <p className="text-slate-600">{selectedContact.email}</p>
                  {selectedContact.phone && (
                    <p className="text-slate-600">{selectedContact.phone}</p>
                  )}
                </div>
                <select
                  value={selectedContact.status || 'new'}
                  onChange={(e) => updateStatus(selectedContact.id!, e.target.value)}
                  className={`px-4 py-2 rounded-lg font-medium ${statusColors[selectedContact.status || 'new']} border-0 focus:ring-2 focus:ring-emerald-500`}
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
              </div>

              <div>
                <h3 className="text-sm font-medium text-slate-500 mb-2">Subject</h3>
                <p className="text-slate-900 font-medium">{selectedContact.subject}</p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-slate-500 mb-2">Message</h3>
                <p className="text-slate-700 bg-slate-50 p-4 rounded-lg whitespace-pre-wrap">
                  {selectedContact.message}
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Clock className="h-4 w-4" />
                Received {formatDate(selectedContact.created_at!)}
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setSelectedContact(null)}
                className="px-4 py-2 text-slate-600 hover:text-slate-900"
              >
                Close
              </button>
              <a
                href={`mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject}`}
                onClick={() => updateStatus(selectedContact.id!, 'replied')}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium"
              >
                Reply via Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
