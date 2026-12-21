"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Article } from "@/lib/news";

export default function NewsSearch({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All topics");
  const categories = ["All topics", ...new Set(articles.map((article) => article.category))];
  const filtered = useMemo(() => articles.filter((article) => (category === "All topics" || article.category === category) && `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(query.toLowerCase())), [articles, category, query]);

  return <><div className="search-controls"><label className="search-box"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the briefing..." aria-label="Search articles" /></label><label className="select-wrap"><span className="sr-only">Filter by topic</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label></div><div className="article-grid">{filtered.map((article) => <article className="article-card" key={article.id}><div className="card-meta"><span className="category-pill">{article.category}</span><span>{article.readTime}</span></div><h3><Link href={`/news/${article.id}`}>{article.title}</Link></h3><p>{article.excerpt}</p><div className="card-bottom"><span>{article.date}</span><Link className="read-link" href={`/news/${article.id}`}>Read story <span aria-hidden="true">↗</span></Link></div></article>)}</div>{filtered.length === 0 && <p className="empty-state">No stories match that search. Try another topic or keyword.</p>}</>;
}
