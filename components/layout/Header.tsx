import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="text-xl font-bold">Listing App</Link>
          <div className="flex w-full max-w-xl items-center gap-2 rounded-full border px-4 py-2">
            <input
              type="search"
              placeholder="Search destinations, villas, cities"
              className="w-full bg-transparent outline-none"
            />
            <button className="rounded-full bg-foreground px-4 py-1 text-background">Search</button>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/auth/sign-in" className="hover:underline">Sign in</Link>
            <Link href="/auth/sign-up" className="rounded-full border px-3 py-1 hover:bg-black/5 dark:hover:bg-white/10">Sign up</Link>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-3 py-3 text-sm">
          <Link href="/types/rooms" className="rounded-full border px-3 py-1 hover:bg-black/5 dark:hover:bg-white/10">Rooms</Link>
          <Link href="/types/mansion" className="rounded-full border px-3 py-1 hover:bg-black/5 dark:hover:bg-white/10">Mansion</Link>
          <Link href="/types/countryside" className="rounded-full border px-3 py-1 hover:bg-black/5 dark:hover:bg-white/10">Countryside</Link>
          <Link href="/types/chalet" className="rounded-full border px-3 py-1 hover:bg-black/5 dark:hover:bg-white/10">Chalet</Link>
          <Link href="/types/villa" className="rounded-full border px-3 py-1 hover:bg-black/5 dark:hover:bg-white/10">Villa</Link>
          <Link href="/types/beachfront" className="rounded-full border px-3 py-1 hover:bg-black/5 dark:hover:bg-white/10">Beachfront</Link>
        </nav>
      </div>
    </header>
  );
}
