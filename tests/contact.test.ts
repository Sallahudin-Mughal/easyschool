import { test } from "node:test";
import assert from "node:assert/strict";
import { demoRequestSchema } from "../lib/contact.ts";

const input = {
  fullName: "Ayesha Khan",
  email: "ayesha@example.com",
  phone: "+92 300 1234567",
  city: "Islamabad",
  schoolName: "Al Noor School",
};

test("a complete demo request passes", () =>
  assert.equal(demoRequestSchema.safeParse(input).success, true));

test("demo request requires the five booking details", () => {
  const result = demoRequestSchema.safeParse({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    schoolName: "",
  });
  assert.equal(result.success, false);
  if (!result.success)
    assert.deepEqual(
      new Set(result.error.issues.map((issue) => issue.path[0])),
      new Set(["fullName", "email", "phone", "city", "schoolName"]),
    );
});

test("demo request rejects malformed contact details", () => {
  const result = demoRequestSchema.safeParse({
    ...input,
    email: "not-an-email",
    phone: "call us",
  });
  assert.equal(result.success, false);
  if (!result.success)
    assert.deepEqual(
      new Set(result.error.issues.map((issue) => issue.path[0])),
      new Set(["email", "phone"]),
    );
});
