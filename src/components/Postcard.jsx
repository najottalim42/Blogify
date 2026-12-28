import { Link } from 'react-router-dom'
import calendar from '../assets/icons/calendar.svg'

function Postcard({ post }) {
  // Butun karta Link: bosilsa /post/1, /post/2 ... sahifasiga o'tadi
  return (
    <Link
      to={`/post/${post.id}`}
      className="block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative">
        <img src={post.image} alt={post.title} className="h-48 w-full object-cover" />
        <span className="absolute top-4 left-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
          {post.category}
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <img src={calendar} alt="" className="w-4" />
          {post.date}
        </div>
        <h3 className="my-2 text-lg font-bold">{post.title}</h3>
        <p className="mb-4 text-sm text-gray-500">{post.description}</p>
        <span className="text-sm font-semibold text-indigo-600">Read more →</span>
      </div>
    </Link>
  )
}

export default Postcard
