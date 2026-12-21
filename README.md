# The Daily Brief

A Next.js App Router and TypeScript news publication. It includes a home page, searchable and filterable news listing, dynamic article pages, an about page, a custom not-found page, and a JSON endpoint at `/api/news`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). News is stored in `data/news.json`.

## Environment variable

The server reads `DAILY_BRIEF_NAME` to render the publication name in the shared footer and API response. `.env.local` provides the local value and is excluded from Git. In Vercel, open **Project Settings → Environment Variables**, add `DAILY_BRIEF_NAME` with value `The Daily Brief`, select the environments you use, then redeploy. Do not commit `.env.local`.
