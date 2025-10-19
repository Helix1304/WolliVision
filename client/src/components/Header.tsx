import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-extrabold text-wolli-dark" data-testid="link-logo">
            wolli.ai
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-base font-medium text-wolli-subtle hover-elevate px-3 py-2 rounded-md" data-testid="link-features">
              Features
            </Link>
            <Link href="/pricing" className="text-base font-medium text-wolli-subtle hover-elevate px-3 py-2 rounded-md" data-testid="link-pricing">
              Pricing
            </Link>
            <Link href="/quick-start" className="text-base font-medium text-wolli-subtle hover-elevate px-3 py-2 rounded-md" data-testid="link-quick-start">
              Über uns
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="border-wolli-dark text-wolli-dark hover-elevate"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-login"
            >
              Login
            </Button>
            <Button
              className="bg-wolli-dark text-white shadow-lg hover-elevate active-elevate-2"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-order"
            >
              jetzt bestellen
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
