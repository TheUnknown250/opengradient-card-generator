import CardGenerator from "@/components/CardGenerator"
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
      {/* Animated background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      </div>

      {/* Logo in top left */}
      <div className="fixed top-6 left-6 z-50 animate-fade-in">
        <div className="relative w-14 h-14 rounded-full overflow-hidden shadow-lg ring-2 ring-indigo-500/50">
          <Image
            src="/logo.jpg"
            alt="OpenGradient"
            width={56}
            height={56}
            className="object-cover"
          />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            OpenGradient Card
          </h1>
          <p className="text-lg text-slate-400">
            Premium Community Member Badge Generator
          </p>
          <div className="group relative overflow-hidden">
            <div className="transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
              <span className="text-sm text-indigo-300/80 hover:text-indigo-300 transition-colors">
                Designed and built by Pharst for OpenGradient community
              </span>
            </div>
          </div>
        </div>

        {/* Card Generator Component */}
        <CardGenerator />

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-slate-500 animate-fade-in animation-delay-400">
          <p>© 2026 OpenGradient Community. All rights reserved.</p>
        </footer>
      </div>
    </main>
  )
}
