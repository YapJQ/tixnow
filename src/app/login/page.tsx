import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { getCurrentUser } from "@/lib/session";
import { LoginForm } from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ verify?: string }>;
}) {
  if (await getCurrentUser()) redirect("/");
  const { verify } = await searchParams;
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to see your tickets and events."
      footer={
        <>
          New here?{" "}
          <Link href="/signup" className="font-semibold text-brand hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      {verify && (
        <p className="mb-5 rounded-2xl bg-brand-soft px-4 py-3 text-sm font-medium text-brand">
          Account created. Check your email to verify it before logging in.
        </p>
      )}
      <LoginForm />
    </AuthShell>
  );
}
