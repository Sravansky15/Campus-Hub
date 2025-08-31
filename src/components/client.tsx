"use client";

import React from "react";
import { Trash2Icon } from "lucide-react";
import { deleteProductAction } from "./actions";
import { toast } from "sonner";
import { IProduct } from "~/types";
import { authClient } from "~/lib/auth.client";

export const DeleteButton: React.FC<{ product: IProduct }> = ({ product }) => {
  const [loading, setLoading] = React.useState<boolean>(false);
  const { data: session } = authClient.useSession();
  if (!session?.user) return null;
  if (session.user.id !== product.owner.id) return null;
  const handleDelete = async () => {
    if (loading) return;
    setLoading(true);
    await deleteProductAction(product.id)
      .then(() => toast.success("Product deleted"))
      .catch(() => toast.error("Something went wrong"))
      .finally(() => setLoading(false));
  };
  return <Trash2Icon onClick={handleDelete} />;
};
