"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { CopyEmailButton } from "@/components/copy-email-button"

const INTENTS = [
  "Acquire for a new venture",
  "Acquire to hold or resell",
  "Request a price or terms",
  "Ask a due-diligence question",
]

const TIMELINES = ["As soon as possible", "Within 3 months", "3–6 months", "Still exploring"]

function buildBody(input: { name: string; intent: string; useCase: string; budget: string; timeline: string }) {
  const details = [
    input.name.trim() && `Name / Company: ${input.name.trim()}`,
    `Intent: ${input.intent}`,
    input.useCase.trim() && `Intended use: ${input.useCase.trim()}`,
    input.budget.trim() && `Budget / offer (USD): ${input.budget.trim()}`,
    input.timeline && `Timeline: ${input.timeline}`,
  ].filter(Boolean)

  return ["Hello,", "", "I am interested in Talknowzone.com.", "", ...details, "", "Thanks,"].join("\n")
}

export function InquiryComposer({ email, subject }: { email: string; subject: string }) {
  const [name, setName] = useState("")
  const [intent, setIntent] = useState(INTENTS[0])
  const [useCase, setUseCase] = useState("")
  const [budget, setBudget] = useState("")
  const [timeline, setTimeline] = useState(TIMELINES[0])
  const [draftUri, setDraftUri] = useState("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const uri = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      buildBody({ name, intent, useCase, budget, timeline }),
    )}`
    setDraftUri(uri)
    window.location.href = uri
  }

  function holdImplicitSubmitWhileComposing(event: React.KeyboardEvent<HTMLFormElement>) {
    const target = event.target as HTMLElement
    if (event.key !== "Enter" || target.tagName === "TEXTAREA" || target.tagName === "BUTTON") return
    const native = event.nativeEvent
    if (native.isComposing || native.keyCode === 229) event.preventDefault()
  }

  return (
    <form
      className="inquiry-composer"
      onSubmit={handleSubmit}
      onKeyDown={holdImplicitSubmitWhileComposing}
      aria-label="Prepare an acquisition inquiry email"
    >
      <div className="composer-grid">
        <div className="composer-field">
          <label className="composer-label" htmlFor="inquiry-name">
            Name or company
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="organization"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Optional"
          />
        </div>

        <div className="composer-field">
          <label className="composer-label" htmlFor="inquiry-intent">
            What brings you here?
          </label>
          <select id="inquiry-intent" name="intent" value={intent} onChange={(event) => setIntent(event.target.value)}>
            {INTENTS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="composer-field composer-field-wide">
          <label className="composer-label" htmlFor="inquiry-use">
            What would you build with the name?
          </label>
          <textarea
            id="inquiry-use"
            name="use"
            rows={3}
            value={useCase}
            onChange={(event) => setUseCase(event.target.value)}
            placeholder="Optional — a sentence is plenty"
            aria-describedby="inquiry-use-hint"
          />
          <span className="composer-hint" id="inquiry-use-hint">
            A short description helps the owner reply with relevant terms.
          </span>
        </div>

        <div className="composer-field">
          <label className="composer-label" htmlFor="inquiry-budget">
            Budget or offer (USD)
          </label>
          <input
            id="inquiry-budget"
            name="budget"
            type="text"
            inputMode="numeric"
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            placeholder="Optional — a range is fine"
          />
        </div>

        <div className="composer-field">
          <label className="composer-label" htmlFor="inquiry-timeline">
            Timeline
          </label>
          <select
            id="inquiry-timeline"
            name="timeline"
            value={timeline}
            onChange={(event) => setTimeline(event.target.value)}
          >
            {TIMELINES.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="composer-actions">
        <button type="submit" className="cta cta-primary">
          Open email draft <ArrowUpRight size={17} aria-hidden="true" />
        </button>
        <CopyEmailButton email={email} />
      </div>

      <p className="composer-note">
        This form does not send anything. It opens your own email app with a pre-filled draft to{" "}
        {email}, so you can review and edit it before sending.
      </p>
      <p className="composer-status" role="status">
        {draftUri
          ? "Your email app should open with the draft. If nothing happened, use “Copy email” above and write to us from your usual mail client."
          : ""}
      </p>
    </form>
  )
}
