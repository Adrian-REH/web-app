import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

export default function TrailerModal({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-4xl bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative pb-[56.25%] bg-neutral-950">
          <div className="absolute inset-0 flex items-center justify-center text-neutral-600">
            <div className="text-center">
              <Play size={48} className="mx-auto mb-4" />
              <div>Trailer del juego</div>
            </div>
          </div>
        </div>
        <div className="p-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 transition"
          >
            Cerrar
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
