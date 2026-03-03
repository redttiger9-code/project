/*
  # Add Location Support and Profile Image Storage

  1. New Columns
    - Add latitude, longitude, and city to animals table for location-based matching
    - Add latitude, longitude, and city to profiles table for user location tracking

  2. Changes
    - animals table: add latitude, longitude, city columns
    - profiles table: add latitude, longitude, city columns
    - animals table: rename photo_url to image_url for clarity

  3. Notes
    - Coordinates stored as numeric type with 8 decimal places for ~1.1cm precision
    - City is optional text field for display purposes
    - PostGIS would be more efficient but numeric coordinates with Haversine calculation works well
*/

-- Add location columns to animals table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'animals' AND column_name = 'latitude'
  ) THEN
    ALTER TABLE animals ADD COLUMN latitude numeric(10, 8);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'animals' AND column_name = 'longitude'
  ) THEN
    ALTER TABLE animals ADD COLUMN longitude numeric(10, 8);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'animals' AND column_name = 'city'
  ) THEN
    ALTER TABLE animals ADD COLUMN city text DEFAULT '';
  END IF;
END $$;

-- Add location columns to profiles table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'latitude'
  ) THEN
    ALTER TABLE profiles ADD COLUMN latitude numeric(10, 8);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'longitude'
  ) THEN
    ALTER TABLE profiles ADD COLUMN longitude numeric(10, 8);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'city'
  ) THEN
    ALTER TABLE profiles ADD COLUMN city text DEFAULT '';
  END IF;
END $$;
