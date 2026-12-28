import { Link, NavLink, Outlet } from 'react-router-dom'
import logo from '../assets/icons/logo.svg'

// Tanlangan havola ko'k bo'lib ko'rinadi
function linkClass({ isActive }) {
  return isActive
    ? 'rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white'
    : 'rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-gray-100'
}

function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 md:flex-row">
      <aside className="flex flex-col gap-2 border-b border-gray-200 bg-white p-4 md:w-60 md:border-b-0 md:border-r">
        <Link to="/" className="mb-4 flex items-center gap-2 text-xl font-extrabold text-indigo-600">
          <img src={logo} alt="" />
          Blogify
        </Link>

        <NavLink to="/admin" end className={linkClass}>Dashboard</NavLink>
        <NavLink to="/admin/post" className={linkClass}>Posts</NavLink>
        <NavLink to="/admin/create-post" className={linkClass}>Create Post</NavLink>

        <Link to="/" className="mt-4 px-4 py-2 text-sm text-slate-500 hover:text-indigo-600">
          ← Back to site
        </Link>
      </aside>

      <main className="flex-1 p-6 md:p-10">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
