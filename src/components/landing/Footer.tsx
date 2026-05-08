import { Link } from "react-router-dom";

const footerLinks = {
  Product: ["Features", "Pricing", "Changelog", "Documentation"],
  Company: ["About", "Blog", "Careers", "Contact"],
  Legal: [
    { label: "Privacy", to: "/privacy" },
    { label: "Terms", to: "/terms" },
    { label: "Security", to: "#" },
  ],
  Resources: ["API", "Guides", "Community", "Status"],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-6 py-24">
        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 max-w-xs">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="font-display text-[15px] font-medium tracking-[-0.02em] text-foreground">
                LegalAI
              </span>
            </Link>
            <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
              A calm, intelligent legal platform — built so anyone can understand
              their rights and act with confidence.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="eyebrow text-foreground mb-6">
                {title}
              </h4>
              <ul className="space-y-3.5">
                {links.map((link) => {
                  if (typeof link === "object" && "to" in link) {
                    return (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="text-[14px] text-muted-foreground transition-colors hover:text-foreground leading-none"
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  }
                  return (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[14px] text-muted-foreground transition-colors hover:text-foreground leading-none"
                      >
                        {link}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline mt-20 mb-8" />
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-[13px] text-muted-foreground/70">
            © {new Date().getFullYear()} LegalAI. All rights reserved.
          </p>
          <p className="text-[13px] text-muted-foreground/70">
            Made with restraint in San Francisco.
          </p>
        </div>
      </div>
    </footer>
  );
}
