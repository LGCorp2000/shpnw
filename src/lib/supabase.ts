import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface QuoteRequest {
  id?: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  origin_city: string;
  origin_country: string;
  destination_city: string;
  destination_country: string;
  package_weight: number;
  package_dimensions?: string;
  service_type: 'express' | 'standard' | 'international' | 'domestic';
  message?: string;
  status?: string;
  created_at?: string;
}

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status?: string;
  created_at?: string;
}

export interface NewsletterSubscription {
  id?: string;
  email: string;
  subscribed_at?: string;
  is_active?: boolean;
}

export interface Shipment {
  id?: string;
  tracking_number: string;
  sender_name: string;
  sender_email?: string;
  sender_phone?: string;
  sender_address: string;
  sender_city: string;
  sender_country: string;
  recipient_name: string;
  recipient_email?: string;
  recipient_phone?: string;
  recipient_address: string;
  recipient_city: string;
  recipient_country: string;
  package_weight?: number;
  package_dimensions?: string;
  service_type: string;
  status: string;
  estimated_delivery?: string;
  actual_delivery?: string;
  notes?: string;
  email_sent_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface TrackingEvent {
  id?: string;
  shipment_id: string;
  status: string;
  location: string;
  description: string;
  event_time: string;
  created_at?: string;
}

export interface EmailLog {
  id: string;
  template_id?: string;
  to_email: string;
  to_name?: string;
  from_email: string;
  from_name?: string;
  subject: string;
  status: 'queued' | 'sending' | 'sent' | 'delivered' | 'bounced' | 'complained' | 'failed';
  provider_id?: string;
  provider: string;
  metadata?: Record<string, unknown>;
  error_message?: string;
  attempts: number;
  sent_at?: string;
  delivered_at?: string;
  opened_at?: string;
  clicked_at?: string;
  created_at: string;
}

export interface EmailUnsubscribe {
  id: string;
  email: string;
  reason?: string;
  category?: string;
  unsubscribed_at: string;
  source: 'link' | 'manual' | 'bounce' | 'complaint' | 'api';
}

export interface EmailBounce {
  id: string;
  email: string;
  bounce_type: 'hard' | 'soft' | 'complaint';
  bounce_subtype?: string;
  provider_data?: Record<string, unknown>;
  email_log_id?: string;
  created_at: string;
}

export async function submitQuoteRequest(data: QuoteRequest) {
  const { error } = await supabase.from('quote_requests').insert([data]);
  if (error) throw error;
  return true;
}

export async function submitContactForm(data: ContactSubmission) {
  const { error } = await supabase.from('contact_submissions').insert([data]);
  if (error) throw error;
  return true;
}

export async function subscribeToNewsletter(email: string) {
  const { error } = await supabase
    .from('newsletter_subscriptions')
    .insert([{ email }]);
  if (error) {
    if (error.code === '23505') {
      throw new Error('This email is already subscribed');
    }
    throw error;
  }
  return true;
}

export async function trackShipment(trackingNumber: string) {
  const { data: shipment, error: shipmentError } = await supabase
    .from('shipments')
    .select('*')
    .eq('tracking_number', trackingNumber.toUpperCase())
    .maybeSingle();

  if (shipmentError) throw shipmentError;
  if (!shipment) return null;

  const { data: events, error: eventsError } = await supabase
    .from('tracking_events')
    .select('*')
    .eq('shipment_id', shipment.id)
    .order('event_time', { ascending: false });

  if (eventsError) throw eventsError;

  return { shipment, events: events || [] };
}

export function generateTrackingNumber(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'EG';
  for (let i = 0; i < 10; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result + 'ES';
}
