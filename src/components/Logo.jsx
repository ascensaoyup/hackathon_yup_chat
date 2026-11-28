export default function Logo({ light = false, size = 36 }) {
  return (
    <span className={`logo ${light ? 'logo-light' : ''}`}>
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1e88e5" />
            <stop offset="1" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
        <path d="M32 4S12 27 12 40a20 20 0 0 0 40 0C52 27 32 4 32 4z" fill="url(#logoGrad)" />
        <path d="M23 40l6 6 12-13" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="logo-text">
        <strong>Acerta</strong> Cobranças
      </span>
    </span>
  );
}
