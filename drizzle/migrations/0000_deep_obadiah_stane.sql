DO $$ BEGIN
	CREATE TYPE "user_role" AS ENUM ('admin', 'user');
EXCEPTION
	WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
	CREATE TABLE IF NOT EXISTS "account" (
		"id" text PRIMARY KEY NOT NULL,
		"account_id" text NOT NULL,
		"provider_id" text NOT NULL,
		"user_id" uuid NOT NULL,
		"access_token" text,
		"refresh_token" text,
		"id_token" text,
		"access_token_expires_at" timestamp,
		"refresh_token_expires_at" timestamp,
		"scope" text,
		"password" text,
		"created_at" timestamp NOT NULL,
		"updated_at" timestamp NOT NULL
	);
EXCEPTION
	WHEN duplicate_table THEN null;
END $$;

DO $$ BEGIN
	CREATE TABLE IF NOT EXISTS "session" (
		"id" text PRIMARY KEY NOT NULL,
		"expires_at" timestamp NOT NULL,
		"token" text NOT NULL,
		"created_at" timestamp NOT NULL,
		"updated_at" timestamp NOT NULL,
		"ip_address" text,
		"user_agent" text,
		"user_id" uuid NOT NULL,
		CONSTRAINT "session_token_unique" UNIQUE("token")
	);
EXCEPTION
	WHEN duplicate_table THEN null;
END $$;

DO $$ BEGIN
	CREATE TABLE IF NOT EXISTS "user" (
		"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
		"name" text NOT NULL,
		"email" text NOT NULL,
		"email_verified" boolean NOT NULL,
		"image" text,
		"created_at" timestamp NOT NULL,
		"updated_at" timestamp NOT NULL,
		CONSTRAINT "user_email_unique" UNIQUE("email")
	);
EXCEPTION
	WHEN duplicate_table THEN null;
END $$;

DO $$ BEGIN
	CREATE TABLE IF NOT EXISTS "verification" (
		"id" text PRIMARY KEY NOT NULL,
		"identifier" text NOT NULL,
		"value" text NOT NULL,
		"expires_at" timestamp NOT NULL,
		"created_at" timestamp,
		"updated_at" timestamp
	);
EXCEPTION
	WHEN duplicate_table THEN null;
END $$;

DO $$ BEGIN
	ALTER TABLE "account" ADD CONSTRAINT IF NOT EXISTS "account_user_id_user_id_fk" 
	FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
	WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
	ALTER TABLE "session" ADD CONSTRAINT IF NOT EXISTS "session_user_id_user_id_fk" 
	FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
	WHEN duplicate_object THEN null;
END $$;