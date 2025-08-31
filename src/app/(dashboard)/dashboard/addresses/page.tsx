import { api } from "~/api";
import { SubmitAddressForm } from "./form";
import { prisma } from "~/db/prisma";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";

export default async function Page() {
  const session = await api.user.getSession();
  const addresses = await prisma.address.findMany({
    where: { userId: session?.user?.id },
  });
  return (
    <div>
      <div className="my-10">
        <h1 className="text-xl font-semibold underline underline-thickness-[0.5px]">
          Add a new address for your account
        </h1>
        <SubmitAddressForm />
      </div>
      <div className="h-10 border-b border-gray-200"></div>
      <div className="my-10">
        <h1 className="text-3xl font-bold">Addresses</h1>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 my-5">
          {addresses.length > 0 ? (
            addresses.map((address) => (
              <Card key={address.id}>
                <CardHeader>
                  <CardTitle>{address.street}</CardTitle>
                  <CardDescription>{address.city}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>{address.zipCode}</p>
                  <p>{address.state}</p>
                </CardContent>
              </Card>
            ))
          ) : (
            <p>No addresses found</p>
          )}
        </div>
      </div>
    </div>
  );
}
