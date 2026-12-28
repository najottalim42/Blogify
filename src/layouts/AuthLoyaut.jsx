import { Link, Outlet } from 'react-router-dom'
import logo from '../assets/icons/logo.svg'

function AuthLoyaut() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-linear-to-br from-indigo-50 to-purple-50 px-4">
      <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-indigo-600">
        <img src={logo} alt="" />
        Blogify
      </Link>

      <Outlet />
    </div>
  )
}

export default AuthLoyaut
