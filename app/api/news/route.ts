import { NextResponse } from "next/server";
import { getNews } from "@/lib/news";
import { publicationName } from "@/lib/config";

export function GET() {
  return NextResponse.json({ publication: publicationName, count: getNews().length, articles: getNews() });
}
