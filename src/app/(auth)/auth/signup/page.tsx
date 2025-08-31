import Link from "next/link";

import { SignUpForm } from "./form";

export default function Page() {
  return (
    <div>
      <div className="my-4">
        <h1 className="text-2xl font-semibold tracking-tight">
          Create your account
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your email below to create to your account
        </p>
      </div>
      <SignUpForm />
      <p className="text-center text-sm text-muted-foreground my-2">
        Aleady have an account?{" "}
        <Link
          href="/auth/login"
          className="underline underline-offset-4 hover:text-primary"
        >
          Login instead
        </Link>
      </p>
    </div>
  );
}
