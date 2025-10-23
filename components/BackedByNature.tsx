import Image from 'next/image'

export function BackedByNature() {
  return (
    <section className="py-20 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-serif text-gray-900 leading-tight">
              Backed by Nature. Built for Your Routine.
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed max-w-lg">
              NeoGreens goes where you go - from home to the office to the gym. One scoop a day will help you overcome all your wellness roadblocks with ease.
            </p>
            <button className="bg-white border-2 border-gray-800 text-gray-800 px-8 py-3 rounded-full text-lg font-medium hover:bg-gray-800 hover:text-white transition-colors duration-300">
              Coming Soon
            </button>
            
            {/* Product Image with Background Graphics */}
            <div className="relative mt-12">
              <Image
                src="https://neogreens.com/wp-content/uploads/2025/09/Group-4987.png"
                alt="NeoGreens product pouch"
                width={400}
                height={600}
                className="relative z-10 mx-auto lg:mx-0 -rotate-6"
              />
              {/* Organic shapes behind the pouch */}
              <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-20" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="#D1D5DB" d="M49.9,-60.9C64.7,-50.7,76.4,-33.9,79.9,-14.9C83.4,4.1,78.7,25.3,67.7,40.9C56.7,56.5,39.4,66.5,20.6,70.7C1.8,74.9,-18.5,73.3,-36.4,65.6C-54.3,57.9,-69.8,44.1,-76.4,26.9C-83,9.7,-80.7,-11.9,-71.7,-29.1C-62.7,-46.3,-47,-59.1,-29.9,-68.1C-12.8,-77.1,5.7,-82.3,21.4,-77.9C37.1,-73.5,47.7,-60.9,49.9,-60.9Z" transform="translate(100 100)" />
              </svg>
            </div>
          </div>

          {/* Right Column - Feature Cards */}
          <div className="space-y-8">
            {/* Card 1: Feel Foggy or Unfocused? */}
            <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#4A7A7A] rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Feel Foggy or Unfocused?</h3>
                  <p className="text-gray-700">Designed to support mental clarity with B12 and adaptogens.</p>
                </div>
              </div>
              <div className="relative h-48 rounded-lg overflow-hidden">
                <Image
                  src="https://neogreens.com/wp-content/uploads/2025/09/Image-1-3.png"
                  alt="Person holding a green smoothie"
                  width={600}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 2: Bloating or Indigestion? */}Links
            <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#4A7A7A] rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Bloating or Indigestion?</h3>
                  <p className="text-gray-700">Aids digestion with probiotics and digestive enzymes.</p>
                </div>
              </div>
              <div className="relative h-48 rounded-lg overflow-hidden">
                <Image
                  src="https://neogreens.com/wp-content/uploads/2025/09/Image-2.png"
                  alt="Person holding a green smoothie"
                  width={600}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
