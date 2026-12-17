import type { LucideIcon } from "lucide-react";

export type ContactPerson = {
  /** Full name, used for alt text and the first name in reply copy. */
  name: string;
  /** Job title shown next to the name. */
  role: string;
  /** Portrait image URL shown as a round avatar. */
  avatar: string;
};

export type ContactRoute = {
  /** Unique key, sent as the submission `topic` for this route. */
  id: string;
  /** Route name shown in the route list. */
  label: string;
  /** Short line under the label in the route list. */
  description: string;
  /** Response promise shown with the person who will reply. */
  response: string;
  /** Prompt above the message field for this route. */
  messageLabel: string;
  /** Person shown as the one who will reply for this route. */
  person: ContactPerson;
  /** Icon in the route list. Defaults to a message icon. */
  icon?: LucideIcon;
};

export type ContactChannel = {
  /** Unique key for the channel row. */
  id: string;
  /** Channel name shown as the row link text. */
  label: string;
  /** Detail line under the label; copied when the href is a mailto link. */
  value: string;
  /** Link target for the row; a `mailto:` link adds a copy button. */
  href: string;
  /** Icon shown in a round chip before the row. Omit to hide it. */
  icon?: LucideIcon;
};

export type ContactSubmission = {
  name: string;
  email: string;
  phone: string;
  message: string;
  topic?: string;
};

/** Called with a valid submission. Throw to show the error state. */
export type ContactSubmitHandler = (submission: ContactSubmission) => void | Promise<void>;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
