// Next.js 14 Animated Coming-Soon Page for Brand FAUX
import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen w-full text-white flex flex-col items-center justify-between p-10 relative overflow-hidden bg-black">

      {/* Animated Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_70%)] animate-pulse-slow" />
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-950 opacity-70 animate-gradient-move" />

      {/* Logo */}
      <header className="z-10 mt-10 text-center animate-fade-in">
        <h1 className="text-7xl font-extrabold tracking-tight">BRAND FAUX</h1>
        <p className="mt-3 text-base opacity-60 tracking-wide">
          Minimal • Fluid • Effortless
        </p>
      </header>

      {/* Center Message */}
      <section className="z-10 flex flex-col items-center text-center px-6 animate-fade-in delay-200">
        <h2 className="text-4xl md:text-5xl font-semibold max-w-2xl">
          Coming Soon
        </h2>
        <p className="mt-4 max-w-xl opacity-70 text-lg">
          A flexible, fluid clothing line designed for movement and modern minimalism.
        </p>
      </section>

      {/* Social Icons */}
      <div className="flex gap-6 mb-16 z-10 animate-fade-in delay-500">
        <a href="https://www.instagram.com/brand.faux/#" className="hover:opacity-50 transition"><Instagram size={28} /></a>
        <a href="https://www.instagram.com/brand.faux/#" className="hover:opacity-50 transition"><Facebook size={28} /></a>
        <a href="https://www.instagram.com/brand.faux/#" className="hover:opacity-50 transition"><Twitter size={28} /></a>
        <a href="https://www.instagram.com/brand.faux/#" className="hover:opacity-50 transition"><Youtube size={28} /></a>
      </div>

      {/* Footer */}
      <footer className="z-10 text-xs opacity-50 pb-4 animate-fade-in delay-700">
        © {new Date().getFullYear()} FAUX. All Rights Reserved.
      </footer>
    </main>
  );
}
