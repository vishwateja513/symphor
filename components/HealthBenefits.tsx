import React from 'react'
import Image from 'next/image'

interface BenefitItemProps {
  icon: React.ReactNode
  text: string
}

const BenefitItem: React.FC<BenefitItemProps> = ({ icon, text }) => (
  <div className="flex flex-col items-center space-y-3">
    <div className="w-16 h-16 bg-[#2D4A4A] rounded-full flex items-center justify-center">
      {icon}
    </div>
    <span className="text-gray-800 text-sm font-medium text-center">{text}</span>
  </div>
)

export function HealthBenefits() {
  return (
    <section className="py-20">
      {/* Top Section - Health Benefits */}
      <div className="bg-[#F5F5F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            <BenefitItem 
              icon={<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>} 
              text="Increased Energy Levels" 
            />
            <BenefitItem 
              icon={<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>} 
              text="Improved Gut Health" 
            />
            <BenefitItem 
              icon={<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>} 
              text="Boosted Immunity" 
            />
            <BenefitItem 
              icon={<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>} 
              text="Natural Detox" 
            />
            <BenefitItem 
              icon={<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>} 
              text="Daily Nourishment" 
            />
          </div>
        </div>
      </div>

      {/* Bottom Section - Product Message */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            One Scoop. <span className="font-bold">60+ Nutrients.</span> It's That Easy.
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            NeoGreens is built to take the confusion out of wellness. you get the essentials – no synthetic ingredients, harsh formulas, or hidden additives. just smart, science-backed nutrition that respects your time and your trust.
          </p>
          <button className="bg-white border-2 border-gray-800 text-gray-800 px-8 py-3 rounded-full text-lg font-medium hover:bg-gray-800 hover:text-white transition-colors duration-300">
            Coming Soon
          </button>
        </div>
      </div>

      {/* Information Comparison Table */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-serif text-gray-900 text-center mb-12">
            What Makes NeoGreens Different
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
              <thead className="bg-[#2D4A4A] text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Information</th>
                  <th className="px-6 py-4 text-center font-semibold bg-green-700">neogreens</th>
                  <th className="px-6 py-4 text-center font-semibold">Plant-based</th>
                  <th className="px-6 py-4 text-center font-semibold">Animal-based</th>
                  <th className="px-6 py-4 text-center font-semibold">Whey</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Probiotic content</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Organic nutrients</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Scientific backing transparency</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Taste profile</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">✅</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Ingredient sourcing transparency</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Cognitive-enhancing ingredients</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Gut–Brain Axis support</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Avoids questionable fillers (e.g., gums, stevia)</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Sustainability</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Protein quality</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Allergen-free</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Digestibility</td>
                  <td className="px-6 py-4 text-center">✅</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                  <td className="px-6 py-4 text-center">❌</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Simple Image Section */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Image
            src="https://neogreens.com/wp-content/uploads/2025/06/simple.png"
            alt="NeoGreens simple illustration"
            width={800}
            height={400}
            className="mx-auto rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
              What Choosing Better Looks Like
            </h2>
            <p className="text-xl text-gray-600">
              Every Scoop, A Step Towards Better Living.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Testimonial 1 - Krithi Koushal */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-6xl text-gray-300 mb-4">"</div>
              <blockquote className="text-lg font-semibold text-gray-900 mb-4">
                Finally, mental clarity that sticks with just one scoop.
              </blockquote>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Between work and workouts, my mind used to feel fogged by midday. NeoGreens changed the game. Now I'm sharp, calm, and focused even on the toughest days.
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">KK</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Krithi Koushal</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 - Midhun Roy */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-6xl text-gray-300 mb-4">"</div>
              <blockquote className="text-lg font-semibold text-gray-900 mb-4">
                No more bloating, only a lighter, happier gut.
              </blockquote>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                I've tried everything for digestion, but nothing helped like NeoGreens. The probiotics and enzymes are gentle but mighty my stomach feels balanced, refreshed, and energized.
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">MR</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Midhun Roy</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 - Jennifer */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-6xl text-gray-300 mb-4">"</div>
              <blockquote className="text-lg font-semibold text-gray-900 mb-4">
                Reset my routine inside and out.
              </blockquote>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Ditching my multitabs for NeoGreens simplified my mornings. Just one scoop gives me gut support, clean energy, and focus. I feel more grounded and ready to tackle the day.
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">J</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Jennifer</div>
                </div>
              </div>
            </div>

            {/* Testimonial 4 - Rahul Harrison */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-6xl text-gray-300 mb-4">"</div>
              <blockquote className="text-lg font-semibold text-gray-900 mb-4">
                From sluggish to unstoppable.
              </blockquote>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                I was dragged down by sluggish mornings—lack of energy, poor focus, uncomfortable digestion. NeoGreens turned that around. One daily scoop, and I'm more alert, active, and resilient.
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">RH</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Rahul Harrison</div>
                </div>
              </div>
            </div>

            {/* Testimonial 5 - Emily Johnson */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-6xl text-gray-300 mb-4">"</div>
              <blockquote className="text-lg font-semibold text-gray-900 mb-4">
                One scoop, so many wins.
              </blockquote>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Travel, gym, work—NeoGreens travels with me. It's like a reset button: better digestion, clearer mind, and more energy. Finally, a wellness routine that fits my life.
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">EJ</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Emily Johnson</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="bg-[#F5F5F0] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="space-y-8">
              <h2 className="text-5xl md:text-6xl font-serif text-gray-900 leading-tight">
                When You're Ready, <br />
                NeoGreens is Here.
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                One clean, simple habit to help you feel better every day.
              </p>
              <button className="bg-transparent border-2 border-gray-400 text-gray-600 px-8 py-3 rounded-full text-lg font-medium hover:bg-gray-600 hover:text-white hover:border-gray-600 transition-all duration-300">
                Coming Soon
              </button>
            </div>

            {/* Right Side - Product Image with Background */}
            <div className="relative">
              {/* Background organic shape */}
              <svg className="absolute -bottom-8 -right-8 w-[400px] h-[300px] opacity-20" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="#D1D5DB" d="M49.9,-60.9C64.7,-50.7,76.4,-33.9,79.9,-14.9C83.4,4.1,78.7,25.3,67.7,40.9C56.7,56.5,39.4,66.5,20.6,70.7C1.8,74.9,-18.5,73.3,-36.4,65.6C-54.3,57.9,-69.8,44.1,-76.4,26.9C-83,9.7,-80.7,-11.9,-71.7,-29.1C-62.7,-46.3,-47,-59.1,-29.9,-68.1C-12.8,-77.1,5.7,-82.3,21.4,-77.9C37.1,-73.5,47.7,-60.9,49.9,-60.9Z" transform="translate(100 100)" />
              </svg>
              
              <Image
                src="https://neogreens.com/wp-content/uploads/2025/09/Group-4987.png"
                alt="NeoGreens product pouch"
                width={400}
                height={600}
                className="relative z-10 mx-auto lg:mx-0 -rotate-6 hover:rotate-3 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
