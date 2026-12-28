import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/icons/logo.svg'

function linkClass({ isActive }) {
  return isActive ? 'text-indigo-600' : 'text-slate-900 hover:text-indigo-600'
}

function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-gray-100 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-indigo-600">
          <img src={logo} alt="" />
          Blogify
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium sm:gap-8">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/posts" className={linkClass}>Posts</NavLink>
          <Link to="/login" className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:opacity-85">
            Login
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
