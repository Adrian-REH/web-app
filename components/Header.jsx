import Logo from './Logo'

export default function Header({ onChangeView }) {
  return (
    <header className="flex items-center justify-between mb-16">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-neutral-800 flex items-center justify-center">
          <Logo />
        </div>
        <h1 className="text-xl font-semibold">SplitForge</h1>
      </div>
      <button 
        onClick={onChangeView}
        className="px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 transition text-sm"
      >
        Cambiar vista
      </button>
    </header>
  )
}