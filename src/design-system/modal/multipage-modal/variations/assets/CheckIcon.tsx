export function CheckIcon({ className, height = "72", width = "72" }: { className?: string; height?: string; width?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 72 72" fill="none">
      <circle cx="36" cy="36" r="30" stroke="currentColor" strokeWidth="4" />
      <path d="M24 37L32 45L48 28" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
