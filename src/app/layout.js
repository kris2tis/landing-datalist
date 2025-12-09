import { modam } from "@/constants/font";
import "./globals.css";
import Image from "next/image";

export const metadata = {
  title: "دیتالیست",
  description: "اینجا دیتا هاتو جمع میکنیم",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="rtl">
      <body
        class={`${modam.variable} bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white overflow-x-hidden antialiased`}
      >
        <header class="sticky top-0 z-50 flex items-center bg-white/90 dark:bg-background-dark/90 backdrop-blur-md p-4 justify-between border-b border-gray-200 dark:border-gray-800">
          <div class="flex items-center gap-2">
            <div className="relative h-15 aspect-video">
              <Image src={"/images/logo.svg"} fill alt="website logo" />
            </div>
          </div>
          <div class="flex w-12 items-center justify-end">
            <button class="flex items-center justify-center rounded-lg w-10 h-10 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <span class="material-symbols-outlined">menu</span>
            </button>
          </div>
        </header>
        <main>{children}</main>
        <footer class="px-4 py-8 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800">
          <div class="flex flex-col gap-6 text-right">
            <div class="flex items-center gap-2">
          
            </div>
            <div class="grid grid-cols-2 gap-4 text-sm text-slate-500 dark:text-slate-400">
              <a class="hover:text-primary transition-colors" href="#">
                ویژگی‌ها
              </a>
              <a class="hover:text-primary transition-colors" href="#">
                درباره ما
              </a>
              <a class="hover:text-primary transition-colors" href="#">
                قیمت‌گذاری
              </a>
              <a class="hover:text-primary transition-colors" href="#">
                تماس
              </a>
              <a class="hover:text-primary transition-colors" href="#">
                حریم خصوصی
              </a>
              <a class="hover:text-primary transition-colors" href="#">
                قوانین و مقررات
              </a>
            </div>
            <div
              class="text-xs text-slate-400 pt-4 border-t border-gray-100 dark:border-gray-800"
              dir="ltr"
            >
              © 2024 Datalist Inc. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
