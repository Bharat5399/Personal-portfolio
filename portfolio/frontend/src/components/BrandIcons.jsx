export function GithubIcon({ size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4.33a2.9 2.9 0 0 0-.8-2.22c2.67-.3 5.47-1.31 5.47-6.06a4.76 4.76 0 0 0-1.33-3.3 4.4 4.4 0 0 0-.09-3.35s-1.08-.33-3.55 1.27a12.32 12.32 0 0 0-6.4 0C6.02 2.71 4.94 3.04 4.94 3.04a4.4 4.4 0 0 0-.09 3.35A4.76 4.76 0 0 0 3.52 9.7c0 4.7 2.8 5.75 5.47 6.09a2.9 2.9 0 0 0-.79 2.2V22" />
      <path d="M9 20c-3 .97-5.5 0-7-3" />
    </svg>
  );
}

export function LinkedinIcon({ size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
