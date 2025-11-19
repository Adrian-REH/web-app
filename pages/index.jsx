import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import UserTypeSelector from '../components/UserTypeSelector'
import CompanyView from '../components/CompanyView'
import GamerView from '../components/GamerView'
import TrailerModal from '../components/TrailerModal'

export default function Home() {
  const [userType, setUserType] = useState(null)
  const [showTrailer, setShowTrailer] = useState(false)

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setShowTrailer(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  if (!userType) {
    return <UserTypeSelector onSelectType={setUserType} />
  }

  if (userType === 'company') {
    return <CompanyView onChangeView={() => setUserType(null)} />
  }

  return (
    <>
      <GamerView 
        onChangeView={() => setUserType(null)} 
        onShowTrailer={() => setShowTrailer(true)} 
      />
      <AnimatePresence>
        {showTrailer && <TrailerModal onClose={() => setShowTrailer(false)} />}
      </AnimatePresence>
    </>
  )
}
