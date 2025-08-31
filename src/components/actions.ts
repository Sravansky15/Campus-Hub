"use server";

import { prisma } from "~/db/prisma";

export const deleteProductAction = async (productId: string) => {
  const product = await prisma.product.delete({
    where: { id: productId },
  });
  return product;
};
