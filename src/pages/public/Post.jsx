import { useState } from 'react'
import Postcard from '../../components/Postcard'
import posts from '../../data/posts'
import searchIcon from '../../assets/icons/search.svg'

const categories = ['All', 'Technology', 'Productivity', 'Design']

function Post() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  // qidiruv va kategoriya bo'yicha saralash
  const filtered = posts.filter((post) => {
    const sameCategory = category === 'All' || post.category === category
    const sameTitle = post.title.toLowerCase().includes(search.toLowerCase())
    return sameCategory && sameTitle
  })

  return (
    <main>
      <section className="bg-linear-to-br from-indigo-50 to-purple-50 px-4 py-20 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Explore Our Posts</h1>
        <p className="mt-3 text-lg text-gray-500">
          Discover amazing content from talented writers across various topics
        </p>

        <div className="relative mx-auto mt-8 max-w-xl">
          <img src={searchIcon} alt="" className="absolute top-3.5 left-4 w-4.5" />
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-3 pr-4 pl-11 text-sm outline-none focus:border-indigo-600"
          />
        </div>
      </section>

      <section className="mx-auto min-h-[500px] max-w-6xl px-4 py-16">
        <div className="mx-auto mb-8 flex w-fit flex-wrap rounded-lg bg-gray-100 p-1">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={
                category === item
                  ? 'rounded-md bg-white px-5 py-2 text-sm font-medium shadow-sm'
                  : 'rounded-md px-5 py-2 text-sm font-medium text-gray-500'
              }
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {filtered.map((post) => (
            <Postcard key={post.id} post={post} />
          ))}
        </div>

        {filtered.length === 0 && <p className="text-center text-gray-500">No posts found.</p>}
      </section>
    </main>
  )
}

export default Post
