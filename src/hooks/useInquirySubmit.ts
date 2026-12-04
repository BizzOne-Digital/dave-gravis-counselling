"use client";
import { useRef, useState } from "react";
import type { FieldValues, UseFormSetError, Path } from "react-hook-form";

type State = "idle" | "submitting" | "success" | "error";

/** Posts an inquiry, maps server field errors and blocks double submissions. */
export function useInquirySubmit<T extends FieldValues>(type: "consultation" | "contact", setError: UseFormSetError<T>) {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef(Date.now());
  const inFlight = useRef(false);

  async function submit(values: T) {
    if (inFlight.current) return;
    inFlight.current = true;
    setState("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, type, startedAt: startedAt.current }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fields) {
          for (const [k, v] of Object.entries(json.fields as Record<string, string[]>)) {
            if (v?.[0]) setError(k as Path<T>, { message: v[0] });
          }
        }
        throw new Error(json.error || "Something went wrong. Please try again.");
      }
      setState("success");
    } catch (e) {
      setState("error");
      setMessage((e as Error).message);
    } finally {
      inFlight.current = false;
    }
  }
  return { state, message, submit };
}
