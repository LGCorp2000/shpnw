import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Clock,
  Plus,
  CheckCircle,
  Truck,
  Copy,
  ExternalLink,
  Mail,
  Send,
  AlertCircle,
} from 'lucide-react';
import { supabase, type Shipment, type TrackingEvent, type EmailLog } from '../../lib/supabase';

const statusOptions = [
  { value: 'order_received', label: 'Order Received' },
  { value: 'picked_up', label: 'Picked Up' },
  { value: 'in_transit', label: 'In Transit' },
  { value: 'out_for_delivery', label: 'Out for Delivery' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'exception', label: 'Exception' },
];

const statusColors: Record<string, string> = {
  order_received: 'bg-slate-100 text-slate-700',
  picked_up: 'bg-blue-100 text-blue-700',
  in_transit: 'bg-amber-100 text-amber-700',
  out_for_delivery: 'bg-teal-100 text-teal-700',
  delivered: 'bg-emerald-100 text-emerald-700',
  exception: 'bg-red-100 text-red-700',
};

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ShipmentDetail() {
  const { id } = useParams<{ id: string }>();
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [events, setEvents] = useState<TrackingEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({
    status: 'in_transit',
    location: '',
    description: '',
  });
  const [copied, setCopied] = useState(false);
  const [emailLogs, setEmailLogs] = useState<EmailLog[]>([]);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailResult, setEmailResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (id) fetchShipment();
  }, [id]);

  async function fetchShipment() {
    const { data: shipmentData } = await supabase
      .from('shipments')
      .select('*')
      .eq('id', id)
      .single();

    const { data: eventsData } = await supabase
      .from('tracking_events')
      .select('*')
      .eq('shipment_id', id)
      .order('event_time', { ascending: false });

    if (shipmentData) {
      setShipment(shipmentData);
      const { data: logsData } = await supabase
        .from('email_logs')
        .select('*')
        .eq('to_email', shipmentData.recipient_email || '')
        .order('created_at', { ascending: false })
        .limit(10);
      if (logsData) setEmailLogs(logsData);
    }
    if (eventsData) setEvents(eventsData);
    setLoading(false);
  }

  async function sendTrackingEmail() {
    if (!shipment || !shipment.recipient_email) return;
    setSendingEmail(true);
    setEmailResult(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-tracking-email`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ shipment_ids: [shipment.id] }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${errorText}`);
      }

      const result = await response.json();
      setEmailResult({
        success: result.success,
        message: result.demo_mode
          ? 'Email processed (demo mode - configure RESEND_API_KEY to send real emails)'
          : `Tracking email sent to ${shipment.recipient_email}`,
      });

      const { data: logsData } = await supabase
        .from('email_logs')
        .select('*')
        .eq('to_email', shipment.recipient_email)
        .order('created_at', { ascending: false })
        .limit(10);
      if (logsData) setEmailLogs(logsData);
    } catch (err) {
      setEmailResult({
        success: false,
        message: err instanceof Error ? err.message : 'Failed to send email',
      });
    } finally {
      setSendingEmail(false);
      setTimeout(() => setEmailResult(null), 5000);
    }
  }

  async function updateStatus(newStatus: string) {
    if (!shipment) return;
    setUpdating(true);

    const { error } = await supabase
      .from('shipments')
      .update({ status: newStatus })
      .eq('id', shipment.id);

    if (!error) {
      setShipment({ ...shipment, status: newStatus });
    }
    setUpdating(false);
  }

  async function addTrackingEvent(e: React.FormEvent) {
    e.preventDefault();
    if (!shipment) return;
    setUpdating(true);

    const { data, error } = await supabase
      .from('tracking_events')
      .insert([{
        shipment_id: shipment.id,
        status: newEvent.status,
        location: newEvent.location,
        description: newEvent.description,
        event_time: new Date().toISOString(),
      }])
      .select()
      .single();

    if (!error && data) {
      setEvents([data, ...events]);
      await supabase
        .from('shipments')
        .update({ status: newEvent.status })
        .eq('id', shipment.id);
      setShipment({ ...shipment, status: newEvent.status });
      setShowAddEvent(false);
      setNewEvent({ status: 'in_transit', location: '', description: '' });
    }
    setUpdating(false);
  }

  function copyTrackingNumber() {
    if (shipment) {
      navigator.clipboard.writeText(shipment.tracking_number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!shipment) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Shipment not found</p>
        <Link to="/admin/shipments" className="text-emerald-600 font-medium">
          Back to shipments
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <Link
          to="/admin/shipments"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shipments
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">{shipment.tracking_number}</h1>
              <button
                onClick={copyTrackingNumber}
                className="text-slate-400 hover:text-slate-600"
                title="Copy tracking number"
              >
                {copied ? <CheckCircle className="h-5 w-5 text-emerald-600" /> : <Copy className="h-5 w-5" />}
              </button>
            </div>
            <p className="text-slate-600">
              Created {formatDate(shipment.created_at!)}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`/track?q=${shipment.tracking_number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-600 hover:text-emerald-600 px-4 py-2 border border-slate-300 rounded-lg"
            >
              <ExternalLink className="h-4 w-4" />
              View Public Page
            </a>
            <select
              value={shipment.status}
              onChange={(e) => updateStatus(e.target.value)}
              disabled={updating}
              className={`px-4 py-2 rounded-lg font-medium ${statusColors[shipment.status]} border-0 focus:ring-2 focus:ring-emerald-500`}
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Shipment Details</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-slate-500 mb-2">Sender</h3>
                <p className="font-semibold text-slate-900">{shipment.sender_name}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-slate-500 mb-2">Recipient</h3>
                <p className="font-semibold text-slate-900">{shipment.recipient_name}</p>
                <p className="text-slate-600">{shipment.recipient_address}</p>
                <p className="text-slate-600">{shipment.recipient_city}, {shipment.recipient_country}</p>
                {shipment.recipient_email && <p className="text-slate-600 mt-1">{shipment.recipient_email}</p>}
                {shipment.recipient_phone && <p className="text-slate-600">{shipment.recipient_phone}</p>}
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-100">
              <div>
                <p className="text-sm text-slate-500">Service Type</p>
                <p className="font-medium text-slate-900 capitalize">{shipment.service_type}</p>
              </div>
              {shipment.package_weight && (
                <div>
                  <p className="text-sm text-slate-500">Weight</p>
                  <p className="font-medium text-slate-900">{shipment.package_weight} kg</p>
                </div>
              )}
              {shipment.estimated_delivery && (
                <div>
                  <p className="text-sm text-slate-500">Estimated Delivery</p>
                  <p className="font-medium text-slate-900">
                    {new Date(shipment.estimated_delivery).toLocaleDateString()}
                  </p>
                </div>
              )}
            </div>
            {shipment.notes && (
              <div className="mt-6 pt-6 border-t border-slate-100">
                <p className="text-sm text-slate-500">Internal Notes</p>
                <p className="text-slate-700 mt-1">{shipment.notes}</p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Tracking History</h2>
              <button
                onClick={() => setShowAddEvent(!showAddEvent)}
                className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium"
              >
                <Plus className="h-5 w-5" />
                Add Event
              </button>
            </div>

            {showAddEvent && (
              <form onSubmit={addTrackingEvent} className="p-6 border-b border-slate-100 bg-slate-50">
                <div className="grid sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                    <select
                      value={newEvent.status}
                      onChange={(e) => setNewEvent({ ...newEvent, status: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      {statusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Location *</label>
                    <input
                      type="text"
                      value={newEvent.location}
                      onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                      required
                      placeholder="Madrid, Spain"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Description *</label>
                    <input
                      type="text"
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                      required
                      placeholder="Package in transit"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddEvent(false)}
                    className="px-4 py-2 text-slate-600 hover:text-slate-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updating}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium disabled:opacity-50"
                  >
                    Add Event
                  </button>
                </div>
              </form>
            )}

            <div className="p-6">
              {events.length > 0 ? (
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200" />
                  <div className="space-y-6">
                    {events.map((event, index) => {
                      const eventStatus = statusColors[event.status] || statusColors.pending;
                      return (
                        <div key={event.id} className="relative pl-12">
                          <div
                            className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center ${
                              index === 0 ? eventStatus.replace('text-', 'bg-').replace('-700', '-100') : 'bg-slate-100'
                            }`}
                          >
                            {event.status === 'delivered' ? (
                              <CheckCircle className={`h-4 w-4 ${index === 0 ? eventStatus.replace('bg-', 'text-').replace('-100', '-600') : 'text-slate-400'}`} />
                            ) : (
                              <MapPin className={`h-4 w-4 ${index === 0 ? eventStatus.replace('bg-', 'text-').replace('-100', '-600') : 'text-slate-400'}`} />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{event.description}</p>
                            <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {event.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {formatDate(event.event_time)}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500">
                  <Truck className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                  <p>No tracking events yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Email Notifications</h2>
            {shipment.recipient_email ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="h-4 w-4" />
                  <span>{shipment.recipient_email}</span>
                </div>

                {emailResult && (
                  <div className={`px-3 py-2 rounded-lg text-sm flex items-center gap-2 ${
                    emailResult.success ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                  }`}>
                    {emailResult.success ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                    {emailResult.message}
                  </div>
                )}

                <button
                  onClick={sendTrackingEmail}
                  disabled={sendingEmail}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50"
                >
                  {sendingEmail ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send className="h-5 w-5" />
                  )}
                  Send Tracking Update
                </button>

                {shipment.email_sent_at && (
                  <p className="text-xs text-slate-500 text-center">
                    Last sent: {formatDate(shipment.email_sent_at)}
                  </p>
                )}

                {emailLogs.length > 0 && (
                  <div className="pt-4 border-t border-slate-100">
                    <p className="text-sm font-medium text-slate-700 mb-2">Email History</p>
                    <div className="space-y-2">
                      {emailLogs.slice(0, 3).map(log => (
                        <div key={log.id} className="flex items-center justify-between text-xs">
                          <span className={`px-2 py-0.5 rounded-full ${
                            log.status === 'sent' || log.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' :
                            log.status === 'bounced' || log.status === 'failed' ? 'bg-red-100 text-red-700' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {log.status}
                          </span>
                          <span className="text-slate-500">
                            {new Date(log.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-4">
                <Mail className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">No recipient email address</p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              {shipment.status === 'order_received' && (
                <button
                  onClick={() => {
                    setNewEvent({
                      status: 'picked_up',
                      location: 'Madrid, Spain',
                      description: 'Package picked up from sender',
                    });
                    setShowAddEvent(true);
                  }}
                  className="w-full text-left px-4 py-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <p className="font-medium text-slate-900">Mark as Picked Up</p>
                  <p className="text-sm text-slate-500">Package collected from sender</p>
                </button>
              )}
              {shipment.status === 'picked_up' && (
                <button
                  onClick={() => {
                    setNewEvent({
                      status: 'in_transit',
                      location: 'Madrid, Spain',
                      description: 'Package departed from origin facility',
                    });
                    setShowAddEvent(true);
                  }}
                  className="w-full text-left px-4 py-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <p className="font-medium text-slate-900">Start Transit</p>
                  <p className="text-sm text-slate-500">Package is on its way</p>
                </button>
              )}
              {shipment.status === 'in_transit' && (
                <button
                  onClick={() => {
                    setNewEvent({
                      status: 'out_for_delivery',
                      location: `${shipment.recipient_city}, ${shipment.recipient_country}`,
                      description: 'Package out for delivery',
                    });
                    setShowAddEvent(true);
                  }}
                  className="w-full text-left px-4 py-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <p className="font-medium text-slate-900">Out for Delivery</p>
                  <p className="text-sm text-slate-500">Package will arrive today</p>
                </button>
              )}
              {shipment.status === 'out_for_delivery' && (
                <button
                  onClick={() => {
                    setNewEvent({
                      status: 'delivered',
                      location: `${shipment.recipient_city}, ${shipment.recipient_country}`,
                      description: 'Package delivered successfully',
                    });
                    setShowAddEvent(true);
                  }}
                  className="w-full text-left px-4 py-3 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-colors"
                >
                  <p className="font-medium text-emerald-700">Mark as Delivered</p>
                  <p className="text-sm text-emerald-600">Confirm successful delivery</p>
                </button>
              )}
              <button
                onClick={() => {
                  setNewEvent({
                    status: 'exception',
                    location: '',
                    description: '',
                  });
                  setShowAddEvent(true);
                }}
                className="w-full text-left px-4 py-3 rounded-lg border border-red-200 hover:bg-red-50 transition-colors"
              >
                <p className="font-medium text-red-700">Report Exception</p>
                <p className="text-sm text-red-500">Issue with delivery</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
