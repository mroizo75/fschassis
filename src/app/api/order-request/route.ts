import { NextResponse } from "next/server";
import { products } from "@/data/catalog";
import { buildOrderSummary, formatNok, validateOrderRequest } from "@/lib/order";
import type { OrderRequest } from "@/types/store";

type ApiError = {
  code: string;
  message: string;
  details?: unknown;
};

type ApiResult = {
  message: string;
  requestId: string;
};

const RESEND_API_URL = "https://api.resend.com/emails";
const ORDER_REQUEST_TO = process.env.ORDER_REQUEST_TO;
const ORDER_REQUEST_FROM = process.env.ORDER_REQUEST_FROM;
const RESEND_API_KEY = process.env.RESEND_API_KEY;

const isOrderRequest = (value: unknown): value is OrderRequest => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const payload = value as Partial<OrderRequest>;
  return (
    typeof payload.customerName === "string" &&
    typeof payload.email === "string" &&
    typeof payload.phone === "string" &&
    Array.isArray(payload.items)
  );
};

const buildPlainTextEmail = (requestId: string, request: OrderRequest): string => {
  const orderSummary = buildOrderSummary(request.items, products);
  const lines = orderSummary.lines
    .map(
      (line) =>
        `- ${line.product.name} x${line.quantity} = ${formatNok(line.lineTotalNok)} (levering: ${line.product.leadTime})`,
    )
    .join("\n");

  return [
    `Ny forespørsel: ${requestId}`,
    "",
    `Navn: ${request.customerName}`,
    `E-post: ${request.email}`,
    `Telefon: ${request.phone}`,
    `Firma: ${request.company?.trim() || "Ikke oppgitt"}`,
    "",
    "Varer:",
    lines,
    "",
    `Antall varer: ${orderSummary.itemCount}`,
    `Estimat total: ${formatNok(orderSummary.totalNok)}`,
    "",
    `Notat: ${request.note?.trim() || "Ingen notat"}`,
  ].join("\n");
};

const sendOrderEmail = async (requestId: string, request: OrderRequest): Promise<void> => {
  if (!ORDER_REQUEST_TO || !ORDER_REQUEST_FROM || !RESEND_API_KEY) {
    throw new Error("Email integration is not configured.");
  }

  const emailText = buildPlainTextEmail(requestId, request);
  const to = ORDER_REQUEST_TO.split(",").map((entry) => entry.trim());
  const response = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: ORDER_REQUEST_FROM,
      to,
      subject: `Ny bestillingsforespørsel ${requestId}`,
      text: emailText,
      reply_to: request.email,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Email service rejected request: ${details}`);
  }
};

export const POST = async (request: Request): Promise<NextResponse<ApiResult | ApiError>> => {
  try {
    const body: unknown = await request.json();

    if (!isOrderRequest(body)) {
      return NextResponse.json(
        {
          code: "BAD_REQUEST",
          message: "Ugyldig forespørsel.",
        },
        { status: 400 },
      );
    }

    const validation = validateOrderRequest(body);
    if (!validation.valid) {
      return NextResponse.json(
        {
          code: "VALIDATION_ERROR",
          message: validation.reason,
        },
        { status: 422 },
      );
    }

    const requestId = `FS-${Date.now()}`;
    await sendOrderEmail(requestId, body);

    return NextResponse.json(
      {
        message: "Forespørsel mottatt.",
        requestId,
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Ukjent feil";
    const isConfigError = message === "Email integration is not configured.";

    return NextResponse.json(
      {
        code: isConfigError ? "EMAIL_NOT_CONFIGURED" : "INTERNAL_ERROR",
        message: isConfigError
          ? "E-post er ikke konfigurert ennå. Sett miljøvariabler for ordreutsendelse."
          : "Kunne ikke behandle forespørsel.",
        details: message,
      },
      { status: isConfigError ? 503 : 500 },
    );
  }
};
