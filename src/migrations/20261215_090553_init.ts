import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "baovethanglong"."enum_quote_requests_status" AS ENUM('new', 'contacted', 'surveyed', 'quoted', 'won', 'lost');
  CREATE TYPE "baovethanglong"."enum_quote_requests_kind" AS ENUM('quote', 'quick', 'contact');
  CREATE TYPE "baovethanglong"."enum_quote_requests_service" AS ENUM('bao-ve-muc-tieu-co-dinh', 'bao-ve-su-kien', 'ap-tai-hang-hoa', 'bao-ve-ngan-hang', 'bao-ve-yeu-nhan-vip', 'dao-tao-nghiep-vu-bao-ve', 'khac');
  CREATE TYPE "baovethanglong"."enum_quote_requests_contact_preference" AS ENUM('phone', 'zalo', 'email');
  CREATE TYPE "baovethanglong"."enum_applications_status" AS ENUM('new', 'called', 'interview', 'hired', 'rejected');
  CREATE TYPE "baovethanglong"."enum_jobs_status" AS ENUM('open', 'closed');
  CREATE TYPE "baovethanglong"."enum_jobs_type" AS ENUM('chinh-thuc', 'thoi-vu', 'su-kien');
  CREATE TYPE "baovethanglong"."enum_services_icon" AS ENUM('building-2', 'calendar-check', 'truck', 'landmark', 'user-check', 'graduation-cap', 'shield-check');
  CREATE TYPE "baovethanglong"."enum_projects_category" AS ENUM('nha-may', 'toa-nha', 'su-kien', 'ngan-hang', 'khach-san', 'vip');
  CREATE TYPE "baovethanglong"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "baovethanglong"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "baovethanglong"."enum_users_roles" AS ENUM('admin', 'editor', 'sales', 'hr');
  CREATE TYPE "baovethanglong"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "baovethanglong"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "baovethanglong"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TABLE "baovethanglong"."quote_requests_internal_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar NOT NULL,
  	"at" timestamp(3) with time zone
  );
  
  CREATE TABLE "baovethanglong"."quote_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "baovethanglong"."enum_quote_requests_status" DEFAULT 'new',
  	"assignee_id" integer,
  	"kind" "baovethanglong"."enum_quote_requests_kind" DEFAULT 'quote',
  	"service" "baovethanglong"."enum_quote_requests_service",
  	"name" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"company" varchar,
  	"email" varchar,
  	"contact_preference" "baovethanglong"."enum_quote_requests_contact_preference",
  	"details_target_type" varchar,
  	"details_address" varchar,
  	"details_posts" numeric,
  	"details_shifts" numeric,
  	"details_start_date" timestamp(3) with time zone,
  	"details_duration" varchar,
  	"message" varchar,
  	"tracking_page" varchar,
  	"tracking_utm_source" varchar,
  	"tracking_utm_medium" varchar,
  	"tracking_utm_campaign" varchar,
  	"consent" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."applications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "baovethanglong"."enum_applications_status" DEFAULT 'new',
  	"job_id" integer,
  	"name" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"birth_year" numeric,
  	"area" varchar,
  	"height" numeric,
  	"weight" numeric,
  	"message" varchar,
  	"cv_id" integer,
  	"hr_notes" varchar,
  	"consent" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."jobs_responsibilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."jobs_requirements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."jobs_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"status" "baovethanglong"."enum_jobs_status" DEFAULT 'open',
  	"type" "baovethanglong"."enum_jobs_type" DEFAULT 'chinh-thuc' NOT NULL,
  	"deadline" timestamp(3) with time zone,
  	"location" varchar NOT NULL,
  	"quantity" numeric,
  	"salary_min" numeric,
  	"salary_max" numeric,
  	"salary_text" varchar,
  	"summary" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."cv_files" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "baovethanglong"."services_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."services_scope" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."services_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "baovethanglong"."services_equipment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."services_standards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."services_pricing_factors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "baovethanglong"."services_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"order" numeric DEFAULT 0,
  	"icon" "baovethanglong"."enum_services_icon" DEFAULT 'shield-check',
  	"short_description" varchar NOT NULL,
  	"hero_image_id" integer,
  	"intro" varchar,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "baovethanglong"."projects_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"featured" boolean DEFAULT false,
  	"category" "baovethanglong"."enum_projects_category" NOT NULL,
  	"client" varchar,
  	"location" varchar,
  	"guards" numeric,
  	"schedule" varchar,
  	"year" numeric,
  	"duration" varchar,
  	"excerpt" varchar,
  	"cover_image_id" integer,
  	"challenge" varchar,
  	"solution" varchar,
  	"result" varchar,
  	"testimonial_quote" varchar,
  	"testimonial_author" varchar,
  	"testimonial_position" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "baovethanglong"."posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"published_at" timestamp(3) with time zone,
  	"category_id" integer,
  	"author_id" integer,
  	"reading_time" numeric,
  	"excerpt" varchar,
  	"cover_image_id" integer,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "baovethanglong"."enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "baovethanglong"."posts_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "baovethanglong"."_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_category_id" integer,
  	"version_author_id" integer,
  	"version_reading_time" numeric,
  	"version_excerpt" varchar,
  	"version_cover_image_id" integer,
  	"version_content" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "baovethanglong"."enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "baovethanglong"."_posts_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "baovethanglong"."categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"position" varchar,
  	"company" varchar,
  	"content" varchar NOT NULL,
  	"avatar_id" integer,
  	"rating" numeric DEFAULT 5,
  	"verified" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."clients" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer,
  	"website" varchar,
  	"order" numeric DEFAULT 0,
  	"visible" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar
  );
  
  CREATE TABLE "baovethanglong"."users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "baovethanglong"."enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "baovethanglong"."payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "baovethanglong"."enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "baovethanglong"."enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "baovethanglong"."payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "baovethanglong"."enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"quote_requests_id" integer,
  	"applications_id" integer,
  	"jobs_id" integer,
  	"cv_files_id" integer,
  	"services_id" integer,
  	"projects_id" integer,
  	"posts_id" integer,
  	"categories_id" integer,
  	"testimonials_id" integer,
  	"clients_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "baovethanglong"."payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "baovethanglong"."payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."site_settings_hotlines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."site_settings_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."site_settings_licenses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "baovethanglong"."site_settings_quote_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."site_settings_application_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL
  );
  
  CREATE TABLE "baovethanglong"."site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"legal_name" varchar DEFAULT 'Công ty CP Dịch vụ Bảo vệ Thăng Long',
  	"brand_name" varchar DEFAULT 'Bảo Vệ Thăng Long',
  	"tagline" varchar DEFAULT 'Đạo đức – Sức khỏe – Chuyên nghiệp',
  	"tax_code" varchar,
  	"license_number" varchar DEFAULT '85/GXN',
  	"address" varchar DEFAULT '160/7/10 Đường số 4, P. An Hội Đông, TP.HCM',
  	"map_embed_url" varchar,
  	"latitude" numeric,
  	"longitude" numeric,
  	"working_hours" varchar DEFAULT 'Phục vụ 24/7, kể cả ngày lễ',
  	"founded_year" numeric,
  	"email" varchar DEFAULT 'thanglong.gpcn.bca@gmail.com',
  	"zalo_phone" varchar DEFAULT '0981165566',
  	"facebook_url" varchar DEFAULT 'https://www.facebook.com/baovethanglongTPHCM',
  	"profile_pdf_id" integer,
  	"response_time" varchar DEFAULT '30 phút',
  	"zalo_enabled" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "baovethanglong"."quote_requests_internal_notes" ADD CONSTRAINT "quote_requests_internal_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."quote_requests" ADD CONSTRAINT "quote_requests_assignee_id_users_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "baovethanglong"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."applications" ADD CONSTRAINT "applications_job_id_jobs_id_fk" FOREIGN KEY ("job_id") REFERENCES "baovethanglong"."jobs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."applications" ADD CONSTRAINT "applications_cv_id_cv_files_id_fk" FOREIGN KEY ("cv_id") REFERENCES "baovethanglong"."cv_files"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."jobs_responsibilities" ADD CONSTRAINT "jobs_responsibilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."jobs_requirements" ADD CONSTRAINT "jobs_requirements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."jobs_benefits" ADD CONSTRAINT "jobs_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."jobs" ADD CONSTRAINT "jobs_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services_audiences" ADD CONSTRAINT "services_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services_scope" ADD CONSTRAINT "services_scope_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services_process" ADD CONSTRAINT "services_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services_equipment" ADD CONSTRAINT "services_equipment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services_standards" ADD CONSTRAINT "services_standards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services_pricing_factors" ADD CONSTRAINT "services_pricing_factors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services_faq" ADD CONSTRAINT "services_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services" ADD CONSTRAINT "services_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services" ADD CONSTRAINT "services_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services_rels" ADD CONSTRAINT "services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."services_rels" ADD CONSTRAINT "services_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "baovethanglong"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."projects_metrics" ADD CONSTRAINT "projects_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."projects" ADD CONSTRAINT "projects_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."projects" ADD CONSTRAINT "projects_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "baovethanglong"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."projects_rels" ADD CONSTRAINT "projects_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."projects_rels" ADD CONSTRAINT "projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "baovethanglong"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."posts" ADD CONSTRAINT "posts_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "baovethanglong"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."posts" ADD CONSTRAINT "posts_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "baovethanglong"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."posts" ADD CONSTRAINT "posts_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."posts_texts" ADD CONSTRAINT "posts_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "baovethanglong"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "baovethanglong"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."_posts_v" ADD CONSTRAINT "_posts_v_version_category_id_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "baovethanglong"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."_posts_v" ADD CONSTRAINT "_posts_v_version_author_id_users_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "baovethanglong"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."_posts_v" ADD CONSTRAINT "_posts_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."_posts_v" ADD CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."_posts_v_texts" ADD CONSTRAINT "_posts_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "baovethanglong"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."testimonials" ADD CONSTRAINT "testimonials_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."clients" ADD CONSTRAINT "clients_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "baovethanglong"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "baovethanglong"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_quote_requests_fk" FOREIGN KEY ("quote_requests_id") REFERENCES "baovethanglong"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_applications_fk" FOREIGN KEY ("applications_id") REFERENCES "baovethanglong"."applications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "baovethanglong"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cv_files_fk" FOREIGN KEY ("cv_files_id") REFERENCES "baovethanglong"."cv_files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "baovethanglong"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "baovethanglong"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "baovethanglong"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "baovethanglong"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "baovethanglong"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "baovethanglong"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "baovethanglong"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "baovethanglong"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "baovethanglong"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "baovethanglong"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."site_settings_hotlines" ADD CONSTRAINT "site_settings_hotlines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."site_settings_stats" ADD CONSTRAINT "site_settings_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."site_settings_licenses" ADD CONSTRAINT "site_settings_licenses_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baovethanglong"."site_settings_licenses" ADD CONSTRAINT "site_settings_licenses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."site_settings_quote_emails" ADD CONSTRAINT "site_settings_quote_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."site_settings_application_emails" ADD CONSTRAINT "site_settings_application_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "baovethanglong"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baovethanglong"."site_settings" ADD CONSTRAINT "site_settings_profile_pdf_id_media_id_fk" FOREIGN KEY ("profile_pdf_id") REFERENCES "baovethanglong"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "quote_requests_internal_notes_order_idx" ON "baovethanglong"."quote_requests_internal_notes" USING btree ("_order");
  CREATE INDEX "quote_requests_internal_notes_parent_id_idx" ON "baovethanglong"."quote_requests_internal_notes" USING btree ("_parent_id");
  CREATE INDEX "quote_requests_status_idx" ON "baovethanglong"."quote_requests" USING btree ("status");
  CREATE INDEX "quote_requests_assignee_idx" ON "baovethanglong"."quote_requests" USING btree ("assignee_id");
  CREATE INDEX "quote_requests_updated_at_idx" ON "baovethanglong"."quote_requests" USING btree ("updated_at");
  CREATE INDEX "quote_requests_created_at_idx" ON "baovethanglong"."quote_requests" USING btree ("created_at");
  CREATE INDEX "applications_status_idx" ON "baovethanglong"."applications" USING btree ("status");
  CREATE INDEX "applications_job_idx" ON "baovethanglong"."applications" USING btree ("job_id");
  CREATE INDEX "applications_cv_idx" ON "baovethanglong"."applications" USING btree ("cv_id");
  CREATE INDEX "applications_updated_at_idx" ON "baovethanglong"."applications" USING btree ("updated_at");
  CREATE INDEX "applications_created_at_idx" ON "baovethanglong"."applications" USING btree ("created_at");
  CREATE INDEX "jobs_responsibilities_order_idx" ON "baovethanglong"."jobs_responsibilities" USING btree ("_order");
  CREATE INDEX "jobs_responsibilities_parent_id_idx" ON "baovethanglong"."jobs_responsibilities" USING btree ("_parent_id");
  CREATE INDEX "jobs_requirements_order_idx" ON "baovethanglong"."jobs_requirements" USING btree ("_order");
  CREATE INDEX "jobs_requirements_parent_id_idx" ON "baovethanglong"."jobs_requirements" USING btree ("_parent_id");
  CREATE INDEX "jobs_benefits_order_idx" ON "baovethanglong"."jobs_benefits" USING btree ("_order");
  CREATE INDEX "jobs_benefits_parent_id_idx" ON "baovethanglong"."jobs_benefits" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "jobs_slug_idx" ON "baovethanglong"."jobs" USING btree ("slug");
  CREATE INDEX "jobs_meta_meta_image_idx" ON "baovethanglong"."jobs" USING btree ("meta_image_id");
  CREATE INDEX "jobs_updated_at_idx" ON "baovethanglong"."jobs" USING btree ("updated_at");
  CREATE INDEX "jobs_created_at_idx" ON "baovethanglong"."jobs" USING btree ("created_at");
  CREATE INDEX "cv_files_updated_at_idx" ON "baovethanglong"."cv_files" USING btree ("updated_at");
  CREATE INDEX "cv_files_created_at_idx" ON "baovethanglong"."cv_files" USING btree ("created_at");
  CREATE UNIQUE INDEX "cv_files_filename_idx" ON "baovethanglong"."cv_files" USING btree ("filename");
  CREATE INDEX "services_audiences_order_idx" ON "baovethanglong"."services_audiences" USING btree ("_order");
  CREATE INDEX "services_audiences_parent_id_idx" ON "baovethanglong"."services_audiences" USING btree ("_parent_id");
  CREATE INDEX "services_scope_order_idx" ON "baovethanglong"."services_scope" USING btree ("_order");
  CREATE INDEX "services_scope_parent_id_idx" ON "baovethanglong"."services_scope" USING btree ("_parent_id");
  CREATE INDEX "services_process_order_idx" ON "baovethanglong"."services_process" USING btree ("_order");
  CREATE INDEX "services_process_parent_id_idx" ON "baovethanglong"."services_process" USING btree ("_parent_id");
  CREATE INDEX "services_equipment_order_idx" ON "baovethanglong"."services_equipment" USING btree ("_order");
  CREATE INDEX "services_equipment_parent_id_idx" ON "baovethanglong"."services_equipment" USING btree ("_parent_id");
  CREATE INDEX "services_standards_order_idx" ON "baovethanglong"."services_standards" USING btree ("_order");
  CREATE INDEX "services_standards_parent_id_idx" ON "baovethanglong"."services_standards" USING btree ("_parent_id");
  CREATE INDEX "services_pricing_factors_order_idx" ON "baovethanglong"."services_pricing_factors" USING btree ("_order");
  CREATE INDEX "services_pricing_factors_parent_id_idx" ON "baovethanglong"."services_pricing_factors" USING btree ("_parent_id");
  CREATE INDEX "services_faq_order_idx" ON "baovethanglong"."services_faq" USING btree ("_order");
  CREATE INDEX "services_faq_parent_id_idx" ON "baovethanglong"."services_faq" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_slug_idx" ON "baovethanglong"."services" USING btree ("slug");
  CREATE INDEX "services_hero_image_idx" ON "baovethanglong"."services" USING btree ("hero_image_id");
  CREATE INDEX "services_meta_meta_image_idx" ON "baovethanglong"."services" USING btree ("meta_image_id");
  CREATE INDEX "services_updated_at_idx" ON "baovethanglong"."services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "baovethanglong"."services" USING btree ("created_at");
  CREATE INDEX "services_rels_order_idx" ON "baovethanglong"."services_rels" USING btree ("order");
  CREATE INDEX "services_rels_parent_idx" ON "baovethanglong"."services_rels" USING btree ("parent_id");
  CREATE INDEX "services_rels_path_idx" ON "baovethanglong"."services_rels" USING btree ("path");
  CREATE INDEX "services_rels_media_id_idx" ON "baovethanglong"."services_rels" USING btree ("media_id");
  CREATE INDEX "projects_metrics_order_idx" ON "baovethanglong"."projects_metrics" USING btree ("_order");
  CREATE INDEX "projects_metrics_parent_id_idx" ON "baovethanglong"."projects_metrics" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "baovethanglong"."projects" USING btree ("slug");
  CREATE INDEX "projects_cover_image_idx" ON "baovethanglong"."projects" USING btree ("cover_image_id");
  CREATE INDEX "projects_meta_meta_image_idx" ON "baovethanglong"."projects" USING btree ("meta_image_id");
  CREATE INDEX "projects_updated_at_idx" ON "baovethanglong"."projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "baovethanglong"."projects" USING btree ("created_at");
  CREATE INDEX "projects_rels_order_idx" ON "baovethanglong"."projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "baovethanglong"."projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "baovethanglong"."projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_services_id_idx" ON "baovethanglong"."projects_rels" USING btree ("services_id");
  CREATE INDEX "projects_rels_media_id_idx" ON "baovethanglong"."projects_rels" USING btree ("media_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "baovethanglong"."posts" USING btree ("slug");
  CREATE INDEX "posts_category_idx" ON "baovethanglong"."posts" USING btree ("category_id");
  CREATE INDEX "posts_author_idx" ON "baovethanglong"."posts" USING btree ("author_id");
  CREATE INDEX "posts_cover_image_idx" ON "baovethanglong"."posts" USING btree ("cover_image_id");
  CREATE INDEX "posts_meta_meta_image_idx" ON "baovethanglong"."posts" USING btree ("meta_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "baovethanglong"."posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "baovethanglong"."posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "baovethanglong"."posts" USING btree ("_status");
  CREATE INDEX "posts_texts_order_parent" ON "baovethanglong"."posts_texts" USING btree ("order","parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "baovethanglong"."_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "baovethanglong"."_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_category_idx" ON "baovethanglong"."_posts_v" USING btree ("version_category_id");
  CREATE INDEX "_posts_v_version_version_author_idx" ON "baovethanglong"."_posts_v" USING btree ("version_author_id");
  CREATE INDEX "_posts_v_version_version_cover_image_idx" ON "baovethanglong"."_posts_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "baovethanglong"."_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "baovethanglong"."_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "baovethanglong"."_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "baovethanglong"."_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "baovethanglong"."_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "baovethanglong"."_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "baovethanglong"."_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_texts_order_parent" ON "baovethanglong"."_posts_v_texts" USING btree ("order","parent_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "baovethanglong"."categories" USING btree ("slug");
  CREATE INDEX "categories_updated_at_idx" ON "baovethanglong"."categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "baovethanglong"."categories" USING btree ("created_at");
  CREATE INDEX "testimonials_avatar_idx" ON "baovethanglong"."testimonials" USING btree ("avatar_id");
  CREATE INDEX "testimonials_updated_at_idx" ON "baovethanglong"."testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "baovethanglong"."testimonials" USING btree ("created_at");
  CREATE INDEX "clients_logo_idx" ON "baovethanglong"."clients" USING btree ("logo_id");
  CREATE INDEX "clients_updated_at_idx" ON "baovethanglong"."clients" USING btree ("updated_at");
  CREATE INDEX "clients_created_at_idx" ON "baovethanglong"."clients" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "baovethanglong"."media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "baovethanglong"."media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "baovethanglong"."media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "baovethanglong"."media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "baovethanglong"."media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "baovethanglong"."media" USING btree ("sizes_hero_filename");
  CREATE INDEX "users_roles_order_idx" ON "baovethanglong"."users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "baovethanglong"."users_roles" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "baovethanglong"."users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "baovethanglong"."users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "baovethanglong"."users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "baovethanglong"."users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "baovethanglong"."users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "baovethanglong"."payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "baovethanglong"."payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "baovethanglong"."payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "baovethanglong"."payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "baovethanglong"."payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "baovethanglong"."payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "baovethanglong"."payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "baovethanglong"."payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "baovethanglong"."payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "baovethanglong"."payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "baovethanglong"."payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "baovethanglong"."payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "baovethanglong"."payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "baovethanglong"."payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "baovethanglong"."payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_quote_requests_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("quote_requests_id");
  CREATE INDEX "payload_locked_documents_rels_applications_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("applications_id");
  CREATE INDEX "payload_locked_documents_rels_jobs_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("jobs_id");
  CREATE INDEX "payload_locked_documents_rels_cv_files_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("cv_files_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_clients_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("clients_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "baovethanglong"."payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "baovethanglong"."payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "baovethanglong"."payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "baovethanglong"."payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "baovethanglong"."payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "baovethanglong"."payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "baovethanglong"."payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "baovethanglong"."payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "baovethanglong"."payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "baovethanglong"."payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_settings_hotlines_order_idx" ON "baovethanglong"."site_settings_hotlines" USING btree ("_order");
  CREATE INDEX "site_settings_hotlines_parent_id_idx" ON "baovethanglong"."site_settings_hotlines" USING btree ("_parent_id");
  CREATE INDEX "site_settings_stats_order_idx" ON "baovethanglong"."site_settings_stats" USING btree ("_order");
  CREATE INDEX "site_settings_stats_parent_id_idx" ON "baovethanglong"."site_settings_stats" USING btree ("_parent_id");
  CREATE INDEX "site_settings_licenses_order_idx" ON "baovethanglong"."site_settings_licenses" USING btree ("_order");
  CREATE INDEX "site_settings_licenses_parent_id_idx" ON "baovethanglong"."site_settings_licenses" USING btree ("_parent_id");
  CREATE INDEX "site_settings_licenses_image_idx" ON "baovethanglong"."site_settings_licenses" USING btree ("image_id");
  CREATE INDEX "site_settings_quote_emails_order_idx" ON "baovethanglong"."site_settings_quote_emails" USING btree ("_order");
  CREATE INDEX "site_settings_quote_emails_parent_id_idx" ON "baovethanglong"."site_settings_quote_emails" USING btree ("_parent_id");
  CREATE INDEX "site_settings_application_emails_order_idx" ON "baovethanglong"."site_settings_application_emails" USING btree ("_order");
  CREATE INDEX "site_settings_application_emails_parent_id_idx" ON "baovethanglong"."site_settings_application_emails" USING btree ("_parent_id");
  CREATE INDEX "site_settings_profile_pdf_idx" ON "baovethanglong"."site_settings" USING btree ("profile_pdf_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "baovethanglong"."quote_requests_internal_notes" CASCADE;
  DROP TABLE "baovethanglong"."quote_requests" CASCADE;
  DROP TABLE "baovethanglong"."applications" CASCADE;
  DROP TABLE "baovethanglong"."jobs_responsibilities" CASCADE;
  DROP TABLE "baovethanglong"."jobs_requirements" CASCADE;
  DROP TABLE "baovethanglong"."jobs_benefits" CASCADE;
  DROP TABLE "baovethanglong"."jobs" CASCADE;
  DROP TABLE "baovethanglong"."cv_files" CASCADE;
  DROP TABLE "baovethanglong"."services_audiences" CASCADE;
  DROP TABLE "baovethanglong"."services_scope" CASCADE;
  DROP TABLE "baovethanglong"."services_process" CASCADE;
  DROP TABLE "baovethanglong"."services_equipment" CASCADE;
  DROP TABLE "baovethanglong"."services_standards" CASCADE;
  DROP TABLE "baovethanglong"."services_pricing_factors" CASCADE;
  DROP TABLE "baovethanglong"."services_faq" CASCADE;
  DROP TABLE "baovethanglong"."services" CASCADE;
  DROP TABLE "baovethanglong"."services_rels" CASCADE;
  DROP TABLE "baovethanglong"."projects_metrics" CASCADE;
  DROP TABLE "baovethanglong"."projects" CASCADE;
  DROP TABLE "baovethanglong"."projects_rels" CASCADE;
  DROP TABLE "baovethanglong"."posts" CASCADE;
  DROP TABLE "baovethanglong"."posts_texts" CASCADE;
  DROP TABLE "baovethanglong"."_posts_v" CASCADE;
  DROP TABLE "baovethanglong"."_posts_v_texts" CASCADE;
  DROP TABLE "baovethanglong"."categories" CASCADE;
  DROP TABLE "baovethanglong"."testimonials" CASCADE;
  DROP TABLE "baovethanglong"."clients" CASCADE;
  DROP TABLE "baovethanglong"."media" CASCADE;
  DROP TABLE "baovethanglong"."users_roles" CASCADE;
  DROP TABLE "baovethanglong"."users_sessions" CASCADE;
  DROP TABLE "baovethanglong"."users" CASCADE;
  DROP TABLE "baovethanglong"."payload_kv" CASCADE;
  DROP TABLE "baovethanglong"."payload_jobs_log" CASCADE;
  DROP TABLE "baovethanglong"."payload_jobs" CASCADE;
  DROP TABLE "baovethanglong"."payload_locked_documents" CASCADE;
  DROP TABLE "baovethanglong"."payload_locked_documents_rels" CASCADE;
  DROP TABLE "baovethanglong"."payload_preferences" CASCADE;
  DROP TABLE "baovethanglong"."payload_preferences_rels" CASCADE;
  DROP TABLE "baovethanglong"."payload_migrations" CASCADE;
  DROP TABLE "baovethanglong"."site_settings_hotlines" CASCADE;
  DROP TABLE "baovethanglong"."site_settings_stats" CASCADE;
  DROP TABLE "baovethanglong"."site_settings_licenses" CASCADE;
  DROP TABLE "baovethanglong"."site_settings_quote_emails" CASCADE;
  DROP TABLE "baovethanglong"."site_settings_application_emails" CASCADE;
  DROP TABLE "baovethanglong"."site_settings" CASCADE;
  DROP TYPE "baovethanglong"."enum_quote_requests_status";
  DROP TYPE "baovethanglong"."enum_quote_requests_kind";
  DROP TYPE "baovethanglong"."enum_quote_requests_service";
  DROP TYPE "baovethanglong"."enum_quote_requests_contact_preference";
  DROP TYPE "baovethanglong"."enum_applications_status";
  DROP TYPE "baovethanglong"."enum_jobs_status";
  DROP TYPE "baovethanglong"."enum_jobs_type";
  DROP TYPE "baovethanglong"."enum_services_icon";
  DROP TYPE "baovethanglong"."enum_projects_category";
  DROP TYPE "baovethanglong"."enum_posts_status";
  DROP TYPE "baovethanglong"."enum__posts_v_version_status";
  DROP TYPE "baovethanglong"."enum_users_roles";
  DROP TYPE "baovethanglong"."enum_payload_jobs_log_task_slug";
  DROP TYPE "baovethanglong"."enum_payload_jobs_log_state";
  DROP TYPE "baovethanglong"."enum_payload_jobs_task_slug";`)
}
