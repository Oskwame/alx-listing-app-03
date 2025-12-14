export default function Footer() {
  return (
    <footer className="w-full border-t bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm">
        <div className="flex flex-wrap justify-between gap-6">
          <div>
            <div className="text-base font-semibold">Listing App</div>
            <div className="mt-2 text-xs text-foreground/70">Find villas, chalets and more</div>
          </div>
          <div className="flex gap-12">
            <div>
              <div className="font-medium">Explore</div>
              <ul className="mt-2 space-y-1">
                <li><a href="/types/villa" className="hover:underline">Villas</a></li>
                <li><a href="/types/chalet" className="hover:underline">Chalets</a></li>
                <li><a href="/types/beachfront" className="hover:underline">Beachfront</a></li>
              </ul>
            </div>
            <div>
              <div className="font-medium">Company</div>
              <ul className="mt-2 space-y-1">
                <li><a href="/about" className="hover:underline">About</a></li>
                <li><a href="/contact" className="hover:underline">Contact</a></li>
                <li><a href="/privacy" className="hover:underline">Privacy</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8">© {new Date().getFullYear()} Listing App</div>
      </div>
    </footer>
  );
}