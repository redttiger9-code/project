/*
  # Create Conversations Table

  ## Overview
  Creates a conversations table to properly track active conversations between matched users.
  This enables efficient querying of conversations and real-time updates for the messages tab.

  ## New Tables

  ### `conversations`
  - `id` (uuid, primary key)
  - `user1_id` (uuid, references auth.users) - First user (always lower UUID)
  - `user2_id` (uuid, references auth.users) - Second user (always higher UUID)
  - `animal1_id` (uuid, references animals) - Animal for user1
  - `animal2_id` (uuid, references animals) - Animal for user2
  - `last_message` (text, nullable) - Latest message content
  - `last_message_at` (timestamptz, nullable) - Timestamp of latest message
  - `created_at` (timestamptz) - When conversation started
  - `updated_at` (timestamptz) - Last update

  ## Security
  - Enable RLS on conversations table
  - Users can only view conversations where they are user1 or user2
  - Users must have a mutual match to create/view conversations

  ## Indexes
  - Composite index on (user1_id, user2_id) for efficient lookups
  - Index on created_at for ordering
  - Separate indexes on user1_id and user2_id for user-specific queries

  ## Important Notes
  1. user1_id is always < user2_id to ensure consistent conversation records
  2. Conversations are created on first message and updated on subsequent messages
  3. Both users share the same conversation record
*/

CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user1_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  user2_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  animal1_id uuid NOT NULL REFERENCES animals(id) ON DELETE CASCADE,
  animal2_id uuid NOT NULL REFERENCES animals(id) ON DELETE CASCADE,
  last_message text,
  last_message_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CHECK (user1_id < user2_id),
  CHECK (user1_id != user2_id),
  UNIQUE(user1_id, user2_id)
);

CREATE INDEX IF NOT EXISTS idx_conversations_user1 ON conversations(user1_id);
CREATE INDEX IF NOT EXISTS idx_conversations_user2 ON conversations(user2_id);
CREATE INDEX IF NOT EXISTS idx_conversations_users ON conversations(user1_id, user2_id);
CREATE INDEX IF NOT EXISTS idx_conversations_updated_at ON conversations(updated_at DESC);

ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their conversations"
  ON conversations FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user1_id OR auth.uid() = user2_id
  );

CREATE POLICY "Users can create conversations with matched users"
  ON conversations FOR INSERT
  TO authenticated
  WITH CHECK (
    (auth.uid() = user1_id OR auth.uid() = user2_id)
    AND
    EXISTS (
      SELECT 1 FROM swipes s1
      WHERE s1.swiper_animal_id = animal1_id
      AND s1.swiped_animal_id = animal2_id
      AND s1.action = 'like'
      AND EXISTS (
        SELECT 1 FROM swipes s2
        WHERE s2.swiper_animal_id = animal2_id
        AND s2.swiped_animal_id = animal1_id
        AND s2.action = 'like'
      )
    )
  );

CREATE POLICY "Users can update their conversations"
  ON conversations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user1_id OR auth.uid() = user2_id)
  WITH CHECK (auth.uid() = user1_id OR auth.uid() = user2_id);

-- Add conversation_id to messages table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'messages' AND column_name = 'conversation_id'
  ) THEN
    ALTER TABLE messages ADD COLUMN conversation_id uuid REFERENCES conversations(id) ON DELETE CASCADE;
    CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id);
  END IF;
END $$;