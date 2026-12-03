"use client";
import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/(site)/contact/actions";
import { Button, Arrow } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, null);
  const v = state && !state.ok ? state.values : undefined;
  const err = (field: string) => (state && !state.ok && state.field === field ? state.message : null);
  // The form remounts on every result, so a failed send keeps what was typed and a sent one clears.
  const formKey = state ? `${state.ok}-${state.message}-${v?.message.length ?? 0}` : "initial";

  return (
    <form action={action} key={formKey} className="grid gap-6" noValidate={false}>
      <div className="grid gap-2">
        <Label htmlFor="cf-name">Name</Label>
        <Input id="cf-name" type="text" name="fullname" autoComplete="name" autoCapitalize="words" enterKeyHint="next" required maxLength={200} defaultValue={v?.fullname} aria-invalid={Boolean(err("fullname"))} aria-describedby={err("fullname") ? "cf-name-err" : undefined} />
        {err("fullname") && <p id="cf-name-err" className="t-small text-destructive">{err("fullname")}</p>}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cf-email">Email</Label>
        <Input id="cf-email" type="email" name="email" autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" required maxLength={320} defaultValue={v?.email} aria-invalid={Boolean(err("email"))} aria-describedby={err("email") ? "cf-email-err" : undefined} />
        {err("email") && <p id="cf-email-err" className="t-small text-destructive">{err("email")}</p>}
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      <div className="grid gap-2">
        <Label htmlFor="cf-message">Message</Label>
        <Textarea id="cf-message" name="message" required maxLength={5000} defaultValue={v?.message} aria-invalid={Boolean(err("message"))} aria-describedby={err("message") ? "cf-message-err" : undefined} />
        {err("message") && <p id="cf-message-err" className="t-small text-destructive">{err("message")}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending} className="max-sm:w-full">{pending ? "Sending…" : "Send the message"} {!pending && <Arrow />}</Button>
        <p role={state && !state.ok ? "alert" : "status"} className={`text-[length:var(--t-desc)] ${state && !state.ok ? "text-destructive" : ""}`}>
          {state?.ok ? state.message : state && !state.field ? state.message : ""}
        </p>
      </div>
    </form>
  );
}
