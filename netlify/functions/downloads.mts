import { getStore } from "@netlify/blobs";
import type { Context } from "@netlify/functions";

interface Download {
  timestamp: number;
  country: string;
  flag: string;
  file: string;
}

const countryFlags: Record<string, string> = {
  US:"🇺🇸",GB:"🇬🇧",CA:"🇨🇦",AU:"🇦🇺",DE:"🇩🇪",FR:"🇫🇷",IT:"🇮🇹",ES:"🇪🇸",
  NL:"🇳🇱",SE:"🇸🇪",NO:"🇳🇴",DK:"🇩🇰",FI:"🇫🇮",PL:"🇵🇱",CZ:"🇨🇿",JP:"🇯🇵",
  CN:"🇨🇳",KR:"🇰🇷",IN:"🇮🇳",SG:"🇸🇬",BR:"🇧🇷",MX:"🇲🇽",AR:"🇦🇷",RU:"🇷🇺",
  TR:"🇹🇷",SA:"🇸🇦",AE:"🇦🇪",ZA:"🇿🇦",NG:"🇳🇬",NZ:"🇳🇿",PH:"🇵🇭",TH:"🇹🇭",
  HK:"🇭🇰",UA:"🇺🇦",IE:"🇮🇪",PT:"🇵🇹",GR:"🇬🇷",AT:"🇦🇹",CH:"🇨🇭",BE:"🇧🇪"
};

const countryNames: Record<string, string> = {
  US:"United States",GB:"United Kingdom",CA:"Canada",AU:"Australia",DE:"Germany",
  FR:"France",IT:"Italy",ES:"Spain",NL:"Netherlands",SE:"Sweden",NO:"Norway",
  DK:"Denmark",FI:"Finland",PL:"Poland",CZ:"Czech Republic",JP:"Japan",CN:"China",
  KR:"South Korea",IN:"India",SG:"Singapore",BR:"Brazil",MX:"Mexico",AR:"Argentina",
  RU:"Russia",TR:"Turkey",SA:"Saudi Arabia",AE:"UAE",ZA:"South Africa",NG:"Nigeria",
  NZ:"New Zealand",PH:"Philippines",TH:"Thailand",HK:"Hong Kong",UA:"Ukraine",
  IE:"Ireland",PT:"Portugal",GR:"Greece",AT:"Austria",CH:"Switzerland",BE:"Belgium"
};

export default async (request: Request, context: Context) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json",
  };

  const store = getStore("downloads");

  if (request.method === "POST") {
    try {
      const body = await request.json();
      const file = body?.file || "K8E_Widget_v1.0.zip";

      const country = context.geo?.country?.code || "XX";
      const flag = countryFlags[country] || "🌍";
      const countryName = countryNames[country] || "Unknown";

      const existing = await store.get("log", { type: "json" }) as Download[] || [];

      const entry: Download = {
        timestamp: Date.now(),
        country: countryName,
        flag,
        file
      };

      existing.unshift(entry);
      const trimmed = existing.slice(0, 500);
      await store.setJSON("log", trimmed);

      const total = await store.get("total", { type: "json" }) as number || 0;
      await store.setJSON("total", total + 1);

      return new Response(JSON.stringify({ success: true, total: total + 1 }), {
        status: 200, headers
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: "Server error" }), {
        status: 500, headers
      });
    }
  }

  if (request.method === "GET") {
    try {
      const total = await store.get("total", { type: "json" }) as number || 0;
      const log = await store.get("log", { type: "json" }) as Download[] || [];
      return new Response(JSON.stringify({ total, recent: log.slice(0, 20) }), {
        status: 200, headers
      });
    } catch (e) {
      return new Response(JSON.stringify({ total: 0, recent: [] }), {
        status: 200, headers
      });
    }
  }

  return new Response(JSON.stringify({ error: "Method not allowed" }), {
    status: 405, headers
  });
};

export const config = { path: "/api/downloads" };
