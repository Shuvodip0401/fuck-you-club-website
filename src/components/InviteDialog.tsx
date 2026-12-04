"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Loader2, X } from "lucide-react";

interface InviteDialogProps {
  onClose: () => void;
}

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InviteDialog({ onClose }: InviteDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const errorId = useId();

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };

    dialog.addEventListener("cancel", handleCancel);
    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [onClose]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = email.trim();
    if (!trimmed) {
      setError("Enter your business email.");
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }

    setError(null);
    setStatus("submitting");

    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(
          data.error || "Unable to submit your request. Please try again.",
        );
        setStatus("idle");
        return;
      }

      setStatus("success");
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("idle");
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-4 sm:p-6"
    >
      {/* Subtle dark overlay + blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: EASE_CINEMATIC }}
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-md"
        aria-hidden="true"
      />

      {/* Centered Invite Card */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="relative z-10 flex h-full w-full items-center justify-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 12 }}
          transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
          className="relative w-full max-w-md border border-accent/40 bg-background p-6 sm:p-8 shadow-[0_0_50px_rgba(255,0,60,0.16)]"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close invitation dialog"
            className="absolute top-4 right-4 p-1.5 text-secondary transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <X className="size-4" aria-hidden="true" />
          </button>

          {/* Small red label */}
          <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-accent uppercase">
            INVITATION ONLY
          </p>

          {/* Main heading */}
          <h1
            id={titleId}
            className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-foreground text-balance uppercase"
          >
            NOT FOR EVERYONE.
          </h1>

          {/* Description */}
          <p className="mt-3 text-sm leading-relaxed text-secondary text-pretty">
            Fuck You Club is an invite-only collective of entrepreneurs,
            builders and independent thinkers. Leave your business email to
            request access.
          </p>

          {status === "success" ? (
            <div
              role="status"
              className="mt-6 border border-accent/40 bg-white/[0.03] p-5"
            >
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                YOU&apos;RE ON THE LIST.
              </p>
              <p className="mt-2 text-sm text-foreground">
                We&apos;ll be in touch.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-3">
              <div>
                <label htmlFor="invite-email" className="sr-only">
                  Business email
                </label>
                <input
                  id="invite-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  autoFocus
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="name@company.com"
                  aria-invalid={error ? "true" : "false"}
                  aria-describedby={error ? errorId : undefined}
                  disabled={status === "submitting"}
                  className="w-full border border-white/15 bg-black px-3.5 py-3 font-mono text-xs text-foreground placeholder:text-secondary/60 transition-colors duration-200 focus:border-accent focus:outline-none disabled:opacity-50"
                />
                {error && (
                  <p
                    id={errorId}
                    role="alert"
                    className="mt-2 font-mono text-[11px] tracking-[0.1em] text-accent"
                  >
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="group flex w-full items-center justify-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-semibold tracking-[0.2em] text-foreground uppercase transition-all duration-200 ease-out hover:bg-[#e00035] hover:shadow-[0_0_24px_rgba(255,0,60,0.35)] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>SUBMITTING...</span>
                  </>
                ) : (
                  <>
                    <span>REQUEST AN INVITE</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Small footer text */}
          <p className="mt-5 font-mono text-[10px] tracking-[0.22em] text-secondary/75 uppercase">
            NO SPAM. NO BS. JUST BUILDERS.
          </p>
        </motion.div>
      </div>
    </dialog>
  );
}
