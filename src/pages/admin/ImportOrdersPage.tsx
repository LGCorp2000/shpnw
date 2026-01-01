import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Upload, FileSpreadsheet, Check, AlertCircle, X, Download } from 'lucide-react';
import { supabase, generateTrackingNumber } from '../../lib/supabase';

interface OrderImport {
  customer_name: string;
  customer_email: string;
  customer_address: string;
  customer_city: string;
  customer_country: string;
  order_reference: string;
}

interface ImportResult {
  order_reference: string;
  tracking_number: string;
  success: boolean;
  error?: string;
}

const SAMPLE_CSV = `customer_name,customer_email,customer_address,customer_city,customer_country,order_reference
John Doe,john@example.com,123 Main Street,Madrid,Spain,ORD-001
Jane Smith,jane@example.com,456 Oak Avenue,Barcelona,Spain,ORD-002`;

export default function ImportOrdersPage() {
  const [orders, setOrders] = useState<OrderImport[]>([]);
  const [importing, setImporting] = useState(false);
  const [results, setResults] = useState<ImportResult[]>([]);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'upload' | 'preview' | 'results'>('upload');

  const downloadSampleCsv = () => {
    const blob = new Blob([SAMPLE_CSV], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_orders.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError('');
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const lines = text.split('\n').filter(line => line.trim());

        if (lines.length < 2) {
          setError('CSV file must have a header row and at least one data row');
          return;
        }

        const headers = lines[0].toLowerCase().split(',').map(h => h.trim());
        const requiredHeaders = ['customer_name', 'customer_email', 'customer_address', 'customer_city', 'customer_country', 'order_reference'];
        const missingHeaders = requiredHeaders.filter(h => !headers.includes(h));

        if (missingHeaders.length > 0) {
          setError(`Missing required columns: ${missingHeaders.join(', ')}`);
          return;
        }

        const parsedOrders: OrderImport[] = [];
        for (let i = 1; i < lines.length; i++) {
          const values = parseCSVLine(lines[i]);
          if (values.length >= headers.length) {
            parsedOrders.push({
              customer_name: values[headers.indexOf('customer_name')] || '',
              customer_email: values[headers.indexOf('customer_email')] || '',
              customer_address: values[headers.indexOf('customer_address')] || '',
              customer_city: values[headers.indexOf('customer_city')] || '',
              customer_country: values[headers.indexOf('customer_country')] || '',
              order_reference: values[headers.indexOf('order_reference')] || '',
            });
          }
        }

        if (parsedOrders.length === 0) {
          setError('No valid orders found in CSV');
          return;
        }

        setOrders(parsedOrders);
        setStep('preview');
      } catch {
        setError('Failed to parse CSV file');
      }
    };
    reader.readAsText(file);
  };

  const parseCSVLine = (line: string): string[] => {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    result.push(current.trim());
    return result;
  };

  const removeOrder = (index: number) => {
    setOrders(orders.filter((_, i) => i !== index));
  };

  const handleImport = async () => {
    setImporting(true);
    setError('');
    const importResults: ImportResult[] = [];

    for (const order of orders) {
      try {
        const trackingNumber = generateTrackingNumber();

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
            recipient_name: order.customer_name,
            recipient_email: order.customer_email,
            recipient_address: order.customer_address,
            recipient_city: order.customer_city,
            recipient_country: order.customer_country,
            service_type: 'standard',
            status: 'picked_up',
            order_reference: order.order_reference,
          }])
          .select()
          .single();

        if (insertError) throw insertError;

        const now = new Date();
        await supabase.from('tracking_events').insert([{
          shipment_id: data.id,
          status: 'picked_up',
          location: 'Madrid, Spain',
          description: 'Package picked up from sender',
          event_time: now.toISOString(),
        }]);

        importResults.push({
          order_reference: order.order_reference,
          tracking_number: trackingNumber,
          success: true,
        });
      } catch (err) {
        importResults.push({
          order_reference: order.order_reference,
          tracking_number: '',
          success: false,
          error: err instanceof Error ? err.message : 'Unknown error',
        });
      }
    }

    setResults(importResults);
    setStep('results');
    setImporting(false);
  };

  const resetImport = () => {
    setOrders([]);
    setResults([]);
    setError('');
    setStep('upload');
  };

  const successCount = results.filter(r => r.success).length;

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
        <h1 className="text-2xl font-bold text-slate-900">Import Orders</h1>
        <p className="text-slate-600">Import orders from your webshop to create tracking shipments</p>
      </div>

      {step === 'upload' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-8">
              <FileSpreadsheet className="h-16 w-16 text-emerald-600 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-slate-900 mb-2">Upload CSV File</h2>
              <p className="text-slate-600">
                Upload a CSV file containing your webshop orders. Each order will get a unique tracking number.
              </p>
            </div>

            <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-emerald-500 transition-colors">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
                id="csv-upload"
              />
              <label
                htmlFor="csv-upload"
                className="cursor-pointer flex flex-col items-center"
              >
                <Upload className="h-10 w-10 text-slate-400 mb-3" />
                <span className="text-slate-700 font-medium">Click to upload CSV</span>
                <span className="text-sm text-slate-500 mt-1">or drag and drop</span>
              </label>
            </div>

            {error && (
              <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                {error}
              </div>
            )}

            <div className="mt-6 p-4 bg-slate-50 rounded-lg">
              <h3 className="font-medium text-slate-900 mb-2">Required CSV Columns:</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li><code className="bg-slate-200 px-1 rounded">customer_name</code> - Customer's full name</li>
                <li><code className="bg-slate-200 px-1 rounded">customer_email</code> - Email for tracking updates</li>
                <li><code className="bg-slate-200 px-1 rounded">customer_address</code> - Street address</li>
                <li><code className="bg-slate-200 px-1 rounded">customer_city</code> - City</li>
                <li><code className="bg-slate-200 px-1 rounded">customer_country</code> - Country</li>
                <li><code className="bg-slate-200 px-1 rounded">order_reference</code> - Original order ID from webshop</li>
              </ul>
              <button
                onClick={downloadSampleCsv}
                className="mt-4 inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium text-sm"
              >
                <Download className="h-4 w-4" />
                Download Sample CSV
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 'preview' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">
                Preview Import ({orders.length} orders)
              </h2>
              <button
                onClick={resetImport}
                className="text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Order Ref</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Customer</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Email</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Address</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">City</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Country</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order, index) => (
                    <tr key={index} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-mono text-sm">{order.order_reference}</td>
                      <td className="px-4 py-3">{order.customer_name}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{order.customer_email}</td>
                      <td className="px-4 py-3 text-sm">{order.customer_address}</td>
                      <td className="px-4 py-3 text-sm">{order.customer_city}</td>
                      <td className="px-4 py-3 text-sm">{order.customer_country}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => removeOrder(index)}
                          className="text-slate-400 hover:text-red-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <button
              onClick={resetImport}
              className="px-6 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleImport}
              disabled={importing || orders.length === 0}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50"
            >
              {importing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Importing...
                </>
              ) : (
                <>
                  <Upload className="h-5 w-5" />
                  Import {orders.length} Orders
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {step === 'results' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <div className="text-center mb-6">
              {successCount === results.length ? (
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                  <Check className="h-8 w-8 text-emerald-600" />
                </div>
              ) : (
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                  <AlertCircle className="h-8 w-8 text-amber-600" />
                </div>
              )}
              <h2 className="text-xl font-semibold text-slate-900">
                Import Complete
              </h2>
              <p className="text-slate-600 mt-1">
                {successCount} of {results.length} orders imported successfully
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Order Ref</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Tracking Number</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {results.map((result, index) => (
                    <tr key={index}>
                      <td className="px-4 py-3 font-mono text-sm">{result.order_reference}</td>
                      <td className="px-4 py-3 font-mono font-medium text-emerald-600">
                        {result.tracking_number || '-'}
                      </td>
                      <td className="px-4 py-3">
                        {result.success ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600">
                            <Check className="h-4 w-4" />
                            Success
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-600">
                            <X className="h-4 w-4" />
                            {result.error}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <button
              onClick={resetImport}
              className="px-6 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Import More
            </button>
            <Link
              to="/admin/shipments"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              View Shipments
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
