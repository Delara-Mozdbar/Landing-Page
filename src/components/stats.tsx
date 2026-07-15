const stats = [
  {
    value: "90+",
    label: "Users",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    value: "30+",
    label: "Locations",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    value: "50+",
    label: "Servers",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 6H20V10H4V6ZM4 14H20V18H4V14ZM6 8V8.01H8V8H6ZM6 16V16.01H8V16H6Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
] as const;

export function Stats() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="grid grid-cols-1 divide-y divide-border rounded-2xl border border-border bg-card shadow-[0_20px_50px_rgba(0,0,0,0.05)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center justify-center gap-4 px-6 py-8 sm:gap-5 sm:px-8 sm:py-10">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-secondary text-primary sm:size-16">
              {stat.icon}
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
