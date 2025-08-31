import { db } from "~/firebase";
import { doc, getDoc } from "firebase/firestore";
import { notFound } from "next/navigation";
import ChatForm from "./form";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const chatRef = doc(db, "chats", id);
  const chatSnap = await getDoc(chatRef);

  if (!chatSnap.exists()) {
    return notFound();
  }

  return <ChatForm chatId={id} />;
}
