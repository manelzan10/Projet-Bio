
import { useEffect, useRef } from 'react'

function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let particles = []
    let animationId

    const mouse = {
      x: -1000,
      y: -1000
    }

    function resize() {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight

      particles = Array.from({ length: 80 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 2 + 0.5,
        color: Math.random() > 0.5
          ? '#00c8ff'
          : '#8b5cf6'
      }))
    }

    function handleMouse(event) {
      const rect = canvas.getBoundingClientRect()
      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
    }

    function resetMouse() {
      mouse.x = -1000
      mouse.y = -1000
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) {
          p.vx *= -1
        }

        if (p.y < 0 || p.y > canvas.height) {
          p.vy *= -1
        }

        // Particules lumineuses
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.shadowBlur = 12
        ctx.shadowColor = p.color
        ctx.fill()
        ctx.shadowBlur = 0

        // Connexions entre particules
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j]

          const distance = Math.hypot(
            p.x - other.x,
            p.y - other.y
          )

          if (distance < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle =
              `rgba(0, 200, 255, ${0.2 * (1 - distance / 120)})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }

        // Interaction avec la souris
        const mouseDistance = Math.hypot(
          p.x - mouse.x,
          p.y - mouse.y
        )

        if (mouseDistance < 180) {
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle =
            `rgba(139, 92, 246, ${0.6 * (1 - mouseDistance / 180)})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      })

      animationId = requestAnimationFrame(animate)
    }

    resize()
    animate()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouse)
    document.addEventListener('mouseleave', resetMouse)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
      document.removeEventListener('mouseleave', resetMouse)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full
        pointer-events-none z-0"
    />
  )
}

export default Particles
