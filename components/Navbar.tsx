"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-xl font-bold text-blue-500">
          GreatLakes
        </h1>

        <div className="space-x-6 hidden md:flex">
          <Link href="/" className="hover:text-blue-400 transition">Home</Link>
          <Link href="/services" className="hover:text-blue-400 transition">Services</Link>
          <Link href="/about" className="hover:text-blue-400 transition">About</Link>
          <Link href="/contact" className="bg-blue-600 px-4 py-2 rounded-xl hover:bg-blue-700 transition">
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}