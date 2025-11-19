import { motion } from 'framer-motion'
import { Download, Play } from 'lucide-react'
import Header from './Header'
import GamerHero from './gamer/GamerHero'
import FeaturesSection from './gamer/FeaturesSection'
import GallerySection from './gamer/GallerySection'
import CommunitySection from './gamer/CommunitySection'



export default function GamerView({ onChangeView, onShowTrailer }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 py-12">
        <Header onChangeView={onChangeView} />
        <GamerHero onShowTrailer={onShowTrailer} />
        <FeaturesSection />
        <GallerySection />
        <CommunitySection />
        
        <footer className="text-center text-sm text-neutral-500 pb-6">
          © SplitForge 2025 — Built with ❤️ for the community
        </footer>
      </div>
    </div>
  )
}

