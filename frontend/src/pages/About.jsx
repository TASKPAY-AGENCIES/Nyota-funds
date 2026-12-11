import Navbar from '../components/Navbar'

export default function About() {
  return (
    <>
      <Navbar />
      <section className="min-h-screen px-4 pt-28 pb-16 flex items-center justify-center">
        <div className="max-w-2xl w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-8 text-white">
          <h1 className="text-3xl font-bold mb-4">NYOTA FUND KENYA</h1>
          <p className="text-white/80 leading-relaxed">
            NYOTA Fund is a national financial empowerment initiative designed to
            empower Kenyan youth, entrepreneurs and small businesses by providing
            access to funding opportunities.
          </p>
        </div>
      </section>
    </>
  )
}
