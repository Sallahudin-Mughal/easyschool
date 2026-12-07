import { test } from "node:test";
import assert from "node:assert/strict";
import { registrationSchema, logoError } from "../lib/registration.ts";
import { resolvePlan, planPrice } from "../lib/plans.ts";
const input = {
  plan: "trial",
  billing: "monthly",
  schoolName: "Test School",
  subdomain: "test-school",
  city: "Karachi",
  province: "Sindh",
  address: "",
  schoolPhone: "",
  schoolEmail: "",
  adminName: "Test Admin",
  adminPhone: "",
  adminEmail: "test@example.com",
  password: "Example123",
  confirmPassword: "Example123",
};
test("valid local registration details pass", () =>
  assert.equal(registrationSchema.safeParse(input).success, true));
test("mismatched passwords point to confirmation", () => {
  const result = registrationSchema.safeParse({
    ...input,
    confirmPassword: "Different123",
  });
  assert.equal(result.success, false);
  if (!result.success)
    assert.ok(result.error.issues.some((i) => i.path[0] === "confirmPassword"));
});
test("reserved and malformed school addresses are rejected", () => {
  for (const subdomain of [
    "admin",
    "api",
    "school/path",
    "school--name",
    "UPPERCASE",
    "ab",
  ])
    assert.equal(
      registrationSchema.safeParse({ ...input, subdomain }).success,
      false,
      subdomain,
    );
});
test("oversized and active-content logo types are rejected", () => {
  assert.ok(logoError({ size: 3 * 1024 * 1024, type: "image/png" }));
  assert.ok(logoError({ size: 100, type: "image/svg+xml" }));
  assert.equal(logoError({ size: 100, type: "image/png" }), null);
});
test("plan input falls back safely and annual price charges ten months", () => {
  assert.equal(resolvePlan("unknown"), "trial");
  assert.equal(resolvePlan(["premium"]), "trial");
  assert.equal(planPrice("standard", "yearly"), 30000);
  assert.equal(planPrice("trial", "yearly"), 0);
  assert.equal(planPrice("enterprise", "yearly"), null);
});
