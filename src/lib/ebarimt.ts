import type { EBarimtRecipientType, OrderEBarimtInfo } from "./types";

export function getEBarimtConfigStatus() {
  const posApiUrl = process.env.EBARIMT_POSAPI_URL || "";
  const merchantTin = process.env.EBARIMT_MERCHANT_TIN || "";
  const configured = Boolean(posApiUrl && merchantTin);

  return {
    configured,
    branchNo: process.env.EBARIMT_BRANCH_NO || "001",
    requiredEnvVars: ["EBARIMT_POSAPI_URL", "EBARIMT_MERCHANT_TIN", "EBARIMT_BRANCH_NO"],
  };
}

export function validateOrganizationTin(tin: string): boolean {
  const cleaned = tin.trim();
  return /^\d{7}$/.test(cleaned) || /^\d{11}$/.test(cleaned);
}

/**
 * Standard Mongolian 10% VAT inclusive breakdown:
 * total = netAmount + vatAmount, where vatAmount = round(total / 11).
 */
export function calculateVatBreakdown(totalAmount: number): { vatAmount: number; netAmount: number } {
  const safeTotal = Math.max(0, Math.round(totalAmount));
  const vatAmount = Math.round(safeTotal / 11);
  const netAmount = safeTotal - vatAmount;
  return { vatAmount, netAmount };
}

export interface IssueEBarimtInput {
  orderNumber: string;
  totalAmount: number;
  recipientType: EBarimtRecipientType;
  organizationTin?: string;
  organizationName?: string;
}

export async function issueEBarimtReceipt(
  input: IssueEBarimtInput
): Promise<OrderEBarimtInfo & { message: string }> {
  const { vatAmount, netAmount } = calculateVatBreakdown(input.totalAmount);
  const cfg = getEBarimtConfigStatus();

  if (input.recipientType === "organization" && !validateOrganizationTin(input.organizationTin || "")) {
    throw new Error("Байгууллагын регистрийн дугаар (ТТД) 7 эсвэл 11 оронтой тоо байх ёстой.");
  }

  if (!cfg.configured) {
    return {
      recipientType: input.recipientType,
      organizationTin: input.recipientType === "organization" ? input.organizationTin?.trim() : undefined,
      organizationName: input.recipientType === "organization" ? input.organizationName?.trim() || undefined : undefined,
      vatAmount,
      netAmount,
      receiptStatus: "pending_posapi",
      message:
        "PosAPI 3.0 (EBARIMT_POSAPI_URL, EBARIMT_MERCHANT_TIN) холбогдоогүй тул баримтын мэдээлэл хадгалагдаж, бодит татварын баримт үүсгэхгүй.",
    };
  }

  const posApiUrl = (process.env.EBARIMT_POSAPI_URL as string).replace(/\/+$/, "");
  const payload = {
    branchNo: cfg.branchNo,
    districtCode: "25",
    merchantTin: process.env.EBARIMT_MERCHANT_TIN,
    posNo: "1001",
    customerTin: input.recipientType === "organization" ? input.organizationTin?.trim() : undefined,
    type: input.recipientType === "organization" ? "B2B_RECEIPT" : "B2C_RECEIPT",
    billIdSuffix: input.orderNumber.replace(/[^0-9]/g, "").slice(-6),
    totalAmount: Math.round(input.totalAmount),
    totalVAT: vatAmount,
    totalCityTax: 0,
  };

  const res = await fetch(`${posApiUrl}/rest/receipt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`PosAPI request failed (HTTP ${res.status})`);
  }

  const data = (await res.json()) as { id?: string; status?: string };
  return {
    recipientType: input.recipientType,
    organizationTin: input.recipientType === "organization" ? input.organizationTin?.trim() : undefined,
    organizationName: input.recipientType === "organization" ? input.organizationName?.trim() || undefined : undefined,
    vatAmount,
    netAmount,
    receiptStatus: /sandbox|test/i.test(posApiUrl) ? "issued_sandbox" : "issued",
    ddtd: data.id,
    message: "eBarimt баримт амжилттай бүртгэгдлээ.",
  };
}
