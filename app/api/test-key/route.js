export async function GET() {
  const key = process.env.ANTHROPIC_API_KEY;

  if (!key) {
    return new Response(JSON.stringify({
      ok: false,
      problem: "ANTHROPIC_API_KEY is missing or empty on the server.",
    }), { status: 200 });
  }

  const keyPreview = key.slice(0, 12) + "..." + key.slice(-4);
  const keyLength = key.length;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 20,
        messages: [{ role: "user", content: "Say hello in one word." }],
      }),
    });

    const bodyText = await response.text();

    return new Response(JSON.stringify({
      ok: response.ok,
      httpStatus: response.status,
      keyPreview,
      keyLength,
      anthropicResponse: bodyText,
    }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({
      ok: false,
      keyPreview,
      keyLength,
      problem: "Network/fetch error: " + err.message,
    }), { status: 200 });
  }
}
