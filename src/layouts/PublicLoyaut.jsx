import { Outlet, ScrollRestoration } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function PublicLoyaut() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* sahifa almashganda tepaga qaytaradi */}
      <ScrollRestoration />
      <Navbar />

      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />
    </div>
  )
}

export default PublicLoyaut
