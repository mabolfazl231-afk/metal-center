-- 0018: مقاله‌های مرکز دانش: نشانی اختصاصی (اسلاگ)، سئو، ویدیو، رنگ و تاریخ نمایش
-- این فایل را یک‌بار در Supabase SQL Editor اجرا کن. دوباره اجرا کردنش مشکلی ندارد.

alter table public.articles
  add column if not exists slug text,
  add column if not exists meta_title text not null default '',
  add column if not exists meta_description text not null default '',
  add column if not exists video_url text not null default '',
  add column if not exists color text not null default '',
  add column if not exists date_label text not null default '';

-- مقاله‌های قبلی نشانی‌شان را از شناسه‌ی خودشان می‌گیرند تا لینک‌های قبلی کار کنند
update public.articles set slug = id::text where slug is null;

create unique index if not exists articles_slug_key on public.articles (slug);
