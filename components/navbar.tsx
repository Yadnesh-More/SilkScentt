'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { CircleUserRound, LogOut, Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/cart-provider';
import { CartDrawer } from '@/components/cart-drawer';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type SessionUser = {
  userId: string;
  name: string;
  email: string;
  mobile: string;
  age: number;
  address: string;
};

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const { totalItems, setIsOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const response = await fetch('/api/auth/session', {
          cache: 'no-store',
        });
        const data = await response.json();
        setUser(data.user);
      } catch {
        setUser(null);
      }
    };

    void loadSession();
  }, [pathname]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', {
      method: 'POST',
    });
    setUser(null);
    router.push('/');
    router.refresh();
  };

  const userInitial = user?.name.charAt(0).toUpperCase() ?? 'U';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group">
              <span className="font-serif text-2xl tracking-wider text-foreground transition-colors group-hover:text-primary">
                SILKSCENT
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10">
              <Link
                href="/shop"
                className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Shop
              </Link>
              <Link
                href="/about"
                className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Contact
              </Link>
            </div>

            {/* Cart & Mobile Menu */}
            <div className="flex items-center gap-4">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="rounded-full text-foreground hover:text-primary transition-colors"
                      aria-label="Open profile menu"
                    >
                      <Avatar className="size-9 border border-border">
                        <AvatarFallback className="bg-card text-foreground">
                          {userInitial}
                        </AvatarFallback>
                      </Avatar>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-72 bg-card border-border">
                    <DropdownMenuLabel className="space-y-1">
                      <p className="text-foreground font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground font-normal">{user.email}</p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <div className="px-2 py-2 text-sm space-y-1">
                      <p className="text-foreground">Mobile: <span className="text-muted-foreground">{user.mobile}</span></p>
                      <p className="text-foreground">Age: <span className="text-muted-foreground">{user.age}</span></p>
                      <p className="text-foreground break-words">
                        Address: <span className="text-muted-foreground">{user.address}</span>
                      </p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/orders" className="cursor-pointer">
                        Placed orders
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} variant="destructive">
                      <LogOut className="h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  href="/auth"
                  className="hidden md:flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  <CircleUserRound className="h-4 w-4" />
                  Auth
                </Link>
              )}

              <button
                onClick={() => setIsOpen(true)}
                className="relative p-2 text-foreground hover:text-primary transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              isMobileMenuOpen ? 'max-h-64 pb-6' : 'max-h-0'
            }`}
          >
            <div className="flex flex-col gap-4 pt-4 border-t border-border">
              <Link
                href="/shop"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
              >
                Shop
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </Link>
              {user && (
                <Link
                  href="/orders"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
                >
                  Placed orders
                </Link>
              )}
              {user ? (
                <>
                  <div className="rounded-lg border border-border bg-card p-4 space-y-1">
                    <p className="text-sm text-foreground">{user.name}</p>
                    <p className="text-sm text-muted-foreground break-words">{user.email}</p>
                    <p className="text-sm text-muted-foreground">{user.mobile}</p>
                    <p className="text-sm text-muted-foreground">Age: {user.age}</p>
                    <p className="text-sm text-muted-foreground break-words">{user.address}</p>
                  </div>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      void handleLogout();
                    }}
                    className="text-sm tracking-widest uppercase text-destructive hover:text-destructive/80 transition-colors text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
                >
                  Auth
                </Link>
              )}
            </div>
          </div>
        </nav>
      </header>

      <CartDrawer />
    </>
  );
}
