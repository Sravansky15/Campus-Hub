import { api } from "~/api";
import { SubmitProductForm } from "./form";
import { prisma } from "~/db/prisma";

export default async function Page() {
  const session = await api.user.getSession();
  const addresses = await prisma.address.findMany({
    where: { userId: session?.user?.id },
  });
  return (
    <div>
      <div className="border-b mb-5 pb-5 border-gray-200 dark:border-gray-700">
        <h1 className="scroll-m-20 text-2xl font-semibold tracking-tight">
          Create A Listing
        </h1>
        <p className="leading-7">
          Create a listing for your product and add it to the marketplace.
        </p>
      </div>
      <SubmitProductForm addresses={addresses} />
    </div>
  );
}
