import OpenAI from "openai";

export async function GET() {
  const hasKey = Boolean(process.env.OPENAI_API_KEY);

  return Response.json({
    status: "ok",
    endpoint: "/api/mentor",
    model: "gpt-5.5",
    reasoning: "high",
    hasOpenAiKey: hasKey,
    message: hasKey
      ? "Endpoint działa i widzi OPENAI_API_KEY."
      : "Endpoint działa, ale NIE widzi OPENAI_API_KEY. Sprawdź plik .env.local.",
  });
}

export async function POST(request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return Response.json(
        {
          error: "Brakuje OPENAI_API_KEY.",
          details:
            "Plik .env.local musi być w głównym folderze projektu, obok package.json.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const prompt = body.prompt || "";

    if (!prompt) {
      return Response.json(
        {
          error: "Brak promptu.",
          details: "Frontend nie wysłał pola prompt.",
        },
        { status: 400 }
      );
    }

    const client = new OpenAI({ apiKey });

    const response = await client.responses.create({
      model: "gpt-5.5",
      reasoning: {
        effort: "high",
      },
      input: prompt,
      instructions:
        "Jesteś konkretnym mentorem dla 16-letniego sportowca. Odpowiadasz po polsku, krótko, motywacyjnie i praktycznie. Bez lania wody.",
      max_output_tokens: 700,
    });

    return Response.json({
      answer: response.output_text || "Brak tekstowej odpowiedzi z API.",
    });
  } catch (error) {
    console.error("OPENAI_API_ERROR:", error);

    return Response.json(
      {
        error: "Błąd połączenia z OpenAI API.",
        details:
          error && error.message
            ? error.message
            : "Nieznany błąd OpenAI API.",
        status: error && error.status ? error.status : null,
        code: error && error.code ? error.code : null,
        type: error && error.type ? error.type : null,
      },
      { status: 500 }
    );
  }
}