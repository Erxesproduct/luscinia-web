# Luscinia — The Italian Grooming Atelier

Official ecommerce storefront for **Luscinia** (https://luscinia.mn/), authorized distributor in Mongolia for **MARVIS**, **PRORASO**, **TENAX**, and **VALOBRA**.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Local optimized WebP product & editorial photography
- QPay v2 & eBarimt PosAPI 3.0 integration endpoints (configured via environment variables)

## Environment Variables (Optional for Live Payment / eBarimt)

```bash
# QPay v2 (configured once merchant credentials are issued in erxes / QPay)
QPAY_BASE_URL=https://merchant.qpay.mn
QPAY_USERNAME=
QPAY_PASSWORD=
QPAY_INVOICE_CODE=
QPAY_CALLBACK_URL=

# eBarimt PosAPI 3.0 (configured once PosAPI endpoint & merchant TIN are set)
EBARIMT_POSAPI_URL=
EBARIMT_MERCHANT_TIN=
EBARIMT_BRANCH_NO=001
```
