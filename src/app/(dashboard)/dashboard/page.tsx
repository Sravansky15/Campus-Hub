import {
  HammerIcon,
  HandshakeIcon,
  HomeIcon,
  MessageCircleIcon,
  PlusIcon,
  ShoppingCartIcon,
} from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";

export default function Page() {
  const actions = [
    {
      name: "Create Product",
      href: "/dashboard/submit",
      desc: "Create a new product to rent",
      icon: PlusIcon,
    },
    {
      name: "Projects",
      href: "/dashboard/projects",
      desc: "Reach out help for your projects",
      icon: HammerIcon,
    },
    {
      name: "My Products",
      href: "/dashboard/products",
      desc: "View and manage your products",
      icon: ShoppingCartIcon,
    },
    {
      name: "Add Address",
      href: "/dashboard/addresses",
      desc: "Add a new address to your account",
      icon: HomeIcon,
    },
    {
      name: "Rentals",
      href: "/dashboard/rentals",
      desc: "View and manage your rentals",
      icon: HandshakeIcon,
    },
    {
      name: "Chats",
      href: "/chat",
      desc: "View and manage your chats",
      icon: MessageCircleIcon,
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
      {actions.map((action) => (
        <Card key={action.name}>
          <CardHeader>
            <div className="flex space-x-4">
              <div>{action.icon && <action.icon size={24} />}</div>
              <div>
                <Link href={action.href}>
                  <CardTitle>{action.name}</CardTitle>
                </Link>
                <CardDescription>{action.desc}</CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
