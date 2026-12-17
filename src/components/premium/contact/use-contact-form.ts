"use client";

import { useRef, useState } from "react";
import type { ButtonState } from "@/components/motion/button";
import { type ContactSubmitHandler, EMAIL_PATTERN } from "./contact-data";

/** Pause used when no handler is passed, so the preview shows its states. */
const PREVIEW_DELAY = 950;
const MIN_MESSAGE = 10;

const PHONE_PATTERN = /^[0-9+().\-\s]+$/;
const MIN_PHONE_DIGITS = 7;

export type ContactFieldErrors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

type ContactValues = { name: string; email: string; phone: string; message: string };

const EMPTY_VALUES: ContactValues = { name: "", email: "", phone: "", message: "" };

function validate(values: ContactValues) {
  const errors: ContactFieldErrors = {};
  if (!values.name.trim()) errors.name = "Add your name.";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter a valid email address.";
  const phone = values.phone.trim();
  if (!PHONE_PATTERN.test(phone) || phone.replace(/\D/g, "").length < MIN_PHONE_DIGITS)
    errors.phone = "Enter a phone number we can call or text.";
  if (values.message.trim().length < MIN_MESSAGE)
    errors.message = `Add a few more words (at least ${MIN_MESSAGE} characters).`;
  return errors;
}

/** Field values, per-field validation, and submit state for contact forms. */
export function useContactForm(onSubmit?: ContactSubmitHandler) {
  const [values, setValues] = useState<ContactValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [state, setState] = useState<ButtonState>("idle");
  const [submitError, setSubmitError] = useState("");
  const busy = useRef(false);

  function setField(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    if (state === "error") setState("idle");
  }

  async function submit(topic?: string) {
    if (busy.current) return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setState("error");
      return;
    }
    busy.current = true;
    setSubmitError("");
    setState("loading");
    try {
      const submission = {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        message: values.message.trim(),
        topic,
      };
      if (onSubmit) await onSubmit(submission);
      else await new Promise((resolve) => setTimeout(resolve, PREVIEW_DELAY));
      setState("success");
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : "Couldn’t send your message. Please try again."
      );
      setState("error");
    } finally {
      busy.current = false;
    }
  }

  return {
    values,
    errors,
    state,
    submitError,
    done: state === "success",
    setField,
    submit,
    reset: () => {
      setValues(EMPTY_VALUES);
      setErrors({});
      setSubmitError("");
      setState("idle");
    },
  };
}
