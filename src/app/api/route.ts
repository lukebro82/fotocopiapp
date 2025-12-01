import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hola desde /api/prueba" });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({ received: body }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }
}
