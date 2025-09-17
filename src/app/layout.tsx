import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Navbar } from "@/components/navbar";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Al-Qur'an Digital - Baca Al-Qur'an Online",
  description: "Al-Qur'an digital modern dengan fitur lengkap: teks Arab, transliterasi, terjemahan, audio murottal, pencarian, bookmark, dan tafsir.",
  keywords: ["Al-Qur'an", "Quran", "Digital Quran", "Islam", "Mishary Alafasy", "Murottal", "Terjemahan", "Tafsir"],
  authors: [{ name: "Al-Qur'an Digital Team" }],
  openGraph: {
    title: "Al-Qur'an Digital - Baca Al-Qur'an Online",
    description: "Al-Qur'an digital modern dengan fitur lengkap",
    url: "https://alquran-digital.com",
    siteName: "Al-Qur'an Digital",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Al-Qur'an Digital - Baca Al-Qur'an Online",
    description: "Al-Qur'an digital modern dengan fitur lengkap",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Al-Qur'an Digital",
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    "msapplication-config": "/browserconfig.xml",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#16a34a" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${inter.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider>
            <div className="flex h-screen">
              <AppSidebar />
              <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-y-auto">
                  {children}
                </main>
              </div>
            </div>
            <Toaster />
          </SidebarProvider>
        </ThemeProvider>
        
        {/* Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('ServiceWorker registration successful with scope: ', registration.scope);
                    })
                    .catch(function(err) {
                      console.log('ServiceWorker registration failed: ', err);
                    });
                });
              }
              
              // Register for background sync
              if ('serviceWorker' in navigator && 'SyncManager' in window) {
                navigator.serviceWorker.ready.then(function(registration) {
                  // Register sync for bookmarks
                  registration.sync.register('sync-bookmarks');
                });
              }
              
              // Request notification permission
              if ('Notification' in window && 'serviceWorker' in navigator) {
                Notification.requestPermission().then(function(permission) {
                  if (permission === 'granted') {
                    console.log('Notification permission granted.');
                  }
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
