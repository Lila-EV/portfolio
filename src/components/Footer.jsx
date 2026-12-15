import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer panel">
      Website by {site.footerName} • <a href={`mailto:${site.email}`}>{site.email}</a>
    </footer>
  )
}
