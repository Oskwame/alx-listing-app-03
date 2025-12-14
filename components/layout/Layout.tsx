import Header from "./Header";
import Footer from "./Footer";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Layout({ children, className }: Props) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className={className ?? "flex-1"}>
        <div className="mx-auto max-w-6xl px-4">{children}</div>
      </main>
      <Footer />
    </div>
  );
}