import type { OrderQPayInfo } from "./types";

export interface QPayCreateInvoiceInput {
  orderNumber: string;
  amount: number;
  description: string;
  senderBranchCode?: string;
}

export function getQPayConfigStatus() {
  const baseUrl = process.env.QPAY_BASE_URL || "https://merchant.qpay.mn";
  const hasUsername = Boolean(process.env.QPAY_USERNAME);
  const hasPassword = Boolean(process.env.QPAY_PASSWORD);
  const hasInvoiceCode = Boolean(process.env.QPAY_INVOICE_CODE);
  const configured = hasUsername && hasPassword && hasInvoiceCode;
  const isSandbox = /sandbox/i.test(baseUrl);

  return {
    configured,
    mode: configured ? (isSandbox ? ("sandbox" as const) : ("live" as const)) : ("pending_config" as const),
    requiredEnvVars: ["QPAY_BASE_URL", "QPAY_USERNAME", "QPAY_PASSWORD", "QPAY_INVOICE_CODE"],
  };
}

async function getQPayAccessToken(baseUrl: string, username: string, password: string): Promise<string> {
  const basic = Buffer.from(`${username}:${password}`).toString("base64");
  const res = await fetch(`${baseUrl.replace(/\/+$/, "")}/v2/auth/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) {
    throw new Error(`QPay auth failed (HTTP ${res.status})`);
  }
  const data = (await res.json()) as { access_token?: string };
  if (!data.access_token) throw new Error("QPay auth did not return access_token");
  return data.access_token;
}

export async function createQPayInvoice(input: QPayCreateInvoiceInput): Promise<OrderQPayInfo & { message: string }> {
  const status = getQPayConfigStatus();

  if (!status.configured) {
    return {
      mode: "pending_config",
      paid: false,
      message:
        "QPay мерчантын түлхүүр (QPAY_USERNAME, QPAY_PASSWORD, QPAY_INVOICE_CODE) хараахан холбогдоогүй тул захиалга төлбөр хүлээгдэж буй төлөвт бүртгэгдэнэ. Бодит гүйлгээ үүсгэхгүй.",
    };
  }

  const baseUrl = (process.env.QPAY_BASE_URL || "https://merchant.qpay.mn").replace(/\/+$/, "");
  const token = await getQPayAccessToken(
    baseUrl,
    process.env.QPAY_USERNAME as string,
    process.env.QPAY_PASSWORD as string
  );

  const invoicePayload = {
    invoice_code: process.env.QPAY_INVOICE_CODE,
    sender_invoice_no: input.orderNumber,
    invoice_receiver_code: input.orderNumber,
    invoice_description: input.description,
    sender_branch_code: input.senderBranchCode || "LUSCINIA_WEB",
    amount: Math.round(input.amount),
    callback_url: process.env.QPAY_CALLBACK_URL || undefined,
  };

  const res = await fetch(`${baseUrl}/v2/invoice`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(invoicePayload),
  });

  if (!res.ok) {
    throw new Error(`QPay invoice creation failed (HTTP ${res.status})`);
  }

  const data = (await res.json()) as {
    invoice_id?: string;
    qr_text?: string;
    qr_image?: string;
    urls?: Array<{ name: string; description: string; logo: string; link: string }>;
  };

  return {
    invoiceId: data.invoice_id,
    mode: status.mode,
    qrText: data.qr_text,
    qrImage: data.qr_image,
    urls: data.urls || [],
    paid: false,
    message: "QPay нэхэмжлэх амжилттай үүслээ.",
  };
}
