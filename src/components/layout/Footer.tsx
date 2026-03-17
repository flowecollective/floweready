import Link from "next/link";
import AnimatedLogo from "@/components/ui/AnimatedLogo";

const footerLinks = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-dark-border bg-black">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-16 md:grid-cols-3">
          {/* Branding */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-3"
            >
              <AnimatedLogo size={24} animated={false} />
              <span className="text-lg font-semibold uppercase tracking-[0.25em] text-cream">
                FLOWEREADY
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-text-muted">
              The training management platform built by a salon, for salons.
              Structure your assistant programs and track real growth.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Navigation
            </h4>
            <nav className="flex flex-col gap-3.5">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-text-muted transition-colors duration-200 hover:text-cream"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Product
            </h4>
            <nav className="flex flex-col gap-3.5">
              <a
                href="https://resident.flowecollective.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-muted transition-colors duration-200 hover:text-cream"
              >
                Sign In to FLOWEREADY
              </a>
              <Link
                href="/contact"
                className="text-sm text-text-muted transition-colors duration-200 hover:text-cream"
              >
                Request a Demo
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-dark-border pt-8 sm:flex-row">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} FLOWEREADY. All rights reserved.
          </p>
          <p className="text-xs text-text-muted">
            Built by{" "}
            <a
              href="https://flowecollective.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/60 transition-colors hover:text-gold"
            >
              Flowe Collective
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
