// Pen sketches of each kind of dish, drawn on the notes instead of stock photos.
const PATHS = {
  eggs: (
    <>
      <ellipse cx="48" cy="48" rx="38" ry="24" /><ellipse cx="48" cy="48" rx="30" ry="18" />
      <path d="M30 44c-4-8 8-12 12-6 6-4 14 2 9 9 4 6-6 12-12 7-6 5-15-2-9-10z" /><circle cx="41" cy="44" r="4" fill="currentColor" />
      <path d="M58 40c4-4 12-2 12 4s-6 9-12 6c-4-2-4-7 0-10z" /><circle cx="63" cy="45" r="3" fill="currentColor" />
    </>
  ),
  roast: (
    <>
      <path d="M20 54c-2-16 12-30 30-30 16 0 28 10 28 24 0 10-8 16-22 16H34c-8 0-13-4-14-10z" />
      <path d="M28 40c-6-2-10 2-10 6M70 34c6-4 12 0 12 4" /><path d="M12 66h72" /><path d="M38 34c4 2 10 2 14 0" />
    </>
  ),
  fish: (
    <>
      <path d="M14 42c10-14 30-20 48-12 6 3 10 7 12 12-2 5-6 9-12 12-18 8-38 2-48-12z" />
      <path d="M74 42l14-12v24z" /><circle cx="26" cy="40" r="2.5" fill="currentColor" />
      <path d="M40 34c4 4 4 12 0 16M52 32c4 5 4 15 0 20" />
    </>
  ),
  pie: (
    <>
      <path d="M12 50h72l-6 18H18z" /><path d="M12 50c4-14 18-22 36-22s32 8 36 22" />
      <path d="M30 40l6 6M46 36l2 8M62 40l-4 6" /><path d="M20 50c4 3 8 3 12 0 4 3 8 3 12 0 4 3 8 3 12 0 4 3 8 3 12 0 4 3 8 3 12 0" />
    </>
  ),
  skewer: (
    <>
      <path d="M8 66L88 22" /><path d="M80 20l10-2-2 10" />
      <ellipse cx="34" cy="52" rx="12" ry="8" transform="rotate(-29 34 52)" /><ellipse cx="58" cy="39" rx="12" ry="8" transform="rotate(-29 58 39)" />
      <path d="M26 54l4-4M54 41l4-4" />
    </>
  ),
  sandwich: (
    <>
      <path d="M14 36c0-10 15-16 34-16s34 6 34 16H14z" /><path d="M12 42c6 4 10-2 16 2s10-2 16 2 10-2 16 2 10-2 16 2 10-2 8 0" />
      <path d="M14 50h68" /><path d="M14 56h68c0 6-15 10-34 10S14 62 14 56z" />
    </>
  ),
  pan: (
    <>
      <ellipse cx="42" cy="44" rx="32" ry="22" /><path d="M73 40l20-8" />
      <circle cx="34" cy="40" r="8" /><circle cx="34" cy="40" r="3" fill="currentColor" />
      <circle cx="53" cy="49" r="7" /><circle cx="53" cy="49" r="2.6" fill="currentColor" />
      <path d="M22 52c2-1 4 0 5-2M56 34c2 1 4 0 5 1" />
    </>
  ),
  pasta: (
    <>
      <path d="M14 40h68c0 18-15 30-34 30S14 58 14 40z" />
      <path d="M26 40c4-10 10-2 14-10s10 2 14-8 10 4 14 2" /><path d="M30 40c2-6 8-4 10-10" />
      <path d="M64 12l10 24M70 10l8 26" />
    </>
  ),
  bowl: (
    <>
      <path d="M16 42h64c0 16-14 28-32 28S16 58 16 42z" />
      <path d="M20 42c2-12 12-18 28-18s26 6 28 18" />
      <path d="M34 34h2M46 30h2M58 34h2M40 38h2M52 37h2" /><path d="M62 8L44 30M72 10L52 32" />
    </>
  ),
  noodles: (
    <>
      <path d="M16 44h64c0 15-14 26-32 26S16 59 16 44z" />
      <path d="M24 44c0-8 6-6 6-12M34 44c0-10 6-8 6-16M46 44c0-9 7-8 7-15M58 44c0-8 6-7 6-13M68 44c0-6 4-6 4-10" />
      <path d="M58 6L42 34M68 8L50 36" />
    </>
  ),
  pot: (
    <>
      <path d="M18 34h60v24c0 8-6 13-14 13H32c-8 0-14-5-14-13z" /><path d="M12 34h72" />
      <path d="M18 42H8M78 42h10" /><path d="M36 26c-3-5 3-7 0-12M48 26c-3-5 3-7 0-12M60 26c-3-5 3-7 0-12" />
    </>
  ),
  taco: (
    <>
      <path d="M12 58c0-20 16-34 36-34s36 14 36 34z" />
      <path d="M22 46c4-4 6 2 10-2s6 2 10-2 6 2 10-2 6 2 10-2 6 2 8 0" />
      <path d="M28 40l3-4M42 36l2-4M56 36l3-3M66 40l3-3" />
    </>
  ),
  toast: (
    <>
      <path d="M22 70V34c-6-2-8-8-6-13 3-7 12-9 18-6 4-3 9-4 14-4s10 1 14 4c6-3 15-1 18 6 2 5 0 11-6 13v36z" />
      <ellipse cx="48" cy="46" rx="12" ry="9" /><circle cx="48" cy="46" r="4" fill="currentColor" />
    </>
  ),
  salad: (
    <>
      <path d="M14 44h68c0 16-15 27-34 27S14 60 14 44z" />
      <circle cx="30" cy="38" r="7" /><circle cx="46" cy="34" r="8" /><circle cx="62" cy="38" r="7" />
      <path d="M38 40l4-4M54 40l4-4M24 42l3-3" />
    </>
  ),
  tray: (
    <>
      <rect x="10" y="40" width="76" height="26" rx="5" /><path d="M10 48H4M86 48h6" />
      <ellipse cx="32" cy="46" rx="12" ry="7" /><ellipse cx="62" cy="47" rx="14" ry="8" />
      <path d="M40 30c-2-4 2-6 0-10M56 30c-2-4 2-6 0-10" />
    </>
  ),
  stack: (
    <>
      <ellipse cx="48" cy="64" rx="34" ry="7" /><path d="M18 58c0 4 14 6 30 6s30-2 30-6" />
      <path d="M20 50c0 4 13 6 28 6s28-2 28-6M20 50c0-3 13-5 28-5s28 2 28 5" /><path d="M22 42c0 4 12 6 26 6s26-2 26-6M22 42c0-3 12-5 26-5s26 2 26 5" />
      <path d="M44 34c0 6-2 8-4 12" /><rect x="42" y="26" width="12" height="8" rx="2" />
    </>
  ),
  jar: (
    <>
      <rect x="28" y="22" width="40" height="50" rx="8" /><rect x="26" y="14" width="44" height="9" rx="3" />
      <path d="M28 46c8 3 32 3 40 0" /><circle cx="40" cy="36" r="3" /><circle cx="54" cy="34" r="3" /><circle cx="48" cy="40" r="2.5" />
    </>
  ),
  glass: (
    <>
      <path d="M30 18h36l-5 54H35z" /><path d="M32 34h32" /><path d="M54 18l8-12h8" />
      <circle cx="44" cy="46" r="2.5" /><circle cx="52" cy="54" r="2.5" />
    </>
  ),
};

export default function Doodle({ kind, size = 88 }) {
  return (
    <svg
      width={size} height={(size * 80) / 96} viewBox="0 0 96 80" fill="none" stroke="currentColor"
      strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    >
      {PATHS[kind] ?? PATHS.bowl}
    </svg>
  );
}
