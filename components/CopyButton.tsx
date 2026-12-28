"use client";
import { useState } from "react";
import { notify } from "@/lib/notify";

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      notify("Email address copied.");
    } catch {
      notify(`Copying is blocked here. The address is ${value}`);
    }
  }
  return <button type="button" className="button navy" onClick={copy}>{copied ? "Copied" : "Copy email address"}</button>;
}
