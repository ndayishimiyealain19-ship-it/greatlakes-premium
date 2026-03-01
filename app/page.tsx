import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">

      <Navbar />

      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-6xl font-bold">
          GreatLakes Web Technology
        </h1>

        <p className="mt-4 text-2xl text-blue-500">
          Digital & Financial Web Solutions
        </p>

        <p className="mt-6 max-w-2xl text-gray-400 text-lg">
          We engineer secure, scalable and high-performance web and financial
          systems for modern institutions across Africa and beyond.
        </p>
      </section>

    </main>
  );
}