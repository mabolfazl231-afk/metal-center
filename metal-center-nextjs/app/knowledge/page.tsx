import Link from "next/link";
import { articles as fallbackArticles } from "@/lib/data";
import { fetchArticles, fetchPage, toFa } from "@/lib/cms";
import PageBanner from "@/components/PageBanner";

export const metadata = { title: "مرکز دانش آهن‌آلات", description: "راهنمای خرید، تحلیل بازار و استانداردهای صنعت آهن‌آلات." };
export const revalidate = 60;

// مقاله‌های ثابت که محتوایشان داخل کد است (مثل مقاله‌ی وزن ورق)
type Card = {
  id: string;
  href: string;
  title: string;
  tag: string;
  color: string;
  date: string;
  time: string;
  excerpt: string;
  cover: string | null;
  linkable: boolean;
};

const STATIC_ARTICLES: Card[] = [
  {
    id: "static-steel-plate-weight",
    href: "/knowledge/steel-plate-weight",
    title: "محاسبه وزن ورق فولادی بدون باسکول؛ آموزش فرمول و روش محاسبه آنلاین",
    tag: "راهنمای خرید",
    color: "#0A3D91",
    date: "",
    time: "۵ دقیقه",
    excerpt: "وزن ورق فولادی را بدون باسکول با فرمول ساده حساب کنید: طول × عرض × ضخامت × ۷٫۸۵.",
    cover: "/knowledge/steel-weight-banner-16-9.png",
    linkable: true,
  },
];

export default async function KnowledgePage() {
  const [db, page] = await Promise.all([fetchArticles(), fetchPage("knowledge")]);

  const dbCards: Card[] = db
    ? db.map((a) => ({
        id: a.id,
        href: `/knowledge/${a.slug || a.id}`,
        title: a.title,
        tag: a.tag,
        color: a.color?.trim() || "",
        date: a.date_label || "",
        time: `${toFa(a.read_minutes)} دقیقه`,
        excerpt: a.excerpt,
        cover: a.cover_url,
        linkable: true,
      }))
    : fallbackArticles.map((a) => ({
        id: a.title,
        href: "",
        title: a.title,
        tag: a.tag,
        color: "",
        date: "",
        time: a.time,
        excerpt: "",
        cover: null,
        linkable: false,
      }));

  const list = [...STATIC_ARTICLES, ...dbCards];

  return (
    <div className="mx-auto max-w-[1240px] px-6 py-10">
      <PageBanner
        page={page}
        fallbackTitle="مرکز دانش آهن‌آلات"
        fallbackSubtitle="راهنمای خرید، تحلیل بازار، استانداردها و مقایسه محصولات."
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => (
          <article key={a.id} className="overflow-hidden rounded-card border border-border-light bg-white shadow-soft dark:border-border-dark dark:bg-surface-dark">
            {a.linkable ? (
              <Link href={a.href} className="relative block h-[150px] bg-gradient-to-br from-[#EAF0FA] to-[#DCE7FA]">
                {a.cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={a.cover} alt={a.title} className="absolute inset-0 h-full w-full object-cover" />
                )}
                <span
                  className="absolute start-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-bold text-blue"
                  style={a.color ? { color: a.color, border: `1px solid ${a.color}` } : undefined}
                >
                  {a.tag}
                </span>
              </Link>
            ) : (
              <div className="relative h-[150px] bg-gradient-to-br from-[#EAF0FA] to-[#DCE7FA]">
                <span className="absolute start-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-bold text-blue">
                  {a.tag}
                </span>
              </div>
            )}
            <div className="p-4">
              {a.linkable ? (
                <h3 className="mb-2 text-sm font-bold leading-6">
                  <Link href={a.href} className="hover:text-blue">
                    {a.title}
                  </Link>
                </h3>
              ) : (
                <h3 className="mb-2 text-sm font-bold leading-6">{a.title}</h3>
              )}
              {a.excerpt && <p className="mb-2 text-[12.5px] leading-6 text-ink/60 dark:text-white/50">{a.excerpt}</p>}
              <div className="flex flex-wrap gap-2 text-[11.5px] text-ink/50 dark:text-white/40">
                {a.date && <span>{a.date}</span>}
                <span>{a.time} مطالعه</span>
              </div>
              {a.linkable && (
                <Link href={a.href} className="mt-3 inline-block text-xs font-bold text-blue">
                  خواندن مقاله ←
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
