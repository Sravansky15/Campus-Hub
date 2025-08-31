import { IPost } from "~/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { UserIcon } from "lucide-react";
import { StartChat } from "~/app/(public)/page.client";

export default function PostCard(post: IPost) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-row justify-between gap-2 py-2">
          <div>
            <CardTitle>{post.title}</CardTitle>
            <CardDescription>postion: {post.position}</CardDescription>
          </div>
          <StartChat user={post.author} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-row items-center gap-2 mb-2 -mt-2">
          <UserIcon size={10} />
          <p className="text-xs">{post.author.name}</p>
        </div>
        {post.content ? (
          post.content.length > 100 ? (
            <p>{post.content.slice(0, 100)}...</p>
          ) : (
            <p>{post.content}</p>
          )
        ) : (
          <p>No description</p>
        )}
      </CardContent>
    </Card>
  );
}
