import type { Metadata } from "next";
import Link from "next/link";

// مقاله‌ی ثابت: محتوایش داخل کد است و نیازی به پنل ادمین ندارد
export const metadata: Metadata = {
  title: "محاسبه وزن ورق فولادی بدون باسکول + فرمول | متال سنتر",
  description:
    "وزن ورق فولادی را بدون باسکول با فرمول ساده حساب کنید: طول × عرض × ضخامت × ۷٫۸۵. مثال، جدول وزن بر اساس ضخامت و ماشین‌حساب آنلاین متال سنتر.",
  openGraph: {
    title: "محاسبه وزن ورق فولادی بدون باسکول + فرمول",
    description: "فرمول ساده، مثال، جدول وزن ورق از ۲ تا ۲۰ میلی‌متر و ویدیوی آموزشی.",
    images: ["/knowledge/steel-weight-banner-16-9.png"],
  },
};

const BODY_HTML = `
<p><strong>وزن ورق فولادی را بدون باسکول با فرمول ساده حساب کنید.</strong></p>
<div style="border:2px solid #0A3D91;border-radius:12px;padding:16px;margin:16px 0;background:#F8FAFC;">
  <strong>فرمول سریع:</strong><br>
  وزن ورق (کیلوگرم) = طول (متر) × عرض (متر) × ضخامت (میلی‌متر) × ۷٫۸۵<br>
  <span>مثال: ۲ × ۱ × ۱۰ × ۷٫۸۵ = ۱۵۷ کیلوگرم</span>
</div>

<img src="/knowledge/steel-weight-banner-16-9.png" alt="محاسبه وزن ورق فولادی بدون باسکول با فرمول متال سنتر" style="width:100%;border-radius:12px;">

<p>برای خرید و فروش آهن‌آلات، دانستن وزن واقعی یا تقریبی محصولات فولادی اهمیت زیادی دارد. وزن ورق فولادی در برآورد هزینه خرید، محاسبه مواد اولیه، برنامه‌ریزی حمل‌ونقل و کنترل سفارش نقش دارد.</p>

<h2>آیا محاسبه وزن ورق فولادی بدون باسکول امکان‌پذیر است؟</h2>
<p>بله. اگر ابعاد و ضخامت ورق مشخص باشد، می‌توان وزن تئوری آن را با فرمول محاسبه کرد. برای این کار به متر (برای طول و عرض)، کولیس (برای ضخامت) و ماشین‌حساب نیاز دارید.</p>
<p>توجه داشته باشید که نتیجه‌ی این روش، وزن تئوری است و ممکن است با وزن باسکولی کمی تفاوت داشته باشد.</p>

<h2>فرمول محاسبه وزن ورق فولادی</h2>
<p>عدد ۷٫۸۵ چگالی تقریبی فولاد بر حسب گرم بر سانتی‌متر مکعب است. در این فرمول، طول و عرض بر حسب متر و ضخامت بر حسب میلی‌متر وارد می‌شوند.</p>

<h2>آموزش مرحله‌به‌مرحله</h2>
<ol>
  <li><strong>طول ورق را با متر اندازه بگیرید</strong> (از لبه تا لبه).</li>
  <li><strong>عرض ورق را با متر اندازه بگیرید.</strong></li>
  <li><strong>ضخامت را با کولیس اندازه بگیرید.</strong> اگر ضخامت در نقاط مختلف متفاوت است، چند نقطه را اندازه بگیرید.</li>
  <li><strong>مقادیر را در فرمول قرار دهید</strong> و حاصل را حساب کنید.</li>
</ol>

<h2>مثال: ورق ۱۰ میلی‌متری</h2>
<p>ورق ۲ متر طول، ۱ متر عرض و ۱۰ میلی‌متر ضخامت دارد:</p>
<p>وزن ورق = ۲ × ۱ × ۱۰ × ۷٫۸۵ = <strong>۱۵۷ کیلوگرم</strong></p>

<div style="position:relative;width:100%;aspect-ratio:16/9;margin:20px 0;border-radius:12px;overflow:hidden;">
  <iframe src="https://www.aparat.com/video/video/embed/videohash/qubij7y/vt/frame" style="position:absolute;inset:0;width:100%;height:100%;border:0;" allowfullscreen></iframe>
</div>

<div style="display:flex;gap:12px;flex-wrap:wrap;margin:16px 0;">
  <a href="https://youtube.com/shorts/yrK6qhKAzDE" target="_blank" rel="noopener noreferrer" style="background:#FF0000;color:#fff;padding:12px 18px;border-radius:10px;text-decoration:none;font-weight:bold;">تماشای ویدیو در یوتیوب</a>
  <a href="https://www.instagram.com/reel/DhF1vuqoLjA/" target="_blank" rel="noopener noreferrer" style="background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF);color:#fff;padding:12px 18px;border-radius:10px;text-decoration:none;font-weight:bold;">دیدن این ریل در اینستاگرام</a>
</div>

<img src="/knowledge/steel-weight-banner-1-1.png" alt="اندازه‌گیری طول و عرض ورق فولادی با متر و ضخامت با کولیس برای محاسبه وزن" style="width:100%;max-width:560px;display:block;margin:20px auto;border-radius:12px;">

<h2>وزن هر مترمربع ورق فولادی چقدر است؟</h2>
<p>با چگالی ۷٫۸۵، وزن هر مترمربع ورق به ازای هر میلی‌متر ضخامت حدود ۷٫۸۵ کیلوگرم است.</p>

<img src="/knowledge/steel-weight-table.png" alt="جدول وزن ورق فولادی بر حسب ضخامت از ۲ تا ۲۰ میلی‌متر و عرض‌های ۱ تا ۱٫۵ متر" style="width:100%;border-radius:12px;margin:12px 0;">

<h3>جدول متنی وزن ورق (کیلوگرم بر متر طول)</h3>
<table border="1" cellpadding="6" style="border-collapse:collapse;width:100%;text-align:center;">
  <thead><tr><th>ضخامت (mm)</th><th>عرض ۱ متر</th><th>عرض ۱٫۲۵ متر</th><th>عرض ۱٫۵ متر</th></tr></thead>
  <tbody>
    <tr><td>2</td><td>15.70</td><td>19.63</td><td>23.55</td></tr>
    <tr><td>3</td><td>23.55</td><td>29.44</td><td>35.33</td></tr>
    <tr><td>4</td><td>31.40</td><td>39.25</td><td>47.10</td></tr>
    <tr><td>5</td><td>39.25</td><td>49.06</td><td>58.88</td></tr>
    <tr><td>6</td><td>47.10</td><td>58.88</td><td>70.65</td></tr>
    <tr><td>7</td><td>54.95</td><td>68.69</td><td>82.43</td></tr>
    <tr><td>8</td><td>62.80</td><td>78.50</td><td>94.20</td></tr>
    <tr><td>9</td><td>70.65</td><td>88.31</td><td>105.98</td></tr>
    <tr><td>10</td><td>78.50</td><td>98.13</td><td>117.75</td></tr>
    <tr><td>11</td><td>86.35</td><td>107.94</td><td>129.53</td></tr>
    <tr><td>12</td><td>94.20</td><td>117.75</td><td>141.30</td></tr>
    <tr><td>13</td><td>102.05</td><td>127.56</td><td>153.08</td></tr>
    <tr><td>14</td><td>109.90</td><td>137.38</td><td>164.85</td></tr>
    <tr><td>15</td><td>117.75</td><td>147.19</td><td>176.63</td></tr>
    <tr><td>16</td><td>125.60</td><td>157.00</td><td>188.40</td></tr>
    <tr><td>17</td><td>133.45</td><td>166.81</td><td>200.18</td></tr>
    <tr><td>18</td><td>141.30</td><td>176.63</td><td>211.95</td></tr>
    <tr><td>19</td><td>149.15</td><td>186.44</td><td>223.73</td></tr>
    <tr><td>20</td><td>157.00</td><td>196.25</td><td>235.50</td></tr>
  </tbody>
</table>

<h2>چه عواملی باعث اختلاف با وزن باسکولی می‌شوند؟</h2>
<ul>
  <li><strong>تلرانس ضخامت:</strong> ضخامت واقعی ممکن است با ضخامت اسمی تفاوت داشته باشد.</li>
  <li><strong>جنس فولاد:</strong> عدد ۷٫۸۵ برای فولادهای کربنی رایج تقریبی است.</li>
  <li><strong>سطح و پوشش:</strong> ورق آجدار، گالوانیزه یا روغنی ممکن است وزن متفاوتی داشته باشد.</li>
  <li><strong>دقت ابزار:</strong> متر و کولیس نامناسب نتیجه را تغییر می‌دهند.</li>
</ul>
<p>برای تعیین وزن قطعی بار تجاری، وزن باسکولی ملاک است.</p>

<h2>ماشین‌حساب آنلاین وزن ورق</h2>
<p>اگر نمی‌خواهید فرمول را هر بار دستی حساب کنید، از <a href="/steel-weight-calculator">ماشین‌حساب آنلاین وزن آهن‌آلات متال سنتر</a> استفاده کنید.</p>

<h2>پرسش‌های متداول</h2>
<h3>چگونه بدون باسکول وزن ورق آهن را حساب کنیم؟</h3>
<p>طول، عرض و ضخامت ورق را اندازه بگیرید و در فرمول قرار دهید.</p>
<h3>عدد ۷٫۸۵ در فرمول چیست؟</h3>
<p>چگالی تقریبی فولاد بر حسب گرم بر سانتی‌متر مکعب است.</p>
<h3>آیا ضخامت در وزن اهمیت دارد؟</h3>
<p>بله. با ثابت بودن طول و عرض، افزایش ضخامت وزن را متناسب افزایش می‌دهد.</p>
<h3>وزن ورق ۲ در ۱ متر با ضخامت ۱۰ میلی‌متر چقدر است؟</h3>
<p>حدود ۱۵۷ کیلوگرم.</p>
<h3>آیا وزن فرمول با وزن باسکول یکی است؟</h3>
<p>خیر. وزن فرمول، وزن تئوری است و ممکن است با وزن باسکولی کمی فرق داشته باشد.</p>
<h3>وزن ورق آجدار را چطور حساب کنیم؟</h3>
<p>برجستگی‌های سطحی وزن را کمی بیشتر می‌کنند، پس فرمول برای ورق ساده برآورد اولیه است.</p>

<h2>جمع‌بندی</h2>
<p>با اندازه‌گیری طول، عرض و ضخامت و استفاده از ضریب ۷٫۸۵، می‌توانید وزن تئوری ورق فولادی را به‌سرعت به دست آورید و برای خرید و برنامه‌ریزی تصمیم بگیرید.</p>
`;

export default function SteelPlateWeightPage() {
  return (
    <article className="mx-auto max-w-[860px] px-6 py-10">
      <Link href="/knowledge" className="mb-6 inline-block text-[13px] font-bold text-blue">
        ← بازگشت به مرکز دانش
      </Link>

      <header className="mb-8">
        <span className="mb-3 inline-block rounded-full bg-blue/10 px-3 py-1 text-[11px] font-bold text-blue">راهنمای خرید</span>
        <h1 className="mb-3 text-[26px] font-extrabold leading-10 md:text-[32px]">
          محاسبه وزن ورق فولادی بدون باسکول؛ آموزش فرمول و روش محاسبه آنلاین
        </h1>
        <div className="text-[12px] text-ink/50 dark:text-white/40">۵ دقیقه مطالعه</div>
      </header>

      <div
        className="space-y-4 text-[15px] leading-8 [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-[20px] [&_h2]:font-extrabold [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-[17px] [&_h3]:font-bold [&_ul]:list-disc [&_ul]:pr-6 [&_ol]:list-decimal [&_ol]:pr-6 [&_table]:w-full [&_td]:border [&_th]:border [&_td]:p-2 [&_th]:p-2 [&_img]:rounded-card"
        dangerouslySetInnerHTML={{ __html: BODY_HTML }}
      />
    </article>
  );
}
