/*
  # Express Global SL Database Schema

  1. New Tables
    - `quote_requests`
      - `id` (uuid, primary key)
      - `name` (text) - Customer name
      - `email` (text) - Customer email
      - `phone` (text) - Customer phone
      - `company` (text, nullable) - Company name
      - `origin_city` (text) - Pickup city
      - `origin_country` (text) - Pickup country
      - `destination_city` (text) - Delivery city
      - `destination_country` (text) - Delivery country
      - `package_weight` (numeric) - Weight in kg
      - `package_dimensions` (text, nullable) - LxWxH dimensions
      - `service_type` (text) - express, standard, international, domestic
      - `message` (text, nullable) - Additional details
      - `status` (text) - pending, reviewed, quoted, completed
      - `created_at` (timestamptz)

    - `contact_submissions`
      - `id` (uuid, primary key)
      - `name` (text) - Sender name
      - `email` (text) - Sender email
      - `phone` (text, nullable) - Sender phone
      - `subject` (text) - Message subject
      - `message` (text) - Message content
      - `status` (text) - new, read, replied
      - `created_at` (timestamptz)

    - `newsletter_subscriptions`
      - `id` (uuid, primary key)
      - `email` (text, unique) - Subscriber email
      - `subscribed_at` (timestamptz)
      - `is_active` (boolean) - Subscription status

  2. Security
    - Enable RLS on all tables
    - Add policies for anonymous insert (public form submissions)
*/

-- Quote Requests Table
CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  company text,
  origin_city text NOT NULL,
  origin_country text NOT NULL,
  destination_city text NOT NULL,
  destination_country text NOT NULL,
  package_weight numeric NOT NULL,
  package_dimensions text,
  service_type text NOT NULL DEFAULT 'standard',
  message text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous quote submissions"
  ON quote_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Contact Submissions Table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous contact submissions"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Newsletter Subscriptions Table
CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  subscribed_at timestamptz DEFAULT now(),
  is_active boolean DEFAULT true
);

ALTER TABLE newsletter_subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous newsletter signups"
  ON newsletter_subscriptions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS idx_quote_requests_email ON quote_requests(email);
CREATE INDEX IF NOT EXISTS idx_quote_requests_status ON quote_requests(status);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscriptions_email ON newsletter_subscriptions(email);