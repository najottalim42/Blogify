import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    navigate('/admin') // formani yuborgach admin panelga o'tadi
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold">Welcome Back</h1>
      <p className="mt-1 mb-6 text-gray-500">Enter your credentials to access your account</p>

      <label className="mb-2 block text-sm font-medium">Email</label>
      <input
        type="email"
        placeholder="name@example.com"
        required
        className="mb-5 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-600"
      />

      <label className="mb-2 block text-sm font-medium">Password</label>
      <input
        type="password"
        placeholder="••••••••"
        required
        className="mb-6 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-600"
      />

      <button type="submit" className="w-full rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 hover:opacity-85">
        Login
      </button>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don't have an account? <span className="cursor-pointer font-medium text-indigo-600">Sign up</span>
      </p>
    </form>
  )
}

export default Login