import Image from "next/image";
import Link from "next/link";

const linkGroups = [
  {
    title: "Product",
    links: ["Download", "Pricing", "Locations", "Server", "Countries", "Blog"],
  },
  {
    title: "Engage",
    links: ["LaslesVPN ?", "FAQ", "Tutorials", "About Us", "Privacy Policy", "Terms of Service"],
  },
  {
    title: "Earn Money",
    links: ["Affiliate", "Become Partner"],
  },
];

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24V15.564H7.078V12.073H10.125V9.413C10.125 6.387 11.917 4.716 14.658 4.716C15.97 4.716 17.344 4.966 17.344 4.966V7.896H15.83C14.34 7.896 13.875 8.852 13.875 9.829V12.073H17.203L16.671 15.564H13.875V24C19.612 23.094 24 18.1 24 12.073Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22.46 6C21.69 6.35 20.86 6.58 20 6.69C20.88 6.16 21.56 5.32 21.88 4.31C21.05 4.81 20.13 5.16 19.16 5.36C18.37 4.5 17.26 4 16 4C13.65 4 11.73 5.92 11.73 8.29C11.73 8.63 11.77 8.96 11.84 9.27C8.28 9.09 5.11 7.38 2.96 4.79C2.59 5.42 2.38 6.16 2.38 6.94C2.38 8.42 3.17 9.72 4.33 10.42C3.62 10.4 2.96 10.2 2.38 9.88V9.94C2.38 12.02 3.86 13.78 5.82 14.17C5.46 14.27 5.08 14.32 4.69 14.32C4.42 14.32 4.16 14.3 3.9 14.25C4.43 15.97 6 17.24 7.89 17.27C6.39 18.45 4.45 19.15 2.33 19.15C1.96 19.15 1.6 19.13 1.24 19.08C3.15 20.33 5.48 21.08 8 21.08C16 21.08 20.33 14.46 20.33 8.79C20.33 8.6 20.33 8.42 20.32 8.23C21.16 7.63 21.88 6.87 22.46 6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.16C15.2 2.16 15.584 2.175 16.85 2.23C18.02 2.28 18.653 2.505 19.075 2.645C19.638 2.84 20.038 3.075 20.455 3.492C20.872 3.909 21.108 4.308 21.303 4.872C21.443 5.292 21.668 5.928 21.718 7.095C21.773 8.362 21.788 8.746 21.788 11.946C21.788 15.146 21.773 15.53 21.718 16.797C21.668 17.964 21.443 18.597 21.303 19.02C21.108 19.583 20.872 19.983 20.455 20.4C20.038 20.817 19.638 21.053 19.075 21.248C18.655 21.388 18.02 21.613 16.85 21.663C15.584 21.718 15.2 21.733 12 21.733C8.8 21.733 8.416 21.718 7.15 21.663C5.98 21.613 5.347 21.388 4.925 21.248C4.362 21.053 3.962 20.817 3.545 20.4C3.128 19.983 2.892 19.583 2.697 19.02C2.557 18.6 2.332 17.964 2.282 16.797C2.227 15.53 2.212 15.146 2.212 11.946C2.212 8.746 2.227 8.362 2.282 7.095C2.332 5.928 2.557 5.295 2.697 4.872C2.892 4.308 3.128 3.909 3.545 3.492C3.962 3.075 4.362 2.84 4.925 2.645C5.347 2.505 5.98 2.28 7.15 2.23C8.416 2.175 8.8 2.16 12 2.16ZM12 0C8.74 0 8.333 0.014 7.053 0.07C5.775 0.126 4.905 0.363 4.14 0.685C3.335 1.023 2.64 1.458 1.945 2.153C1.25 2.848 0.815 3.543 0.477 4.348C0.155 5.113 -0.082 5.983 -0.026 7.261C0.03 8.541 0.044 8.948 0.044 12.208C0.044 15.468 0.03 15.875 -0.026 17.155C-0.082 18.433 0.155 19.303 0.477 20.068C0.815 20.873 1.25 21.568 1.945 22.263C2.64 22.958 3.335 23.393 4.14 23.731C4.905 24.053 5.775 24.29 7.053 24.346C8.333 24.402 8.74 24.416 12 24.416C15.26 24.416 15.667 24.402 16.947 24.346C18.225 24.29 19.095 24.053 19.86 23.731C20.665 23.393 21.36 22.958 22.055 22.263C22.75 21.568 23.185 20.873 23.523 20.068C23.845 19.303 24.082 18.433 24.138 17.155C24.194 15.875 24.208 15.468 24.208 12.208C24.208 8.948 24.194 8.541 24.138 7.261C24.082 5.983 23.845 5.113 23.523 4.348C23.185 3.543 22.75 2.848 22.055 2.153C21.36 1.458 20.665 1.023 19.86 0.685C19.095 0.363 18.225 0.126 16.947 0.07C15.667 0.014 15.26 0 12 0Z"
        fill="currentColor"
      />
      <path
        d="M12 5.838C8.597 5.838 5.838 8.597 5.838 12C5.838 15.403 8.597 18.162 12 18.162C15.403 18.162 18.162 15.403 18.162 12C18.162 8.597 15.403 5.838 12 5.838ZM12 15.838C9.791 15.838 8.162 14.209 8.162 12C8.162 9.791 9.791 8.162 12 8.162C14.209 8.162 15.838 9.791 15.838 12C15.838 14.209 14.209 15.838 12 15.838Z"
        fill="currentColor"
      />
      <path
        d="M19.846 5.595C19.846 6.39 19.201 7.035 18.406 7.035C17.611 7.035 16.966 6.39 16.966 5.595C16.966 4.8 17.611 4.155 18.406 4.155C19.201 4.155 19.846 4.8 19.846 5.595Z"
        fill="currentColor"
      />
    </svg>
  );
}

const socials = [
  { href: "https://facebook.com", label: "Facebook", icon: FacebookIcon },
  { href: "https://twitter.com", label: "Twitter", icon: TwitterIcon },
  { href: "https://instagram.com", label: "Instagram", icon: InstagramIcon },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/60">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 sm:py-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Image src="/images/logo.png" alt="LaslesVPN" width={140} height={35} className="h-7 w-auto sm:h-9" />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">LaslesVPN</span> is a private virtual network that has
            unique features and has high security.
          </p>
          <div className="mt-6 flex items-center gap-4">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-background text-primary shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-transform hover:scale-105"
                >
                  <Icon />
                </Link>
              );
            })}
          </div>
        </div>

        {linkGroups.map((group) => (
          <div key={group.title}>
            <p className="font-semibold text-foreground">{group.title}</p>
            <ul className="mt-4 space-y-3">
              {group.links.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border px-6 py-6 text-center text-sm text-muted-foreground">
        &copy;2026 LaslesVPN. All rights reserved.
      </div>
    </footer>
  );
}
