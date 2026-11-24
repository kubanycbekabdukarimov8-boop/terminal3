export function VitalityLogo({ size = 132 }: { size?: number }) {
  return (
    <img
      src="/brand/terminal3-logo.png"
      alt="Terminal 3"
      width={size}
      height={size}
      className="mx-auto object-contain"
      style={{ width: size, height: size }}
    />
  )
}
