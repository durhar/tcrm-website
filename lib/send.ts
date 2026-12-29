"use client";
import { type FormEvent, useState } from "react";

export type SendState = "idle" | "sending" | "sent" | "failed";

/**
 * Sends a form through Netlify Forms, which emails it to the church.
 * Each form and its fields must also be listed in public/__forms.html.
 */
export function useSend(formName: string) {
  const [state, setState] = useState<SendState>("idle");
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (state === "sending") return;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, String(value)));
    body.set("form-name", formName);
    setState("sending");
    try {
      if (process.env.NEXT_PUBLIC_PREVIEW === "1") throw new Error("The preview cannot send forms.");
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(`Form was refused: ${response.status}`);
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }
  return { state, onSubmit };
}
