export default function CommunitySection() {
  return (
    <section className="mb-20 p-8 rounded-2xl bg-neutral-900 border border-neutral-800">
      <div className="max-w-3xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-4">Únete a la comunidad</h3>
        <p className="text-neutral-400 mb-6">
          Sé de los primeros en experimentar SplitForge y recibe actualizaciones exclusivas
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="tu@email.com"
            className="flex-1 px-4 py-3 rounded-xl bg-neutral-800 border border-neutral-700 outline-none focus:border-neutral-600"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-neutral-100 text-neutral-900 font-semibold hover:bg-neutral-200 transition"
          >
            Suscribirse
          </button>
        </form>
      </div>
    </section>
  )
}

