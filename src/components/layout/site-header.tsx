import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { cn } from "@/lib/utils";

interface NavItemProps {
  to: string;
  children: ReactNode;
  onNavigate?: () => void;
  className?: string;
}

function NavItem({ to, children, onNavigate, className }: NavItemProps) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground",
          isActive ? "bg-muted text-foreground" : "text-muted-foreground",
          className,
        )
      }
    >
      {children}
    </NavLink>
  );
}

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { itemCount } = useCart();
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="text-base font-semibold tracking-tight"
        >
          Cobalt Row
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/products">Products</NavItem>
            <NavItem to="/admin">Admin</NavItem>
          </nav>

          <ThemeToggle />

          <Button asChild variant="ghost" size="icon" className="relative size-11">
            <Link
              to="/cart"
              onClick={closeMenu}
              aria-label={
                itemCount === 0
                  ? "Cart"
                  : `Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
              }
            >
              <ShoppingBag aria-hidden="true" />
              {itemCount > 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-primary text-[0.65rem] font-semibold text-primary-foreground"
                >
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              ) : null}
            </Link>
          </Button>

          <Button
            ref={menuButtonRef}
            variant="ghost"
            size="icon"
            className="size-11 md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!isMenuOpen} className="border-t md:hidden">
        <nav aria-label="Mobile" className="mx-auto w-full max-w-6xl px-4 py-2 sm:px-6 lg:px-8">
          <ul className="flex flex-col">
            <li>
              <NavItem to="/" onNavigate={closeMenu} className="flex">
                Home
              </NavItem>
            </li>
            <li>
              <NavItem to="/products" onNavigate={closeMenu} className="flex">
                Products
              </NavItem>
            </li>
            <li>
              <NavItem to="/cart" onNavigate={closeMenu} className="flex">
                Cart
              </NavItem>
            </li>
            <li>
              <NavItem to="/admin" onNavigate={closeMenu} className="flex">
                Admin
              </NavItem>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
