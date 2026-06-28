import assert from "node:assert/strict";
import test from "node:test";
import { hashConsentSubject, isValidConsentPayload } from "../lib/consent/server.js";

const validReceipt = {
  eventId: "123e4567-e89b-42d3-a456-426614174000",
  subjectToken: "123e4567-e89b-42d3-a456-426614174001",
  consentVersion: "2026-06-27",
  action: "rejected",
  choices: { analytics: false, marketing: false, functional: false },
};

test("accepts a strict consent receipt", () => {
  assert.equal(isValidConsentPayload(validReceipt), true);
});

test("rejects unknown categories, actions, versions, and malformed identifiers", () => {
  assert.equal(isValidConsentPayload({ ...validReceipt, action: "scrolled" }), false);
  assert.equal(isValidConsentPayload({ ...validReceipt, consentVersion: "old" }), false);
  assert.equal(isValidConsentPayload({ ...validReceipt, eventId: "not-a-uuid" }), false);
  assert.equal(isValidConsentPayload({ ...validReceipt, choices: { ...validReceipt.choices, advertising: true } }), false);
});

test("stores a deterministic HMAC rather than the raw browser token", () => {
  const digest = hashConsentSubject(validReceipt.subjectToken, "a-secure-test-secret-with-32-characters");
  assert.match(digest, /^[0-9a-f]{64}$/);
  assert.notEqual(digest, validReceipt.subjectToken);
  assert.equal(digest, hashConsentSubject(validReceipt.subjectToken, "a-secure-test-secret-with-32-characters"));
});

