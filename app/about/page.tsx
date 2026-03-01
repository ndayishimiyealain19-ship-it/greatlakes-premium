import Navbar from "@/components/Navbar";

export default function About() {
  return (
    <main className="bg-black text-white min-h-screen">

      <Navbar />

      <section className="pt-32 pb-20 px-6 text-center">
        <h1 className="text-5xl font-bold text-blue-500">
          About GreatLakes
        </h1>

        <p className="mt-8 max-w-3xl mx-auto text-gray-400 text-lg">
          GreatLakes Web Technology is a digital innovation company focused
          on delivering secure, scalable and high-performance web and financial systems.
          We help institutions modernize operations through technology.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-gray-900 p-8 rounded-2xl">
            <h2 className="text-xl font-semibold">Our Vision</h2>
            <p className="mt-4 text-gray-400">
              To become a leading African technology partner for financial institutions.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl">
            <h2 className="text-xl font-semibold">Our Mission</h2>
            <p className="mt-4 text-gray-400">
              Deliver reliable, secure and innovative digital solutions.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl">
            <h2 className="text-xl font-semibold">Our Values</h2>
            <p className="mt-4 text-gray-400">
              Integrity, innovation, transparency and excellence.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}