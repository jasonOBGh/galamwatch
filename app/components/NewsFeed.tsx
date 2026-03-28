"use client";
import { useEffect, useState } from "react";

interface NewsItem {
  title: string;
  link: string;
  pubDate: string;
  source: string;
}

function timeAgo(dateStr: string) {
  try {
    const diff = Date.now() - new Date(dateStr).getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 30) return `${days}d ago`;
    return new Date(dateStr).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  } catch {
    return dateStr;
  }
}

export default function NewsFeed() {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/news")
      .then((r) => r.json())
      .then((d) => { setItems(d.items); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  return (
    <div
      style={{ background: "var(--surface)", border: "0.5px solid var(--border)" }}
      className="rounded-xl p-5"
    >
      <h2 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: "var(--text-muted)" }}>
        Latest news
      </h2>

      {loading && (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-3 rounded w-3/4 mb-1" style={{ background: "var(--surface2)" }} />
              <div className="h-2 rounded w-1/3" style={{ background: "var(--surface2)" }} />
            </div>
          ))}
        </div>
      )}

      {!loading && (error || items.length === 0) && (
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Could not load live news. Check back soon.
        </p>
      )}

      {!loading && items.length > 0 && (
        <div className="space-y-4">
          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div
                className="border-l-2 pl-3 transition-colors"
                style={{ borderColor: "var(--border)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor = "var(--c-earth)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")
                }
              >
                <p className="text-sm leading-snug mb-1 group-hover:underline" style={{ color: "var(--text)" }}>
                  {item.title}
                </p>
                <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                  {item.source} · {timeAgo(item.pubDate)}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
