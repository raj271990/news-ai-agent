import { tool } from 'ai';
import { z } from 'zod';

const apikey: string | undefined = process.env.GNEWS_API_KEY;
if (!apikey) {
    throw new Error("GNEWS_API_KEY is not set in .env file");
}

type NewsToolResult = {
    headline: string,
    url: string
}

export const newsTool = tool({
    description: "provides top news headlines",
    inputSchema: z.object({
        country: z.string().describe("2-letter code of the specific country. default value us"),
        category: z.enum(["business", "entertainment", "health", "science", "sports", "technology", "general"]).describe("category to search top news headlines for. default value general"),
        lang: z.string().describe("2-letter code of the language to be used to provide top news headlines. default value en"),
        max: z.string().describe("maximum number of top news headlines to retrieve. default value 10.")
    }),
    execute: async function ({ country, category, lang, max }) {
        const params = new URLSearchParams({
            country,
            category,
            lang,
            max,
            apikey
        });

        const url = `https://gnews.io/api/v4/top-headlines?${params}`;

        const response = await fetch(url);
        const responseBody = await response.json();
        const articles = responseBody.articles;
        const news: NewsToolResult[] = articles.map((article: any) => ({
            headline: article.title,
            url: article.url
        }));
        return news;
    }
})