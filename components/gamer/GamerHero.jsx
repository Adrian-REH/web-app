import { motion } from 'framer-motion'
import { Download, Play } from 'lucide-react'

export default function GamerHero({ onShowTrailer }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-5xl md:text-6xl font-bold mb-6">SplitForge</h2>
        <p className="text-xl text-neutral-400 mb-8 leading-relaxed">
          Un MMORPG medieval de rol y estrategia con vista isométrica. Combina entretenimiento con mecánicas basadas en Git, donde cada acción es un commit y cada zona un repositorio.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <motion.a
            href="https://drive.google.com/uc?export=download&id=155RhDxlrRPfWjgkVg3lgZrOx99u0Yfhm"
            download
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-neutral-100 text-neutral-900 font-bold hover:bg-neutral-200 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Download size={20} />
            <span>Descargar Ahora</span>
          </motion.a>

          
          <motion.button
            onClick={onShowTrailer}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 border-neutral-700 hover:bg-neutral-900 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Play size={20} />
            <span>Ver Trailer</span>
          </motion.button>
        </div>

        <div className="space-y-2 text-sm text-neutral-500">
          <div>Plataformas: PC</div>
          <div>Estado: Early Access</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl"
      >
        <div className="relative h-96 bg-neutral-900">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-5/6 h-72 rounded-xl bg-neutral-800 shadow-xl flex items-center justify-center">
              <iframe
                src="https://drive.google.com/file/d/1dmCaqOmfgSJ9j-WKOJ9Lw6iz7HHG9WlG/preview"
                width="100%"
                height="600"
                allow="autoplay; encrypted-media"
                class="max-w-full max-h-[80vh] rounded-lg shadow-2xl"
              ></iframe>

            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

