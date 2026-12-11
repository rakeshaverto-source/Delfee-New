import { ArrowRight, UserRound } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

const SignInPrompt = () => {
  return (
    <div className="flex flex-col xsmall:flex-row items-start xsmall:items-center justify-between gap-4 rounded-[1.5rem] border border-dashed border-[var(--color-border)] bg-white/60 p-4 small:px-6">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-[var(--color-lavender)] flex items-center justify-center shrink-0">
          <UserRound size={18} strokeWidth={1.6} className="text-[var(--color-plum)]" />
        </div>
        <div>
          <p className="font-display text-[1.25rem] font-semibold text-[var(--color-plum-deep)] leading-tight">
            Already have an account?
          </p>
          <p className="text-[0.78125rem] text-[var(--color-text-secondary)] mt-0.5">
            Sign in to use your saved addresses and reorder faster.
          </p>
        </div>
      </div>
      <LocalizedClientLink
        href="/account"
        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[0.71875rem] font-bold uppercase tracking-wider text-[var(--color-plum)] border-2 border-[var(--color-plum)] hover:bg-[var(--color-plum)] hover:text-white transition-all shrink-0"
        data-testid="sign-in-button"
      >
        Sign in
        <ArrowRight size={13} />
      </LocalizedClientLink>
    </div>
  )
}

export default SignInPrompt
