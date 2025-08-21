-- Add new columns to member table
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "emergency_contact_name" text;
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "emergency_contact_phone" text;
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "emergency_contact_relationship" text;
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "baptism_date" date;
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "baptism_location" text;
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "education" text;
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "occupation" text;
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "skills" text[];
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "profile_picture_url" text;
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "spouse_id" uuid REFERENCES "member"("id");
ALTER TABLE "member" ADD COLUMN IF NOT EXISTS "parent_id" uuid REFERENCES "member"("id");

-- Create member document table
CREATE TABLE IF NOT EXISTS "member_document" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "member_id" uuid NOT NULL REFERENCES "member"("id") ON DELETE CASCADE,
    "document_type" text NOT NULL, -- baptism_certificate, id_document, etc.
    "file_url" text NOT NULL,
    "file_name" text NOT NULL,
    "file_type" text NOT NULL,
    "uploaded_by" uuid NOT NULL REFERENCES "user"("id"),
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

-- Create member history table
CREATE TABLE IF NOT EXISTS "member_history" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "member_id" uuid NOT NULL REFERENCES "member"("id") ON DELETE CASCADE,
    "history_type" text NOT NULL, -- status_change, ministry_change, etc.
    "old_value" text,
    "new_value" text,
    "notes" text,
    "created_by" uuid NOT NULL REFERENCES "user"("id"),
    "created_at" timestamp DEFAULT now() NOT NULL
);

-- Create member training table
CREATE TABLE IF NOT EXISTS "member_training" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "member_id" uuid NOT NULL REFERENCES "member"("id") ON DELETE CASCADE,
    "training_name" text NOT NULL,
    "training_type" text NOT NULL,
    "start_date" date NOT NULL,
    "end_date" date,
    "status" text NOT NULL, -- completed, in_progress, etc.
    "certificate_url" text,
    "notes" text,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

-- Create member contribution table
CREATE TABLE IF NOT EXISTS "member_contribution" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "member_id" uuid NOT NULL REFERENCES "member"("id") ON DELETE CASCADE,
    "contribution_type" text NOT NULL, -- tithe, offering, project, etc.
    "amount" decimal(10,2) NOT NULL,
    "date" date NOT NULL,
    "payment_method" text NOT NULL,
    "reference_number" text,
    "notes" text,
    "recorded_by" uuid NOT NULL REFERENCES "user"("id"),
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

-- Add indexes for better query performance
CREATE INDEX IF NOT EXISTS "idx_member_document_member_id" ON "member_document"("member_id");
CREATE INDEX IF NOT EXISTS "idx_member_history_member_id" ON "member_history"("member_id");
CREATE INDEX IF NOT EXISTS "idx_member_training_member_id" ON "member_training"("member_id");
CREATE INDEX IF NOT EXISTS "idx_member_contribution_member_id" ON "member_contribution"("member_id");
CREATE INDEX IF NOT EXISTS "idx_member_contribution_date" ON "member_contribution"("date"); 