"use client";

import { useState, type ReactNode } from "react";

// Terminal-style email line with a copy button.
export function CopyEmail({ email, icons }: { email: string; icons: { copy: ReactNode; done: ReactNode } }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="cmd">
      <span aria-hidden="true" className="text-brand-text">
        $
      </span>
      <a href={`mailto:${email}`} className="truncate hover:underline hover:underline-offset-4">
        <span className="hidden sm:inline">mail </span>
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="cmd-copy"
        aria-label={copied ? "Email copied" : "Copy email address"}
        title={copied ? "Copied" : "Copy"}
      >
        {copied ? icons.done : icons.copy}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
