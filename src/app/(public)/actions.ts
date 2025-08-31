"use server";

import { User } from "better-auth";
import {
  addDoc,
  collection,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { api } from "~/api";
import { db } from "~/firebase";

export const startChatAction = async (user: User) => {
  const session = await api.user.getSession();
  const q = query(
    collection(db, "chats"),
    where("users", "array-contains", session?.user.id)
  );

  const snapshot = await getDocs(q);

  const exists = snapshot.docs.find((doc) =>
    doc.data().users.includes(user.id)
  );

  if (!exists) {
    const doc = await addDoc(collection(db, "chats"), {
      title: `${session?.user.name} & ${user.name}`,
      users: [session?.user.id, user.id],
      timestamp: new Date(),
      messages: [
        {
          user: { id: session?.user.id, name: user.name },
          text: `${session?.user.name} contacted ${user.name}`,
          timestamp: new Date(),
        },
      ],
    });
    return doc.id;
  } else {
    await updateDoc(exists.ref, {
      timestamp: new Date(),
      messages: [
        ...exists.data().messages,
        {
          user: { id: session?.user.id, name: session?.user.name },
          text: `${session?.user.name} contacted ${user.name}`,
          timestamp: new Date(),
        },
      ],
    });
    return exists.id;
  }
};
