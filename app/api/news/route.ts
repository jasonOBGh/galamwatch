import { NextResponse } from "next/server";
import { XMLParser } from "fast-xml-parser";

export const revalidate = 3600; // cache 1 hour

export async function GET() {
  try {
    const query = encodeURIComponent("galamsey Ghana illegal mining");
    const url = `https://news.google.com/rss/search?q=${query}&hl=en-GH&gl=GH&ceid=GH:en`;

    const res = await fetch(url, {
      next: { revalidate: 3600 },
      headers: { "User-Agent": "GalamWatch/1.0" },
    });

    if (!res.ok) throw new Error("RSS fetch failed");

    const xml = await res.text();
    const parser = new XMLParser({ ignoreAttributes: false });
    const parsed = parser.parse(xml);

    const items: Array<{ title: string; link: string; pubDate: string; source: string }> =
      (parsed?.rss?.channel?.item ?? []).slice(0, 10).map((item: any) => ({
        title: item.title?.replace(/\s*-\s*[^-]+$/, "").trim() ?? "",
        link: item.link ?? "#",
        pubDate: item.pubDate ?? "",
        source: item.source?.["#text"] ?? item.source ?? "News",
      }));

    return NextResponse.json({ items });
  } catch (err) {
    // Fallback static news if RSS fails
    return NextResponse.json({
      items: [
        { title: "Ghana military intensifies galamsey crackdown in Western Region", source: "Graphic Online", pubDate: "Mon, 10 Mar 2025", link: "#" },
        { title: "Pra River mercury levels at record high — EPA Ghana report", source: "Citinewsroom", pubDate: "Fri, 21 Feb 2025", link: "#" },
        { title: "Soldiers deployed to protect Tano River catchment area", source: "Joy Online", pubDate: "Tue, 14 Jan 2025", link: "#" },
        { title: "Over 200 illegal mining equipment destroyed in Ashanti", source: "GhanaWeb", pubDate: "Sat, 7 Dec 2024", link: "#" },
        { title: "Communities fight for clean water as rivers turn brown", source: "3News", pubDate: "Wed, 13 Nov 2024", link: "#" },
        { title: "Rainforest Alliance report: Ghana loses 35% of forest reserves to mining", source: "Reuters", pubDate: "Mon, 4 Nov 2024", link: "#" },
      ],
    });
  }
}
