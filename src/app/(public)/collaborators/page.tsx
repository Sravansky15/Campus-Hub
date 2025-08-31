import { headers } from "next/headers";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import { prisma } from "~/db/prisma";
import { auth } from "~/lib/auth";
import { StartChat } from "../page.client";

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });
  const users = await prisma.user.findMany({
    where: { id: { not: session?.user?.id } },
    include: { addresses: true },
  });
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-800 underline">
        Find Collaborators
      </h1>
      <div className="flex flex-col gap-4 my-5">
        {users.map((user) => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold text-gray-800">{user.name}</h2>
                <p className="text-gray-600 text-xs">{user.email}</p>
              </div>
            </div>
            <div>{session?.user && <StartChat user={user} />}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
