export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true">
      <circle cx="13" cy="10" r="7.5" fill="#b3342b" />
      <circle cx="10.6" cy="7.6" r="2.2" fill="#ff9a8c" />
      <path d="M13 17.5v5" stroke="#2a2622" strokeWidth="2" strokeLinecap="round" />
      <path d="M13 23C10 31 2 27 7 24S22 32 31 24" fill="none" stroke="#b3342b" strokeWidth="2" strokeDasharray="3 2.5" strokeLinecap="round" />
    </svg>
  );
}
