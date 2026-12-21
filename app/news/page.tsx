import NewsSearch from "@/components/NewsSearch";
import { getNews } from "@/lib/news";

export default function NewsPage() {
  const articles = getNews();
  return <section className="inner-page"><div className="eyebrow dark-eyebrow">THE NEWSROOM <span className="eyebrow-line" /></div><h1 className="page-title">Latest stories<span className="accent-dot">.</span></h1><p className="page-intro">Reporting and perspectives across the topics shaping our shared future.</p><NewsSearch articles={articles} /></section>;
}
