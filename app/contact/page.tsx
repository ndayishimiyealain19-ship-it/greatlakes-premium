import Navbar from "@/components/Navbar";

export default function Contact() {
  return (
    <main className="bg-black text-white min-h-screen">

      <Navbar />

      <section className="pt-32 pb-20 px-6 text-center">
        <h1 className="text-5xl font-bold text-blue-500">
          Contact Us
        </h1>

        <p className="mt-6 text-gray-400">
          Let’s discuss your next digital or financial technology project.
        </p>

        <div className="mt-12 max-w-2xl mx-auto bg-gray-900 p-8 rounded-2xl">

          <form className="flex flex-col gap-6">

            <input
              type="text"
              placeholder="Your Name"
              className="p-3 rounded-lg bg-black border border-gray-700 focus:outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="p-3 rounded-lg bg-black border border-gray-700 focus:outline-none"
            />

            <textarea
              placeholder="Your Message"
              rows={4}
              className="p-3 rounded-lg bg-black border border-gray-700 focus:outline-none"
            />

            <button
              type="submit"
              className="bg-blue-600 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Send Message
            </button>

          </form>

        </div>
      </section>

    </main>
  );
}