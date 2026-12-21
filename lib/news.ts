import news from "@/data/news.json";

export type Article = (typeof news)[number];

export function getNews(): Article[] {
  return [...news];
}

export function getArticle(id: string): Article | undefined {
  return news.find((article) => article.id === id);
}
