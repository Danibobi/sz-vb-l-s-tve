import { createHmac } from "node:crypto";
import { CONSENT_CATEGORIES, CONSENT_VERSION } from "./config.js";

const ACTIONS = new Set(["accepted", "rejected", "updated"]);
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidConsentPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return false;
  if (!UUID_PATTERN.test(body.eventId || "") || !UUID_PATTERN.test(body.subjectToken || "")) return false;
  if (body.consentVersion !== CONSENT_VERSION || !ACTIONS.has(body.action)) return false;
  if (!body.choices || typeof body.choices !== "object" || Array.isArray(body.choices)) return false;
  const choiceKeys = Object.keys(body.choices).sort();
  if (choiceKeys.join(",") !== [...CONSENT_CATEGORIES].sort().join(",")) return false;
  return CONSENT_CATEGORIES.every((category) => typeof body.choices[category] === "boolean");
}

export function hashConsentSubject(subjectToken, secret) {
  return createHmac("sha256", secret).update(subjectToken).digest("hex");
}
