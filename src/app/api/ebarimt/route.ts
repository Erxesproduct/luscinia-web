import { NextResponse } from "next/server";
import { getEBarimtConfigStatus, issueEBarimtReceipt } from "@/lib/ebarimt";
import type { EBarimtRecipientType } from "@/lib/types";

export async function GET() {
  const status = getEBarimtConfigStatus();
  return NextResponse.json({
    ok: true,
    provider: "ebarimt_posapi_3",
    configured: status.configured,
    branchNo: status.branchNo,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      orderNumber?: string;
      totalAmount?: number;
      recipientType?: EBarimtRecipientType;
      organizationTin?: string;
      organizationName?: string;
    };

    const orderNumber = String(body.orderNumber || "").trim();
    const totalAmount = Number(body.totalAmount || 0);
    const recipientType: EBarimtRecipientType =
      body.recipientType === "organization" ? "organization" : "individual";

    if (!orderNumber || !Number.isFinite(totalAmount) || totalAmount <= 0) {
      return NextResponse.json(
        { ok: false, error: "Захиалгын дугаар болон нийт дүн зөв байх шаардлагатай." },
        { status: 400 }
      );
    }

    const ebarimt = await issueEBarimtReceipt({
      orderNumber,
      totalAmount,
      recipientType,
      organizationTin: body.organizationTin,
      organizationName: body.organizationName,
    });

    return NextResponse.json({ ok: true, ebarimt });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "eBarimt боловсруулахад алдаа гарлаа." },
      { status: 400 }
    );
  }
}
