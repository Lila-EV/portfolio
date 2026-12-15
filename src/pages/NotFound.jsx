import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="panel not-found">
      <span aria-hidden="true">🐠</span>
      <h1>Lost at sea</h1>
      <p>We couldn't find that page.</p>
      <Link to="/" className="button">Swim home →</Link>
    </section>
  )
}
