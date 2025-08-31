import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "~/components/ui/sonner";
import { Providers } from "./providers";
import { outfit } from "~/fonts";

export const metadata: Metadata = {
  title: "Campus Hub",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased ${outfit.className}`}>
        <Providers>
          {children}
          <Toaster position="top-center" />
        </Providers>
      </body>
    </html>
  );
}
