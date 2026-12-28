import { Link } from 'react-router-dom'
import logo from '../assets/icons/logo.svg'
import twitter from '../assets/icons/twitter.svg'
import github from '../assets/icons/github.svg'
import linkedin from '../assets/icons/linkedin.svg'

function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50 pt-12 pb-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 border-b border-gray-200 pb-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-indigo-600">
              <img src={logo} alt="" />
              Blogify
            </Link>
            <p className="mt-3 max-w-sm text-sm text-gray-500">
              Create, read, and inspire. Discover amazing stories written by talented creators from around the world.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 text-sm text-gray-500">
            <h4 className="mb-1 text-lg font-semibold text-slate-900">Quick Links</h4>
            <Link to="/" className="hover:text-indigo-600">Home</Link>
            <Link to="/posts" className="hover:text-indigo-600">Posts</Link>
            <Link to="/login" className="hover:text-indigo-600">Login</Link>
          </div>

          <div>
            <h4 className="mb-3 text-lg font-semibold text-slate-900">Connect</h4>
            <div className="flex gap-5">
              <a href="https://twitter.com" target="_blank" rel="noreferrer"><img src={twitter} alt="Twitter" className="w-5" /></a>
              <a href="https://github.com" target="_blank" rel="noreferrer"><img src={github} alt="GitHub" className="w-5" /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer"><img src={linkedin} alt="LinkedIn" className="w-5" /></a>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">© 2025 Blogify. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
