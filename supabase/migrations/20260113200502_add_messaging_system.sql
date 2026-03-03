/*
  # Add Real-Time Messaging System

  ## Overview
  This migration adds support for real-time messaging between matched animal owners.
  Messages are only visible to owners of animals that have mutually liked each other.

  ## New Tables

  ### `messages`
  Stores direct messages between matched users
  - `id` (uuid, primary key)
  - `sender_id` (uuid, references auth.users) - User sending the message
  - `recipient_id` (uuid, references auth.users) - User receiving the message
  - `sender_animal_id` (uuid, references animals) - Animal doing the swiping
  - `recipient_animal_id` (uuid, references animals) - Animal being swiped on
  - `content` (text) - Message text
  - `created_at` (timestamptz)
  - Ensures messages can only be sent between users with matching animals

  ## Security
  - Enable RLS on messages table
  - Users can only send messages if they have a matching animal
  - Users can only view messages for their own matches
  - Users can only update/delete their own messages

  ## Indexes
  - Index on (sender_id, recipient_id) for conversation lookup
  - Index on created_at for ordering
  - Index on sender_animal_id and recipient_animal_id for match verification
*/

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  recipient_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  sender_animal_id uuid NOT NULL REFERENCES animals(id) ON DELETE CASCADE,
  recipient_animal_id uuid NOT NULL REFERENCES animals(id) ON DELETE CASCADE,
  content text NOT NULL,
  created_at timestamptz DEFAULT now(),
  CHECK (sender_id != recipient_id),
  CHECK (sender_animal_id != recipient_animal_id)
);

CREATE INDEX IF NOT EXISTS idx_messages_sender_recipient ON messages(sender_id, recipient_id);
CREATE INDEX IF NOT EXISTS idx_messages_recipient ON messages(recipient_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_sender_animal ON messages(sender_animal_id);
CREATE INDEX IF NOT EXISTS idx_messages_recipient_animal ON messages(recipient_animal_id);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can send messages to matched users"
  ON messages FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = sender_id
    AND
    EXISTS (
      SELECT 1 FROM swipes s1
      WHERE s1.swiper_animal_id = sender_animal_id
      AND s1.swiped_animal_id = recipient_animal_id
      AND s1.action = 'like'
      AND EXISTS (
        SELECT 1 FROM swipes s2
        WHERE s2.swiper_animal_id = recipient_animal_id
        AND s2.swiped_animal_id = sender_animal_id
        AND s2.action = 'like'
      )
    )
  );

CREATE POLICY "Users can view their own sent messages"
  ON messages FOR SELECT
  TO authenticated
  USING (
    auth.uid() = sender_id
    OR
    auth.uid() = recipient_id
  );

CREATE POLICY "Users can delete their own messages"
  ON messages FOR DELETE
  TO authenticated
  USING (auth.uid() = sender_id);
