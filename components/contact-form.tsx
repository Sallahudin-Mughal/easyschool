"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRightIcon,
  CheckCircleIcon,
} from "@/components/icons";
import {
  demoRequestSchema,
  type DemoFieldErrors,
  type DemoRequest,
} from "@/lib/contact";

function fieldError(
  errors: DemoFieldErrors,
  name: keyof DemoRequest,
): string | undefined {
  return errors[name];
}

export function ContactForm() {
  const [errors, setErrors] = useState<DemoFieldErrors>({});
  const [sent, setSent] = useState(false);
  const [firstName, setFirstName] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const result = demoRequestSchema.safeParse(data);
    const next: DemoFieldErrors = {};

    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof DemoFieldErrors;
        next[field] ??= issue.message;
      }
    }

    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => {
        const field = form.elements.namedItem(Object.keys(next)[0]);
        if (field instanceof HTMLElement) field.focus();
      });
      return;
    }

    setFirstName(result.data?.fullName.split(" ")[0] ?? "");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="contact-form-card contact-success" role="status">
        <span className="contact-success-icon">
          <CheckCircleIcon size={26} aria-hidden="true" />
        </span>
        <h3>Thanks{firstName ? `, ${firstName}` : ""}.</h3>
        <p>
          Your demo request is ready. This local preview does not send enquiries
          yet — the sales inbox will be connected before launch.
        </p>
        <button
          type="button"
          className="text-link contact-reset"
          onClick={() => setSent(false)}
        >
          Send another request
          <ArrowRightIcon size={15} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form contact-form-card" onSubmit={submit} noValidate>
      <div className="contact-form-grid">
        <div className="field">
          <label htmlFor="fullName">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            maxLength={120}
            required
            aria-invalid={!!fieldError(errors, "fullName")}
            aria-describedby={
              fieldError(errors, "fullName") ? "fullName-error" : undefined
            }
          />
          {fieldError(errors, "fullName") && (
            <small className="field-error" id="fullName-error">
              {fieldError(errors, "fullName")}
            </small>
          )}
        </div>

        <div className="field">
          <label htmlFor="email">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Email address"
            maxLength={254}
            required
            aria-invalid={!!fieldError(errors, "email")}
            aria-describedby={fieldError(errors, "email") ? "email-error" : undefined}
          />
          {fieldError(errors, "email") && (
            <small className="field-error" id="email-error">
              {fieldError(errors, "email")}
            </small>
          )}
        </div>

        <div className="field">
          <label htmlFor="phone">
            Phone number <span aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Phone number"
            maxLength={30}
            required
            aria-invalid={!!fieldError(errors, "phone")}
            aria-describedby={fieldError(errors, "phone") ? "phone-error" : undefined}
          />
          {fieldError(errors, "phone") && (
            <small className="field-error" id="phone-error">
              {fieldError(errors, "phone")}
            </small>
          )}
        </div>

        <div className="field">
          <label htmlFor="city">
            City <span aria-hidden="true">*</span>
          </label>
          <input
            id="city"
            name="city"
            type="text"
            autoComplete="address-level2"
            placeholder="City"
            maxLength={100}
            required
            aria-invalid={!!fieldError(errors, "city")}
            aria-describedby={fieldError(errors, "city") ? "city-error" : undefined}
          />
          {fieldError(errors, "city") && (
            <small className="field-error" id="city-error">
              {fieldError(errors, "city")}
            </small>
          )}
        </div>

        <div className="field full">
          <label htmlFor="schoolName">
            School name <span aria-hidden="true">*</span>
          </label>
          <input
            id="schoolName"
            name="schoolName"
            type="text"
            autoComplete="organization"
            placeholder="School name"
            maxLength={120}
            required
            aria-invalid={!!fieldError(errors, "schoolName")}
            aria-describedby={
              fieldError(errors, "schoolName") ? "schoolName-error" : undefined
            }
          />
          {fieldError(errors, "schoolName") && (
            <small className="field-error" id="schoolName-error">
              {fieldError(errors, "schoolName")}
            </small>
          )}
        </div>
      </div>

      <div className="contact-submit">
        <button type="submit" className="button button-3d">
          Book a demo
        </button>
        <small>All fields required. Your details go straight to our team.</small>
      </div>
    </form>
  );
}
