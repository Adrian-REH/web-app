import { motion } from 'framer-motion'

const modules = [
  {
    name: 'Git Fundamentals',
    description: 'Commits, branches, merges y resolución de conflictos mediante mecánicas de fusión de réplicas'
  },
  {
    name: 'Concurrencia y Sincronización',
    description: 'Gestión de recursos compartidos, race conditions y dead locks en batallas multijugador'
  },
  {
    name: 'Zone Management',
    description: 'Arquitecturas distribuidas y sistemas de control de acceso mediante territorios'
  },
  {
    name: 'State & Skills',
    description: 'Gestión de estado complejo y árboles de decisión mediante el sistema de habilidades'
  }
]

export default function LearningModules() {
  return (
    <section className="mb-20">
      <h3 className="text-3xl font-bold text-center mb-12">Módulos de Aprendizaje</h3>
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {modules.map((module, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-xl bg-neutral-900 border border-neutral-800"
          >
            <h4 className="text-lg font-semibold mb-2">{module.name}</h4>
            <p className="text-neutral-400 text-sm">{module.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
