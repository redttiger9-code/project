/*
  # AnimalDateFinder Database Schema

  ## Overview
  This migration creates the complete database schema for AnimalDateFinder,
  a Tinder-like app for animals to find breeding or companionship matches.

  ## New Tables
  
  ### `profiles`
  Extends auth.users with additional user information
  - `id` (uuid, primary key, references auth.users)
  - `full_name` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### `animals`
  Stores animal profiles created by users
  - `id` (uuid, primary key)
  - `owner_id` (uuid, references profiles)
  - `name` (text) - Animal's name
  - `species` (text) - Dog, Cat, etc.
  - `breed` (text) - Specific breed
  - `age` (integer) - Age in years
  - `gender` (text) - Male or Female
  - `bio` (text) - Description
  - `photo_url` (text) - Profile photo
  - `looking_for` (text) - 'breeding' or 'companionship'
  - `location` (text) - General location
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### `swipes`
  Tracks swipe actions (like or pass)
  - `id` (uuid, primary key)
  - `swiper_animal_id` (uuid, references animals) - Animal doing the swiping
  - `swiped_animal_id` (uuid, references animals) - Animal being swiped on
  - `action` (text) - 'like' or 'pass'
  - `created_at` (timestamptz)
  - Unique constraint on (swiper_animal_id, swiped_animal_id)
  
  ## Security
  - Enable RLS on all tables
  - Profiles: Users can read all profiles, but only update their own
  - Animals: Users can read all animals, but only create/update/delete their own
  - Swipes: Users can create swipes for their own animals and read swipes involving their animals
  
  ## Indexes
  - Index on animals.owner_id for faster owner lookups
  - Index on swipes for match detection
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  full_name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create animals table
CREATE TABLE IF NOT EXISTS animals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  species text NOT NULL,
  breed text DEFAULT '',
  age integer NOT NULL,
  gender text NOT NULL CHECK (gender IN ('male', 'female')),
  bio text DEFAULT '',
  photo_url text DEFAULT '',
  looking_for text NOT NULL CHECK (looking_for IN ('breeding', 'companionship', 'both')),
  location text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create swipes table
CREATE TABLE IF NOT EXISTS swipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  swiper_animal_id uuid NOT NULL REFERENCES animals(id) ON DELETE CASCADE,
  swiped_animal_id uuid NOT NULL REFERENCES animals(id) ON DELETE CASCADE,
  action text NOT NULL CHECK (action IN ('like', 'pass')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(swiper_animal_id, swiped_animal_id),
  CHECK (swiper_animal_id != swiped_animal_id)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_animals_owner_id ON animals(owner_id);
CREATE INDEX IF NOT EXISTS idx_swipes_swiper ON swipes(swiper_animal_id);
CREATE INDEX IF NOT EXISTS idx_swipes_swiped ON swipes(swiped_animal_id);
CREATE INDEX IF NOT EXISTS idx_swipes_action ON swipes(action);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE animals ENABLE ROW LEVEL SECURITY;
ALTER TABLE swipes ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Animals policies
CREATE POLICY "Anyone can view all animals"
  ON animals FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create animals for themselves"
  ON animals FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update their own animals"
  ON animals FOR UPDATE
  TO authenticated
  USING (auth.uid() = owner_id)
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can delete their own animals"
  ON animals FOR DELETE
  TO authenticated
  USING (auth.uid() = owner_id);

-- Swipes policies
CREATE POLICY "Users can create swipes for their own animals"
  ON swipes FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM animals
      WHERE animals.id = swiper_animal_id
      AND animals.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can view swipes involving their animals"
  ON swipes FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM animals
      WHERE animals.id = swiper_animal_id
      AND animals.owner_id = auth.uid()
    )
    OR
    EXISTS (
      SELECT 1 FROM animals
      WHERE animals.id = swiped_animal_id
      AND animals.owner_id = auth.uid()
    )
  );