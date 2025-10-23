'use client'

import Image from 'next/image'
import Link from 'next/link'

export function Header() {
  return (
    <header className="bg-[#2D4A4A] py-4 px-8 flex justify-between items-center">
      <div className="flex items-center">
        <Link href="/" className="flex items-center">
          <Image
            src="https://neogreens.com/wp-content/uploads/2025/06/neogreens-logo.svg"
            alt="neogreens logo"
            width={120}
            height={30}
            className="h-auto"
          />
        </Link>
      </div>
      <nav className="flex space-x-6 items-center">
        <Link href="/about" className="text-[#E0E0E0] hover:text-white transition-colors text-lg">
          About Us
        </Link>
        <Link href="/contact" className="text-[#E0E0E0] hover:text-white transition-colors text-lg">
          Contact Us
        </Link>
        <button className="bg-[#C0C0C0] text-[#404040] px-5 py-2 rounded-full text-lg font-medium hover:bg-gray-300 transition-colors cursor-not-allowed">
          Coming Soon
        </button>
      </nav>
    </header>
  )
}
