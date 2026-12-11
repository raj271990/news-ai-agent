import "dotenv/config";
import { google } from "@ai-sdk/google";
import { generateText, isStepCount } from "ai";
import { newsTool } from "./tools.js";

export async function newsAgent(prompt: string) {
    const result = await generateText({
        model: google("gemini-3.5-flash-lite"),
        system: "You are a news provider agent. Always include both the headline and its corresponding URL as a Markdown link for every news item returned by the tool. Always have a new line space between news results and provide results in bullet points",
        tools: {
            newsHeadlines: newsTool
        },
        prompt: prompt,
        stopWhen: isStepCount(5),
    });
    return result;
}