
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ereku Digital Labs | Ideas Into Technology",
    template: "%s | Ereku Digital Labs",
  },
  description:
    "Ereku Digital Labs transforms ideas into technology through innovative websites, mobile applications, digital products and software solutions.",
  keywords: [
    "Ereku Digital Labs",
    "EDL",
    "Web Development",
    "Mobile App Development",
    "Software Development",
    "Digital Solutions",
  ],
  authors: [{ name: "Ereku Digital Labs" }],
  creator: "Ereku Digital Labs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
