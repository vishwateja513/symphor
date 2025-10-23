import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative flex items-center justify-center min-h-[calc(100vh-80px)] overflow-hidden bg-[#2D4A4A]">
      {/* Background organic shapes */}
      <div className="absolute top-0 left-0 w-full h-full">
        <svg className="absolute top-1/4 left-0 w-[600px] h-[400px] opacity-20" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#4A7A7A" d="M49.9,-60.9C64.7,-50.7,76.4,-33.9,79.9,-14.9C83.4,4.1,78.7,25.3,67.7,40.9C56.7,56.5,39.4,66.5,20.6,70.7C1.8,74.9,-18.5,73.3,-36.4,65.6C-54.3,57.9,-69.8,44.1,-76.4,26.9C-83,9.7,-80.7,-11.9,-71.7,-29.1C-62.7,-46.3,-47,-59.1,-29.9,-68.1C-12.8,-77.1,5.7,-82.3,21.4,-77.9C37.1,-73.5,47.7,-60.9,49.9,-60.9Z" transform="translate(100 100)" />
        </svg>
        <svg className="absolute bottom-0 right-0 w-[800px] h-[600px] opacity-20" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#4A7A7A" d="M50.9,-60.9C64.7,-50.7,76.4,-33.9,79.9,-14.9C83.4,4.1,78.7,25.3,67.7,40.9C56.7,56.5,39.4,66.5,20.6,70.7C1.8,74.9,-18.5,73.3,-36.4,65.6C-54.3,57.9,-69.8,44.1,-76.4,26.9C-83,9.7,-80.7,-11.9,-71.7,-29.1C-62.7,-46.3,-47,-59.1,-29.9,-68.1C-12.8,-77.1,5.7,-82.3,21.4,-77.9C37.1,-73.5,47.7,-60.9,49.9,-60.9Z" transform="translate(100 100)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between py-16">
        {/* Left Content */}
        <div className="text-left md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-6xl md:text-7xl font-serif text-[#E0E0E0] leading-tight mb-6">
            Here's to the New <br /> You
          </h1>
          <p className="text-xl md:text-2xl text-[#E0E0E0] mb-8 max-w-md">
            One scoop of NeoGreens delivers 60+ nutrients—gentle, everyday support you can feel.
          </p>
          <button className="bg-[#C0C0C0] text-[#404040] px-8 py-3 rounded-full text-xl font-medium hover:bg-gray-300 transition-colors cursor-not-allowed">
            Coming Soon
          </button>
        </div>

        {/* Right Content - Product Image */}
        <div className="md:w-1/2 flex justify-center relative">
          {/* Small checkmark/flourish */}
          <span className="absolute -top-10 right-1/4 text-[#E0E0E0] text-5xl transform rotate-12">
            ✓
          </span>
          <Image
            src="https://neogreens.com/wp-content/uploads/2025/09/Group-4987.png"
            alt="NeoGreens product pouch"
            width={450}
            height={600}
            className="object-contain transform rotate-3 hover:rotate-0 transition-transform duration-300"
          />
        </div>
      </div>
    </section>
  )
}
