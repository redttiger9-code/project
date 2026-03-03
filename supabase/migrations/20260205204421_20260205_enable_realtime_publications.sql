/*
  # Enable Realtime Publications for Messages

  ## Overview
  This migration ensures that the messages and conversations tables are properly configured for real-time subscriptions.
  In Supabase, tables must be included in the "realtime" publication to enable real-time updates via subscriptions.

  ## Changes
  1. Ensure messages table is included in realtime publication for INSERT events
  2. Ensure conversations table is included in realtime publication for UPDATE events

  ## Why This Is Needed
  Without these publications, Supabase won't broadcast INSERT/UPDATE events to subscribed clients,
  even if the subscription is set up correctly on the client side.
*/

-- Enable realtime for messages table
DO $$
BEGIN
  -- Add messages table to realtime publication if not already there
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' 
    AND tablename = 'messages'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE messages;
    RAISE NOTICE 'Added messages table to realtime publication';
  END IF;

  -- Add conversations table to realtime publication if not already there
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' 
    AND tablename = 'conversations'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE conversations;
    RAISE NOTICE 'Added conversations table to realtime publication';
  END IF;
END $$;
