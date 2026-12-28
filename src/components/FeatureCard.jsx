function FeatureCard({ icon, title, text }) {
  return (
    <div className="rounded-2xl border border-gray-100 p-8 text-left shadow-sm">
      <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-indigo-50">
        <img src={icon} alt="" />
      </div>
      <h3 className="mb-2 text-lg font-bold">{title}</h3>
      <p className="text-gray-500">{text}</p>
    </div>
  )
}

export default FeatureCard
