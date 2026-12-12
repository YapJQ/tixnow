"use client";

import { useActionState } from "react";
import { login } from "@/app/actions/auth";
import { Field, FormError, PasswordField, SubmitButton } from "@/components/ui";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} noValidate className="space-y-5">
      <FormError state={state} />
      <Field
        label="Email"
        name="email"
        defaultValue={state?.values?.email}
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="you@example.com"
      />
      <PasswordField label="Password" name="password" autoComplete="current-password" minLength={1} />
      <SubmitButton pending={pending} pendingLabel="Logging in…">
        Log in
      </SubmitButton>
    </form>
  );
}
