import type { Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

export default async (req: Request) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
  }

  try {
    const body = await req.json();
    const { page, rating } = body;

    if (!page || !rating || rating < 1 || rating > 5) {
      return new Response(JSON.stringify({ error: "Invalid input" }), { status: 400, headers });
    }

    const clientIP = req.headers.get("x-nf-client-connection-ip") ||
                     req.headers.get("x-forwarded-for") || "unknown";

    const store = getStore("article-ratings");
    const rateLimitKey = `ratelimit:${clientIP}:${page}`;

    // Rate limit check - one vote per page per 24 hours
    const lastVote = await store.get(rateLimitKey);
    if (lastVote) {
      const hoursSince = (Date.now() - parseInt(lastVote)) / (1000 * 60 * 60);
      if (hoursSince < 24) {
        return new Response(
          JSON.stringify({ error: "already_voted", message: "One rating per 24 hours" }),
          { status: 429, headers }
        );
      }
    }

    // Get existing ratings for this page
    const pageKey = `page:${page}`;
    const existingData = await store.get(pageKey);
    let ratings = { total: 0, count: 0 };
    if (existingData) ratings = JSON.parse(existingData);

    // Add new rating
    ratings.total += parseInt(rating);
    ratings.count += 1;

    // Save updated ratings and rate limit
    await store.set(pageKey, JSON.stringify(ratings));
    await store.set(rateLimitKey, Date.now().toString());

    const average = ratings.total / ratings.count;
    return new Response(
      JSON.stringify({ success: true, average: Math.round(average * 10) / 10, count: ratings.count }),
      { status: 200, headers }
    );
  } catch (err) {
    console.error("rate-article error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500, headers });
  }
};

export const config: Config = { path: "/api/rate-article" };
