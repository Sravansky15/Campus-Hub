import Link from "next/link";
import { api } from "~/api";
import { Button } from "~/components/ui/button";
import { prisma } from "~/db/prisma";
import { MarkAsCompleteButton } from "./client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import moment from "moment";

export default async function Page() {
  const session = await api.user.getSession();
  const posts = await prisma.posts.findMany({
    where: { authorId: session?.user?.id },
  });
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">My Projects</h1>
        <Button asChild>
          <Link href="/dashboard/projects/submit">Create</Link>
        </Button>
      </div>
      {posts.length === 0 && (
        <div className="h-64 flex items-center justify-center">
          <p className="text-gray-500">You have no projects yet.</p>
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{post.title}</CardTitle>
                <CardDescription>
                  {moment(post.createdAt).format("MMMM Do YYYY")} -{" "}
                  {post.completed ? "Completed" : "In Progress"}
                </CardDescription>
              </div>
              <div>
                {!post.completed && <MarkAsCompleteButton postId={post.id} />}
              </div>
            </CardHeader>
            <CardContent>
              <p>{post.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
