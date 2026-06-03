import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iksha Malhotra - Software Developer",
  description:
    "Computer Science student building practical software and AI-powered systems. Full-stack developer with experience in machine learning, scalable web applications, and product engineering.",
  keywords: [
    "Iksha Malhotra",
    "Software Developer",
    "Computer Science",
    "Full Stack Developer",
    "AI Engineer",
    "React",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Iksha Malhotra" }],
  openGraph: {
    title: "Iksha Malhotra - Software Developer",
    description:
      "Computer Science student building practical software and AI-powered systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
