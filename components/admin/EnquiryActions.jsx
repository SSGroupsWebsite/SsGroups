"use client";

import { useState, useTransition } from "react";
import { Check, Mail, Trash2 } from "lucide-react";
import { deleteEnquiry, setEnquiryRead } from "@/app/admin/actions";
import ConfirmButton from "./ConfirmButton";
import { smallBtn } from "./ui";

/** compact shows icons only, for the table. */
export default function EnquiryActions({ id, read, compact = false }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  const run = (action) =>
    start(async () => {
      setError("");
      try {
        const result = await action();
        if (!result.ok) setError(result.message);
      } catch {
        setError("Could not reach the server.");
      }
    });

  const label = read ? "Mark as new" : "Mark as read";
  const Icon = read ? Mail : Check;

  return (
    <div className={`flex items-center gap-2 ${compact ? "" : "flex-wrap"}`}>
      <button
        type="button"
        disabled={pending}
        className={smallBtn}
        aria-label={compact ? label : undefined}
        title={compact ? label : undefined}
        onClick={() => run(() => setEnquiryRead(id, !read))}
      >
        <Icon size={15} aria-hidden="true" />
        {!compact && label}
      </button>
      <ConfirmButton
        label={
          <>
            <Trash2 size={15} aria-hidden="true" />
            <span className={compact ? "sr-only" : ""}>Delete</span>
          </>
        }
        confirmLabel={compact ? "Sure?" : "Click again to delete for good"}
        disabled={pending}
        onConfirm={() => run(() => deleteEnquiry(id))}
      />
      {error && (
        <span role="alert" className="text-sm font-medium text-red-600">
          {error}
        </span>
      )}
    </div>
  );
}
