import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Badge } from "~/components/ui/badge";
import { prisma } from "~/db/prisma";
import { auth } from "~/lib/auth";
import { RequestButton } from "./page.client";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { owner: { include: { addresses: true } }, address: true },
  });
  if (!product) {
    return notFound();
  }
  const session = await auth.api.getSession({ headers: await headers() });
  return (
    <div className="flex md:flex-row flex-col gap-5">
      <div className="flex flex-1">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-[650px] object-cover border border-gray-200"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex flex-row justify-between border-b pb-2">
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <Badge variant={product.available ? "default" : "outline"}>
              {!product.available ? "ON RENTAL" : "AVAILABLE"}
            </Badge>
          </div>
          <p>summary: {product.summary || "no summary"}</p>
          <p>description: {product.description || "no description"}</p>
        </div>
        {session?.user &&
          product.ownerId !== session.user.id &&
          product.available && <RequestButton {...product} />}
      </div>
    </div>
  );
}
