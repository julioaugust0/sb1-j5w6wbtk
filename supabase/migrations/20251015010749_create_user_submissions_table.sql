/*
  # Create User Submissions Table

  1. New Tables
    - `user_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `name` (text) - User's first name
      - `contact` (text) - Email or WhatsApp contact
      - `cep` (text) - Postal code for location
      - `monthly_income` (numeric) - Total family monthly income
      - `household_size` (integer) - Number of people in household
      - `has_children` (boolean) - Has children under 18
      - `is_pregnant` (boolean) - Is pregnant
      - `is_senior` (boolean) - Is over 60 years old
      - `has_pcd` (boolean) - Has person with disability in household
      - `employment_status` (text) - Current employment situation
      - `has_cadunico` (text) - CadÚnico registration status (yes/no/unknown)
      - `created_at` (timestamptz) - Timestamp of submission
      
  2. Security
    - Enable RLS on `user_submissions` table
    - Add policy for public insert access (users can submit without authentication)
*/

CREATE TABLE IF NOT EXISTS user_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  contact text NOT NULL,
  cep text NOT NULL,
  monthly_income numeric NOT NULL,
  household_size integer NOT NULL,
  has_children boolean DEFAULT false,
  is_pregnant boolean DEFAULT false,
  is_senior boolean DEFAULT false,
  has_pcd boolean DEFAULT false,
  employment_status text NOT NULL,
  has_cadunico text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE user_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit their information"
  ON user_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);