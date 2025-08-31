import Link from "next/link";
import { IProduct } from "~/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { LocateIcon } from "lucide-react";
import { DeleteButton } from "./client";

export default function ProductCard(product: IProduct) {
  return (
    <Card>
      <Link href={`/product/${product.id}`}>
        <CardHeader>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-[200px] object-cover bg-indigo-400"
          />
          <div className="flex flex-row justify-between gap-2 py-2">
            <div>
              <CardTitle>{product.name}</CardTitle>
              <CardDescription>
                {product.summary || "No summary"}
              </CardDescription>
            </div>
            <div className="flex flex-row gap-2 items-center">
              <DeleteButton product={product} />
              <Badge
                className="h-[35px]"
                variant={product.available ? "default" : "outline"}
              >
                {!product.available ? "ON RENTAL" : "AVAILABLE"}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Link>
      <CardContent>
        <div className="flex flex-row items-center gap-2 mb-2 -mt-2">
          <LocateIcon size={12} />
          <p className="text-xs">
            {product.address.street} {product.address.city}
          </p>
        </div>
        {product.description ? (
          product.description.length > 100 ? (
            <p>{product.description.slice(0, 100)}...</p>
          ) : (
            <p>{product.description}</p>
          )
        ) : (
          <p>No description</p>
        )}
      </CardContent>
    </Card>
  );
}
