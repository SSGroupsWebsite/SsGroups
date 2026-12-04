"use client";

import { useState, useTransition } from "react";
import { CheckCheck } from "lucide-react";
import { markAllEnquiriesRead } from "@/app/admin/actions";
import ConfirmButton from "./ConfirmButton";
import { secondaryBtn } from "./ui";

export default function MarkAllRead() {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  const run = () =>
    start(async () => {
      setError("");
      try {
        const result = await markAllEnquiriesRead();
        if (!result.ok) setError(result.message);
      } catch {
        setError("Could not reach the server.");
      }
    });

  return (
    <>
      <ConfirmButton
        label={
          <>
            <CheckCheck size={17} aria-hidden="true" /> Mark all as read
          </>
        }
        confirmLabel="Click again to confirm"
        disabled={pending}
        onConfirm={run}
        className={secondaryBtn}
        armedClassName={`${secondaryBtn} !border-gold-500 !bg-gold-300/30`}
      />
      {error && (
        <span role="alert" className="text-sm font-medium text-red-600">
          {error}
        </span>
      )}
    </>
  );
}
