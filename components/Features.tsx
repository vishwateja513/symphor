'use client'

import { useState, useEffect } from 'react'

const features = [
  {
    title: 'Modern Design',
    description: 'Beautiful, responsive design built with Tailwind CSS and modern UI principles.',
    icon: '🎨',
  },
  {
    title: 'TypeScript',
    description: 'Full TypeScript support for better development experience and type safety.',
    icon: '⚡',
  },
  {
    title: 'Next.js 14',
    description: 'Built with the latest Next.js features including App Router and Server Components.',
    icon: '🚀',
  },
  {
    title: 'Performance',
    description: 'Optimized for speed with automatic code splitting and image optimization.',
    icon: '⚡',
  },
  {
    title: 'SEO Ready',
    description: 'Built-in SEO optimization with metadata API and structured data support.',
    icon: '🔍',
  },
  {
    title: 'Developer Experience',
    description: 'Hot reload, ESLint, and Prettier configured for the best development experience.',
    icon: '🛠️',
  },
]

export function Features() {
  const [visibleFeatures, setVisibleFeatures] = useState<number[]>([])

  useEffect(() => {
    const timer = setTimeout(() => {
      features.forEach((_, index) => {
        setTimeout(() => {
          setVisibleFeatures(prev => [...prev, index])
        }, index * 100)
      })
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Symphor?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built with modern technologies and best practices to deliver an exceptional user experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`p-8 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 ${
                visibleFeatures.includes(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
