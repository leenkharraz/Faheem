import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "فهيم | Faheem — تحليل ذكي لأداء الطلاب",
  description:
    "فهيم يحلل نتائج طلابك باستخدام Gemini لاكتشاف نقاط الضعف والأنماط المشتركة واقتراح تدخلات تعليمية.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--surface-page)] text-[var(--ink-primary)] font-sans">
        {children}
      </body>
    </html>
  );
}
