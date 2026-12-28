import { Link } from 'react-router-dom'
import Hero from '../../components/Hero'
import FeatureCard from '../../components/FeatureCard'
import Postcard from '../../components/Postcard'
import posts from '../../data/posts'
import fast from '../../assets/icons/fast.svg'
import secure from '../../assets/icons/secure.svg'
import manage from '../../assets/icons/manage.svg'

function Home() {
  return (
    <main>
      <Hero />

      <section className="px-4 py-16 text-center md:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold">Why Choose Blogify?</h2>
          <p className="mx-auto mt-3 mb-14 max-w-2xl text-gray-500">
            Built with modern technologies and best practices to provide the best blogging experience.
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            <FeatureCard icon={fast} title="Fast" text="Lightning-fast performance with modern web technologies for the best reading experience." />
            <FeatureCard icon={secure} title="Secure" text="Your data is protected with industry-standard security practices and encryption." />
            <FeatureCard icon={manage} title="Easy to Manage" text="Intuitive admin dashboard makes content management effortless and enjoyable." />
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-16 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">Latest Posts</h2>
              <p className="text-gray-500">Check out our most recent articles</p>
            </div>
            <Link to="/posts" className="rounded-lg border border-gray-200 bg-white px-5 py-2 text-sm font-semibold hover:bg-gray-50">
              View All →
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* faqat birinchi 3 ta post */}
            {posts.slice(0, 3).map((post) => (
              <Postcard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
