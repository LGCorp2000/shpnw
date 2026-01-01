import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Eye, Truck, Upload, Mail, Check, AlertCircle, Send } from 'lucide-react';
import { supabase, type Shipment } from '../../lib/supabase';

const statusColors: Record<string, string> = {
  order_received: 'bg-slate-100 text-slate-700',
  picked_up: 'bg-blue-100 text-blue-700',
  in_transit: 'bg-amber-100 text-amber-700',
  out_for_delivery: 'bg-teal-100 text-teal-700',
  delivered: 'bg-emerald-100 text-emerald-700',
  exception: 'bg-red-100 text-red-700',
};

export default function ShipmentsPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sendingEmails, setSendingEmails] = useState(false);
  const [emailResult, setEmailResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    fetchShipments();
  }, [statusFilter]);

  async function fetchShipments() {
    setLoading(true);
    let query = supabase
      .from('shipments')
      .select('*')
      .order('created_at', { ascending: false });

    if (statusFilter !== 'all') {
      query = query.eq('status', statusFilter);
    }

    const { data, error } = await query;
    if (!error && data) {
      setShipments(data);
    }
    setLoading(false);
  }

  const filteredShipments = shipments.filter((shipment) => {
    if (!search) return true;
    const searchLower = search.toLowerCase();
    return (
      shipment.tracking_number.toLowerCase().includes(searchLower) ||
      shipment.sender_name.toLowerCase().includes(searchLower) ||
      shipment.recipient_name.toLowerCase().includes(searchLower) ||
      shipment.recipient_city.toLowerCase().includes(searchLower)
    );
  });

  async function sendBulkEmails() {
    setSendingEmails(true);
    setEmailResult(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 120000);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-tracking-email`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ send_to_all: true }),
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Email API Error:', errorText);
        throw new Error(`API Error (${response.status}): ${errorText}`);
      }

      const result = await response.json();

      if (result.success) {
        setEmailResult({
          success: true,
          message: `Successfully sent ${result.sent} tracking email${result.sent !== 1 ? 's' : ''}${result.skipped ? ` (${result.skipped} skipped)` : ''}${result.demo_mode ? ' (demo mode)' : ''}`,
        });
        await fetchShipments();
      } else {
        throw new Error(result.error || 'Failed to send emails');
      }
    } catch (err) {
      clearTimeout(timeoutId);
      console.error('Send emails error:', err);
      const message = err instanceof Error
        ? (err.name === 'AbortError' ? 'Request timed out. Try sending fewer emails at once.' : err.message)
        : 'Failed to send emails';
      setEmailResult({
        success: false,
        message,
      });
    } finally {
      setSendingEmails(false);
      setTimeout(() => setEmailResult(null), 8000);
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Shipments</h1>
          <p className="text-slate-600">Manage all shipments and tracking</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={sendBulkEmails}
            disabled={sendingEmails}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50"
          >
            {sendingEmails ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Mail className="h-5 w-5" />
            )}
            Send All Emails
          </button>
          <Link
            to="/admin/shipments/import"
            className="inline-flex items-center gap-2 bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
          >
            <Upload className="h-5 w-5" />
            Import Orders
          </Link>
          <Link
            to="/admin/shipments/new"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
          >
            <Plus className="h-5 w-5" />
            New Shipment
          </Link>
        </div>
      </div>

      {emailResult && (
        <div className={`mb-6 px-4 py-3 rounded-lg flex items-center gap-2 ${emailResult.success ? 'bg-emerald-50 border border-emerald-200 text-emerald-700' : 'bg-red-50 border border-red-200 text-red-700'}`}>
          {emailResult.success ? <Check className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
          {emailResult.message}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 mb-6">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by tracking number, name, or city..."
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="order_received">Order Received</option>
            <option value="picked_up">Picked Up</option>
            <option value="in_transit">In Transit</option>
            <option value="out_for_delivery">Out for Delivery</option>
            <option value="delivered">Delivered</option>
            <option value="exception">Exception</option>
          </select>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredShipments.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Tracking
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Route
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Recipient
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Service
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredShipments.map((shipment) => (
                  <tr key={shipment.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <span className="font-mono font-medium text-slate-900">
                        {shipment.tracking_number}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-700">
                        To {shipment.recipient_city}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-700">{shipment.recipient_name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-700 capitalize">{shipment.service_type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[shipment.status]}`}>
                        {shipment.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {shipment.recipient_email ? (
                        shipment.email_sent_at ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600" title={`Sent ${new Date(shipment.email_sent_at).toLocaleString()}`}>
                            <Send className="h-4 w-4" />
                            <span className="text-xs">Sent</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-400" title="Email not sent">
                            <Mail className="h-4 w-4" />
                            <span className="text-xs">Pending</span>
                          </span>
                        )
                      ) : (
                        <span className="text-slate-300 text-xs">No email</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        to={`/admin/shipments/${shipment.id}`}
                        className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        <Eye className="h-4 w-4" />
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <Truck className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 mb-4">No shipments found</p>
            <Link
              to="/admin/shipments/new"
              className="text-emerald-600 font-medium hover:text-emerald-700"
            >
              Create your first shipment
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
