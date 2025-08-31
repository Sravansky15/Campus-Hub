/* eslint-disable @next/next/no-img-element */
"use client";

import { IProduct } from "~/types";
import { Card, CardContent } from "~/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "~/components/ui/carousel";
import { User } from "better-auth";
import { Button } from "~/components/ui/button";
import { useRouter } from "next/navigation";
import { startChatAction } from "./actions";

export const DisplayProducts = ({ products }: { products: IProduct[] }) => {
  return (
    <Carousel className="w-full h-[300px] my-5">
      <CarouselContent>
        {products.map((product, index) => (
          <CarouselItem key={index}>
            <div className="p-1">
              <Card className="h-full">
                <CardContent className="flex h-[300px] items-center justify-center p-6">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
};

export const StartChat = ({ user }: { user: User }) => {
  const router = useRouter();
  return (
    <Button
      onClick={async () => {
        const chatId = await startChatAction(user);
        router.push(`/chat/${chatId}`);
      }}
    >
      Chat
    </Button>
  );
};
