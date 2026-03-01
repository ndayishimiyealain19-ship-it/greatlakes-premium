import Navbar from "@/components/Navbar";

export default function Services() {
  return (
    <main className="bg-black text-white min-h-screen">

      <Navbar />

      <section className="pt-32 pb-20 px-6 text-center">
        <h1 className="text-5xl font-bold text-blue-500">
          Our Services
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-gray-400">
          We provide enterprise-grade digital and financial technology solutions
          tailored for institutions, startups, and growing businesses.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">

          <div className="bg-gray-900 p-8 rounded-2xl">
            <h2 className="text-xl font-semibold">Web Engineering</h2>
            <p className="mt-4 text-gray-400">
              Corporate websites, enterprise platforms, SaaS applications.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl">
            <h2 className="text-xl font-semibold">Financial Systems</h2>
            <p className="mt-4 text-gray-400">
              Microfinance systems, loan management, reporting dashboards.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl">
            <h2 className="text-xl font-semibold">Cloud & Security</h2>
            <p className="mt-4 text-gray-400">
              Secure deployments, cloud infrastructure, cybersecurity solutions.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}