/*
  # Add Order Reference to Shipments

  1. Changes
    - Add `order_reference` column to shipments table for linking to external webshop orders
    - Add `email_sent_at` column to track when tracking emails were last sent
    
  2. Notes
    - order_reference is optional and can store the original order ID from the webshop
    - email_sent_at helps prevent duplicate email sends
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'shipments' AND column_name = 'order_reference'
  ) THEN
    ALTER TABLE shipments ADD COLUMN order_reference text;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'shipments' AND column_name = 'email_sent_at'
  ) THEN
    ALTER TABLE shipments ADD COLUMN email_sent_at timestamptz;
  END IF;
END $$;