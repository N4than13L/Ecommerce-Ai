import { Link } from "react-router-dom";

const currentYear = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {currentYear} [BRAND]. Placeholder content.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-2">
          <Link
            to="/blocks"
            className="inline-flex min-h-11 items-center rounded-md px-2 transition-colors hover:text-foreground"
          >
            Blocks
          </Link>
          <Link
            to="/admin"
            className="inline-flex min-h-11 items-center rounded-md px-2 transition-colors hover:text-foreground"
          >
            Admin
          </Link>
        </nav>
      </div>
    </footer>
  );
}
