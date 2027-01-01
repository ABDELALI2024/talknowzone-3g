"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => window.setTimeout(() => reject(new Error("clipboard timeout")), 800)),
      ])
      return
    } catch {
      // Permission prompts and embedded frames can stall the async clipboard API; fall through to the legacy path.
    }
  }

  const field = document.createElement("textarea")
  field.value = text
  field.setAttribute("readonly", "")
  field.style.position = "fixed"
  field.style.opacity = "0"
  document.body.appendChild(field)
  field.select()
  document.execCommand("copy")
  field.remove()
}

export function CopyEmailButton({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current)
    },
    [],
  )

  function handleCopy() {
    setCopied(true)
    if (resetTimer.current) window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setCopied(false), 2000)
    void copyText(email)
  }

  return (
    <button
      type="button"
      className={`copy-email ${className}`.trim()}
      onClick={handleCopy}
      aria-label={copied ? "Email address copied" : `Copy email address ${email}`}
    >
      {copied ? (
        <Check size={15} strokeWidth={2.4} aria-hidden="true" />
      ) : (
        <Copy size={15} strokeWidth={2} aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
    </button>
  )
}
