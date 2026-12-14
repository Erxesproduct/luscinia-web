import { NextResponse } from "next/server";
import { createQPayInvoice, getQPayConfigStatus } from "@/lib/qpay";

export async function GET() {
  const status = getQPayConfigStatus();
  return NextResponse.json({
    ok: true,
    provider: "qpay_v2",
    configured: status.configured,
    mode: status.mode,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      orderNumber?: string;
      amount?: number;
      description?: string;
    };

    const orderNumber = String(body.orderNumber || "").trim();
    const amount = Number(body.amount || 0);
    const description = String(body.description || `Luscinia захиалга ${orderNumber}`).trim();

    if (!orderNumber || !Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { ok: false, error: "Захиалгын дугаар болон төлбөрийн дүн зөв байх шаардлагатай." },
        { status: 400 }
      );
    }

    const invoice = await createQPayInvoice({ orderNumber, amount, description });
    return NextResponse.json({ ok: true, qpay: invoice });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "QPay нэхэмжлэх үүсгэхэд алдаа гарлаа." },
      { status: 500 }
    );
  }
}
