import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "baovethanglong"."enum_industries_icon" AS ENUM('building-2', 'calendar-check', 'truck', 'landmark', 'user-check', 'graduation-cap', 'shield-check');
  CREATE TABLE "baovethanglong"."industries_pain_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."industries_solutions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "baovethanglong"."industries_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."industries_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."industries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"nav_label" varchar NOT NULL,
  	"keyword" varchar,
  	"order" numeric DEFAULT 0,
  	"icon" "baovethanglong"."enum_industries_icon" DEFAULT 'shield-check',
  	"hero_image_id" integer,
  	"intro" varchar NOT NULL,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."industries_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"media_id" integer
  );
  
  ALTER TABLE "baovethanglong"."quote_requests" ADD COLUMN "tracking_utm_term" varchar;
  ALTER TABLE "baovethanglong"."quote_requests" ADD COLUMN "tracking_gclid" varchar;
  ALTER TABLE "baovethanglong"."quote_requests" ADD COLUMN "tracking_landing_page" varchar;
  ALTER TABLE "baovethanglong"."quote_requests" ADD COLUMN "tracking_referrer" varchar;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD COLUMN "industries_id" integer;
  ALTER TABLE "baovethanglong"."industries_pain_points" ADD CONSTRAINT "industries_pain_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."industries_solutions" ADD CONSTRAINT "industries_solutions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."industries_checklist" ADD CONSTRAINT "industries_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."industries_faq" ADD CONSTRAINT "industries_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."industries" ADD CONSTRAINT "industries_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."industries" ADD CONSTRAINT "industries_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."industries_rels" ADD CONSTRAINT "industries_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "baovethanglong"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."industries_rels" ADD CONSTRAINT "industries_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."industries_rels" ADD CONSTRAINT "industries_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "baovethanglong"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "industries_pain_points_order_idx" ON "baovethanglong"."industries_pain_points" USING btree ("_order");
  CREATE INDEX "industries_pain_points_parent_id_idx" ON "baovethanglong"."industries_pain_points" USING btree ("_parent_id");
  CREATE INDEX "industries_solutions_order_idx" ON "baovethanglong"."industries_solutions" USING btree ("_order");
  CREATE INDEX "industries_solutions_parent_id_idx" ON "baovethanglong"."industries_solutions" USING btree ("_parent_id");
  CREATE INDEX "industries_checklist_order_idx" ON "baovethanglong"."industries_checklist" USING btree ("_order");
  CREATE INDEX "industries_checklist_parent_id_idx" ON "baovethanglong"."industries_checklist" USING btree ("_parent_id");
  CREATE INDEX "industries_faq_order_idx" ON "baovethanglong"."industries_faq" USING btree ("_order");
  CREATE INDEX "industries_faq_parent_id_idx" ON "baovethanglong"."industries_faq" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "industries_slug_idx" ON "baovethanglong"."industries" USING btree ("slug");
  CREATE INDEX "industries_hero_image_idx" ON "baovethanglong"."industries" USING btree ("hero_image_id");
  CREATE INDEX "industries_meta_meta_image_idx" ON "baovethanglong"."industries" USING btree ("meta_image_id");
  CREATE INDEX "industries_updated_at_idx" ON "baovethanglong"."industries" USING btree ("updated_at");
  CREATE INDEX "industries_created_at_idx" ON "baovethanglong"."industries" USING btree ("created_at");
  CREATE INDEX "industries_rels_order_idx" ON "baovethanglong"."industries_rels" USING btree ("order");
  CREATE INDEX "industries_rels_parent_idx" ON "baovethanglong"."industries_rels" USING btree ("parent_id");
  CREATE INDEX "industries_rels_path_idx" ON "baovethanglong"."industries_rels" USING btree ("path");
  CREATE INDEX "industries_rels_services_id_idx" ON "baovethanglong"."industries_rels" USING btree ("services_id");
  CREATE INDEX "industries_rels_media_id_idx" ON "baovethanglong"."industries_rels" USING btree ("media_id");
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "baovethanglong"."industries"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_industries_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("industries_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "baovethanglong"."industries_pain_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "baovethanglong"."industries_solutions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "baovethanglong"."industries_checklist" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "baovethanglong"."industries_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "baovethanglong"."industries" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "baovethanglong"."industries_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "baovethanglong"."industries_pain_points" CASCADE;
  DROP TABLE "baovethanglong"."industries_solutions" CASCADE;
  DROP TABLE "baovethanglong"."industries_checklist" CASCADE;
  DROP TABLE "baovethanglong"."industries_faq" CASCADE;
  DROP TABLE "baovethanglong"."industries" CASCADE;
  DROP TABLE "baovethanglong"."industries_rels" CASCADE;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_industries_fk";
  
  DROP INDEX "baovethanglong"."payload_locked_documents_rels_industries_id_idx";
  ALTER TABLE "baovethanglong"."quote_requests" DROP COLUMN "tracking_utm_term";
  ALTER TABLE "baovethanglong"."quote_requests" DROP COLUMN "tracking_gclid";
  ALTER TABLE "baovethanglong"."quote_requests" DROP COLUMN "tracking_landing_page";
  ALTER TABLE "baovethanglong"."quote_requests" DROP COLUMN "tracking_referrer";
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" DROP COLUMN "industries_id";
  DROP TYPE "baovethanglong"."enum_industries_icon";`)
}
