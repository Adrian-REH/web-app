import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './Header'
import CompanyHero from './company/CompanyHero'
import LearningModules from './company/LearningModules'
import PackagesSection from './company/PackagesSection'
import CustomPackageCTA from './company/CustomPackageCTA'
import PackageModal from './company/PackageModal'
import StatisticsModule from './company/StatisticsModule'

export default function CompanyView({ onChangeView }) {
  const [selectedPackage, setSelectedPackage] = useState(null)

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 py-12">
        <Header onChangeView={onChangeView} />
        <CompanyHero />
        <LearningModules />
        <StatisticsModule />
        <PackagesSection onSelectPackage={setSelectedPackage} />
        <CustomPackageCTA />
        
        <footer className="text-center text-sm text-neutral-500 pb-6">
          © SplitForge 2025 — Transformando la formación técnica
        </footer>
      </div>

      <AnimatePresence>
        {selectedPackage && (
          <PackageModal 
            package={selectedPackage} 
            onClose={() => setSelectedPackage(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  )
}
