import { motion } from 'framer-motion'

const features = [
  {
    title: 'Cambio de Clase en Tiempo Real',
    description: 'Alterna entre réplicas usando TAB. El arma define la clase con cooldown estratégico.'
  },
  {
    title: 'Sistema de Zonas Git',
    description: 'Cada zona es un repositorio. Captura territorios y gestiona control points.'
  },
  {
    title: 'Fusión de Réplicas',
    description: 'Combina experiencia y equipamiento mediante merge. Solo la réplica activa progresa.'
  }
]

export default function FeaturesSection() {
  return (
    <section className="mb-32">
      <h3 className="text-3xl font-bold text-center mb-12">Características Principales</h3>
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-xl bg-neutral-900 border border-neutral-800"
          >
            <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
            <p className="text-neutral-400">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
