import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  full_name: string;
  created_at: string;
  updated_at: string;
};

export type Animal = {
  id: string;
  owner_id: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  gender: 'male' | 'female';
  bio: string;
  photo_url: string;
  looking_for: 'breeding' | 'companionship' | 'both';
  location: string;
  created_at: string;
  updated_at: string;
};

export type Swipe = {
  id: string;
  swiper_animal_id: string;
  swiped_animal_id: string;
  action: 'like' | 'pass';
  created_at: string;
};

export type Message = {
  id: string;
  sender_id: string;
  recipient_id: string;
  sender_animal_id: string;
  recipient_animal_id: string;
  content: string;
  created_at: string;
};
