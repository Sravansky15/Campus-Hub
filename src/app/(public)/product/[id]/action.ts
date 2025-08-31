"use server";

import { prisma } from "~/db/prisma";
import { api } from "~/api";
import { randomUUID } from "crypto";
import { db } from "~/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
} from "firebase/firestore";

export const requestRental = async (id: string) => {
  const session = await api.user.getSession();
  if (!session?.user?.id) {
    throw new Error("Not logged in");
  }
  const product = await prisma.product.findUnique({
    where: { id },
    include: { owner: { include: { addresses: true } }, address: true },
  });
  if (!product) {
    throw new Error("Product not found");
  }

  // check if already requested
  const existingRequest = await prisma.rental.findFirst({
    where: { product: { id: product.id }, user: { id: session.user.id } },
  });

  if (existingRequest) {
    throw new Error("Already requested");
  }

  const rental = await prisma.rental.create({
    data: {
      id: randomUUID(),
      product: { connect: { id: product.id } },
      user: { connect: { id: session.user.id } },
    },
  });

  const q = query(
    collection(db, "chats"),
    where("users", "array-contains", session.user.id)
  );

  const snapshot = await getDocs(q);

  const exists = snapshot.docs.find((doc) =>
    doc.data().users.includes(product.ownerId)
  );

  if (!exists) {
    await addDoc(collection(db, "chats"), {
      title: `${session.user.name} & ${product.owner.name}`,
      users: [session.user.id, product.ownerId],
      timestamp: new Date(),
      messages: [
        {
          user: { id: session.user.id, name: session.user.name },
          text: `${session.user.name} requested ${product.name}`,
          timestamp: new Date(),
        },
      ],
    });
  } else {
    await updateDoc(exists.ref, {
      timestamp: new Date(),
      messages: [
        ...exists.data().messages,
        {
          user: { id: session.user.id, name: session.user.name },
          text: `${session.user.name} requested ${product.name}`,
          timestamp: new Date(),
        },
      ],
    });
  }

  return rental;
};
