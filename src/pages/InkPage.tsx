import './InkPage.css'

export function InkPage() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const orb = e.currentTarget.querySelector('.ink-orb')
    if (!orb) return

    const rect = orb.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const mouseX = e.clientX
    const mouseY = e.clientY

    const deltaX = mouseX - centerX
    const deltaY = mouseY - centerY

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    const maxDistance = 35 // Limit movement range

    const angle = Math.atan2(deltaY, deltaX)

    const moveDistance = Math.min(distance / 5, maxDistance) // Dampen the movement

    const x = Math.cos(angle) * moveDistance
    const y = Math.sin(angle) * moveDistance

    const eyes = orb.querySelector('.ink-eyes') as HTMLElement
    if (eyes) {
      eyes.style.setProperty('--eye-x', `${x}px`)
      eyes.style.setProperty('--eye-y', `${y}px`)
    }
  }

  return (
    <div className="ink-root" onMouseMove={handleMouseMove}>
      <div className="ink-orb">
        <div className="ink-eyes">
          <div className="ink-eye" />
          <div className="ink-eye" />
        </div>
      </div>
    </div>
  )
}


