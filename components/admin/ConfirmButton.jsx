"use client";

import { useEffect, useState } from "react";
import { dangerBtn, dangerBtnSolid } from "./ui";

/** Two-step delete: the first click arms the button, the second one runs the action. */
export default function ConfirmButton({ onConfirm, label = "Remove", confirmLabel = "Click again to confirm", disabled, ariaLabel, className = dangerBtn, armedClassName = dangerBtnSolid }) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const timer = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(timer);
  }, [armed]);

  return (
    <button
      type="button"
      disabled={disabled}
      className={armed ? armedClassName : className}
      aria-label={armed ? undefined : ariaLabel}
      title={armed ? undefined : ariaLabel}
      onClick={() => {
        if (!armed) return setArmed(true);
        setArmed(false);
        onConfirm();
      }}
    >
      {armed ? confirmLabel : label}
    </button>
  );
}
