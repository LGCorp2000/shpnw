/*
  # Add Order Received Status

  1. Changes
    - Rename 'pending' status to 'order_received' throughout the system
    - This represents the initial status when an order is first received
    - Update existing records to use new status name
  
  2. Notes
    - This migration safely renames the status value
    - All existing 'pending' shipments will become 'order_received'
*/

-- Update existing shipments with pending status
UPDATE shipments 
SET status = 'order_received' 
WHERE status = 'pending';

-- Update existing tracking events with pending status
UPDATE tracking_events 
SET status = 'order_received' 
WHERE status = 'pending';