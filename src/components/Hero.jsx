import { Link } from 'react-router-dom'
import heroImage from '../assets/hero.svg'

function Hero() {
  return (
    <section className="bg-linear-to-br from-indigo-50 to-purple-50">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-32">
        <div>
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Create, Read,
            <br />
            <span className="text-indigo-600">Inspire.</span>
          </h1>
          <p className="mt-6 mb-8 max-w-md text-lg text-gray-500">
            Discover stories written by amazing people. Share your knowledge and inspire others with your unique perspective.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/posts"
              className="rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-300 hover:opacity-90"
            >
              Explore Posts →
            </Link>
            <Link
              to="/login"
              className="rounded-lg border border-gray-200 bg-white px-6 py-3 text-sm font-semibold hover:bg-gray-50"
            >
              Get Started
            </Link>
          </div>
        </div>

        <img
          src={heroImage}
          alt="Blog yozayotgan odamlar"
          className="w-full rounded-2xl border-14 border-white shadow-2xl shadow-indigo-200"
        />
      </div>
    </section>
  )
}

export default Hero
