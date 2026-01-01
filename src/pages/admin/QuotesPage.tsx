import { useEffect, useState } from 'react';
import { FileText, Eye, X, CheckCircle, Clock } from 'lucide-react';
import { supabase, type QuoteRequest } from '../../lib/supabase';

const statusColors: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  reviewed: 'bg-blue-100 text-blue-700',
  quoted: 'bg-emerald-100 text-emerald-700',
  completed: 'bg-slate-100 text-slate-700',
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

export default function QuotesPage() {
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);

  useEffect(() => {
    fetchQuotes();
  }, []);

  async function fetchQuotes() {
    const { data, error } = await supabase
      .from('quote_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setQuotes(data);
    }
    setLoading(false);
  }

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase
      .from('quote_requests')
      .update({ status })
      .eq('id', id);

    if (!error) {
      setQuotes(quotes.map((q) => (q.id === id ? { ...q, status } : q)));
      if (selectedQuote?.id === id) {
        setSelectedQuote({ ...selectedQuote, status });
      }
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
        <h1 className="text-2xl font-bold text-slate-900">Quote Requests</h1>
        <p className="text-slate-600">Manage incoming quote requests from customers</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100">
        {quotes.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Route
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Service
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quotes.map((quote) => (
                  <tr key={quote.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">{quote.name}</p>
                      <p className="text-sm text-slate-500">{quote.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-slate-700">
                        {quote.origin_city}, {quote.origin_country}
                      </p>
                      <p className="text-sm text-slate-500">
                        → {quote.destination_city}, {quote.destination_country}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-700 capitalize">{quote.service_type}</span>
                      <p className="text-sm text-slate-500">{quote.package_weight} kg</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {formatDate(quote.created_at!)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[quote.status || 'pending']}`}>
                        {quote.status || 'pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedQuote(quote)}
                        className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        <Eye className="h-4 w-4" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600">No quote requests yet</p>
          </div>
        )}
      </div>

      {selectedQuote && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Quote Request Details</h2>
              <button
                onClick={() => setSelectedQuote(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-slate-500 mb-2">Customer Information</h3>
                  <p className="font-semibold text-slate-900">{selectedQuote.name}</p>
                  <p className="text-slate-600">{selectedQuote.email}</p>
                  <p className="text-slate-600">{selectedQuote.phone}</p>
                  {selectedQuote.company && (
                    <p className="text-slate-600">{selectedQuote.company}</p>
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-500 mb-2">Status</h3>
                  <select
                    value={selectedQuote.status || 'pending'}
                    onChange={(e) => updateStatus(selectedQuote.id!, e.target.value)}
                    className={`px-4 py-2 rounded-lg font-medium ${statusColors[selectedQuote.status || 'pending']} border-0 focus:ring-2 focus:ring-emerald-500`}
                  >
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="quoted">Quoted</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-slate-500 mb-2">Origin</h3>
                  <p className="text-slate-900">{selectedQuote.origin_city}</p>
                  <p className="text-slate-600">{selectedQuote.origin_country}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-500 mb-2">Destination</h3>
                  <p className="text-slate-900">{selectedQuote.destination_city}</p>
                  <p className="text-slate-600">{selectedQuote.destination_country}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-slate-500 mb-1">Service Type</h3>
                  <p className="text-slate-900 capitalize">{selectedQuote.service_type}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-500 mb-1">Weight</h3>
                  <p className="text-slate-900">{selectedQuote.package_weight} kg</p>
                </div>
                {selectedQuote.package_dimensions && (
                  <div>
                    <h3 className="text-sm font-medium text-slate-500 mb-1">Dimensions</h3>
                    <p className="text-slate-900">{selectedQuote.package_dimensions}</p>
                  </div>
                )}
              </div>

              {selectedQuote.message && (
                <div>
                  <h3 className="text-sm font-medium text-slate-500 mb-2">Additional Notes</h3>
                  <p className="text-slate-700 bg-slate-50 p-4 rounded-lg">{selectedQuote.message}</p>
                </div>
              )}

              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Clock className="h-4 w-4" />
                Received {formatDate(selectedQuote.created_at!)}
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setSelectedQuote(null)}
                className="px-4 py-2 text-slate-600 hover:text-slate-900"
              >
                Close
              </button>
              <a
                href={`mailto:${selectedQuote.email}?subject=Your Quote Request - Express Global SL`}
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
