export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen -mt-20 flex-col justify-center py-12 sm:px-6 lg:px-8 max-w-2xl mx-auto">
      {children}
    </div>
  );
}
