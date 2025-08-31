import Link from "next/link";
import { api } from "~/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { prisma } from "~/db/prisma";
import moment from "moment";
import { CTA } from "./page.client";
import { Button } from "~/components/ui/button";

export default async function Page() {
  const session = await api.user.getSession();
  const borrowed = await prisma.rental.findMany({
    where: { userId: session?.user.id },
    include: {
      product: {
        include: { owner: { include: { addresses: true } }, address: true },
      },
    },
  });
  const lent = await prisma.rental.findMany({
    where: {
      product: { owner: { id: session?.user.id } },
    },
    include: {
      product: {
        include: { owner: { include: { addresses: true } }, address: true },
      },
      user: true,
    },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <Header title="Borrowed" />
      <div className="gap-2 my-5">
        {borrowed.length > 0 ? (
          borrowed.map((rental) => (
            <Card key={rental.id}>
              <CardHeader>
                <Link href={`/product/${rental.product.id}`}>
                  <CardTitle>{rental.product.name}</CardTitle>
                </Link>
                <CardDescription>
                  requested {moment(rental.createdAt).fromNow()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant={rental.accepted ? "outline" : "default"}
                  className="w-full"
                >
                  {rental.accepted ? "Accepted" : "Not Yet Accepted"}
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center my-10">No rentals</div>
        )}
      </div>
      <Header title="Lent" />
      <div className="gap-2 my-5">
        {lent.length > 0 ? (
          lent.map((rental) => (
            <Card key={rental.id}>
              <CardHeader>
                <Link href={`/product/${rental.product.id}`}>
                  <CardTitle>{rental.product.name}</CardTitle>
                </Link>
                <CardDescription>
                  requested {moment(rental.createdAt).fromNow()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CTA rental={rental} />
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center my-10">No lent</div>
        )}
      </div>
    </div>
  );
}

const Header: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex flex-1 w-full border-t" />
      <h1 className="text-xl mx-2">{title}</h1>
      <div className="flex flex-1 w-full border-t" />
    </div>
  );
};
