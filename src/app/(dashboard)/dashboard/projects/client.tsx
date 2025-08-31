"use client";

import * as React from "react";
import { toast } from "sonner";
import { markAsCompleteAction } from "./action";
import { revalidate } from "~/app/actions";
import { Button } from "~/components/ui/button";
import { CheckCheckIcon } from "lucide-react";

export const MarkAsCompleteButton: React.FC<{
  postId: string;
}> = ({ postId }) => {
  const [loading, setloading] = React.useState<boolean>(false);
  const handleMarkAsComplete = async () => {
    if (loading) return;
    setloading(true);
    markAsCompleteAction(postId)
      .then(() => {
        toast.success("Post marked as complete");
        revalidate("/dashboard/projects", "page");
      })
      .catch((error) => {
        toast.error(error.message);
      })
      .finally(() => {
        setloading(false);
      });
  };
  return (
    <Button
      size={"icon"}
      className="rounded-full p-0"
      onClick={handleMarkAsComplete}
      disabled={loading}
    >
      <CheckCheckIcon size={4} />
    </Button>
  );
};
