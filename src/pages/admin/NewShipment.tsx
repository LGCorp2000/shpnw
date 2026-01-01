import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { supabase, generateTrackingNumber } from '../../lib/supabase';

const countries = [
  'Spain', 'France', 'Germany', 'Italy', 'Portugal', 'United Kingdom',
  'Netherlands', 'Belgium', 'Switzerland', 'Austria', 'Poland', 'Sweden',
  'United States', 'Canada', 'Mexico', 'Brazil', 'China', 'Japan', 'Australia',
];

export default function NewShipment() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    recipient_name: '',
    recipient_email: '',
    recipient_phone: '',
    recipient_address: '',
    recipient_city: '',
    recipient_country: 'Spain',
    package_weight: '',
    package_dimensions: '',
    service_type: 'standard',
    estimated_delivery: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const trackingNumber = generateTrackingNumber();
      const now = new Date();
      const oneMinuteAgo = new Date(now.getTime() - 60000);

      const { data, error: insertError } = await supabase
        .from('shipments')
        .insert([{
          tracking_number: trackingNumber,
          sender_name: 'NextCorp C.V. (NextBricks)',
          sender_email: null,
          sender_phone: null,
          sender_address: null,
          sender_city: null,
          sender_country: null,
          recipient_name: formData.recipient_name,
          recipient_email: formData.recipient_email || null,
          recipient_phone: formData.recipient_phone || null,
          recipient_address: formData.recipient_address,
          recipient_city: formData.recipient_city,
          recipient_country: formData.recipient_country,
          package_weight: formData.package_weight ? parseFloat(formData.package_weight) : null,
          package_dimensions: formData.package_dimensions || null,
          service_type: formData.service_type,
          estimated_delivery: formData.estimated_delivery || null,
          notes: formData.notes || null,
          status: 'in_transit',
        }])
        .select()
        .single();

      if (insertError) throw insertError;

      await supabase.from('tracking_events').insert([
        {
          shipment_id: data.id,
          status: 'order_received',
          location: 'Madrid, Spain',
          description: 'Order received and processing',
          event_time: oneMinuteAgo.toISOString(),
        },
        {
          shipment_id: data.id,
          status: 'picked_up',
          location: 'Madrid, Spain',
          description: 'Package picked up from sender',
          event_time: now.toISOString(),
        }
      ]);

      navigate(`/admin/shipments/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create shipment');
    } finally {
      setSaving(false);
    }
  };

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
        <h1 className="text-2xl font-bold text-slate-900">Create New Shipment</h1>
        <p className="text-slate-600">Enter the shipment details below</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Sender Information</h2>
          <p className="text-slate-600">NextCorp C.V. (NextBricks)</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Recipient Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Name *</label>
              <input
                type="text"
                name="recipient_name"
                value={formData.recipient_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                name="recipient_email"
                value={formData.recipient_email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
              <input
                type="tel"
                name="recipient_phone"
                value={formData.recipient_phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Address *</label>
              <input
                type="text"
                name="recipient_address"
                value={formData.recipient_address}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">City *</label>
              <input
                type="text"
                name="recipient_city"
                value={formData.recipient_city}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Country *</label>
              <select
                name="recipient_country"
                value={formData.recipient_country}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Package & Service Details</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
              <input
                type="number"
                name="package_weight"
                value={formData.package_weight}
                onChange={handleChange}
                step="0.1"
                min="0"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Dimensions (L x W x H cm)</label>
              <input
                type="text"
                name="package_dimensions"
                value={formData.package_dimensions}
                onChange={handleChange}
                placeholder="30 x 20 x 15"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Service Type *</label>
              <select
                name="service_type"
                value={formData.service_type}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              >
                <option value="standard">Standard</option>
                <option value="express">Express</option>
                <option value="domestic">Domestic</option>
                <option value="international">International</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Estimated Delivery</label>
              <input
                type="date"
                name="estimated_delivery"
                value={formData.estimated_delivery}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Internal Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-4">
          <Link
            to="/admin/shipments"
            className="px-6 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50"
          >
            {saving ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Save className="h-5 w-5" />
            )}
            Create Shipment
          </button>
        </div>
      </form>
    </div>
  );
}
