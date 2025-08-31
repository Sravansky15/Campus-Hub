import { headers } from "next/headers";
import Link from "next/link";
import { Button } from "~/components/ui/button";
import { dancingScript } from "~/fonts";
import { auth } from "~/lib/auth";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return (
    <div>
      <header className="border-b border-gray-200 p-5 border-b-indigo-200 bg-indigo-100">
        <div className="max-w-4xl mx-auto flex flex-row justify-between items-center">
          <Link href={"/"}>
            <h1
              className={`text-3xl font-bold ${dancingScript.className} bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-600 inline-block text-transparent bg-clip-text`}
            >
              Campus Hub
            </h1>
          </Link>
          {session?.user ? (
            <div>
              <Button asChild variant={"outline"}>
                <Link href={"/dashboard"}>Dashboard</Link>
              </Button>
            </div>
          ) : (
            <div className="flex flex-row gap-2">
              <Button asChild>
                <Link href={"/auth/login"}>Login</Link>
              </Button>
              <Button asChild variant={"outline"}>
                <Link href={"/auth/signup"}>SignUp</Link>
              </Button>
            </div>
          )}
        </div>
      </header>
      <main className="max-w-4xl mx-auto p-5">{children}</main>
      <footer className="border-t border-gray-200 p-5">
        <div className="max-w-4xl mx-auto flex flex-row items-center justify-between">
          <p>© 2025 Campus Hub</p>
          <div className="flex flex-row gap-2">
            <p>Terms of Service</p>
            <p>Privacy Policy</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
