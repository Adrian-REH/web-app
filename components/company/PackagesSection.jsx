import { motion } from 'framer-motion'
import { Package, Check } from 'lucide-react'
import { packages } from '../../data/packages'

export default function PackagesSection({ onSelectPackage }) {
  return (
    <section className="mb-20">
      <h3 className="text-3xl font-bold text-center mb-4">Paquetes Empresariales</h3>
      <p className="text-center text-neutral-400 mb-12 max-w-2xl mx-auto">
        Elige el paquete que mejor se adapte al tamaño y necesidades de tu equipo
      </p>
      
      <div className="grid md:grid-cols-3 gap-8">
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`relative p-8 rounded-2xl border-2 ${
              pkg.recommended 
                ? 'border-neutral-600 bg-neutral-900' 
                : 'border-neutral-800 bg-neutral-900/50'
            }`}
          >
            {pkg.recommended && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-neutral-700 text-xs font-semibold">
                Recomendado
              </div>
            )}
            
            <div className="mb-6">
              <h4 className="text-2xl font-bold mb-2">{pkg.name}</h4>
              <div className="text-4xl font-bold mb-2">{pkg.price}</div>
              <div className="text-sm text-neutral-400">{pkg.licenses}</div>
            </div>

            <div className="mb-6">
              <div className="text-sm font-semibold mb-3 text-neutral-300">Módulos incluidos:</div>
              <div className="space-y-2">
                {pkg.modules.map((module, j) => (
                  <div key={j} className="text-sm text-neutral-400 flex items-start gap-2">
                    <Package size={16} className="mt-0.5 flex-shrink-0" />
                    <span>{module}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-8 space-y-3">
              {pkg.features.map((feature, j) => (
                <div key={j} className="flex items-start gap-2 text-sm text-neutral-400">
                  <Check size={16} className="mt-0.5 flex-shrink-0 text-neutral-500" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => onSelectPackage(pkg)}
              className={`w-full py-3 rounded-xl font-semibold transition ${
                pkg.recommended
                  ? 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
                  : 'bg-neutral-800 hover:bg-neutral-700'
              }`}
            >
              Solicitar información
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

