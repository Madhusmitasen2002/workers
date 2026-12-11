ALTER TABLE "user" ADD COLUMN "role" text DEFAULT 'worker' NOT NULL;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "work_category" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "shift_preference" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "date_of_birth" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "experience_years" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "bio" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "emergency_contact_name" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "emergency_contact_phone" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "upi_id" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "profile_completed" boolean DEFAULT false NOT NULL;