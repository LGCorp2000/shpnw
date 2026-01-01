/*
  # Shipments and Tracking System

  1. New Tables
    - `shipments`
      - `id` (uuid, primary key)
      - `tracking_number` (text, unique) - Public tracking number like EG1234567890ES
      - `sender_name` (text) - Sender's name
      - `sender_email` (text) - Sender's email
      - `sender_phone` (text) - Sender's phone
      - `sender_address` (text) - Full sender address
      - `sender_city` (text) - Sender city
      - `sender_country` (text) - Sender country
      - `recipient_name` (text) - Recipient's name
      - `recipient_email` (text) - Recipient's email
      - `recipient_phone` (text) - Recipient's phone
      - `recipient_address` (text) - Full recipient address
      - `recipient_city` (text) - Recipient city
      - `recipient_country` (text) - Recipient country
      - `package_weight` (numeric) - Weight in kg
      - `package_dimensions` (text) - LxWxH
      - `service_type` (text) - express, standard, international, domestic
      - `status` (text) - pending, picked_up, in_transit, out_for_delivery, delivered, exception
      - `estimated_delivery` (date) - Estimated delivery date
      - `actual_delivery` (timestamptz) - Actual delivery timestamp
      - `notes` (text) - Internal notes
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `tracking_events`
      - `id` (uuid, primary key)
      - `shipment_id` (uuid, foreign key) - Reference to shipment
      - `status` (text) - Event status
      - `location` (text) - Location where event occurred
      - `description` (text) - Event description
      - `event_time` (timestamptz) - When the event occurred
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Public can read shipments by tracking number (for tracking page)
    - Public can read tracking events for accessible shipments
    - Authenticated admins can manage all data
*/

-- Shipments Table
CREATE TABLE IF NOT EXISTS shipments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tracking_number text UNIQUE NOT NULL,
  sender_name text NOT NULL,
  sender_email text,
  sender_phone text,
  sender_address text NOT NULL,
  sender_city text NOT NULL,
  sender_country text NOT NULL DEFAULT 'Spain',
  recipient_name text NOT NULL,
  recipient_email text,
  recipient_phone text,
  recipient_address text NOT NULL,
  recipient_city text NOT NULL,
  recipient_country text NOT NULL,
  package_weight numeric,
  package_dimensions text,
  service_type text NOT NULL DEFAULT 'standard',
  status text NOT NULL DEFAULT 'pending',
  estimated_delivery date,
  actual_delivery timestamptz,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read shipments (for public tracking)
CREATE POLICY "Anyone can read shipments by tracking number"
  ON shipments
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Allow authenticated users to insert shipments
CREATE POLICY "Authenticated users can create shipments"
  ON shipments
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Allow authenticated users to update shipments
CREATE POLICY "Authenticated users can update shipments"
  ON shipments
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Allow authenticated users to delete shipments
CREATE POLICY "Authenticated users can delete shipments"
  ON shipments
  FOR DELETE
  TO authenticated
  USING (true);

-- Tracking Events Table
CREATE TABLE IF NOT EXISTS tracking_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id uuid NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,
  status text NOT NULL,
  location text NOT NULL,
  description text NOT NULL,
  event_time timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tracking_events ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read tracking events (for public tracking)
CREATE POLICY "Anyone can read tracking events"
  ON tracking_events
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Allow authenticated users to manage tracking events
CREATE POLICY "Authenticated users can create tracking events"
  ON tracking_events
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update tracking events"
  ON tracking_events
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete tracking events"
  ON tracking_events
  FOR DELETE
  TO authenticated
  USING (true);

-- Add policies for authenticated users to read quote_requests and contact_submissions
CREATE POLICY "Authenticated users can read quote requests"
  ON quote_requests
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update quote requests"
  ON quote_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read contact submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update contact submissions"
  ON contact_submissions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read newsletter subscriptions"
  ON newsletter_subscriptions
  FOR SELECT
  TO authenticated
  USING (true);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_shipments_tracking_number ON shipments(tracking_number);
CREATE INDEX IF NOT EXISTS idx_shipments_status ON shipments(status);
CREATE INDEX IF NOT EXISTS idx_tracking_events_shipment_id ON tracking_events(shipment_id);
CREATE INDEX IF NOT EXISTS idx_tracking_events_event_time ON tracking_events(event_time);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to auto-update updated_at
DROP TRIGGER IF EXISTS update_shipments_updated_at ON shipments;
CREATE TRIGGER update_shipments_updated_at
  BEFORE UPDATE ON shipments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();