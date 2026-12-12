"use client";

import { useActionState } from "react";
import { signup } from "@/app/actions/auth";
import { Field, FormError, PasswordField, SubmitButton } from "@/components/ui";

export function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined);
  return (
    <form action={action} noValidate className="space-y-5">
      <FormError state={state} />
      <Field label="Name" name="name" defaultValue={state?.values?.name} autoComplete="name" placeholder="Alex Tan" />
      <Field
        label="Email"
        name="email"
        defaultValue={state?.values?.email}
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="you@example.com"
      />
      <PasswordField label="Password" name="password" autoComplete="new-password" minLength={8} showRequirements />
      <SubmitButton pending={pending} pendingLabel="Creating your account…">
        Create account
      </SubmitButton>
    </form>
  );
}
