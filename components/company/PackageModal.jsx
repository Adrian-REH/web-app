import { motion } from 'framer-motion'
import { X } from 'lucide-react'

export default function PackageModal({ package: pkg, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-neutral-900 rounded-2xl p-8 max-w-md w-full border border-neutral-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold">{pkg.name}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center"
          >
            <X size={18} />
          </button>
        </div>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Nombre de la empresa</label>
            <input
              type="text"
              className="w-full px-4 py-2 rounded-lg bg-neutral-800 border border-neutral-700 focus:border-neutral-600 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email corporativo</label>
            <input
              type="email"
              className="w-full px-4 py-2 rounded-lg bg-neutral-800 border border-neutral-700 focus:border-neutral-600 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Número de empleados</label>
            <input
              type="number"
              className="w-full px-4 py-2 rounded-lg bg-neutral-800 border border-neutral-700 focus:border-neutral-600 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Mensaje (opcional)</label>
            <textarea
              className="w-full px-4 py-2 rounded-lg bg-neutral-800 border border-neutral-700 focus:border-neutral-600 outline-none resize-none"
              rows={3}
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-neutral-100 text-neutral-900 font-semibold hover:bg-neutral-200 transition"
          >
            Solicitar información
          </button>
        </form>
      </motion.div>
    </motion.div>
  )
}
