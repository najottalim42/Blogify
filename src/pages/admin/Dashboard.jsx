import { Link } from 'react-router-dom'
import posts from '../../data/posts'

function Dashboard() {
  // statistikalar postlar ro'yxatidan hisoblanadi
  const categoryCount = new Set(posts.map((post) => post.category)).size
  const authorCount = new Set(posts.map((post) => post.author)).size

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Posts</p>
          <p className="mt-2 text-4xl font-extrabold text-indigo-600">{posts.length}</p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Categories</p>
          <p className="mt-2 text-4xl font-extrabold text-indigo-600">{categoryCount}</p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Authors</p>
          <p className="mt-2 text-4xl font-extrabold text-indigo-600">{authorCount}</p>
        </div>
      </div>

      <Link to="/admin/create-post" className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:opacity-85">
        + Create Post
      </Link>
    </div>
  )
}

export default Dashboard
