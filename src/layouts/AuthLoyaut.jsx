import { Link, Outlet } from 'react-router-dom'
import logo from '../assets/icons/logo.svg'
import loginArt from '../assets/login.png'

function AuthLoyaut() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Chap tomon: logo, orqaga havola va forma (Outlet) */}
      <div className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-indigo-600">
            <img src={logo} alt="" />
            Blogify
          </Link>

          <Link to="/" className="mt-6 mb-6 inline-block text-sm text-slate-700 hover:text-indigo-600">
            ← Back to Home
          </Link>

          <Outlet />
        </div>
      </div>

      {/* O'ng tomon: rasm (kichik ekranda ko'rinmaydi) */}
      <div className="hidden flex-col items-center justify-center gap-8 bg-linear-to-br from-indigo-50 to-purple-50 lg:flex">
        {/* overflow-hidden rasm atrofidagi bo'sh joyni kesib tashlaydi */}
        <div className="aspect-square w-3/5 max-w-xl overflow-hidden rounded-2xl shadow-2xl shadow-indigo-300">
          <img src={loginArt} alt="" className="h-full w-full scale-[1.13] object-cover" />
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold">Start Your Journey</h2>
          <p className="mt-2 text-gray-500">Join thousands of creators sharing their stories on Blogify</p>
        </div>
      </div>
    </div>
  )
}

export default AuthLoyaut