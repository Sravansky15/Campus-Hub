"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import * as React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { submitPostSchema, SubmitPostValidation } from "./validation";
import { Button } from "~/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { createPostAction } from "./action";
import { revalidate } from "~/app/actions";

export const SubmitPostForm = () => {
  const router = useRouter();
  const [loading, setloading] = React.useState<boolean>(false);
  const form = useForm<SubmitPostValidation>({
    resolver: zodResolver(submitPostSchema),
  });

  const onSubmit = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    const values = form.getValues();
    setloading(true);

    // const analyzedTitle = await fetch(
    //   "/api/classify?text=" + encodeURIComponent(values.name)
    // ).then((res) => res.json());

    // console.log(JSON.stringify(analyzedTitle, null, 2));

    await createPostAction(values)
      .then(() => {
        router.push("/dashboard/projects");
        revalidate("/dashboard/projects", "page");
      })
      .catch((err) => {
        toast.error(err.message);
      })
      .finally(() => {
        setloading(false);
      });
  };

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="max-w-xl">
        <div className="grid gap-2">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="please enter project title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="position"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Position{" "}
                  <span className="text-muted-foreground">
                    (help you seeking)
                  </span>
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="please enter the position for help seek"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content</FormLabel>
                <FormControl>
                  <Input placeholder="please enter your content" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Submit"}
          </Button>
        </div>
      </form>
    </Form>
  );
};
