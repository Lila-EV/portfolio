import { useState } from 'react'
import './Youtube.css'

export default function YouTube({ id, title }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="thumb wide video">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" />
          <span aria-hidden="true">▶</span>
        </button>
      )}
    </div>
  )
}
