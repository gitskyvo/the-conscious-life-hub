import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Why TCL", href: "/#why-matters" },
  { label: "Verticals", href: "/#verticals" },
  { label: "What Makes TCL Different", href: "/#unique" },
  { label: "Retail with a Brain", href: "/#insights" },
  { label: "Conscious Club", href: "/#conscious-club" },
  { label: "Franchise", href: "/franchise" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  /* ------------------------- NAVBAR SCROLL EFFECT ------------------------- */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  /* ---------------------- SINGLE SOURCE OF NAVIGATION --------------------- */
  const handleNavigation = (href: string) => {
    setIsMobileMenuOpen(false);

    // SECTION LINKS (/#section)
    if (href.startsWith("/#")) {
      const hash = href.replace("/", ""); // "#unique"
      const id = hash.replace("#", "");

      // Always update URL (so address bar changes)
      navigate(`/${hash}`, { replace: false });

      // Scroll after URL update & DOM paint
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = document.getElementById(id);
          if (el) {
            const y =
              el.getBoundingClientRect().top +
              window.pageYOffset -
              80; // navbar height offset
            window.scrollTo({ top: y, behavior: "smooth" });
          }
        });
      });

      return;
    }

    // NORMAL ROUTES
    navigate(href);
    window.scrollTo({ top: 0 });
  };

  /* ------------------------------ APPLY NOW ------------------------------- */
  const handleApplyClick = () => {
    handleNavigation("/#early-access");
  };

  /* --------------------------- NAVBAR CLASSES ---------------------------- */
  // Keep background/blur on a sibling -z-10 layer instead of <nav> itself so <nav>
  // never becomes a CSS Backdrop Root that cancels backdrop-blur on the mobile drawer.
  const navBackdropClasses = isMobileMenuOpen
    ? "bg-deep/80 backdrop-blur-xl border-b border-white/15 shadow-elevated md:border-transparent" +
      (isScrolled ? " md:bg-background/95 md:backdrop-blur-md md:shadow-soft" : " md:bg-transparent md:backdrop-blur-none md:shadow-none")
    : isScrolled
    ? "bg-deep/80 backdrop-blur-md shadow-soft md:bg-background/95"
    : "bg-deep/60 backdrop-blur-md border-b border-white/10 md:bg-transparent md:backdrop-blur-none md:border-transparent";

  /* -------------------------------- RENDER -------------------------------- */
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-3" : "py-3 md:py-5"
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition-all duration-300 pointer-events-none ${navBackdropClasses}`}
      />
      <div className="container px-6">
        <div className="flex items-center justify-between">
          {/* LOGO */}
          <Link
            to="/"
            onClick={() => window.scrollTo(0, 0)}
            className="flex items-center gap-2"
          >
            <img
              src="https://setmycart.blob.core.windows.net/smcstage//12-27-2025/678db332160d47b4ad3aa6811d91aac2/WhatsApp_Image_2025-12-27_at_12.21.44_PM-removebg-preview.png"
              alt="The Conscious Life"
              className="h-10 w-10"
            />
            <span
              className={`hidden sm:block font-display text-lg transition-colors duration-300 ${
                isScrolled
                  ? "text-white md:text-foreground"
                  : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
              }`}
            >
              The Conscious Life
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const linkClasses = `text-sm font-medium transition-colors duration-300 ${
                isScrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-white/90 hover:text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
              }`;

              return link.href.startsWith("/#") ? (
                <button
                  key={link.label}
                  onClick={() => handleNavigation(link.href)}
                  className={linkClasses}
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => handleNavigation(link.href)}
                  className={linkClasses}
                >
                  {link.label}
                </Link>
              );
            })}

            <Button variant="hero" size="sm" onClick={handleApplyClick}>
              Apply Now
            </Button>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            className="md:hidden p-2 text-white hover:text-lime transition-colors duration-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
            onClick={() => setIsMobileMenuOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* MOBILE MENU */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-deep/80 backdrop-blur-xl shadow-2xl border-t border-white/15 max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <div className="container px-6 py-6 space-y-2">
              {navLinks.map((link) => {
                const itemClasses =
                  "block w-full text-left py-3.5 px-3 rounded-xl font-medium border-b border-white/15 text-white hover:text-lime hover:bg-white/5 transition-colors text-base";

                return link.href.startsWith("/#") ? (
                  <button
                    key={link.label}
                    onClick={() => handleNavigation(link.href)}
                    className={itemClasses}
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => handleNavigation(link.href)}
                    className={itemClasses}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3">
                <Button
                  variant="hero"
                  className="w-full bg-forest hover:bg-forest/90 text-white font-semibold py-4 text-base rounded-xl shadow-elevated border border-lime/30"
                  onClick={handleApplyClick}
                >
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;