"use server";

import { prisma } from "~/db/prisma";
import { SubmitProductValidation } from "./validation";
import { auth } from "~/lib/auth";
import { headers } from "next/headers";
import { randomUUID } from "crypto";
import { analyze } from "~/lib/analyze";

export const createProductAction = async (data: SubmitProductValidation) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    throw new Error("Not authenticated");
  }
  const analyzedTitle = await analyze(data.name);
  const analyzedSummary = await analyze(data.summary);
  const analyzedDescription = await analyze(data.description);

  console.log({
    analyzedTitle,
    analyzedSummary,
    analyzedDescription,
  });

  if (analyzedTitle.label !== "POSITIVE") {
    // throw new Error("Title is not positive");
    return {
      sucess: false,
      message: "Title is not positive",
    };
  }
  if (analyzedSummary.label !== "POSITIVE") {
    // throw new Error("Summary is not positive");
    return {
      sucess: false,
      message: "Summary is not positive",
    };
  }
  if (analyzedDescription.label !== "POSITIVE") {
    // throw new Error("Description is not positive");
    return {
      sucess: false,
      message: "Description is not positive",
    };
  }
  const product = await prisma.product.create({
    data: {
      id: randomUUID(),
      available: true,
      owner: { connect: { id: session.user.id } },
      address: { connect: { id: data.addressId } },
      image: data.image,
      name: data.name,
      summary: data.summary,
      category: data.category,
      description: data.description,
    },
  });
  return {
    sucess: true,
    message: "Product created successfully",
    product,
  };
};
