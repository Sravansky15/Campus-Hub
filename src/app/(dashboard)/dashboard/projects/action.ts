"use server";

import { api } from "~/api";
import { prisma } from "~/db/prisma";

export const markAsCompleteAction = async (postId: string) => {
  const session = await api.user.getSession();
  if (!session?.user?.id) {
    throw new Error("User not authenticated");
  }
  const post = await prisma.posts.findUnique({
    where: { id: postId },
    include: { author: true },
  });
  if (!post) {
    throw new Error("Post not found");
  }
  if (post.authorId !== session.user.id) {
    throw new Error("You are not the author of this post");
  }
  return prisma.posts.update({
    where: { id: postId },
    data: { completed: true },
  });
};
