import { Link } from 'react-router-dom'

function PageNotFount() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-8xl font-extrabold text-indigo-600">404</h1>
      <p className="text-xl font-semibold">Sahifa topilmadi</p>
      <p className="text-gray-500">Siz izlagan sahifa mavjud emas yoki o'chirib tashlangan.</p>
      <Link to="/" className="mt-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:opacity-85">
        Bosh sahifaga qaytish
      </Link>
    </div>
  )
}

export default PageNotFount
