import { prisma } from "~/db/prisma";
import { auth } from "~/lib/auth";
import { headers } from "next/headers";
import ProductCard from "~/components/product-card";
import { DisplayProducts, StartChat } from "./page.client";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import Link from "next/link";
import PostCard from "~/components/post-card";

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });
  const displayProducts = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    where: { owner: { id: { not: session?.user?.id } } },
    include: { owner: { include: { addresses: true } }, address: true },
    take: 3,
  });
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    where: { owner: { id: { not: session?.user?.id } } },
    include: { owner: { include: { addresses: true } }, address: true },
  });
  const users = await prisma.user.findMany({
    where: { id: { not: session?.user?.id } },
    include: { addresses: true },
    take: 3,
  });
  const posts = await prisma.posts.findMany({
    orderBy: { createdAt: "desc" },
    where: { author: { id: { not: session?.user?.id } } },
    include: { author: true },
  });
  return (
    <div>
      <div className="flex flex-col items-center justify-center my-10 border py-10">
        <h1 className="text-2xl font-semibold bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-400 inline-block text-transparent bg-clip-text">
          Welcome to
        </h1>
        <h1 className="text-7xl font-semibold bg-gradient-to-r from-blue-600 via-blue-400 to-indigo-400 inline-block text-transparent bg-clip-text">
          Campus Hub
        </h1>
        <h1 className="my-5">
          find easy to rent products and find collaborators
        </h1>
      </div>
      <div className="hidden md:block">
        <h1 className="text-2xl font-semibold text-gray-800 underline">
          Products you might like
        </h1>
        <DisplayProducts products={displayProducts} />
        <div className="h-10 border-b border-gray-200 mb-5"></div>
      </div>
      <Link
        href="/collaborators"
        className="text-2xl font-semibold text-gray-800 underline"
      >
        Find Collaborators
      </Link>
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
      <div className="h-10 border-b border-gray-200 mb-5"></div>
      <h1 className="text-2xl font-semibold text-gray-800 underline">
        All available products
      </h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 my-5">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
      <div className="h-10 border-b border-gray-200 mb-5"></div>
      <h1 className="text-2xl font-semibold text-gray-800 underline">
        Projects you might help with
      </h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 my-5">
        {posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>
    </div>
  );
}
