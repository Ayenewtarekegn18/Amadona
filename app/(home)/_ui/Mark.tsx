// The ore-lattice mark: an A woven into a cut ore stone. Below 32px tall, the simple cut (outline and A only).
type Props = { size?: number; simple?: boolean; className?: string; label?: string }

export function Mark({ size = 41, simple = size < 32, className, label }: Props) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true }
  return (
    <svg viewBox="0 0 80 96" width={(size * 80) / 96} height={size} className={className} {...a11y} style={{ flex: "none" }}>
      {simple ? (
        <g fill="none" stroke="currentColor" strokeWidth="9">
          <path d="M22 4.5h36l17.5 17.5v52L58 91.5H22L4.5 74V22z" />
          <path d="M40 12 25 91.5M40 12l15 79.5M29 66h22" />
        </g>
      ) : (
        <g fill="none" stroke="currentColor" strokeWidth="7">
          <path d="M22 3.5h36l18.5 18.5v52L58 92.5H22L3.5 74V22z" />
          <path d="M40 3.5V10M40 10 24.5 92.5M40 10l15.5 82.5M29.4 64h21.2M34.5 38.5 3.5 31M45.5 38.5 76.5 31M29.4 64 3.5 74M50.6 64 76.5 74" />
        </g>
      )}
    </svg>
  )
}
