"use client";

import { Button } from "~/components/ui/button";
import { IProduct } from "~/types";
import { requestRental } from "./action";
import { toast } from "sonner";
import * as React from "react";
import { useRouter } from "next/navigation";
import { authClient } from "~/lib/auth.client";
import { revalidate } from "~/app/actions";

export const RequestButton = (product: IProduct) => {
  const [loading, setLoading] = React.useState<boolean>(false);
  const router = useRouter();
  const { data: session } = authClient.useSession();
  return (
    <Button
      onClick={() => {
        if (!session) {
          router.push("/auth/login");
          return;
        }
        if (loading) return;
        setLoading(true);
        requestRental(product.id)
          .then(() => {
            toast.success("Request sent");
            router.push("/dashboard/rentals");
            revalidate("/dashboard/rentals", "page");
          })
          .catch((err) => {
            toast.error(err.message);
          })
          .finally(() => setLoading(false));
      }}
      disabled={loading}
    >
      {loading ? "Requesting..." : "Request"}
    </Button>
  );
};
