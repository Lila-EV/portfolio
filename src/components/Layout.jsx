import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Bubbles from './Bubbles.jsx'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="shell">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Bubbles />
    </div>
  )
}
