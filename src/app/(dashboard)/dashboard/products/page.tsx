import { prisma } from "~/db/prisma";
import { api } from "~/api";
import ProductCard from "~/components/product-card";

export default async function Home() {
  const session = await api.user.getSession();
  const products = await prisma.product.findMany({
    where: { ownerId: session?.user.id },
    orderBy: { createdAt: "desc" },
    include: { owner: { include: { addresses: true } }, address: true },
  });
  return (
    <div>
      <div className="mb-5">
        <h1 className="scroll-m-20 text-xl font-semibold tracking-tight">
          Your Products
        </h1>
        <p className="leading-7">
          View and manage your products in the marketplace.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-2 grid-cols-1 gap-4 max-w-4xl mx-auto">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
}
