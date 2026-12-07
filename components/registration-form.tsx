"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import {
  plans,
  planPrice,
  formatPrice,
  type PlanId,
  type Billing,
} from "@/lib/plans";
import {
  registrationSchema,
  logoError,
  type FieldErrors,
} from "@/lib/registration";
export function RegistrationForm({
  initialPlan,
  initialBilling,
}: {
  initialPlan: PlanId;
  initialBilling: Billing;
}) {
  const [plan, setPlan] = useState(initialPlan),
    [billing, setBilling] = useState(initialBilling),
    [errors, setErrors] = useState<FieldErrors>({}),
    [preview, setPreview] = useState(""),
    [logo, setLogo] = useState<File | null>(null),
    [visible, setVisible] = useState(false),
    [review, setReview] = useState(false),
    [school, setSchool] = useState("");
  const reviewBox = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!logo) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(logo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [logo]);
  useEffect(() => {
    if (review) reviewBox.current?.focus();
  }, [review]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const result = registrationSchema.safeParse({ ...data, plan, billing });
    const next: FieldErrors = {};
    if (!result.success)
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FieldErrors;
        next[field] ??= issue.message;
      }
    if (logo) {
      const problem = logoError(logo);
      if (problem) next.logo = problem;
    }
    setErrors(next);
    if (Object.keys(next).length) {
      setReview(false);
      requestAnimationFrame(() => {
        const field = form.elements.namedItem(Object.keys(next)[0]);
        if (field instanceof HTMLElement) field.focus();
      });
      return;
    }
    setSchool(String(data.schoolName));
    setReview(true);
  }
  function field(
    name: string,
    label: string,
    options: {
      type?: string;
      required?: boolean;
      placeholder?: string;
      autoComplete?: string;
      wide?: boolean;
      maxLength?: number;
    } = {},
  ) {
    const error = errors[name as keyof FieldErrors];
    return (
      <div className={`field ${options.wide ? "full" : ""}`}>
        <label htmlFor={name}>
          {label}
          {options.required && <span aria-hidden="true"> *</span>}
        </label>
        <input
          id={name}
          name={name}
          type={options.type ?? "text"}
          required={options.required}
          placeholder={options.placeholder}
          autoComplete={options.autoComplete ?? "off"}
          maxLength={options.maxLength ?? 120}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
        />
        {error && (
          <small className="field-error" id={`${name}-error`}>
            {error}
          </small>
        )}
      </div>
    );
  }
  return (
    <>
      <div className="registration-layout">
        <form
          ref={formRef}
          className="registration-form"
          onSubmit={submit}
          onChange={() => setReview(false)}
          noValidate
        >
          <fieldset>
            <legend>1. Choose Your Plan</legend>
            <div className="plan-picker">
              {plans.map((p) => (
                <label className={plan === p.id ? "selected" : ""} key={p.id}>
                  <input
                    type="radio"
                    name="plan"
                    value={p.id}
                    checked={plan === p.id}
                    onChange={() => setPlan(p.id)}
                  />
                  <b>{p.name}</b>
                  <small>
                    {p.id === "trial"
                      ? "FREE · 30 days"
                      : p.id === "enterprise"
                        ? "Custom"
                        : `${formatPrice(planPrice(p.id, billing))}/${billing === "yearly" ? "yr" : "mo"}`}
                  </small>
                </label>
              ))}
            </div>
            <div className="billing-radios">
              <span>Billing:</span>
              {(["monthly", "yearly"] as const).map((period) => (
                <label key={period}>
                  <input
                    type="radio"
                    name="billing"
                    value={period}
                    checked={billing === period}
                    onChange={() => setBilling(period)}
                  />
                  {period === "yearly" ? "Yearly (save 2 months)" : "Monthly"}
                </label>
              ))}
            </div>
            <small className="plan-preview-note">
              Preview plans · pricing and trial terms will be confirmed before
              launch.
            </small>
          </fieldset>
          <fieldset>
            <legend>2. School Details</legend>
            <div className="field-grid">
              {field("schoolName", "School name", {
                required: true,
                wide: true,
                placeholder: "e.g. Green Valley School",
              })}
              <div className="field full">
                <label htmlFor="subdomain">Subdomain *</label>
                <div className="input-suffix">
                  <input
                    id="subdomain"
                    name="subdomain"
                    required
                    maxLength={60}
                    placeholder="green-valley"
                    autoCapitalize="none"
                    spellCheck={false}
                    aria-invalid={!!errors.subdomain}
                    aria-describedby="subdomain-help subdomain-error"
                  />
                  <span>.localhost</span>
                </div>
                <small id="subdomain-help">
                  Only lowercase letters, numbers, and dashes. Local preview
                  address.
                </small>
                {errors.subdomain && (
                  <small id="subdomain-error" className="field-error">
                    {errors.subdomain}
                  </small>
                )}
              </div>
              {field("city", "City", {
                required: true,
                autoComplete: "address-level2",
              })}
              <div className="field">
                <label htmlFor="province">Province / territory *</label>
                <select
                  name="province"
                  id="province"
                  defaultValue=""
                  required
                  aria-invalid={!!errors.province}
                  aria-describedby={
                    errors.province ? "province-error" : undefined
                  }
                >
                  <option value="" disabled>
                    Select province
                  </option>
                  {[
                    "Punjab",
                    "Sindh",
                    "Khyber Pakhtunkhwa",
                    "Balochistan",
                    "Islamabad Capital Territory",
                    "Gilgit-Baltistan",
                    "Azad Jammu and Kashmir",
                  ].map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
                {errors.province && (
                  <small id="province-error" className="field-error">
                    {errors.province}
                  </small>
                )}
              </div>
              <div className="field full">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  rows={2}
                  maxLength={500}
                  autoComplete="street-address"
                />
              </div>
              {field("schoolPhone", "School phone", {
                type: "tel",
                placeholder: "+92 300 1234567",
                maxLength: 30,
              })}
              {field("schoolEmail", "School email", {
                type: "email",
                placeholder: "office@yourschool.com",
                maxLength: 254,
              })}
              <div className="field full">
                <label htmlFor="logo">
                  School logo <span className="optional">(optional)</span>
                </label>
                <div className="logo-upload">
                  {preview ? (
                    <img
                      src={preview}
                      width={64}
                      height={64}
                      alt="Selected school logo"
                    />
                  ) : (
                    <ImagePlus size={28} />
                  )}
                  <div>
                    <input
                      id="logo"
                      name="logo"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      aria-describedby="logo-help logo-error"
                      aria-invalid={!!errors.logo}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) {
                          setLogo(null);
                          return;
                        }
                        const problem = logoError(file);
                        setErrors((prev) => ({
                          ...prev,
                          logo: problem ?? undefined,
                        }));
                        if (problem) {
                          setLogo(null);
                          e.target.value = "";
                          return;
                        }
                        setLogo(file);
                      }}
                    />
                    <small id="logo-help">
                      Square image recommended. PNG, JPG or WebP, maximum 2 MB.
                    </small>
                    {logo && (
                      <button
                        className="remove-logo"
                        type="button"
                        onClick={() => {
                          setLogo(null);
                          const input = formRef.current?.elements.namedItem(
                            "logo",
                          ) as HTMLInputElement;
                          input.value = "";
                        }}
                      >
                        Remove logo
                      </button>
                    )}
                  </div>
                </div>
                {errors.logo && (
                  <small className="field-error" id="logo-error">
                    {errors.logo}
                  </small>
                )}
              </div>
            </div>
          </fieldset>
          <fieldset>
            <legend>3. Your Account (School Admin)</legend>
            <div className="field-grid">
              {field("adminName", "Full name", {
                required: true,
                autoComplete: "name",
              })}
              {field("adminPhone", "Phone", {
                type: "tel",
                autoComplete: "tel",
                maxLength: 30,
              })}
              {field("adminEmail", "Email", {
                type: "email",
                required: true,
                wide: true,
                autoComplete: "email",
                placeholder: "you@example.com",
                maxLength: 254,
              })}
              {field("password", "Password", {
                type: visible ? "text" : "password",
                required: true,
                autoComplete: "new-password",
                maxLength: 128,
              })}
              {field("confirmPassword", "Confirm password", {
                type: visible ? "text" : "password",
                required: true,
                autoComplete: "new-password",
                maxLength: 128,
              })}
            </div>
            <div className="password-help">
              <small>
                At least 8 characters, including a letter and a number.
              </small>
              <button
                type="button"
                className="show-password"
                aria-pressed={visible}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <EyeOff size={15} /> : <Eye size={15} />}{" "}
                {visible ? "Hide" : "Show"} passwords
              </button>
            </div>
          </fieldset>
          <div className="registration-actions">
            <div className="form-notice">
              <ShieldCheck size={19} />
              <p>
                Local preview: no account is created. Your details stay on this
                device.
              </p>
            </div>
            <button className="button submit-button" type="submit">
              Review school details <ArrowRight size={17} />
            </button>
          </div>
          {Object.keys(errors).some(
            (key) => errors[key as keyof FieldErrors],
          ) && (
            <p className="field-error" role="alert">
              Please correct the highlighted fields.
            </p>
          )}
        </form>
      </div>
      {review && (
        <div
          ref={reviewBox}
          tabIndex={-1}
          className="review-success"
          role="status"
        >
          <CheckCircle2 size={28} />
          <div>
            <h2>Your details are ready to review.</h2>
            <p>
              <b>{school}</b> · {plans.find((p) => p.id === plan)?.name} ·{" "}
              {billing} billing
            </p>
            <p>
              Validation passed. This is a local preview; your school has not
              been registered. Live registration will be enabled after ERP
              onboarding is connected.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
