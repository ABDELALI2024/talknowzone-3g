import { ShieldCheck } from "lucide-react"

export function EscrowTrust({ className = "" }: { className?: string }) {
  return (
    <p className={`escrow-trust ${className}`.trim()}>
      <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
      <span>Open to serious inquiries. Secure transfer available via Escrow.com.</span>
    </p>
  )
}
