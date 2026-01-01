import { useEffect, useState } from 'react';
import {
  Mail,
  Send,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
  Search,
  Filter,
  BarChart3,
  UserX,
  AlertOctagon,
  Eye,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { supabase, type EmailLog, type EmailUnsubscribe, type EmailBounce } from '../../lib/supabase';

type TabType = 'overview' | 'logs' | 'unsubscribes' | 'bounces';

interface EmailStats {
  total: number;
  sent: number;
  delivered: number;
  bounced: number;
  failed: number;
  complained: number;
}

const statusConfig: Record<string, { color: string; icon: typeof CheckCircle; label: string }> = {
  queued: { color: 'bg-slate-100 text-slate-700', icon: Clock, label: 'Queued' },
  sending: { color: 'bg-blue-100 text-blue-700', icon: RefreshCw, label: 'Sending' },
  sent: { color: 'bg-emerald-100 text-emerald-700', icon: Send, label: 'Sent' },
  delivered: { color: 'bg-green-100 text-green-700', icon: CheckCircle, label: 'Delivered' },
  bounced: { color: 'bg-amber-100 text-amber-700', icon: AlertTriangle, label: 'Bounced' },
  complained: { color: 'bg-red-100 text-red-700', icon: AlertOctagon, label: 'Complained' },
  failed: { color: 'bg-red-100 text-red-700', icon: XCircle, label: 'Failed' },
};

export default function EmailManagementPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [stats, setStats] = useState<EmailStats>({ total: 0, sent: 0, delivered: 0, bounced: 0, failed: 0, complained: 0 });
  const [logs, setLogs] = useState<EmailLog[]>([]);
  const [unsubscribes, setUnsubscribes] = useState<EmailUnsubscribe[]>([]);
  const [bounces, setBounces] = useState<EmailBounce[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedLog, setExpandedLog] = useState<string | null>(null);
  const [sendingTestEmail, setSendingTestEmail] = useState(false);
  const [testEmailResult, setTestEmailResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    await Promise.all([fetchStats(), fetchLogs(), fetchUnsubscribes(), fetchBounces()]);
    setLoading(false);
  }

  async function fetchStats() {
    const { data, error } = await supabase
      .from('email_logs')
      .select('status');

    if (!error && data) {
      const counts = data.reduce((acc, log) => {
        acc[log.status] = (acc[log.status] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      setStats({
        total: data.length,
        sent: counts['sent'] || 0,
        delivered: counts['delivered'] || 0,
        bounced: counts['bounced'] || 0,
        failed: counts['failed'] || 0,
        complained: counts['complained'] || 0,
      });
    }
  }

  async function fetchLogs() {
    const { data, error } = await supabase
      .from('email_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);

    if (!error && data) {
      setLogs(data);
    }
  }

  async function fetchUnsubscribes() {
    const { data, error } = await supabase
      .from('email_unsubscribes')
      .select('*')
      .order('unsubscribed_at', { ascending: false });

    if (!error && data) {
      setUnsubscribes(data);
    }
  }

  async function fetchBounces() {
    const { data, error } = await supabase
      .from('email_bounces')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setBounces(data);
    }
  }

  async function sendTestEmail() {
    setSendingTestEmail(true);
    setTestEmailResult(null);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('Not authenticated');

      const { data: shipments } = await supabase
        .from('shipments')
        .select('id')
        .not('recipient_email', 'is', null)
        .limit(1);

      if (!shipments || shipments.length === 0) {
        throw new Error('No shipments with email addresses found. Create a shipment with a recipient email first.');
      }

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-tracking-email`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({ shipment_ids: [shipments[0].id] }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${errorText}`);
      }

      const result = await response.json();
      setTestEmailResult({
        success: result.success,
        message: result.demo_mode
          ? 'Test email processed (demo mode - no actual email sent)'
          : `Test email sent successfully`,
      });
      await fetchLogs();
    } catch (err) {
      setTestEmailResult({
        success: false,
        message: err instanceof Error ? err.message : 'Failed to send test email',
      });
    } finally {
      setSendingTestEmail(false);
    }
  }

  const filteredLogs = logs.filter(log => {
    const matchesSearch = !searchTerm ||
      log.to_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || log.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const deliveryRate = stats.total > 0 ? ((stats.delivered / stats.total) * 100).toFixed(1) : '0';
  const bounceRate = stats.total > 0 ? ((stats.bounced / stats.total) * 100).toFixed(1) : '0';

  const tabs = [
    { id: 'overview' as TabType, label: 'Overview', icon: BarChart3 },
    { id: 'logs' as TabType, label: 'Email Logs', icon: Mail, count: logs.length },
    { id: 'unsubscribes' as TabType, label: 'Unsubscribes', icon: UserX, count: unsubscribes.length },
    { id: 'bounces' as TabType, label: 'Bounces', icon: AlertTriangle, count: bounces.length },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Email Management</h1>
          <p className="text-slate-600">Monitor email delivery and manage subscriptions</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchData}
            disabled={loading}
            className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={sendTestEmail}
            disabled={sendingTestEmail}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50"
          >
            {sendingTestEmail ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
            Send Test Email
          </button>
        </div>
      </div>

      {testEmailResult && (
        <div className={`mb-6 px-4 py-3 rounded-lg flex items-center gap-2 ${testEmailResult.success ? 'bg-emerald-50 border border-emerald-200 text-emerald-700' : 'bg-red-50 border border-red-200 text-red-700'}`}>
          {testEmailResult.success ? <CheckCircle className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
          {testEmailResult.message}
        </div>
      )}

      <div className="border-b border-slate-200 mb-6">
        <nav className="flex gap-1 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-emerald-600 text-emerald-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
              {tab.count !== undefined && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  title="Total Emails"
                  value={stats.total}
                  icon={Mail}
                  color="bg-slate-500"
                />
                <StatCard
                  title="Delivered"
                  value={stats.delivered}
                  subtitle={`${deliveryRate}% rate`}
                  icon={CheckCircle}
                  color="bg-green-500"
                />
                <StatCard
                  title="Bounced"
                  value={stats.bounced}
                  subtitle={`${bounceRate}% rate`}
                  icon={AlertTriangle}
                  color="bg-amber-500"
                />
                <StatCard
                  title="Failed"
                  value={stats.failed + stats.complained}
                  icon={XCircle}
                  color="bg-red-500"
                />
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Deliverability Best Practices</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <PracticeCard
                    title="Email Authentication"
                    description="SPF, DKIM, and DMARC records should be configured for your sending domain."
                    status={true}
                  />
                  <PracticeCard
                    title="List Hygiene"
                    description="Remove bounced and unsubscribed emails from your sending list."
                    status={bounces.length < 10}
                  />
                  <PracticeCard
                    title="Bounce Rate"
                    description="Keep bounce rate below 2% to maintain sender reputation."
                    status={parseFloat(bounceRate) < 2}
                  />
                  <PracticeCard
                    title="Unsubscribe Option"
                    description="All emails include one-click unsubscribe headers."
                    status={true}
                  />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Recent Activity</h3>
                {logs.slice(0, 5).length > 0 ? (
                  <div className="space-y-3">
                    {logs.slice(0, 5).map(log => (
                      <div key={log.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                        <div className="flex items-center gap-3">
                          <StatusBadge status={log.status} />
                          <div>
                            <p className="text-sm font-medium text-slate-900">{log.to_email}</p>
                            <p className="text-xs text-slate-500">{log.subject}</p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-500">
                          {new Date(log.created_at).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm">No email activity yet</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by email or subject..."
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-5 w-5 text-slate-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="sent">Sent</option>
                    <option value="delivered">Delivered</option>
                    <option value="bounced">Bounced</option>
                    <option value="failed">Failed</option>
                    <option value="complained">Complained</option>
                  </select>
                </div>
              </div>

              {filteredLogs.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {filteredLogs.map(log => (
                    <div key={log.id} className="p-4 hover:bg-slate-50">
                      <div
                        className="flex items-center justify-between cursor-pointer"
                        onClick={() => setExpandedLog(expandedLog === log.id ? null : log.id)}
                      >
                        <div className="flex items-center gap-4">
                          <StatusBadge status={log.status} />
                          <div>
                            <p className="font-medium text-slate-900">{log.to_email}</p>
                            <p className="text-sm text-slate-500 line-clamp-1">{log.subject}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-slate-500">
                            {new Date(log.created_at).toLocaleString()}
                          </span>
                          {expandedLog === log.id ? (
                            <ChevronUp className="h-5 w-5 text-slate-400" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-slate-400" />
                          )}
                        </div>
                      </div>
                      {expandedLog === log.id && (
                        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-slate-500">From</p>
                            <p className="font-medium">{log.from_email}</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Provider</p>
                            <p className="font-medium capitalize">{log.provider}</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Attempts</p>
                            <p className="font-medium">{log.attempts}</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Provider ID</p>
                            <p className="font-mono text-xs break-all">{log.provider_id || '-'}</p>
                          </div>
                          {log.sent_at && (
                            <div>
                              <p className="text-slate-500">Sent At</p>
                              <p className="font-medium">{new Date(log.sent_at).toLocaleString()}</p>
                            </div>
                          )}
                          {log.opened_at && (
                            <div>
                              <p className="text-slate-500">Opened At</p>
                              <p className="font-medium">{new Date(log.opened_at).toLocaleString()}</p>
                            </div>
                          )}
                          {log.error_message && (
                            <div className="col-span-full">
                              <p className="text-slate-500">Error</p>
                              <p className="font-medium text-red-600">{log.error_message}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <Mail className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600">No email logs found</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'unsubscribes' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-100">
              {unsubscribes.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-100">
                      <tr>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Email</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Source</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Reason</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {unsubscribes.map(unsub => (
                        <tr key={unsub.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 font-medium text-slate-900">{unsub.email}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              unsub.source === 'complaint' ? 'bg-red-100 text-red-700' :
                              unsub.source === 'bounce' ? 'bg-amber-100 text-amber-700' :
                              'bg-slate-100 text-slate-700'
                            }`}>
                              {unsub.source}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-600">{unsub.reason || '-'}</td>
                          <td className="px-6 py-4 text-slate-500 text-sm">
                            {new Date(unsub.unsubscribed_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <UserX className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600">No unsubscribes recorded</p>
                  <p className="text-sm text-slate-500 mt-1">This is good! Your recipients are engaged.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'bounces' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-100">
              {bounces.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-100">
                      <tr>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Email</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Type</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Subtype</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {bounces.map(bounce => (
                        <tr key={bounce.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 font-medium text-slate-900">{bounce.email}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              bounce.bounce_type === 'hard' ? 'bg-red-100 text-red-700' :
                              bounce.bounce_type === 'complaint' ? 'bg-red-100 text-red-700' :
                              'bg-amber-100 text-amber-700'
                            }`}>
                              {bounce.bounce_type}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-600">{bounce.bounce_subtype || '-'}</td>
                          <td className="px-6 py-4 text-slate-500 text-sm">
                            {new Date(bounce.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <AlertTriangle className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600">No bounces recorded</p>
                  <p className="text-sm text-slate-500 mt-1">Excellent! Your email list is clean.</p>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }: {
  title: string;
  value: number;
  subtitle?: string;
  icon: typeof Mail;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center gap-4">
        <div className={`${color} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900">{value.toLocaleString()}</p>
          <p className="text-sm text-slate-600">{title}</p>
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || statusConfig.sent;
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.color}`}>
      <Icon className="h-3.5 w-3.5" />
      {config.label}
    </span>
  );
}

function PracticeCard({ title, description, status }: { title: string; description: string; status: boolean }) {
  return (
    <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
      {status ? (
        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
      ) : (
        <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
      )}
      <div>
        <p className="font-medium text-slate-900">{title}</p>
        <p className="text-sm text-slate-600">{description}</p>
      </div>
    </div>
  );
}
