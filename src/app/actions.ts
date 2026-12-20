"use server";

import { isProduction } from "@/lib/env";
import { site } from "@/lib/site";
import { divisions, type DivisionId } from "@/lib/divisions";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "phone" | "location" | "message", string>>;
  values?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Formspree form that receives every enquiry and emails it to the inbox set up in Formspree.
 * Override with FORMSPREE_ENDPOINT (or set it to an empty value to turn Formspree off).
 */
const FORMSPREE_ENDPOINT = process.env.FORMSPREE_ENDPOINT ?? "https://formspree.io/f/mnpvnlar";

/**
 * Handles the contact form. Enquiries are delivered in any of these ways:
 *
 * 1. Formspree (on by default, see FORMSPREE_ENDPOINT above). Nothing to set up on Vercel.
 *
 * Optional extras (set them in Vercel → Settings → Environment Variables):
 *
 * 2. Email through Resend (resend.com):
 *    RESEND_API_KEY, CONTACT_TO_EMAIL (your inbox) and optionally CONTACT_FROM_EMAIL
 *    (a sender on a domain you verified in Resend, e.g. "Aura Hive <website@aura-hive.com>").
 * 3. A webhook (Zapier, Make, n8n…) that forwards to email, WhatsApp or your CRM:
 *    CONTACT_WEBHOOK_URL.
 *
 * If none is set up, enquiries are only written to the server log; on the live site
 * the visitor is asked to email you instead, so no enquiry is silently lost.
 */
export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const thanks = { status: "success" as const, message: "Thanks, your enquiry is in." };

  // Spam protection: a hidden field people never fill in, and a minimum time on the page.
  if (get("company_website")) return thanks;
  const started = Number(get("started"));
  if (started && Date.now() - started < 2500) return thanks;

  const division: DivisionId = get("division") === "fm" ? "fm" : "marketing";
  const d = divisions[division];
  const side = d.name;
  const isFm = division === "fm";

  const values = {
    name: get("name").slice(0, 120),
    email: get("email").slice(0, 160),
    phone: get("phone").slice(0, 40),
    company: get("company").slice(0, 120),
    service: get("service").slice(0, 120),
    budget: get("budget").slice(0, 60),
    propertyType: get("propertyType").slice(0, 40),
    location: get("location").slice(0, 160),
    message: get("message").slice(0, 4000),
  };

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (values.name.length < 2) fieldErrors.name = "Enter your name.";
  if (!EMAIL_RE.test(values.email)) fieldErrors.email = "Enter an email address like name@company.com.";
  if (d.form.phoneRequired && values.phone.replace(/\D/g, "").length < 7)
    fieldErrors.phone = "Enter a phone or WhatsApp number we can call about the site visit.";
  if (d.form.location && values.location.length < 2) fieldErrors.location = "Enter the area and city of your property.";
  if (values.message.length < 10)
    fieldErrors.message = isFm
      ? "Tell us a little about your property and what you need (10 characters or more)."
      : "Tell us a little about your goals (10 characters or more).";

  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Check the highlighted fields and send again.", fieldErrors, values };
  }

  const payload = { ...values, division: side, source: `Website contact form (${side})`, receivedAt: new Date().toISOString() };
  const subject = isFm
    ? `New quote request: ${values.name}${values.service ? ` (${values.service})` : ""}`
    : `New ${d.short.toLowerCase()} enquiry: ${values.name}${values.service ? ` (${values.service})` : ""}`;
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const hook = process.env.CONTACT_WEBHOOK_URL;

  try {
    let delivered = false;

    if (FORMSPREE_ENDPOINT) {
      // Field names become the labels in the Formspree email. "email" is used as the reply-to address.
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          _subject: subject,
          Side: side,
          name: values.name,
          email: values.email,
          "Phone / WhatsApp": values.phone || "Not given",
          Service: values.service || "Not sure yet",
          ...(isFm
            ? { "Property type": values.propertyType || "Not given", Location: values.location }
            : { Company: values.company || "Not given", "Monthly budget": values.budget || "Prefer not to say" }),
          message: values.message,
        }),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}: ${await res.text()}`);
      delivered = true;
    }

    if (resendKey && toEmail) {
      const text = [
        `New ${side} enquiry from the ${site.name} website`,
        "",
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Phone / WhatsApp: ${values.phone || "Not given"}`,
        `Service: ${values.service || "Not sure yet"}`,
        ...(isFm
          ? [`Property type: ${values.propertyType || "Not given"}`, `Location: ${values.location}`]
          : [`Company: ${values.company || "Not given"}`, `Monthly budget: ${values.budget || "Prefer not to say"}`]),
        "",
        "Message:",
        values.message,
      ].join("\n");
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || `${site.name} website <onboarding@resend.dev>`,
          to: toEmail.split(",").map((e) => e.trim()),
          reply_to: values.email,
          subject,
          text,
        }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
      delivered = true;
    }

    if (hook) {
      const res = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      delivered = true;
    }

    if (!delivered) {
      console.warn("[contact] No delivery set up (FORMSPREE_ENDPOINT, RESEND_API_KEY + CONTACT_TO_EMAIL, or CONTACT_WEBHOOK_URL).", payload);
      if (isProduction) {
        return {
          status: "error",
          message: `The form isn't connected yet. Please email us at ${site.email} and we'll reply from there.`,
          values,
        };
      }
    }
  } catch (err) {
    console.error("[contact] Failed to deliver enquiry", err);
    return {
      status: "error",
      message: `Your enquiry couldn't be sent. Try again, or email us at ${site.email}.`,
      values,
    };
  }

  return {
    status: "success",
    message: `Thanks, ${values.name.split(" ")[0]}. Your enquiry is in, and we'll reply to ${values.email}.`,
  };
}
