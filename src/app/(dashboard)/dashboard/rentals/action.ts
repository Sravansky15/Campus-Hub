"use server";

import { api } from "~/api";
import { prisma } from "~/db/prisma";

export const acceptRental = async (id: string) => {
  const session = await api.user.getSession();
  if (!session?.user?.id) {
    throw new Error("Not logged in");
  }
  const rental = await prisma.rental.findUnique({
    where: { id },
    include: {
      product: {
        include: { owner: { include: { addresses: true } }, address: true },
      },
    },
  });
  if (!rental) {
    throw new Error("Rental not found");
  }
  if (rental.product.owner.id !== session.user.id) {
    throw new Error("Not your rental");
  }
  await prisma.product.update({
    where: { id: rental.product.id },
    data: { available: false },
  });
  return prisma.rental.update({
    where: { id },
    data: { accepted: true },
  });
};

export const declineRental = async (id: string) => {
  const session = await api.user.getSession();
  if (!session?.user?.id) {
    throw new Error("Not logged in");
  }
  const rental = await prisma.rental.findUnique({
    where: { id },
    include: {
      product: {
        include: { owner: { include: { addresses: true } }, address: true },
      },
    },
  });
  if (!rental) {
    throw new Error("Rental not found");
  }
  if (rental.product.owner.id !== session.user.id) {
    throw new Error("Not your rental");
  }
  await prisma.product.update({
    where: { id: rental.product.id },
    data: { available: true },
  });
  return prisma.rental.delete({ where: { id } });
};
