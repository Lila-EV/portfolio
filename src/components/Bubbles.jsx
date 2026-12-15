import { useEffect, useRef, useState } from 'react'
import './Bubbles.css'

let nextId = 0
const random = (min, max) => min + Math.random() * (max - min)

// One bubble sets off every INTERVAL seconds. Each takes (count × INTERVAL)
// seconds to rise, so the spacing stays even as they loop.
const INTERVAL = 10

function makeBubble(slot, delay, duration) {
  return {
    id: nextId++,
    slot,
    delay,
    duration,
    size: random(18, 62),
    left: random(1, 95),
    top: random(5, 90), // only used when motion is reduced
    sway: random(3, 6),
  }
}

export default function Bubbles() {
  const [count] = useState(() => (window.innerWidth < 600 ? 4 : 5))
  const [startedAt] = useState(() => performance.now())
  const [bubbles, setBubbles] = useState(() =>
    // a negative delay starts a bubble part-way up the screen
    Array.from({ length: count }, (_, slot) => makeBubble(slot, -slot * INTERVAL, count * INTERVAL)),
  )
  const [pops, setPops] = useState([])
  const layer = useRef(null)

  // The layer never catches the pointer, so links underneath keep working.
  // Instead, find the bubble under each press ourselves.
  useEffect(() => {
    function handlePress(event) {
      if (event.button !== 0 || event.target.closest('a, button, input, textarea, select, label')) return

      const hit = [...layer.current.querySelectorAll('.bubble')].reverse().find((el) => {
        const box = el.getBoundingClientRect()
        const dx = event.clientX - (box.left + box.width / 2)
        const dy = event.clientY - (box.top + box.height / 2)
        return Math.hypot(dx, dy) <= box.width / 2 + 6
      })
      if (!hit) return

      const id = Number(hit.dataset.id)
      const box = hit.getBoundingClientRect()
      setPops((list) => [...list, { id, x: box.left, y: box.top, size: box.width }])
      // the replacement waits for its slot's next turn, keeping the rhythm
      const duration = count * INTERVAL
      const elapsed = (performance.now() - startedAt) / 1000
      setBubbles((list) =>
        list.map((bubble) =>
          bubble.id === id
            ? makeBubble(bubble.slot, duration - ((elapsed + bubble.slot * INTERVAL) % duration), duration)
            : bubble,
        ),
      )
    }

    window.addEventListener('pointerdown', handlePress)
    return () => window.removeEventListener('pointerdown', handlePress)
  }, [count, startedAt])

  return (
    <div className="bubbles" ref={layer} aria-hidden="true">
      {bubbles.map((b) => (
        <span
          key={b.id}
          className="bubble-track"
          style={{
            left: `${b.left}%`,
            '--top': `${b.top}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        >
          <span
            className="bubble"
            data-id={b.id}
            style={{ width: b.size, height: b.size, animationDuration: `${b.sway}s` }}
          />
        </span>
      ))}
      {pops.map((pop) => (
        <span
          key={pop.id}
          className="pop"
          style={{ left: pop.x, top: pop.y, width: pop.size, height: pop.size }}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) {
              setPops((list) => list.filter((p) => p.id !== pop.id))
            }
          }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <i key={i} style={{ '--angle': `${i * 60}deg` }} />
          ))}
        </span>
      ))}
    </div>
  )
}
