"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, LayoutDashboard, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DbcLogo } from "@/components/ui/dbc-logo";
import { useSession } from "@/lib/auth-client";
import type { NavItem } from "@/types";

const navItems: NavItem[] = [
  { title: "How It Works", href: "#how-it-works" },
  { title: "Opportunities", href: "#opportunities" },
  { title: "Instant Payouts", href: "#payouts" },
  { title: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: session } = useSession();
  const dashboardHref =
    (session?.user as { role?: string } | undefined)?.role === "admin"
      ? "/admin"
      : "/dashboard";

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center">
          <DbcLogo />
        </Link>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          {session?.user ? (
            <Button
              className="rounded-full bg-dbc-gradient px-5 font-semibold text-white hover:opacity-95"
              nativeButton={false}
              render={<Link href={dashboardHref} />}
            >
              <LayoutDashboard className="size-4" />
              Dashboard
            </Button>
          ) : (
            <>
              <Button
                variant="ghost"
                className="rounded-full px-4"
                nativeButton={false}
                render={<Link href="/login" />}
              >
                Sign In
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-foreground/70 px-5 font-semibold hover:bg-secondary"
                nativeButton={false}
                render={<Link href="/signup" />}
              >
                Register
                <ArrowRight className="size-4" />
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted md:hidden"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {item.title}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
                {session?.user ? (
                  <Button
                    className="w-full font-semibold"
                    nativeButton={false}
                    render={
                      <Link
                        href={dashboardHref}
                        onClick={() => setMobileOpen(false)}
                      />
                    }
                  >
                    <LayoutDashboard className="size-4" />
                    Dashboard
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      className="w-full"
                      nativeButton={false}
                      render={
                        <Link
                          href="/login"
                          onClick={() => setMobileOpen(false)}
                        />
                      }
                    >
                      Sign In
                    </Button>
                    <Button
                      className="w-full font-semibold"
                      nativeButton={false}
                      render={
                        <Link
                          href="/signup"
                          onClick={() => setMobileOpen(false)}
                        />
                      }
                    >
                      Join Now
                      <ArrowRight className="size-4" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
