"use server";

import { prisma } from "~/db/prisma";
import { auth } from "~/lib/auth";
import { AddressValidation } from "./validation";
import { headers } from "next/headers";
import { randomUUID } from "crypto";

export const createAddress = async (data: AddressValidation) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    return new Response("Unauthorized", { status: 401 });
  }
  const address = await prisma.address.create({
    data: {
      user: {
        connect: {
          id: session.user.id,
        },
      },
      city: data.city,
      state: data.state,
      street: data.street,
      zipCode: data.zipCode,
      id: randomUUID(),
    },
  });
  return address;
};
