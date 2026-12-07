"use server";

// Runs on the server when a portfolio's Contact form is submitted.
// Checks the fields, then saves the message to contact_submissions, addressed
// to that portfolio's owner. No email is sent; owners read messages in their dashboard.

import { supabase } from "@/lib/supabase";
import { CATEGORIES } from "@/lib/types";
import { emptyContactState, type ContactField, type ContactState } from "./state";

// Same rule as the email check in supabase/schema.sql
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const LIMITS = { name: 100, email: 254, message: 5000 };
const PROJECT_TYPES: string[] = [...CATEGORIES, "Other"];

export async function sendContact(
  ownerId: string, // whose portfolio the form is on (bound in ContactForm)
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Spam trap: a hidden "website" box real visitors never see or fill in.
  // If it has text, a bot filled the form: pretend it worked, save nothing.
  if (String(formData.get("website") ?? "").trim()) {
    return { ...emptyContactState, status: "success" };
  }

  const read = (key: ContactField) => String(formData.get(key) ?? "").trim();
  const values = {
    name: read("name"),
    email: read("email"),
    project_type: read("project_type"),
    message: read("message"),
  };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!values.email) errors.email = "Please enter your email.";
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = "Please enter a valid email, e.g. name@example.com.";
  if (!values.message) errors.message = "Please write a message.";
  // Length limits (same as supabase/updates/002_contact_limits.sql)
  if (values.name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;
  if (values.email.length > LIMITS.email) errors.email = "That email address is too long.";
  if (values.message.length > LIMITS.message)
    errors.message = `Please keep your message under ${LIMITS.message} characters (now ${values.message.length}).`;
  // Project type must be one of the dropdown choices
  if (values.project_type && !PROJECT_TYPES.includes(values.project_type)) values.project_type = "";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  // submitted_at is filled in by the database. No .select() afterwards:
  // visitors are allowed to add messages but not to read them back.
  const { error } = await supabase()
    .from("contact_submissions")
    .insert({ ...values, project_type: values.project_type || null, owner_id: ownerId });

  if (error) {
    console.error("Could not save contact message:", error.message);
    return {
      status: "error",
      errors: { form: "Sorry, your message couldn't be sent. Please try again in a moment." },
      values,
    };
  }

  return { ...emptyContactState, status: "success" };
}
