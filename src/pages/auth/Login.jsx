import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    navigate('/admin') // formani yuborgach admin panelga o'tadi
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-4 rounded-2xl bg-white p-8 shadow-xl shadow-indigo-100">
      <h2 className="text-2xl font-bold">Login</h2>
      <input
        type="email"
        placeholder="Email"
        required
        className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-600"
      />
      <input
        type="password"
        placeholder="Password"
        required
        className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-600"
      />
      <button type="submit" className="rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white hover:opacity-85">
        Login
      </button>
    </form>
  )
}

export default Login
