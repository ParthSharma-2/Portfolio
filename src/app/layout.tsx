import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AmbientStarfield } from "@/components/AmbientStarfield";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parth Sharma — Applied AI & ML Systems Engineer",
  description:
    "Machine Learning & Applied AI Engineer building low-latency inference, voice, and multi-agent systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <AmbientStarfield />
          <div className="relative z-10">
            <SmoothScroll>{children}</SmoothScroll>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
