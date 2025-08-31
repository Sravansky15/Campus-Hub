"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "~/lib/auth.client";

export const LogOut = () => {
  const router = useRouter();
  return (
    <div
      onClick={async () => {
        await authClient.signOut({
          fetchOptions: {
            onSuccess() {
              router.push("/");
            },
            onError() {
              toast.error("Failed to log out");
            },
          },
        });
      }}
      className="text-xs -mt-2 underline font-muted-foreground cusror-pointer"
    >
      <p>LogOut</p>
    </div>
  );
};
