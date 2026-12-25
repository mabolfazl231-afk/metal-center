import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { toFa, type Article } from "@/lib/cms";

// این پوشه به‌خاطر سازگاری با لینک‌های قبلی نامش [id] مانده است.
// ورودی آن می‌تواند نشانی اسلاگ (مثلاً /knowledge/وزن-ورق) یا شناسه‌ی قدیمی باشد.
export const revalidate = 60;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function getArticle(key: string): Promise<Article | null> {
  try {
    const bySlug = await supabase.from("articles").select("*").eq("slug", key).eq("published", true).maybeSingle();
    if (bySlug.data) return bySlug.data as Article;
    if (UUID.test(key)) {
      const byId = await supabase.from("articles").select("*").eq("id", key).eq("published", true).maybeSingle();
      if (byId.data) return byId.data as Article;
    }
    return null;
  } catch {
    return null;
  }
}

// لینک آپارات و یوتیوب را به آدرس قابل پخش داخل سایت تبدیل می‌کند
function toEmbedUrl(url: string): string | null {
  const u = url.trim();
  if (!u) return null;
  const aparat = u.match(/aparat\.com\/v\/([A-Za-z0-9]+)/);
  if (aparat) return `https://www.aparat.com/video/video/embed/videohash/${aparat[1]}/vt/frame`;
  const shorts = u.match(/youtube\.com\/shorts\/([A-Za-z0-9_-]+)/);
  if (shorts) return `https://www.youtube.com/embed/${shorts[1]}`;
  const watch = u.match(/youtube\.com\/watch\?(?:.*&)?v=([A-Za-z0-9_-]+)/);
  if (watch) return `https://www.youtube.com/embed/${watch[1]}`;
  const short = u.match(/youtu\.be\/([A-Za-z0-9_-]+)/);
  if (short) return `https://www.youtube.com/embed/${short[1]}`;
  return null;
}

// اگر بدنه‌ی مقاله تگ HTML داشته باشد، به‌صورت HTML نمایش داده می‌شود
function looksLikeHtml(text: string) {
  return /<[a-z][\s\S]*>/i.test(text);
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const a = await getArticle(params.id);
  if (!a) return { title: "مقاله پیدا نشد" };
  const title = a.meta_title?.trim() || a.title;
  const description = a.meta_description?.trim() || a.excerpt || undefined;
  return {
    title: `${title} | مرکز دانش متال سنتر`,
    description,
    openGraph: { title, description, images: a.cover_url ? [a.cover_url] : undefined },
  };
}

export default async function KnowledgeArticlePage({ params }: { params: { id: string } }) {
  const a = await getArticle(params.id);
  if (!a) notFound();

  const html = looksLikeHtml(a.body);
  const embed = toEmbedUrl(a.video_url ?? "");
  const accent = a.color?.trim() || "";

  // داده‌ی ساختاریافته برای گوگل
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.meta_title?.trim() || a.title,
    description: a.meta_description?.trim() || a.excerpt || undefined,
    image: a.cover_url || undefined,
  };

  return (
    <article className="mx-auto max-w-[860px] px-6 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <Link href="/knowledge" className="mb-6 inline-block text-[13px] font-bold text-blue">
        ← بازگشت به مرکز دانش
      </Link>

      <header className="mb-8">
        <span
          className="mb-3 inline-block rounded-full bg-blue/10 px-3 py-1 text-[11px] font-bold text-blue"
          style={accent ? { color: accent, border: `1px solid ${accent}` } : undefined}
        >
          {a.tag}
        </span>
        <h1 className="mb-3 text-[26px] font-extrabold leading-10 md:text-[32px]">{a.title}</h1>
        {a.excerpt && <p className="mb-3 text-[15px] leading-7 text-ink/60 dark:text-white/50">{a.excerpt}</p>}
        <div className="flex flex-wrap gap-3 text-[12px] text-ink/50 dark:text-white/40">
          {a.date_label && <span>{a.date_label}</span>}
          <span>{toFa(a.read_minutes)} دقیقه مطالعه</span>
        </div>
      </header>

      {a.cover_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={a.cover_url} alt={a.title} className="mb-8 w-full rounded-card object-cover shadow-soft" />
      )}

      {embed && (
        <div className="mb-8 aspect-video w-full overflow-hidden rounded-card shadow-soft">
          <iframe src={embed} className="h-full w-full border-0" allowFullScreen loading="lazy" title={a.title} />
        </div>
      )}

      {html ? (
        <div
          className="space-y-4 text-[15px] leading-8 [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-[20px] [&_h2]:font-extrabold [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-[17px] [&_h3]:font-bold [&_ul]:list-disc [&_ul]:pr-6 [&_ol]:list-decimal [&_ol]:pr-6 [&_table]:w-full [&_td]:border [&_th]:border [&_td]:p-2 [&_th]:p-2 [&_img]:rounded-card"
          // محتوای این بخش فقط توسط مدیر سایت از پنل ادمین ثبت می‌شود
          dangerouslySetInnerHTML={{ __html: a.body }}
        />
      ) : (
        <div className="whitespace-pre-line text-[15px] leading-8">{a.body}</div>
      )}
    </article>
  );
}
