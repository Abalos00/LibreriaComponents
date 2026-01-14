import { NextResponse } from "next/server";

const allowedTypes = ["ui", "layout", "form", "data", "navigation", "feedback"];
const allowedUrgency = ["low", "normal", "high"];

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json(
      { ok: false, error: "JSON inválido" },
      { status: 400 }
    );
  }

  const errors: string[] = [];
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const description = String(body.description || "").trim();
  const type = String(body.type || "").trim();
  const urgency = String(body.urgency || "normal").trim();

  if (name.length < 2 || name.length > 80) {
    errors.push("El nombre debe tener entre 2 y 80 caracteres.");
  }

  if (description.length < 10 || description.length > 600) {
    errors.push("La descripción debe tener entre 10 y 600 caracteres.");
  }

  if (email && !isValidEmail(email)) {
    errors.push("El email no es válido.");
  }

  if (!allowedTypes.includes(type)) {
    errors.push("El tipo no es válido.");
  }

  if (!allowedUrgency.includes(urgency)) {
    errors.push("La urgencia no es válida.");
  }

  if (errors.length > 0) {
    return NextResponse.json({ ok: false, error: errors.join(" ") }, { status: 400 });
  }

  const id = crypto.randomUUID();
  console.log("[request-component]", { id, name, email, description, type, urgency });

  return NextResponse.json({ ok: true, id }, { status: 200 });
}
