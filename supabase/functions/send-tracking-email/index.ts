import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface EmailRequest {
  shipment_ids?: string[];
  send_to_all?: boolean;
}

interface Shipment {
  id: string;
  tracking_number: string;
  recipient_name: string;
  recipient_email: string;
  recipient_city: string;
  recipient_country: string;
  status: string;
  estimated_delivery?: string;
  order_reference?: string;
}

const statusLabels: Record<string, string> = {
  order_received: 'Order Received',
  picked_up: 'Picked Up',
  in_transit: 'In Transit',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  exception: 'Delivery Exception',
};

const statusColors: Record<string, string> = {
  order_received: '#64748b',
  picked_up: '#3b82f6',
  in_transit: '#f59e0b',
  out_for_delivery: '#14b8a6',
  delivered: '#10b981',
  exception: '#ef4444',
};

function generatePlainText(shipment: Shipment, trackingUrl: string, unsubscribeUrl: string): string {
  const statusLabel = statusLabels[shipment.status] || shipment.status;

  let text = `Hello ${shipment.recipient_name},

We have an update on your shipment.

TRACKING NUMBER: ${shipment.tracking_number}
STATUS: ${statusLabel}
DESTINATION: ${shipment.recipient_city}, ${shipment.recipient_country}`;

  if (shipment.order_reference) {
    text += `\nORDER REFERENCE: ${shipment.order_reference}`;
  }

  if (shipment.estimated_delivery) {
    text += `\nESTIMATED DELIVERY: ${new Date(shipment.estimated_delivery).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}`;
  }

  text += `

Track your package: ${trackingUrl}

Questions? Contact our support team:
tracking@express-global.org

---
Express Global Shipping
This is an automated shipment notification.
To unsubscribe from tracking updates: ${unsubscribeUrl}`;

  return text;
}

function generateEmailHtml(shipment: Shipment, trackingUrl: string, unsubscribeUrl: string): string {
  const statusLabel = statusLabels[shipment.status] || shipment.status;
  const statusColor = statusColors[shipment.status] || '#059669';

  const progressSteps = [
    { key: 'order_received', label: 'Received' },
    { key: 'picked_up', label: 'Picked Up' },
    { key: 'in_transit', label: 'In Transit' },
    { key: 'out_for_delivery', label: 'Out for Delivery' },
    { key: 'delivered', label: 'Delivered' },
  ];

  const currentIndex = progressSteps.findIndex(s => s.key === shipment.status);
  const isException = shipment.status === 'exception';

  const progressHtml = progressSteps.map((step, index) => {
    let effectiveCurrentIndex = currentIndex;
    if (shipment.status === 'order_received') {
      effectiveCurrentIndex = 1;
    }

    const isCompleted = !isException && index < effectiveCurrentIndex;
    const isCurrent = !isException && index === currentIndex;

    let bgColor = '#e2e8f0';
    let textColor = '#94a3b8';
    let checkmark = '';

    if (isCompleted) {
      bgColor = '#10b981';
      textColor = '#10b981';
      checkmark = '<span style="color: white; font-size: 12px;">&#10003;</span>';
    } else if (isCurrent) {
      if (step.key === 'picked_up') {
        bgColor = '#10b981';
        textColor = '#10b981';
      } else if (step.key === 'in_transit') {
        bgColor = '#f59e0b';
        textColor = '#f59e0b';
      } else {
        bgColor = '#f59e0b';
        textColor = '#f59e0b';
      }
      checkmark = '<span style="color: white; font-size: 14px; font-weight: bold;">&#8226;</span>';
    }

    const fontWeight = isCurrent ? '700' : '400';

    return `
      <td style="text-align: center; padding: 0 4px;">
        <div style="width: 24px; height: 24px; border-radius: 50%; background-color: ${bgColor}; margin: 0 auto 6px auto; display: flex; align-items: center; justify-content: center;">
          ${checkmark}
        </div>
        <span style="font-size: 10px; color: ${textColor}; font-weight: ${fontWeight};">${step.label}</span>
      </td>
    `;
  }).join('');

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Shipment Update</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">

    <!-- Header -->
    <div style="background: linear-gradient(135deg, #059669 0%, #047857 100%); border-radius: 16px 16px 0 0; padding: 40px 32px; text-align: center;">
      <div style="margin-bottom: 16px;">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" style="display: inline-block;">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="3.27,6.96 12,12.01 20.73,6.96" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="12" y1="22.08" x2="12" y2="12" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">Express Global</h1>
      <p style="color: #a7f3d0; margin: 8px 0 0 0; font-size: 14px; font-weight: 500;">Shipment Update Notification</p>
    </div>

    <!-- Main Content -->
    <div style="background-color: #ffffff; padding: 40px 32px; border-left: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0;">
      <p style="color: #334155; font-size: 16px; margin: 0 0 8px 0;">Hello <strong>${shipment.recipient_name}</strong>,</p>
      <p style="color: #64748b; font-size: 15px; margin: 0 0 32px 0; line-height: 1.6;">
        Great news! We have an update on your package.
      </p>

      <!-- Status Badge -->
      <div style="text-align: center; margin-bottom: 32px;">
        <span style="display: inline-block; background-color: ${statusColor}15; color: ${statusColor}; padding: 12px 24px; border-radius: 100px; font-weight: 600; font-size: 16px; border: 2px solid ${statusColor}30;">
          ${isException ? '&#9888;' : '&#10003;'} ${statusLabel}
        </span>
      </div>

      <!-- Progress Tracker -->
      ${!isException ? `
      <table style="width: 100%; margin-bottom: 32px; border-collapse: collapse;">
        <tr>
          ${progressHtml}
        </tr>
      </table>
      ` : ''}

      <!-- Shipment Details Card -->
      <div style="background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%); border-radius: 12px; padding: 24px; margin-bottom: 32px; border: 1px solid #e2e8f0;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;">
              <span style="color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Tracking Number</span><br>
              <span style="color: #0f172a; font-size: 18px; font-weight: 700; font-family: 'SF Mono', Monaco, monospace; letter-spacing: 1px;">${shipment.tracking_number}</span>
            </td>
          </tr>
          ${shipment.order_reference ? `
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;">
              <span style="color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Order Reference</span><br>
              <span style="color: #0f172a; font-size: 16px; font-weight: 600;">${shipment.order_reference}</span>
            </td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;">
              <span style="color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Destination</span><br>
              <span style="color: #0f172a; font-size: 16px; font-weight: 500;">${shipment.recipient_city}, ${shipment.recipient_country}</span>
            </td>
          </tr>
          ${shipment.estimated_delivery ? `
          <tr>
            <td style="padding: 12px 0;">
              <span style="color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Estimated Delivery</span><br>
              <span style="color: #059669; font-size: 16px; font-weight: 600;">${new Date(shipment.estimated_delivery).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </td>
          </tr>
          ` : ''}
        </table>
      </div>

      <!-- CTA Button -->
      <div style="text-align: center;">
        <a href="${trackingUrl}" style="display: inline-block; background-color: #0f172a; color: #ffffff; text-decoration: none; padding: 18px 48px; border-radius: 50px; font-weight: 700; font-size: 15px; letter-spacing: 0.5px; text-transform: uppercase; border: 3px solid #059669; box-shadow: 0 0 0 4px rgba(5, 150, 105, 0.1);">
          \uD83D\uDCE6 View Tracking Details
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background-color: #f8fafc; padding: 32px; text-align: center; border-radius: 0 0 16px 16px; border: 1px solid #e2e8f0; border-top: none;">
      <p style="color: #475569; font-size: 14px; margin: 0 0 16px 0; font-weight: 500;">Need help with your delivery?</p>
      <p style="margin: 0;">
        <a href="mailto:tracking@express-global.org" style="color: #059669; text-decoration: none; font-size: 14px; font-weight: 500;">tracking@express-global.org</a>
      </p>
      <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #e2e8f0;">
        <p style="color: #94a3b8; font-size: 12px; margin: 0;">Express Global Shipping</p>
        <p style="color: #cbd5e1; font-size: 11px; margin: 8px 0 0 0;">This is an automated shipment notification.</p>
        <p style="margin: 12px 0 0 0;">
          <a href="${unsubscribeUrl}" style="color: #94a3b8; font-size: 11px; text-decoration: underline;">Unsubscribe from tracking updates</a>
        </p>
      </div>
    </div>

  </div>
</body>
</html>
  `;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const resendApiKey = Deno.env.get('RESEND_API_KEY');

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { shipment_ids, send_to_all }: EmailRequest = await req.json();

    let query = supabase
      .from('shipments')
      .select('id, tracking_number, recipient_name, recipient_email, recipient_city, recipient_country, status, estimated_delivery, order_reference')
      .not('recipient_email', 'is', null);

    if (!send_to_all && shipment_ids && shipment_ids.length > 0) {
      query = query.in('id', shipment_ids);
    } else if (send_to_all) {
      query = query.is('email_sent_at', null);
    }

    const { data: shipments, error: fetchError } = await query;

    if (fetchError) {
      throw new Error(`Failed to fetch shipments: ${fetchError.message}`);
    }

    if (!shipments || shipments.length === 0) {
      return new Response(
        JSON.stringify({ success: true, sent: 0, message: 'No shipments with email addresses found' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { data: unsubscribes } = await supabase
      .from('email_unsubscribes')
      .select('email');

    const unsubscribedEmails = new Set((unsubscribes || []).map(u => u.email.toLowerCase()));

    const { data: bounces } = await supabase
      .from('email_bounces')
      .select('email')
      .eq('bounce_type', 'hard');

    const hardBouncedEmails = new Set((bounces || []).map(b => b.email.toLowerCase()));

    const results: { email: string; success: boolean; error?: string; skipped?: string }[] = [];
    const baseUrl = 'https://express-global.org';
    const BATCH_SIZE = 5;
    const DELAY_BETWEEN_BATCHES = 1000;

    async function processShipment(shipment: Shipment): Promise<{ email: string; success: boolean; error?: string; skipped?: string }> {
      if (!shipment.recipient_email) {
        return { email: '', success: false, skipped: 'no_email' };
      }

      const emailLower = shipment.recipient_email.toLowerCase();

      if (unsubscribedEmails.has(emailLower)) {
        return { email: shipment.recipient_email, success: false, skipped: 'unsubscribed' };
      }

      if (hardBouncedEmails.has(emailLower)) {
        return { email: shipment.recipient_email, success: false, skipped: 'hard_bounce' };
      }

      const trackingUrl = `${baseUrl}/track?q=${shipment.tracking_number}`;
      const unsubscribeUrl = `${baseUrl}/unsubscribe?email=${encodeURIComponent(shipment.recipient_email)}&tracking=${shipment.tracking_number}`;
      const emailHtml = generateEmailHtml(shipment, trackingUrl, unsubscribeUrl);
      const emailText = generatePlainText(shipment, trackingUrl, unsubscribeUrl);
      const subjectLine = `Package from NextBricks - Tracking ${shipment.tracking_number}`;
      const fromEmail = 'Express Global SL <tracking@express-global.org>';

      try {
        let providerId: string | null = null;
        let emailStatus = 'sent';

        if (resendApiKey) {
          const emailResponse = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${resendApiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: fromEmail,
              reply_to: 'support@express-global.org',
              to: [shipment.recipient_email],
              subject: subjectLine,
              html: emailHtml,
              text: emailText,
              headers: {
                'List-Unsubscribe': `<${unsubscribeUrl}>, <mailto:unsubscribe@express-global.org?subject=Unsubscribe%20${shipment.tracking_number}>`,
                'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
                'X-Entity-Ref-ID': shipment.id,
                'Precedence': 'bulk',
                'X-Auto-Response-Suppress': 'OOF, AutoReply',
              },
            }),
          });

          if (!emailResponse.ok) {
            const errorData = await emailResponse.text();
            throw new Error(`Email API error: ${errorData}`);
          }

          const resendResult = await emailResponse.json();
          providerId = resendResult.id || null;
        } else {
          console.log(`[DEMO MODE] Would send email to: ${shipment.recipient_email}`);
          emailStatus = 'sent';
        }

        await supabase
          .from('email_logs')
          .insert({
            to_email: shipment.recipient_email,
            to_name: shipment.recipient_name,
            from_email: 'tracking@express-global.org',
            from_name: 'Express Global SL',
            subject: subjectLine,
            status: emailStatus,
            provider_id: providerId,
            provider: resendApiKey ? 'resend' : 'demo',
            metadata: { shipment_id: shipment.id, tracking_number: shipment.tracking_number },
            attempts: 1,
            sent_at: new Date().toISOString(),
          });

        await supabase
          .from('shipments')
          .update({ email_sent_at: new Date().toISOString() })
          .eq('id', shipment.id);

        return { email: shipment.recipient_email, success: true };

      } catch (emailError) {
        const errorMessage = emailError instanceof Error ? emailError.message : 'Unknown error';

        await supabase
          .from('email_logs')
          .insert({
            to_email: shipment.recipient_email,
            to_name: shipment.recipient_name,
            from_email: 'tracking@express-global.org',
            from_name: 'Express Global SL',
            subject: subjectLine,
            status: 'failed',
            provider: resendApiKey ? 'resend' : 'demo',
            metadata: { shipment_id: shipment.id, tracking_number: shipment.tracking_number },
            error_message: errorMessage,
            attempts: 1,
          });

        return { email: shipment.recipient_email, success: false, error: errorMessage };
      }
    }

    const validShipments = shipments.filter(s => s.recipient_email) as Shipment[];

    for (let i = 0; i < validShipments.length; i += BATCH_SIZE) {
      const batch = validShipments.slice(i, i + BATCH_SIZE);
      const batchResults = await Promise.all(batch.map(processShipment));
      results.push(...batchResults.filter(r => r.email));

      if (i + BATCH_SIZE < validShipments.length && resendApiKey) {
        await new Promise(resolve => setTimeout(resolve, DELAY_BETWEEN_BATCHES));
      }
    }

    const successCount = results.filter(r => r.success).length;
    const skippedCount = results.filter(r => r.skipped).length;

    return new Response(
      JSON.stringify({
        success: true,
        sent: successCount,
        skipped: skippedCount,
        total: results.length,
        results,
        demo_mode: !resendApiKey
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error sending tracking emails:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});