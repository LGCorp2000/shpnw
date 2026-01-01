import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Truck, FileText, MessageSquare, Mail, ArrowRight, Package } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface DashboardStats {
  totalShipments: number;
  pendingShipments: number;
  inTransitShipments: number;
  deliveredShipments: number;
  pendingQuotes: number;
  newContacts: number;
  totalSubscribers: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalShipments: 0,
    pendingShipments: 0,
    inTransitShipments: 0,
    deliveredShipments: 0,
    pendingQuotes: 0,
    newContacts: 0,
    totalSubscribers: 0,
  });
  const [recentShipments, setRecentShipments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [
          { count: totalShipments },
          { count: pendingShipments },
          { count: inTransitShipments },
          { count: deliveredShipments },
          { count: pendingQuotes },
          { count: newContacts },
          { count: totalSubscribers },
          { data: shipments },
        ] = await Promise.all([
          supabase.from('shipments').select('*', { count: 'exact', head: true }),
          supabase.from('shipments').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
          supabase.from('shipments').select('*', { count: 'exact', head: true }).eq('status', 'in_transit'),
          supabase.from('shipments').select('*', { count: 'exact', head: true }).eq('status', 'delivered'),
          supabase.from('quote_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
          supabase.from('contact_submissions').select('*', { count: 'exact', head: true }).eq('status', 'new'),
          supabase.from('newsletter_subscriptions').select('*', { count: 'exact', head: true }).eq('is_active', true),
          supabase.from('shipments').select('*').order('created_at', { ascending: false }).limit(5),
        ]);

        setStats({
          totalShipments: totalShipments || 0,
          pendingShipments: pendingShipments || 0,
          inTransitShipments: inTransitShipments || 0,
          deliveredShipments: deliveredShipments || 0,
          pendingQuotes: pendingQuotes || 0,
          newContacts: newContacts || 0,
          totalSubscribers: totalSubscribers || 0,
        });
        setRecentShipments(shipments || []);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Shipments',
      value: stats.totalShipments,
      icon: Truck,
      color: 'bg-blue-500',
      link: '/admin/shipments',
    },
    {
      label: 'Pending Quotes',
      value: stats.pendingQuotes,
      icon: FileText,
      color: 'bg-amber-500',
      link: '/admin/quotes',
    },
    {
      label: 'New Messages',
      value: stats.newContacts,
      icon: MessageSquare,
      color: 'bg-emerald-500',
      link: '/admin/contacts',
    },
    {
      label: 'Subscribers',
      value: stats.totalSubscribers,
      icon: Mail,
      color: 'bg-slate-700',
      link: '/admin/newsletter',
    },
  ];

  const statusColors: Record<string, string> = {
    pending: 'bg-slate-100 text-slate-700',
    picked_up: 'bg-blue-100 text-blue-700',
    in_transit: 'bg-amber-100 text-amber-700',
    out_for_delivery: 'bg-teal-100 text-teal-700',
    delivered: 'bg-emerald-100 text-emerald-700',
    exception: 'bg-red-100 text-red-700',
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">Welcome back! Here's an overview of your business.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <Link
            key={stat.label}
            to={stat.link}
            className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400" />
            </div>
            <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-slate-600">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-100">
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Shipment Overview</h2>
              <Link to="/admin/shipments" className="text-emerald-600 text-sm font-medium hover:text-emerald-700">
                View all
              </Link>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-amber-50 rounded-lg">
                <p className="text-2xl font-bold text-amber-600">{stats.pendingShipments}</p>
                <p className="text-sm text-amber-700">Pending</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{stats.inTransitShipments}</p>
                <p className="text-sm text-blue-700">In Transit</p>
              </div>
              <div className="text-center p-4 bg-emerald-50 rounded-lg">
                <p className="text-2xl font-bold text-emerald-600">{stats.deliveredShipments}</p>
                <p className="text-sm text-emerald-700">Delivered</p>
              </div>
            </div>
            <Link
              to="/admin/shipments/new"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              <Package className="h-5 w-5" />
              Create New Shipment
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100">
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Recent Shipments</h2>
              <Link to="/admin/shipments" className="text-emerald-600 text-sm font-medium hover:text-emerald-700">
                View all
              </Link>
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            {recentShipments.length > 0 ? (
              recentShipments.map((shipment) => (
                <Link
                  key={shipment.id}
                  to={`/admin/shipments/${shipment.id}`}
                  className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
                >
                  <div>
                    <p className="font-medium text-slate-900">{shipment.tracking_number}</p>
                    <p className="text-sm text-slate-600">
                      To {shipment.recipient_city}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[shipment.status] || statusColors.pending}`}>
                    {shipment.status.replace('_', ' ')}
                  </span>
                </Link>
              ))
            ) : (
              <div className="p-8 text-center text-slate-500">
                <Package className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                <p>No shipments yet</p>
                <Link to="/admin/shipments/new" className="text-emerald-600 font-medium hover:text-emerald-700">
                  Create your first shipment
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
