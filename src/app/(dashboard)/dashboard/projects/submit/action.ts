"use server";

import { auth } from "~/lib/auth";
import { SubmitPostValidation } from "./validation";
import { headers } from "next/headers";
import { prisma } from "~/db/prisma";
import { randomUUID } from "crypto";

export const createPostAction = async (data: SubmitPostValidation) => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    throw new Error("Session expired");
  }
  return prisma.posts.create({
    data: {
      id: randomUUID(),
      title: data.title,
      content: data.content,
      position: data.position,
      author: {
        connect: { id: session?.user?.id },
      },
    },
  });
};
