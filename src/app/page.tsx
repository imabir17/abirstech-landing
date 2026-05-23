import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col relative overflow-hidden selection:bg-blue-500/30">
      
      <Header />
      <Hero />
      <ProductGrid />
      
      {/* Footer */}
      <footer className="w-full py-12 text-center text-slate-500 text-sm border-t border-slate-800/50 mt-auto backdrop-blur-md bg-slate-900/50">
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">System Status</a>
        </div>
        <p>© {new Date().getFullYear()} Abir's Tech. All rights reserved.</p>
        <p className="mt-2 text-xs opacity-50">Enterprise Software Solutions</p>
      </footer>
    </main>
  );
}
