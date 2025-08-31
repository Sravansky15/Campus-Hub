import { api } from "~/api";
import { db } from "~/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  orderBy,
  limit,
} from "firebase/firestore";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import Link from "next/link";
import moment from "moment";

export default async function Page() {
  const session = await api.user.getSession();
  if (!session?.user) return <p>Please log in</p>;

  const q = query(
    collection(db, "chats"),
    where("users", "array-contains", session.user.id)
  );

  const querySnapshot = await getDocs(q);

  return (
    <div className="space-y-4">
      {querySnapshot.docs.map(async (doc) => {
        const chat = doc.data() as {
          users: string[];
          title: string;
          timestamp: { toDate: () => Date };
        };

        const messagesRef = collection(db, "chats", doc.id, "messages");
        const messagesQuery = query(
          messagesRef,
          orderBy("timestamp", "desc"),
          limit(1)
        );
        const messagesSnap = await getDocs(messagesQuery);

        const lastMessage =
          messagesSnap.docs.length > 0
            ? (messagesSnap.docs[0].data() as {
                text: string;
                user: { name: string; id: string };
              })
            : null;

        return (
          <Link key={doc.id} href={`/chat/${doc.id}`}>
            <Card>
              <CardHeader>
                <CardTitle>{chat.title}</CardTitle>
                <CardDescription>
                  {moment(chat.timestamp.toDate()).fromNow()}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-gray-500">
                {lastMessage
                  ? (lastMessage.user.id === session.user.id
                      ? "You: "
                      : `${lastMessage.user.name}: `) + lastMessage.text
                  : "No messages yet."}
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
