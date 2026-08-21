import type { Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

export default async (req: Request) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  };

  // Simple auth — require the passphrase as query param
  const url = new URL(req.url);
  const auth = url.searchParams.get("key");
  const expectedKey = process.env.K8E_ADMIN_KEY;
  if (!expectedKey) {
    return new Response(JSON.stringify({ error: "K8E_ADMIN_KEY not set in env" }), { status: 500, headers });
  }
  if (auth !== expectedKey) {
    return new Response(JSON.stringify({ error: "Unauthorized", debug_got: auth ? "(value present)" : "(null)" }), { status: 401, headers });
  }

  try {
    const store = getStore("k8e-chat-logs");
    const action = url.searchParams.get("action") || "list";

    if (action === "list") {
      const { blobs } = await store.list();
      const summaries = [];
      for (const blob of blobs.slice(-50)) {
        const entry = await store.get(blob.key, { type: "json" });
        if (entry) {
          summaries.push({
            key: blob.key,
            timestamp: entry.timestamp,
            country: entry.country || "unknown",
            city: entry.city || "unknown",
            userMessage: entry.userMessage?.substring(0, 200),
            assistantReply: entry.assistantReply?.substring(0, 200),
            messageCount: entry.messageCount,
          });
        }
      }
      return new Response(JSON.stringify({ count: blobs.length, logs: summaries }), { status: 200, headers });
    }

    if (action === "read") {
      const logKey = url.searchParams.get("id");
      if (!logKey) {
        return new Response(JSON.stringify({ error: "Missing id param" }), { status: 400, headers });
      }
      const entry = await store.get(logKey, { type: "json" });
      if (!entry) {
        return new Response(JSON.stringify({ error: "Not found" }), { status: 404, headers });
      }
      return new Response(JSON.stringify(entry), { status: 200, headers });
    }

    return new Response(JSON.stringify({ error: "Unknown action" }), { status: 400, headers });
  } catch (error) {
    console.error("Chat log read error:", error);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500, headers });
  }
};

export const config: Config = {
  path: "/api/k8e-chat-logs",
};
