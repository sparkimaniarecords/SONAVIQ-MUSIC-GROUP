
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SONAVIQ | Powering music. Connecting the world.",
  description:
    "Music distribution and services for independent artists and record labels.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
