import { Plus_Jakarta_Sans, Cairo } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "LUMI Dental Studio | Architectural Modern Dentistry",
  description:
    "Thoughtfully designed dentistry centered on your comfort, precision care, and lasting oral health in a serene, contemporary studio environment.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${plusJakartaSans.variable} ${cairo.variable} font-sans scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        {/* Anti-flash inline script for theme and language */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var params = new URLSearchParams(window.location.search);
                  var queryTheme = params.get('theme');
                  var theme = queryTheme || localStorage.getItem('lumi_theme');
                  var supportDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (theme === 'dark' || (!theme && supportDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                  var queryLang = params.get('lang');
                  var lang = queryLang || localStorage.getItem('lumi_lang');
                  if (lang === 'ar') {
                    document.documentElement.lang = 'ar';
                    document.documentElement.dir = 'rtl';
                  } else {
                    document.documentElement.lang = 'en';
                    document.documentElement.dir = 'ltr';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8FAFB] text-[#18343B] dark:bg-[#071418] dark:text-[#E8F4F7] font-sans antialiased selection:bg-[#D1ECEF] selection:text-[#075B66] dark:selection:bg-[#133A44] dark:selection:text-[#79D4E2] transition-colors duration-200">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
