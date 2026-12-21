import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, getNews } from "@/lib/news";

export function generateStaticParams() { return getNews().map(({ id }) => ({ id })); }

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = getArticle(id);
  if (!article) notFound();
  return <article className="story-page"><Link className="back-link" href="/news">← Back to all stories</Link><div className="story-kicker"><span className="category-pill">{article.category}</span><span>{article.readTime}</span></div><h1>{article.title}</h1><p className="story-deck">{article.excerpt}</p><div className="story-byline"><span className="byline-avatar">DB</span><div><strong>{article.author}</strong><span>{article.date}</span></div></div><div className="story-rule" /><div className="story-content"><p className="dropcap">{article.content}</p><blockquote>“The stories that matter deserve the time and context to understand them.”</blockquote><p>At The Daily Brief, we look beyond the headline to explore the forces and ideas behind the news. Keep following our coverage for more thoughtful reporting across the issues shaping our world.</p></div><Link className="back-link story-return" href="/news">← Explore more stories</Link></article>;
}
