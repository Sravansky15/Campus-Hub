"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { Button } from "~/components/ui/button";
import { Form, FormField, FormControl, FormItem } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { db } from "~/firebase";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { authClient } from "~/lib/auth.client";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";

export default function ChatForm({ chatId }: { chatId: string }) {
  const { data: session } = authClient.useSession();
  const [messages, setMessages] = React.useState<
    { id: string; text: string; user: { name: string; id: string } }[]
  >([]);
  const form = useForm<{ message: string }>({ defaultValues: { message: "" } });

  React.useEffect(() => {
    const messagesRef = collection(db, "chats", chatId, "messages");
    const q = query(messagesRef, orderBy("timestamp", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(
        snapshot.docs.map((doc) => {
          const data = doc.data() as {
            text: string;
            user: { name: string; id: string };
          };
          return { id: doc.id, ...data };
        })
      );
    });

    return () => unsubscribe(); // Cleanup on unmount
  }, [chatId]);

  const onSubmit = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    const values = form.getValues();

    if (!values.message.trim()) return;

    await addDoc(collection(db, "chats", chatId, "messages"), {
      text: values.message,
      user: { name: session?.user.name || "User", id: session?.user.id },
      timestamp: Date.now(),
    });

    form.setValue("message", "");
  };

  return (
    <div>
      <ul className="overflow-y-auto flex flex-col h-[70vh] flex-1 border mb-5 p-5 space-y-2">
        {messages.map((m) => {
          const isMe = m.user.id === session?.user.id;

          return (
            <li
              key={m.id}
              className={`flex items-center gap-2 ${
                isMe ? "justify-end" : "justify-start"
              }`}
            >
              {!isMe && (
                <Avatar>
                  <AvatarFallback>{m.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}

              <div className={`px-3 py-1 border rounded-xl max-w-xs`}>
                {m.text}
              </div>

              {isMe && (
                <Avatar>
                  <AvatarFallback>{m.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
            </li>
          );
        })}
      </ul>

      <Form {...form}>
        <form onSubmit={onSubmit}>
          <div className="flex gap-2">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormControl>
                    <Input
                      className="w-full"
                      placeholder="Type a message..."
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit">Send</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
