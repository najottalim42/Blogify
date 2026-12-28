import { Link, useParams } from 'react-router-dom'
import Postcard from '../../components/Postcard'
import posts from '../../data/posts'
import calendar from '../../assets/icons/calendar.svg'
import user from '../../assets/icons/user.svg'

function PostDetail() {
  const { id } = useParams() // manzildagi raqam: /post/1 => id = "1"
  const findItem = posts.find((item) => item.id === Number(id))

  if (!findItem) {
    return (
      <main className="px-4 py-24 text-center">
        <h2 className="mb-6 text-2xl font-bold">Post not found</h2>
        <Link to="/posts" className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white">
          Back to Posts
        </Link>
      </main>
    )
  }

  const related = posts.filter((item) => item.id !== findItem.id).slice(0, 2)

  return (
    <main>
      <div className="mx-auto max-w-4xl px-4 pt-8">
        <Link to="/posts" className="text-sm font-medium hover:text-indigo-600">
          ← Back to Posts
        </Link>
      </div>

      <article className="mx-auto max-w-4xl px-4 pt-6 pb-20">
        <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
          {findItem.category}
        </span>
        <h1 className="mt-4 mb-4 max-w-xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          {findItem.title}
        </h1>

        <div className="mb-8 flex gap-5 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <img src={user} alt="" className="w-4" />
            {findItem.author}
          </span>
          <span className="flex items-center gap-2">
            <img src={calendar} alt="" className="w-4" />
            {findItem.date}
          </span>
        </div>

        <img
          src={findItem.image}
          alt={findItem.title}
          className="mb-9 aspect-video w-full rounded-xl object-cover shadow-xl"
        />

        <p className="mb-4 text-gray-500">{findItem.intro}</p>

        {findItem.sections.map((section) => (
          <div key={section.title} className="mb-4">
            <h2 className="mb-1 text-2xl font-bold">{section.title}</h2>
            <p className="text-gray-500">{section.text}</p>
          </div>
        ))}
      </article>

      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-bold">Related Posts</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {related.map((item) => (
              <Postcard key={item.id} post={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default PostDetail
