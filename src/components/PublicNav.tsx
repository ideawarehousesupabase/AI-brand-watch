import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { useAuth } from "@/lib/auth";

export function PublicNav() {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-semibold tracking-tight">AI Brand Visibility</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-foreground/80 md:flex">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <Link to="/features" className="hover:text-foreground">Features</Link>
          <Link to="/pricing" className="hover:text-foreground">Pricing</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <Link
              to="/app/dashboard"
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Open app
            </Link>
          ) : (
            <>
              <Link to="/login" className="px-3 py-2 text-sm text-foreground/80 hover:text-foreground">
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-muted-foreground">
        © {new Date().getFullYear()} AI Brand Visibility Intelligence. All rights reserved.
      </div>
    </footer>
  );
}

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.25),transparent_60%)]"
      />
      <PublicNav />
      {children}
      <PublicFooter />
    </div>
  );
}
