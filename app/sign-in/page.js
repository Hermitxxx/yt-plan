import { Suspense } from "react";
import { redirect } from "next/navigation";
import SignIn from "@/components/workspace/SignIn";
import { getSession } from "@/lib/session";

export const metadata = { title: "Sign in | YT Plan" };

export default async function SignInPage() {
  if (await getSession()) redirect("/");
  return (
    <Suspense>
      <SignIn />
    </Suspense>
  );
}
