import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="panel not-found">
      <h1>Oh no!</h1>
      <p>We couldn't find that page :(</p>
      <Link to="/" className="button button-light">Take me home →</Link>
    </section>
  )
}
