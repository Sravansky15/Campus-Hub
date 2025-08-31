"use client";

import * as React from "react";
import { Rental } from "@prisma/client";
import { Button } from "~/components/ui/button";
import { acceptRental, declineRental } from "./action";
import { toast } from "sonner";
import { revalidate } from "~/app/actions";

export const CTA: React.FC<{ rental: Rental }> = ({ rental }) => {
  const [loading, setLoading] = React.useState<boolean>(false);
  if (rental.accepted)
    return (
      <Button
        onClick={() => {
          if (loading) return;
          setLoading(true);
          declineRental(rental.id)
            .then(() => {
              revalidate("/dashboard/rentals", "page");
              toast.success("Rental returned");
            })
            .catch((err) => {
              toast.error(err.message);
            })
            .finally(() => setLoading(false));
        }}
        className="w-full"
        disabled={loading}
        variant="outline"
      >
        Mark as returned
      </Button>
    );
  return (
    <div className="flex gap-2">
      <Button
        onClick={() => {
          if (loading) return;
          setLoading(true);
          acceptRental(rental.id)
            .then(async () => {
              await revalidate("/dashboard/rentals", "page");
              toast.success("Rental accepted");
            })
            .catch((err) => {
              toast.error(err.message);
            })
            .finally(() => setLoading(false));
        }}
        disabled={loading}
        className="w-full"
        variant={"outline"}
      >
        Accept
      </Button>
      <Button
        onClick={() => {
          if (loading) return;
          setLoading(true);
          declineRental(rental.id)
            .then(async () => {
              await revalidate("/dashboard/rentals", "page");
              toast.success("Rental declined");
            })
            .catch((err) => {
              toast.error(err.message);
            })
            .finally(() => setLoading(false));
        }}
        disabled={loading}
        className="w-full"
      >
        Decline
      </Button>
    </div>
  );
};
