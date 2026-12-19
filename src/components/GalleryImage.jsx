import { useRef } from 'react'
import './GalleryImage.css'

// A gallery thumbnail that opens a larger copy of the image in a dialog.
export default function GalleryImage({ src, alt }) {
  const dialog = useRef(null)

  return (
    <div className="thumb">
      <button type="button" className="zoom" onClick={() => dialog.current.showModal()} aria-label={`Enlarge: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" />
      </button>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={alt}
        onClick={(event) => {
          // a click on the backdrop (the dialog itself) or the image closes it
          if (event.target === event.currentTarget || event.target.tagName === 'IMG') dialog.current.close()
        }}
      >
        <img src={src} alt={alt} />
        <button type="button" className="button button-light lightbox-close" onClick={() => dialog.current.close()}>
          Close ✕
        </button>
      </dialog>
    </div>
  )
}
