"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { AddressValidation, addressValidation } from "./validation";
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
import { createAddress } from "./action";
import { revalidate } from "~/app/actions";

export const SubmitAddressForm: React.FC = () => {
  const [loading, setloading] = React.useState<boolean>(false);
  const form = useForm<AddressValidation>({
    resolver: zodResolver(addressValidation),
  });
  const onSubmit = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    const values = form.getValues();
    setloading(true);
    await createAddress(values)
      .then(() => {
        revalidate("/dashboard/addresses", "page");
        toast.success("Address created successfully");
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
            name="street"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Street</FormLabel>
                <FormControl>
                  <Input placeholder="please enter your street" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>
                <FormControl>
                  <Input placeholder="please enter your city" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="zipCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Zip Code</FormLabel>
                <FormControl>
                  <Input placeholder="please enter your zip code" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem>
                <FormLabel>State</FormLabel>
                <FormControl>
                  <Input placeholder="please enter your state" {...field} />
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
