import { motion } from 'framer-motion'
import { Users, BarChart3, Zap } from 'lucide-react'

export default function CompanyHero() {
  const benefits = [
    {
      icon: Users,
      title: 'Formación de Equipos',
      description: 'Capacita a tu equipo en Git, concurrencia, gestión de estados y arquitecturas distribuidas mientras juegan'
    },
    {
      icon: BarChart3,
      title: 'Métricas Reales',
      description: 'Dashboard con analytics detallados sobre el progreso técnico y razonamiento de cada miembro del equipo'
    },
    {
      icon: Zap,
      title: 'Reclutamiento Técnico',
      description: 'Evalúa candidatos mediante métricas de juego que reflejan habilidades técnicas reales'
    }
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-20"
    >
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Formación técnica mediante gamificación</h2>
        <p className="text-xl text-neutral-400">
          SplitForge transforma el aprendizaje de conceptos técnicos complejos en una experiencia inmersiva y medible
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {benefits.map((item, i) => {
          const IconComponent = item.icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl bg-neutral-900 border border-neutral-800"
            >
              <div className="w-12 h-12 rounded-lg bg-neutral-800 flex items-center justify-center mb-4 text-neutral-400">
                <IconComponent size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-neutral-400">{item.description}</p>
            </motion.div>
          )
        })}
      </div>
    </motion.section>
  )
}
