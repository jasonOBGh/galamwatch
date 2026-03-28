import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GalamWatch — Tracking illegal mining in Ghana",
  description:
    "An open-data dashboard tracking the impact of galamsey (illegal small-scale mining) on Ghana's rivers, forests, and communities.",
  keywords: ["galamsey", "Ghana", "illegal mining", "river pollution", "environmental data"],
  openGraph: {
    title: "GalamWatch",
    description: "Live awareness dashboard tracking galamsey's impact on Ghana",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
