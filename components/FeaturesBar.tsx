'use client'

import React from 'react'

interface FeatureItemProps {
  icon: React.ReactNode
  text: string
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, text }) => (
  <div className="flex items-center space-x-2">
    {icon}
    <span className="text-[#E0E0E0] text-lg">{text}</span>
  </div>
)

export function FeaturesBar() {
  return (
    <div className="bg-[#4A7A7A] py-6 px-8 flex flex-wrap justify-center items-center space-x-8 md:space-x-16">
      <FeatureItem icon={<span className="text-[#E0E0E0] text-2xl">🌾</span>} text="Gluten-Free" />
      <FeatureItem icon={<span className="text-[#E0E0E0] text-2xl">🌿</span>} text="100% Vegan" />
      <FeatureItem icon={<span className="text-[#E0E0E0] text-2xl">🌱</span>} text="Organic" />
      <FeatureItem icon={<span className="text-[#E0E0E0] text-2xl">⚛️</span>} text="Zero Synthetic Nutrients" />
    </div>
  )
}
