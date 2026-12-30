import { getServerSession } from "@/lib/auth";
import { SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(req: Request) {
  const session = await getServerSession();
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { messages } = await req.json();
    const lastUserMessage =
      Array.isArray(messages) && messages.length > 0
        ? String(messages[messages.length - 1]?.content ?? "")
        : "";

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();

    // If no Gemini API key is configured yet, stream a realistic demo response
    if (!apiKey) {
      const demoText = `### PulseAI Analysis (Demo Mode)\n\nYou asked: *"${lastUserMessage}"*\n\n**Recommended Actions:**\n- **High Priority:** Address mobile Safari table rendering latency first—it directly impacts daily active users.\n- **Quick Win:** Fix UTF-8 CSV validation so enterprise imports stop failing.\n- **Roadmap:** Scope one-click PDF chart exports for the next sprint.\n\n> *Tip: Add your \`GOOGLE_GENERATIVE_AI_API_KEY\` in \`.env.local\` to switch to live Gemini 2.5 Flash streaming.*`;

      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          const words = demoText.split(" ");
          for (const word of words) {
            controller.enqueue(encoder.encode(word + " "));
            await new Promise((r) => setTimeout(r, 20));
          }
          controller.close();
        },
      });

      return new Response(stream, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    // Live Gemini 2.5 Flash streaming via REST API
    const geminiContents = (messages || []).map(
      (m: { role: string; content: string }) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })
    );

    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: geminiContents,
          generationConfig: { maxOutputTokens: 800, temperature: 0.4 },
        }),
      }
    );

    if (!upstream.ok || !upstream.body) {
      const errText = await upstream.text();
      console.error("Gemini API error:", errText);
      return new Response(
        JSON.stringify({ error: "AI service error. Check your API key." }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();
    const reader = upstream.body.getReader();

    const stream = new ReadableStream({
      async start(controller) {
        let buffer = "";
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";
            for (const line of lines) {
              if (!line.startsWith("data: ")) continue;
              const jsonStr = line.slice(6).trim();
              if (!jsonStr || jsonStr === "[DONE]") continue;
              try {
                const parsed = JSON.parse(jsonStr);
                const text =
                  parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (text) controller.enqueue(encoder.encode(text));
              } catch {
                // ignore partial SSE chunks
              }
            }
          }
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (error) {
    console.error("AI chat route error:", error);
    return new Response(
      JSON.stringify({ error: "AI service temporarily unavailable." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
