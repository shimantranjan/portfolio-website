'use client'
import { useEffect, useRef } from 'react'

export default function StarField() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')!

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()
        window.addEventListener('resize', resize)

        // Generate stars: mix of tiny (1px), small (1.5px), and rare medium (2px)
        const stars = Array.from({ length: 180 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() < 0.05 ? 1.5 : Math.random() < 0.3 ? 0.8 : 0.4,
            opacity: Math.random() * 0.5 + 0.1,
            twinkleSpeed: Math.random() * 0.008 + 0.002,
            twinkleOffset: Math.random() * Math.PI * 2,
        }))

        let frame = 0
        let animId: number

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            const time = frame * 0.01

            stars.forEach(star => {
                const twinkle = Math.sin(time * star.twinkleSpeed * 100 + star.twinkleOffset)
                const alpha = star.opacity + twinkle * 0.15

                ctx.beginPath()
                ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(220, 210, 255, ${Math.max(0, Math.min(1, alpha))})`
                ctx.fill()
            })

            frame++
            animId = requestAnimationFrame(draw)
        }

        draw()
        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: -1 }}
        />
    )
}
