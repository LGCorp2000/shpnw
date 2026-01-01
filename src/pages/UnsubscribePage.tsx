import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Package, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function UnsubscribePage() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'confirm' | 'success' | 'error'>('loading');
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const emailParam = searchParams.get('email');
    if (emailParam) {
      setEmail(decodeURIComponent(emailParam));
      setStatus('confirm');
    } else {
      setStatus('confirm');
    }
  }, [searchParams]);

  async function handleUnsubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');

    try {
      const { error } = await supabase
        .from('email_unsubscribes')
        .insert({
          email: email.toLowerCase(),
          reason: reason || null,
          category: 'tracking',
          source: 'link',
        });

      if (error) {
        if (error.code === '23505') {
          setStatus('success');
          return;
        }
        throw error;
      }

      setStatus('success');
    } catch (err) {
      console.error('Unsubscribe error:', err);
      setErrorMessage(err instanceof Error ? err.message : 'Failed to process unsubscribe request');
      setStatus('error');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2 rounded-lg">
              <Package className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-slate-900">Express Global</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 max-w-md w-full">
          {status === 'loading' && (
            <div className="text-center py-8">
              <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-slate-600 mt-4">Processing...</p>
            </div>
          )}

          {status === 'confirm' && (
            <>
              <div className="text-center mb-6">
                <div className="bg-slate-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Mail className="h-8 w-8 text-slate-600" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900">Unsubscribe from Emails</h1>
                <p className="text-slate-600 mt-2">
                  You will no longer receive tracking update emails from Express Global.
                </p>
              </div>

              <form onSubmit={handleUnsubscribe} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Reason (optional)
                  </label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="">Select a reason...</option>
                    <option value="too_many">Too many emails</option>
                    <option value="not_relevant">Not relevant to me</option>
                    <option value="never_signed_up">I never signed up</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  Unsubscribe
                </button>
              </form>

              <p className="text-xs text-slate-500 text-center mt-4">
                You can still track your packages by visiting our website.
              </p>
            </>
          )}

          {status === 'success' && (
            <div className="text-center py-4">
              <div className="bg-emerald-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-emerald-600" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">Unsubscribed</h1>
              <p className="text-slate-600 mt-2 mb-6">
                You have been successfully unsubscribed from tracking email updates.
              </p>
              <Link
                to="/"
                className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Return to Homepage
              </Link>
            </div>
          )}

          {status === 'error' && (
            <div className="text-center py-4">
              <div className="bg-red-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <AlertCircle className="h-8 w-8 text-red-600" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">Something Went Wrong</h1>
              <p className="text-slate-600 mt-2 mb-6">
                {errorMessage || 'We could not process your request. Please try again.'}
              </p>
              <button
                onClick={() => setStatus('confirm')}
                className="inline-block bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-4">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-slate-500">
          Express Global Shipping
        </div>
      </footer>
    </div>
  );
}
