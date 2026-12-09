import s from "./Seal.module.css"

// The round seal: turns half a turn on hover or focus, then rests.
export function Seal({ href, label }: { href: string; label: string }) {
  return (
    <a className={s.seal} href={href} aria-label={label}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs><path id="seal-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
        <text fontFamily="var(--mono)" fontSize="11.5" fill="currentColor">
          <textPath href="#seal-ring" textLength="286" lengthAdjust="spacing">AMADONIYAS · ETHIOPIA · SCROLL · </textPath>
        </text>
      </svg>
      <i />
    </a>
  )
}
