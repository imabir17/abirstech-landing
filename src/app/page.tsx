import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col relative overflow-hidden selection:bg-blue-500/30">
      {/* Subtle Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[500px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-full max-w-md h-[400px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />
      
      {/* Header */}
      <header className="w-full p-6 flex justify-between items-center max-w-6xl mx-auto">
        <div className="font-bold text-xl tracking-tighter">Abir's Tech.</div>
        <a href="mailto:support@abirstech.store" className="text-sm text-slate-400 hover:text-white transition-colors">
          Contact
        </a>
      </header>

      <Hero />
      <ProductGrid />
      
      {/* Footer */}
      <footer className="w-full py-8 text-center text-slate-600 text-sm border-t border-slate-800/50 mt-auto">
        <p>© {new Date().getFullYear()} Abir's Tech. All rights reserved.</p>
        <p className="mt-2 text-xs">Built late at night.</p>
      </footer>
    </main>
  );
}
