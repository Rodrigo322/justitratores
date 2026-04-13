import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { safeText } from "@/lib/utils";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 4;
const requestsByIp = new Map<string, number[]>();

function checkRateLimit(ip: string) {
  const now = Date.now();
  const recent = (requestsByIp.get(ip) ?? []).filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  requestsByIp.set(ip, recent);
  return recent.length <= RATE_LIMIT_MAX_REQUESTS;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json({ message: "Muitas tentativas. Aguarde e tente novamente." }, { status: 429 });
  }

  try {
    const json = await request.json();
    const parsed = contactSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json({ message: "Confira os campos obrigatórios do formulário." }, { status: 400 });
    }

    const payload = {
      ...parsed.data,
      name: safeText(parsed.data.name),
      phone: safeText(parsed.data.phone),
      email: safeText(parsed.data.email),
      subject: safeText(parsed.data.subject),
      message: safeText(parsed.data.message),
    };

    if (payload.website) {
      return NextResponse.json({ message: "Formulário enviado com sucesso." }, { status: 200 });
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (webhookUrl) {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "site-justi-tratores",
          receivedAt: new Date().toISOString(),
          ...payload,
        }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json({ message: "Não foi possível concluir o envio no momento." }, { status: 502 });
      }
    } else {
      console.info("[Contato Justi Tratores]", {
        receivedAt: new Date().toISOString(),
        ...payload,
      });
    }

    return NextResponse.json({ message: "Mensagem enviada com sucesso." }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Falha inesperada no envio do formulário." }, { status: 500 });
  }
}

