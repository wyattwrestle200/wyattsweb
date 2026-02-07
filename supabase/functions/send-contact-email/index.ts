import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

// --- CORS Headers ---
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// --- Rate Limiting (in-memory, per-IP) ---
// Allows RATE_LIMIT_MAX requests per RATE_LIMIT_WINDOW_MS per IP
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count++;
  if (entry.count > RATE_LIMIT_MAX) {
    return true;
  }
  return false;
}

// Periodic cleanup of stale entries to prevent memory leaks
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitMap) {
    if (now > entry.resetAt) rateLimitMap.delete(key);
  }
}, 5 * 60 * 1000);

// --- Input Validation & Sanitization ---
// Strip HTML tags to prevent injection in email bodies
function stripHtml(str: string): string {
  return str.replace(/<[^>]*>/g, "");
}

function validateContactInput(body: unknown): {
  valid: boolean;
  data?: { name: string; email: string; phone: string; message: string };
  error?: string;
} {
  // Reject non-object or null payloads
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { valid: false, error: "Invalid request body" };
  }

  const obj = body as Record<string, unknown>;

  // Reject unexpected fields (allowlist approach)
  const allowedFields = new Set(["name", "email", "phone", "message"]);
  for (const key of Object.keys(obj)) {
    if (!allowedFields.has(key)) {
      return { valid: false, error: `Unexpected field: ${key}` };
    }
  }

  // Name: required, string, 1-100 chars
  if (typeof obj.name !== "string" || obj.name.trim().length === 0) {
    return { valid: false, error: "Name is required" };
  }
  if (obj.name.trim().length > 100) {
    return { valid: false, error: "Name must be less than 100 characters" };
  }

  // Email: required, string, basic format check, max 255
  if (typeof obj.email !== "string" || obj.email.trim().length === 0) {
    return { valid: false, error: "Email is required" };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(obj.email.trim()) || obj.email.trim().length > 255) {
    return { valid: false, error: "Please enter a valid email (max 255 chars)" };
  }

  // Phone: optional, string, max 20
  let phone = "";
  if (obj.phone !== undefined && obj.phone !== null && obj.phone !== "") {
    if (typeof obj.phone !== "string") {
      return { valid: false, error: "Phone must be a string" };
    }
    if (obj.phone.trim().length > 20) {
      return { valid: false, error: "Phone must be less than 20 characters" };
    }
    phone = stripHtml(obj.phone.trim());
  }

  // Message: required, string, 1-2000 chars
  if (typeof obj.message !== "string" || obj.message.trim().length === 0) {
    return { valid: false, error: "Message is required" };
  }
  if (obj.message.trim().length > 2000) {
    return { valid: false, error: "Message must be less than 2000 characters" };
  }

  return {
    valid: true,
    data: {
      name: stripHtml(obj.name.trim()),
      email: obj.email.trim().toLowerCase(),
      phone,
      message: stripHtml(obj.message.trim()),
    },
  };
}

// --- Main Handler ---
const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Only allow POST
  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }

  // --- Rate Limiting ---
  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("cf-connecting-ip") ||
    "unknown";

  if (isRateLimited(clientIp)) {
    console.warn(`Rate limited IP: ${clientIp}`);
    return new Response(
      JSON.stringify({ error: "Too many requests. Please try again later." }),
      {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)),
          ...corsHeaders,
        },
      }
    );
  }

  try {
    // Parse body safely
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON body" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // --- Server-side Validation & Sanitization ---
    const validation = validateContactInput(rawBody);
    if (!validation.valid || !validation.data) {
      console.warn("Validation failed:", validation.error);
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const { name, email, phone, message } = validation.data;

    // Ensure API key is configured
    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "Email service is not configured" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Send notification email to the business owner
    const notificationRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "wyattsweb Contact Form <onboarding@resend.dev>",
        to: ["wyattjgierer@gmail.com"],
        subject: `New Contact Form Submission from ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
          <hr />
          <h3>Message:</h3>
          <p>${message.replace(/\n/g, "<br>")}</p>
        `,
      }),
    });

    if (!notificationRes.ok) {
      const errorData = await notificationRes.text();
      console.error("Failed to send notification email:", errorData);
      throw new Error(`Failed to send notification email: ${errorData}`);
    }

    console.log("Notification email sent successfully");

    // Send confirmation email to the customer
    const confirmationRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "wyattsweb <onboarding@resend.dev>",
        to: [email],
        subject: "Thanks for reaching out! - wyattsweb",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #8B5CF6;">Thank you for contacting wyattsweb!</h1>
            <p>Hi ${name},</p>
            <p>I've received your message and will get back to you within 24-48 hours.</p>
            <p>In the meantime, feel free to reach out directly:</p>
            <ul>
              <li>📧 Email: wyattswebsites@gmail.com</li>
              <li>📱 Phone: 914-471-0267</li>
            </ul>
            <p>Looking forward to helping you elevate your online presence!</p>
            <p>Best regards,<br>Wyatt Gierer<br>wyattsweb</p>
          </div>
        `,
      }),
    });

    if (!confirmationRes.ok) {
      const errorData = await confirmationRes.text();
      console.error("Failed to send confirmation email:", errorData);
    } else {
      console.log("Confirmation email sent successfully");
    }

    return new Response(
      JSON.stringify({ success: true, message: "Emails sent successfully" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    // Return generic error to client (don't leak internals)
    return new Response(
      JSON.stringify({ error: "An unexpected error occurred. Please try again later." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
