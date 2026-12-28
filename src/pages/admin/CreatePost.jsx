import { useState } from 'react'

function CreatePost() {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Technology')
  const [content, setContent] = useState('')
  const [saved, setSaved] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // Hozircha serverga yuborilmaydi, faqat forma tozalanadi
    setSaved(true)
    setTitle('')
    setContent('')
  }

  return (
    <div className="max-w-2xl">
      <h1 className="mb-8 text-3xl font-bold">Create Post</h1>

      {saved && (
        <p className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Post saqlandi!
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl bg-white p-6 shadow-sm">
        <input
          type="text"
          placeholder="Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-600"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-600"
        >
          <option>Technology</option>
          <option>Productivity</option>
          <option>Design</option>
        </select>

        <textarea
          placeholder="Content"
          required
          rows="6"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-600"
        />

        <button type="submit" className="rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white hover:opacity-85">
          Save Post
        </button>
      </form>
    </div>
  )
}

export default CreatePost
