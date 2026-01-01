/*
  # Remove Sender Location Fields

  1. Changes
    - Make sender_address, sender_city, and sender_country nullable
    - These fields are no longer needed as the sender is always "NextCorp C.V. (NextBricks)"
  
  2. Notes
    - Existing data will be preserved
    - Forms will no longer require these fields
*/

ALTER TABLE shipments 
  ALTER COLUMN sender_address DROP NOT NULL,
  ALTER COLUMN sender_city DROP NOT NULL,
  ALTER COLUMN sender_country DROP NOT NULL;