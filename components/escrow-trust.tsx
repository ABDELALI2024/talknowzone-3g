import { ShieldCheck } from "lucide-react"

export function EscrowTrust({ className = "" }: { className?: string }) {
  return (
    <p className={`escrow-trust ${className}`.trim()}>
      <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
      <span>
        Secure domain transfer available via Escrow.com (buyer protection &amp; safe handover).
      </span>
    </p>
  )
}
