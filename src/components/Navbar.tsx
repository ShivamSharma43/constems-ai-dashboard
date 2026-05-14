import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/constems-logo-navbar.png";

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-10">
          <a href="https://constems-ai.com/" className="ml-4 flex items-center sm:ml-6 lg:ml-8">
            <img src={logo} alt="Constems AI" className="h-7 w-auto sm:h-8 lg:h-10" />
          </a>

          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            <a
              href="https://constems-ai.com/"
              className="text-sm text-foreground transition-colors hover:text-primary"
            >
              Home
            </a>
            <Link
              to="/csv-dashboard"
              className={`text-sm transition-colors ${
                location.pathname === "/csv-dashboard"
                  ? "text-primary border-b-2 border-primary pb-0.5"
                  : "text-foreground hover:text-primary"
              }`}
            >
              CSV Dashboard
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted lg:hidden"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed right-0 top-0 z-40 h-full w-[84vw] max-w-sm border-l border-border bg-card shadow-xl transition-transform duration-300 lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <img src={logo} alt="Constems AI" className="h-7 w-auto" />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col gap-2 px-4 py-6">
          <a
            href="https://constems-ai.com/"
            className="rounded-lg px-4 py-3 text-base text-foreground transition-colors hover:bg-muted hover:text-primary"
          >
            Home
          </a>
          <Link
            to="/csv-dashboard"
            className={`rounded-lg px-4 py-3 text-base transition-colors ${
              location.pathname === "/csv-dashboard"
                ? "bg-primary/10 text-primary"
                : "text-foreground hover:bg-muted hover:text-primary"
            }`}
          >
            CSV Dashboard
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
