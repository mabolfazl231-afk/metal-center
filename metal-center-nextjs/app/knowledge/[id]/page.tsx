import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { toFa, type Article } from "@/lib/cms";

export const revalidate = 60;

// اگر بدنه‌ی مقاله تگ HTML داشته باشد، به‌صورت HTML نمایش داده می‌شود.
// در غیر این صورت متن ساده با رعایت خط‌شکنی نمایش داده می‌شود.
function looksLikeHtml(text: string) {
  return /<[a-z][\s\S]*>/i.test(text);
}

async function getArticle(id: string): Promise<Article | null> {
  try {
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .eq("id", id)
      .eq("published", true)
      .maybeSingle();
    if (error || !data) return null;
    return data as Article;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const a = await getArticle(params.id);
  if (!a) return { title: "مقاله پیدا نشد" };
  return { title: `${a.title} | مرکز دانش متال سنتر`, description: a.excerpt || undefined };
}

export default async function KnowledgeArticlePage({ params }: { params: { id: string } }) {
  const a = await getArticle(params.id);
  if (!a) notFound();

  const html = looksLikeHtml(a.body);

  return (
    <article className="mx-auto max-w-[860px] px-6 py-10">
      <Link href="/knowledge" className="mb-6 inline-block text-[13px] font-bold text-blue">
        ← بازگشت به مرکز دانش
      </Link>

      <header className="mb-8">
        <span className="mb-3 inline-block rounded-full bg-blue/10 px-3 py-1 text-[11px] font-bold text-blue">{a.tag}</span>
        <h1 className="mb-3 text-[26px] font-extrabold leading-10 md:text-[32px]">{a.title}</h1>
        {a.excerpt && <p className="mb-3 text-[15px] leading-7 text-ink/60 dark:text-white/50">{a.excerpt}</p>}
        <div className="text-[12px] text-ink/50 dark:text-white/40">{toFa(a.read_minutes)} دقیقه مطالعه</div>
      </header>

      {a.cover_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={a.cover_url} alt={a.title} className="mb-8 w-full rounded-card object-cover shadow-soft" />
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
