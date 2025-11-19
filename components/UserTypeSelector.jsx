import { motion } from 'framer-motion'
import { Building2, Gamepad2, ChevronRight } from 'lucide-react'
import Logo from './Logo'

export default function UserTypeSelector({ onSelectType }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-neutral-800 mb-6">
            <Logo size={32} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-neutral-100">SplitForge</h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Un MMORPG medieval donde cada acción es un commit y cada zona un repositorio
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-2xl font-semibold text-center mb-8 text-neutral-300">¿Cómo quieres usar SplitForge?</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <motion.button
              onClick={() => onSelectType('company')}
              className="group relative p-8 rounded-2xl bg-neutral-900 border-2 border-neutral-800 hover:border-neutral-700 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-xl bg-neutral-800 flex items-center justify-center mb-4 group-hover:bg-neutral-750 transition-colors">
                  <Building2 size={32} className="text-neutral-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-neutral-100">Empresa IT</h3>
                <p className="text-neutral-400 mb-4">
                  Forma y evalúa a tu equipo técnico mientras juegan
                </p>
                <div className="flex items-center gap-2 text-sm text-neutral-500">
                  <span>Ver paquetes empresariales</span>
                  <ChevronRight size={16} />
                </div>
              </div>
            </motion.button>

            <motion.button
              onClick={() => onSelectType('gamer')}
              className="group relative p-8 rounded-2xl bg-neutral-900 border-2 border-neutral-800 hover:border-neutral-700 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-xl bg-neutral-800 flex items-center justify-center mb-4 group-hover:bg-neutral-750 transition-colors">
                  <Gamepad2 size={32} className="text-neutral-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-neutral-100">Jugador</h3>
                <p className="text-neutral-400 mb-4">
                  Disfruta de un RPG único con mecánicas innovadoras
                </p>
                <div className="flex items-center gap-2 text-sm text-neutral-500">
                  <span>Explorar el juego</span>
                  <ChevronRight size={16} />
                </div>
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
