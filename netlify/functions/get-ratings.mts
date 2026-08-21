import type { Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

export default async (req: Request) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json",
  };

  const url = new URL(req.url);
  const page = url.searchParams.get("page");

  if (!page) {
    return new Response(JSON.stringify({ error: "Missing page param" }), { status: 400, headers });
  }

  try {
    const store = getStore("article-ratings");
    const pageKey = `page:${page}`;
    const existingData = await store.get(pageKey);

    if (!existingData) {
      return new Response(
        JSON.stringify({ average: 0, count: 0 }),
        { status: 200, headers }
      );
    }

    const ratings = JSON.parse(existingData);
    const average = ratings.count > 0 ? ratings.total / ratings.count : 0;

    return new Response(
      JSON.stringify({ average: Math.round(average * 10) / 10, count: ratings.count }),
      { status: 200, headers }
    );
  } catch (err) {
    console.error("get-ratings error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500, headers });
  }
};

export const config: Config = { path: "/api/get-ratings" };
