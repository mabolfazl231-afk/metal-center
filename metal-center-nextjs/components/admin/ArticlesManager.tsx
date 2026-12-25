"use client";

import CrudManager, { type CrudConfig } from "@/components/admin/CrudManager";

// نشانی اختصاصی مقاله: از عنوان ساخته می‌شود، اگر کاربر خودش نوشته باشد همان را تمیز می‌کند
function slugify(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    // حروف و عددهای انگلیسی و فارسی/عربی و خط تیره؛ بقیه‌ی نشانه‌ها حذف می‌شوند
    .replace(/[^a-z0-9\u0600-\u06FF\u200c-]+/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

const CONFIG: CrudConfig = {
  table: "articles",
  title: "مقالات مرکز دانش",
  description: "هر مقاله یک صفحه‌ی مستقل در سایت و یک کارت در مرکز دانش می‌سازد. مقالات منتشرنشده دیده نمی‌شوند.",
  fields: [
    { key: "title", label: "عنوان مقاله", type: "text", required: true },
    { key: "slug", label: "نشانی صفحه (اسلاگ)", type: "text", hint: "خالی بماند، از عنوان ساخته می‌شود. باید یکتا باشد." },
    { key: "tag", label: "برچسب (مثلاً راهنمای خرید)", type: "text" },
    { key: "color", label: "رنگ کارت و برچسب", type: "text", hint: "کد رنگ مثل #0A3D91. خالی بماند، رنگ پیش‌فرض سایت استفاده می‌شود." },
    { key: "date_label", label: "تاریخ نمایش روی کارت", type: "text", hint: "مثلاً ۵ دی ۱۴۰۵. فقط برای نمایش است." },
    { key: "read_minutes", label: "زمان مطالعه (دقیقه)", type: "number" },
    { key: "cover_url", label: "بنر یا تصویر شاخص", type: "image", hint: "این تصویر هم روی کارت و هم بالای صفحه‌ی مقاله نمایش داده می‌شود." },
    { key: "excerpt", label: "خلاصه (زیر عنوان کارت)", type: "textarea" },
    {
      key: "video_url",
      label: "لینک ویدیو (اختیاری)",
      type: "text",
      hint: "لینک آپارات (مثلاً https://www.aparat.com/v/xxxx) یا یوتیوب. اگر پر باشد، ویدیو داخل صفحه‌ی مقاله پخش می‌شود.",
    },
    {
      key: "body",
      label: "متن کامل مقاله",
      type: "htmlfile",
      hint: "می‌توانید HTML را همین‌جا بچسبانید یا فایل .html آپلود کنید. اگر متن ساده باشد هم نمایش داده می‌شود.",
    },
    { key: "meta_title", label: "عنوان در گوگل (سئو)", type: "text", hint: "خالی بماند، همان عنوان مقاله استفاده می‌شود. حدود ۶۰ کاراکتر." },
    { key: "meta_description", label: "توضیح در گوگل (سئو)", type: "textarea", hint: "حدود ۱۵۰ تا ۱۶۰ کاراکتر. خالی بماند، از خلاصه استفاده می‌شود." },
    { key: "sort_order", label: "ترتیب نمایش (عدد کمتر، بالاتر)", type: "number" },
    { key: "published", label: "منتشر شده", type: "bool" },
  ],
  defaults: {
    title: "",
    slug: "",
    tag: "راهنمای خرید",
    color: "",
    date_label: "",
    read_minutes: 5,
    cover_url: "",
    excerpt: "",
    video_url: "",
    body: "",
    meta_title: "",
    meta_description: "",
    published: true,
  },
  beforeSave: (payload) => {
    const base = String(payload.slug || payload.title || "");
    const slug = slugify(base) || `article-${Date.now()}`;
    return { ...payload, slug };
  },
  titleKey: "title",
  subtitleKey: "tag",
  toggleKey: "published",
  addLabel: "مقاله جدید",
  emptyText: "مقاله‌ای ثبت نشده است.",
};

export default function ArticlesManager() {
  return <CrudManager config={CONFIG} />;
}
