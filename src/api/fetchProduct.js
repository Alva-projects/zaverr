export async function fetchProductFromUrl(url) {
  const prompt = `You are a product data extractor for a Swedish savings app. Given the following product URL, extract or intelligently estimate the product information based on the URL structure and your knowledge of e-commerce sites.

URL: ${url}

Return ONLY a valid JSON object with these exact fields (no markdown, no code blocks, no explanation):
{
  "title": "product name",
  "brand": "brand or store name",
  "price": 999,
  "currency": "SEK",
  "image": "https://... or null",
  "success": true
}

If you truly cannot determine anything useful from the URL, return:
{ "success": false, "reason": "brief explanation in Swedish" }

Rules:
- price must be a plain number (no symbols, no strings)
- For Swedish stores (adidas.se, nike.com/se, zalando.se, h&m.com etc.) use SEK pricing if you know it, otherwise estimate reasonably
- brand = manufacturer brand if clear, otherwise the store name
- title max 60 characters
- If you can identify the product but not the price, set price to 0 and success to true`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) throw new Error(`API error ${response.status}`);
  const data = await response.json();
  const text = data.content?.map((c) => c.text || "").join("") || "";
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}