import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Search,
  MapPin,
  Mail,
  AlertCircle,
  CheckCircle,
  Truck,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { trackShipment, type Shipment, type TrackingEvent } from '../lib/supabase';

const statusConfig: Record<string, { color: string; bgColor: string; label: string }> = {
  pending: { color: 'text-slate-600', bgColor: 'bg-slate-100', label: 'Order Received' },
  picked_up: { color: 'text-blue-600', bgColor: 'bg-blue-100', label: 'Picked Up' },
  in_transit: { color: 'text-amber-600', bgColor: 'bg-amber-100', label: 'In Transit' },
  out_for_delivery: { color: 'text-teal-600', bgColor: 'bg-teal-100', label: 'Out for Delivery' },
  delivered: { color: 'text-emerald-600', bgColor: 'bg-emerald-100', label: 'Delivered' },
  exception: { color: 'text-red-600', bgColor: 'bg-red-100', label: 'Exception' },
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

export default function TrackPage() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [events, setEvents] = useState<TrackingEvent[]>([]);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;

    setIsSearching(true);
    setNotFound(false);
    setError('');
    setShipment(null);
    setEvents([]);

    try {
      const result = await trackShipment(trackingNumber.trim());
      if (result) {
        setShipment(result.shipment);
        setEvents(result.events);
      } else {
        setNotFound(true);
      }
    } catch (err) {
      setError('An error occurred while tracking. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const status = shipment ? statusConfig[shipment.status] || statusConfig.pending : null;

  return (
    <div>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Track Your Package
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Enter your tracking number to get real-time updates on your shipment's
              location and estimated delivery time.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-lg font-semibold text-slate-900 mb-2">
              Enter Tracking Number
            </label>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Package className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
                  placeholder="e.g., EG1234567890ES"
                  className="w-full pl-12 pr-4 py-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-lg uppercase"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-lg font-semibold transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isSearching ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Search className="h-5 w-5" />
                )}
                Track
              </button>
            </div>
            <p className="text-sm text-slate-500">
              Your tracking number can be found in the confirmation email or shipping receipt.
            </p>
          </form>
        </div>
      </section>

      {error && (
        <section className="py-8 bg-white">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-3" />
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        </section>
      )}

      {notFound && (
        <section className="py-8 bg-white">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-8 text-center">
              <AlertCircle className="h-16 w-16 text-amber-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Shipment Not Found
              </h3>
              <p className="text-slate-600 mb-6">
                We couldn't find a shipment with tracking number <strong>{trackingNumber}</strong>.
                Please check the number and try again.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Contact Support
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {shipment && (
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-50 rounded-2xl p-6 mb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Tracking Number</p>
                  <p className="text-2xl font-bold text-slate-900">{shipment.tracking_number}</p>
                </div>
                {status && (
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${status.bgColor}`}>
                    {shipment.status === 'delivered' ? (
                      <CheckCircle className={`h-5 w-5 ${status.color}`} />
                    ) : (
                      <Truck className={`h-5 w-5 ${status.color}`} />
                    )}
                    <span className={`font-semibold ${status.color}`}>{status.label}</span>
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <p className="text-sm text-slate-500 mb-2">From</p>
                  <p className="font-semibold text-slate-900">{shipment.sender_name}</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <p className="text-sm text-slate-500 mb-2">To</p>
                  <p className="font-semibold text-slate-900">{shipment.recipient_name}</p>
                  <p className="text-slate-600">{shipment.recipient_address}</p>
                  <p className="text-slate-600">{shipment.recipient_city}, {shipment.recipient_country}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 mt-6">
                <div className="bg-white rounded-lg p-4 border border-slate-200">
                  <p className="text-sm text-slate-500">Service Type</p>
                  <p className="font-semibold text-slate-900 capitalize">{shipment.service_type}</p>
                </div>
                {shipment.estimated_delivery && (
                  <div className="bg-white rounded-lg p-4 border border-slate-200">
                    <p className="text-sm text-slate-500">Estimated Delivery</p>
                    <p className="font-semibold text-slate-900">
                      {new Date(shipment.estimated_delivery).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                )}
                {shipment.package_weight && (
                  <div className="bg-white rounded-lg p-4 border border-slate-200">
                    <p className="text-sm text-slate-500">Weight</p>
                    <p className="font-semibold text-slate-900">{shipment.package_weight} kg</p>
                  </div>
                )}
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-6">Tracking History</h3>
            {events.length > 0 ? (
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200" />
                <div className="space-y-6">
                  {events.map((event, index) => {
                    const eventStatus = statusConfig[event.status] || statusConfig.pending;
                    return (
                      <div key={event.id} className="relative pl-12">
                        <div
                          className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center ${
                            index === 0 ? eventStatus.bgColor : 'bg-slate-100'
                          }`}
                        >
                          {event.status === 'delivered' ? (
                            <CheckCircle className={`h-4 w-4 ${index === 0 ? eventStatus.color : 'text-slate-400'}`} />
                          ) : (
                            <MapPin className={`h-4 w-4 ${index === 0 ? eventStatus.color : 'text-slate-400'}`} />
                          )}
                        </div>
                        <div className="bg-white rounded-lg p-4 border border-slate-200">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                            <span className={`font-semibold ${index === 0 ? eventStatus.color : 'text-slate-700'}`}>
                              {event.description}
                            </span>
                            <span className="text-sm text-slate-500 flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {formatDate(event.event_time)}
                            </span>
                          </div>
                          <p className="text-slate-600 flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 rounded-xl p-8 text-center">
                <Clock className="h-12 w-12 text-slate-400 mx-auto mb-3" />
                <p className="text-slate-600">
                  No tracking events yet. Check back soon for updates.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {!shipment && !notFound && !error && (
        <section className="py-12 bg-white">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Need Help with Your Shipment?
            </h2>
            <div className="bg-slate-50 rounded-xl p-6 flex items-start gap-4">
              <div className="bg-emerald-100 p-3 rounded-lg">
                <Mail className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Email Support</h3>
                <p className="text-slate-600 mb-2">
                  Send us your tracking inquiry and we'll respond within 2 hours
                </p>
                <a
                  href="mailto:tracking@express-global.org"
                  className="text-emerald-600 font-medium hover:text-emerald-700"
                >
                  tracking@express-global.org
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Tracking Status Guide
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(statusConfig).map(([key, config]) => (
              <div key={key} className="bg-white p-4 rounded-lg border border-slate-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-3 h-3 rounded-full ${config.bgColor.replace('bg-', 'bg-').replace('-100', '-500')}`} />
                  <span className="font-medium text-slate-900">{config.label}</span>
                </div>
                <p className="text-sm text-slate-600">
                  {key === 'pending' && 'We\'ve received your shipment request.'}
                  {key === 'picked_up' && 'Package collected from sender.'}
                  {key === 'in_transit' && 'Package is on its way.'}
                  {key === 'out_for_delivery' && 'Package will arrive today.'}
                  {key === 'delivered' && 'Successfully delivered.'}
                  {key === 'exception' && 'Delivery issue encountered.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
