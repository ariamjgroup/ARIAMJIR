import "./globals.css";

import {
  SearchProvider,
} from "@/features/home/search";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-black text-gray-900">
        <SearchProvider>
          {children}
        </SearchProvider>
      </body>
    </html>
  );
}