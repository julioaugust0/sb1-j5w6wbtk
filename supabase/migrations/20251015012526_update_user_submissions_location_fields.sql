/*
  # Update User Submissions Table - Location Fields

  1. Changes
    - Remove `cep` column
    - Add `state` column (text) - Brazilian state code (UF)
    - Add `city` column (text) - City name
    
  2. Notes
    - Using safe migration practices with conditional checks
    - No data loss as this is a new application
*/

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'user_submissions' AND column_name = 'cep'
  ) THEN
    ALTER TABLE user_submissions DROP COLUMN cep;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'user_submissions' AND column_name = 'state'
  ) THEN
    ALTER TABLE user_submissions ADD COLUMN state text;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'user_submissions' AND column_name = 'city'
  ) THEN
    ALTER TABLE user_submissions ADD COLUMN city text;
  END IF;
END $$;