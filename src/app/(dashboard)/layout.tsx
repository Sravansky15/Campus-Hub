import { headers } from "next/headers";
import Link from "next/link";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import { dancingScript } from "~/fonts";
import { auth } from "~/lib/auth";
import { LogOut } from "./page.client";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return (
    <div>
      <div className="border-b mb-5 p-5 border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto flex flex-row items-center justify-between">
          <Link href={"/"}>
            <h1
              className={`text-3xl font-bold ${dancingScript.className} bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-400 inline-block text-transparent bg-clip-text`}
            >
              Campus Hub
            </h1>
          </Link>
          <div className="flex flex-row items-center gap-2">
            <Avatar>
              <AvatarFallback>{session?.user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <div className="flex flex-row gap-1">
                <p>Hi!!</p>
                <p>{session?.user.name}</p>
              </div>
              <LogOut />
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-5">{children}</div>
    </div>
  );
}
