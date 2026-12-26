import { put } from "@vercel/blob";
import { appendFile, mkdir } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { resolve, join } from "node:path";
import { budgets } from "@/lib/contact";
import { services } from "@/lib/services";

export const runtime = "nodejs";

const maxBytes = 32 * 1024;
const servicesOffered = [...services.map(({ name }) => name), "Not sure yet"];
const attempts = new Map<string, { expires: number; count: number }>();

// A small per-instance burst limit, not a substitute for edge rate limiting.
function limited(request: Request) {
  const now = Date.now();
  for (const [key, value] of attempts) {
    if (value.expires <= now) attempts.delete(key);
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const key = ip || "local";
  const entry = attempts.get(key);
  if (!entry) {
    if (attempts.size >= 5000) return true;
    attempts.set(key, { expires: now + 60_000, count: 1 });
    return false;
  }
  return ++entry.count > (ip ? 8 : 60);
}

async function readInquiry(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  let length = 0;
  const chunks: Uint8Array[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if (!data || typeof data !== "object" || data.website) return null;

  const field = (key: string) => typeof data[key] === "string" ? data[key].trim() as string : "";
  const inquiry = {
    type: field("type") || "project",
    name: field("name"),
    email: field("email"),
    phone: field("phone"),
    company: field("company"),
    service: field("service"),
    budget: field("budget"),
    description: field("description"),
    preferredTime: field("preferredTime"),
  };
  const { name, email, phone, company, service, budget, description, preferredTime, type } = inquiry;
  if (
    !name || name.length > 100 || company.length > 150 ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    (phone && (!/^[+()\d .-]{7,32}$/.test(phone) || phone.replace(/\D/g, "").length < 7)) ||
    !servicesOffered.includes(service) || !budgets.includes(budget) ||
    !description || description.length > 4000 ||
    !["project", "consultation", "whatsapp"].includes(type) ||
    (type === "whatsapp" && !phone) ||
    (type === "consultation" && !preferredTime) || preferredTime.length > 150
  ) return null;
  return inquiry;
}

async function saveInquiry(record: { id: string; [key: string]: unknown }) {
  const endpoint = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (endpoint) {
    if (new URL(endpoint).protocol !== "https:") throw new Error("HTTPS required");
    const headers = new Headers({ "Content-Type": "application/json" });
    const token = process.env.INQUIRY_WEBHOOK_TOKEN?.trim();
    if (token) headers.set("Authorization", `Bearer ${token}`);
    const response = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(10_000),
      redirect: "error",
    });
    if (!response.ok) throw new Error("Webhook rejected the inquiry");
    return;
  }

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    await put(`inquiries/${record.id}.json`, JSON.stringify(record), {
      access: "private",
      contentType: "application/json",
    });
    return;
  }
  // Never report successful receipt on an ephemeral serverless filesystem.
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.NETLIFY) {
    throw new Error("Configure INQUIRY_WEBHOOK_URL on serverless hosts");
  }
  const directory = resolve(process.env.INQUIRY_DATA_DIR?.trim() || ".data");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await appendFile(join(directory, "inquiries.jsonl"), JSON.stringify(record) + "\n", { mode: 0o600 });
}

const pagesOrigin = "https://jerome-prakash-l.github.io";

export function OPTIONS(request: Request) {
  if (request.headers.get("origin") !== pagesOrigin) {
    return new Response(null, { status: 403 });
  }
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": pagesOrigin,
      "Access-Control-Allow-Methods": "POST",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "600",
      "Vary": "Origin",
    },
  });
}

export async function POST(request: Request) {
  const fromPages = request.headers.get("origin") === pagesOrigin;
  if (!fromPages && request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "Cross-site submissions are not accepted." }, { status: 403 });
  }
  const response = await acceptInquiry(request);
  if (fromPages) response.headers.set("Access-Control-Allow-Origin", pagesOrigin);
  response.headers.set("Vary", "Origin");
  return response;
}

async function acceptInquiry(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return Response.json({ error: "Expected JSON." }, { status: 415 });
  }
  if (limited(request)) {
    return Response.json({ error: "Too many requests. Please wait a minute before trying again." }, {
      status: 429, headers: { "Retry-After": "60" },
    });
  }
  const inquiry = await readInquiry(request).catch(() => null);
  if (!inquiry) {
    return Response.json({ error: "Please check your contact details and complete all required fields." }, { status: 400 });
  }
  const id = randomUUID();
  try {
    await saveInquiry({ id, receivedAt: new Date().toISOString(), ...inquiry });
    return Response.json({ id }, { status: 201 });
  } catch {
    console.error("Inquiry storage unavailable. Check webhook or data directory configuration.");
    return Response.json({ error: "We couldn’t save your inquiry. Please try again or contact us by email." }, { status: 503 });
  }
}
