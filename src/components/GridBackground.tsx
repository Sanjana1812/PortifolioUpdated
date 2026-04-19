/**
 * Thin cream grid on charcoal — sits behind dashboard content (pointer-events none).
 */
export function GridBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        backgroundColor: '#1a1818',
        backgroundImage: `
          linear-gradient(to right, rgba(243, 238, 227, 0.07) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(243, 238, 227, 0.07) 1px, transparent 1px)
        `,
        backgroundSize: '32px 32px',
      }}
      aria-hidden
    />
  )
}
