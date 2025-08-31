import { redirect } from "next/navigation";
import { api } from "~/api";

export default async function ChatLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await api.user.getSession();
  if (!session) {
    return redirect("/auth/login");
  }
  return <main>{children}</main>;
}
