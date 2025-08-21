-- Add service type column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'service' AND column_name = 'type') THEN
        ALTER TABLE "service" ADD COLUMN "type" text NOT NULL DEFAULT 'First Service';
    END IF;
END $$;

-- Add service type check constraint if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE table_name = 'service' AND constraint_name = 'service_type_check'
    ) THEN
        ALTER TABLE "service" ADD CONSTRAINT "service_type_check" 
        CHECK ("type" IN ('First Service', 'Second Service', 'School of the Bible', 'Midweek', 'Combined Service'));
    END IF;
END $$;

-- Add requiresBreakdown column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'service' AND column_name = 'requires_breakdown') THEN
        ALTER TABLE "service" ADD COLUMN "requires_breakdown" boolean NOT NULL DEFAULT true;
    END IF;
END $$;

-- Update existing services with correct types
UPDATE "service" SET 
  "type" = CASE 
    WHEN "name" = 'First Service' THEN 'First Service'
    WHEN "name" = 'Second Service' THEN 'Second Service'
    WHEN "name" = 'School of Bible' THEN 'School of the Bible'
    WHEN "name" = 'Midweek' THEN 'Midweek'
    ELSE 'First Service'
  END,
  "requires_breakdown" = CASE 
    WHEN "name" IN ('School of the Bible', 'Midweek') THEN false
    ELSE true
  END;

-- Make type column not nullable after setting values
ALTER TABLE "service" ALTER COLUMN "type" DROP DEFAULT;

-- Modify attendance table to make breakdown fields nullable if they aren't already
DO $$ 
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'attendance' AND column_name = 'men_count' AND is_nullable = 'NO') THEN
        ALTER TABLE "attendance" ALTER COLUMN "men_count" DROP NOT NULL;
    END IF;
    
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'attendance' AND column_name = 'women_count' AND is_nullable = 'NO') THEN
        ALTER TABLE "attendance" ALTER COLUMN "women_count" DROP NOT NULL;
    END IF;
    
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'attendance' AND column_name = 'youth_count' AND is_nullable = 'NO') THEN
        ALTER TABLE "attendance" ALTER COLUMN "youth_count" DROP NOT NULL;
    END IF;
    
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'attendance' AND column_name = 'children_count' AND is_nullable = 'NO') THEN
        ALTER TABLE "attendance" ALTER COLUMN "children_count" DROP NOT NULL;
    END IF;
END $$;

-- Add check constraint for attendance breakdown if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE table_name = 'attendance' AND constraint_name = 'attendance_breakdown_check'
    ) THEN
        ALTER TABLE "attendance" ADD CONSTRAINT "attendance_breakdown_check" 
        CHECK (
            (SELECT "requires_breakdown" FROM "service" WHERE "service"."id" = "attendance"."service_id") = false 
            OR (
                "men_count" IS NOT NULL AND 
                "women_count" IS NOT NULL AND 
                "youth_count" IS NOT NULL AND 
                "children_count" IS NOT NULL
            )
        );
    END IF;
END $$; 