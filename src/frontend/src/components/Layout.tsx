import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { Flame, LogIn, LogOut, Menu, X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { SERVICE_META } from "../types";
import { ServiceType } from "../types";
import { CreditsDisplay } from "./CreditsDisplay";

interface LayoutProps {
  children: ReactNode;
}

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Diamonds", to: "/diamonds" },
  { label: "Account", to: "/account" },
];

const SERVICE_NAV = (Object.keys(SERVICE_META) as ServiceType[]).filter(
  (s) => s !== ServiceType.diamond,
);

export function Layout({ children }: LayoutProps) {
  const { isAuthenticated, login, clear } = useInternetIdentity();
  const isLoggedIn = isAuthenticated;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-glow">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0 group"
            data-ocid="nav.logo_link"
          >
            <div className="relative h-9 w-9 flex items-center justify-center rounded-lg gradient-fire shadow-glow group-hover:scale-105 transition-smooth">
              <Flame className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-black text-base tracking-tight text-foreground">
                EMPIRE
              </span>
              <span className="font-display text-[10px] tracking-[0.2em] text-primary uppercase">
                Services
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
                activeProps={{ className: "text-primary bg-primary/10" }}
                data-ocid={`nav.${link.label.toLowerCase()}_link`}
              >
                {link.label}
              </Link>
            ))}
            <div className="relative group">
              <button
                type="button"
                className="px-3 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth flex items-center gap-1"
                data-ocid="nav.services_dropdown"
              >
                Services
                <span className="text-xs">▾</span>
              </button>
              <div className="absolute top-full left-0 mt-1 w-48 bg-popover border border-border rounded-lg shadow-glow overflow-hidden opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-smooth z-50">
                {SERVICE_NAV.map((type) => {
                  const meta = SERVICE_META[type];
                  return (
                    <Link
                      key={type}
                      to="/services/$serviceType"
                      params={{ serviceType: type }}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
                      data-ocid={`nav.service.${type}_link`}
                    >
                      <span>{meta.icon}</span>
                      {meta.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {isLoggedIn && <CreditsDisplay />}
            {isLoggedIn ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => clear()}
                className="hidden md:flex gap-1.5 border-border text-muted-foreground hover:text-foreground"
                data-ocid="nav.logout_button"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={() => login()}
                className="hidden md:flex gap-1.5 gradient-fire text-primary-foreground shadow-glow hover:opacity-90 transition-smooth border-0"
                data-ocid="nav.login_button"
              >
                <LogIn className="h-3.5 w-3.5" />
                Login / Register
              </Button>
            )}
            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.mobile_menu_toggle"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div
            className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-1"
            data-ocid="nav.mobile_menu"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
                onClick={() => setMobileOpen(false)}
                data-ocid={`nav.mobile.${link.label.toLowerCase()}_link`}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-border pt-2 mt-1">
              {SERVICE_NAV.map((type) => {
                const meta = SERVICE_META[type];
                return (
                  <Link
                    key={type}
                    to="/services/$serviceType"
                    params={{ serviceType: type }}
                    className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
                    onClick={() => setMobileOpen(false)}
                    data-ocid={`nav.mobile.service.${type}_link`}
                  >
                    <span>{meta.icon}</span>
                    {meta.name}
                  </Link>
                );
              })}
            </div>
            <div className="border-t border-border pt-2 mt-1">
              {isLoggedIn ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    clear();
                    setMobileOpen(false);
                  }}
                  className="w-full gap-1.5"
                  data-ocid="nav.mobile.logout_button"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => {
                    login();
                    setMobileOpen(false);
                  }}
                  className="w-full gap-1.5 gradient-fire text-primary-foreground border-0"
                  data-ocid="nav.mobile.login_button"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Login / Register
                </Button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 bg-background">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 flex items-center justify-center rounded-md gradient-fire">
                <Flame className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-sm text-foreground">
                Empire Services
              </span>
            </div>
            <nav
              className="flex flex-wrap gap-4 justify-center"
              aria-label="Footer navigation"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-xs text-muted-foreground hover:text-foreground transition-smooth"
                  data-ocid={`footer.${link.label.toLowerCase()}_link`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="text-xs text-muted-foreground text-center">
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                className="text-primary hover:text-accent transition-smooth"
                target="_blank"
                rel="noopener noreferrer"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
