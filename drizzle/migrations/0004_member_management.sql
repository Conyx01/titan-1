-- Drop existing tables if they exist
DROP TABLE IF EXISTS "member_ministry" CASCADE;
DROP TABLE IF EXISTS "member_cell_group" CASCADE;
DROP TABLE IF EXISTS "member_document" CASCADE;
DROP TABLE IF EXISTS "member_history" CASCADE;
DROP TABLE IF EXISTS "member_training" CASCADE;
DROP TABLE IF EXISTS "member_contribution" CASCADE;

-- Update member table
ALTER TABLE "member" 
  DROP COLUMN IF EXISTS "emergency_contact_name",
  DROP COLUMN IF EXISTS "emergency_contact_phone",
  DROP COLUMN IF EXISTS "emergency_contact_relationship",
  DROP COLUMN IF EXISTS "baptism_date",
  DROP COLUMN IF EXISTS "baptism_location",
  DROP COLUMN IF EXISTS "education",
  DROP COLUMN IF EXISTS "occupation",
  DROP COLUMN IF EXISTS "skills",
  DROP COLUMN IF EXISTS "profile_picture_url",
  DROP COLUMN IF EXISTS "spouse_id",
  DROP COLUMN IF EXISTS "parent_id",
  DROP COLUMN IF EXISTS "marital_status",
  DROP COLUMN IF EXISTS "address",
  DROP COLUMN IF EXISTS "phone";

ALTER TABLE "member"
  ADD COLUMN IF NOT EXISTS "phone_number" text UNIQUE,
  ADD COLUMN IF NOT EXISTS "home_address" text,
  ADD COLUMN IF NOT EXISTS "baptism_status" boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS "age_group" text NOT NULL DEFAULT 'adult',
  ADD COLUMN IF NOT EXISTS "cell_group_id" uuid REFERENCES "cell_group"("id"),
  ADD COLUMN IF NOT EXISTS "ministry_id" uuid REFERENCES "ministry"("id");

-- Update cell_group table
ALTER TABLE "cell_group"
  ADD COLUMN IF NOT EXISTS "leader_id" uuid REFERENCES "member"("id");

-- Update ministry table
ALTER TABLE "ministry"
  ADD COLUMN IF NOT EXISTS "leader_id" uuid REFERENCES "member"("id");

-- Create leadership_role table
CREATE TABLE IF NOT EXISTS "leadership_role" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "member_id" uuid NOT NULL REFERENCES "member"("id") ON DELETE CASCADE,
  "role_type" text NOT NULL,
  "entity_id" uuid NOT NULL,
  "entity_type" text NOT NULL,
  "start_date" date NOT NULL DEFAULT CURRENT_DATE,
  "end_date" date,
  "status" text NOT NULL DEFAULT 'active',
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

-- Add indexes
CREATE INDEX IF NOT EXISTS "idx_member_cell_group" ON "member"("cell_group_id");
CREATE INDEX IF NOT EXISTS "idx_member_ministry" ON "member"("ministry_id");
CREATE INDEX IF NOT EXISTS "idx_leadership_role_member" ON "leadership_role"("member_id");
CREATE INDEX IF NOT EXISTS "idx_leadership_role_entity" ON "leadership_role"("entity_id");
CREATE INDEX IF NOT EXISTS "idx_leadership_role_status" ON "leadership_role"("status"); 