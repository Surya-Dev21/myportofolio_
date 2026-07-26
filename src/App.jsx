import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md fixed top-0 w-full z-50">
      <div className="text-2xl font-bold tracking-tighter">
        <span className="text-teal-400"></span>
        Portofolio
        <span className="text-teal-400"></span>
      </div>
      <ul className="hideen md:flex gap-8 font-medium text-sm text-slate-300">
        <li><a href="#beranda" className="hover:text-teal-400 transition-colors">Beranda</a></li>
        <li><a href="#beranda" className="hover:text-teal-400 transition-colors">Tentang</a></li>
        <li><a href="#beranda" className="hover:text-teal-400 transition-colors">Proyek</a></li>
        <li><a href="#beranda" className="hover:text-teal-400 transition-colors">Kontak</a></li>
      </ul>
      </nav>
      <section id="beranda" className="flex flex-col items-center justify-center min-h-screen px-4 pt-32 text-center">
        <p className="text-teal-400 font-medium mb-4 tracking-wide">Halo, perkenalkan saya</p>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-white">Surya Sugiri</h1>
        <h2 className="text-3xl md:text-5xl font-bold text-slate-400 mb-6">Saya membangun antarmuka web.</h2>
        <p className="max-w-2xl text-slate-400 text-lg md:text-xl mb-10 leading-relaxed">Saya seorang Frontend Developer yang bersemangat mempelajari teknologi web modern. Saya fokus menciptakan pengalaman digital yang cepat, responsif, dan mudah digunakan.</p>

        <div className="flex gap-4">
          <a href="#proyek" className="bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold py-3 px-8 rounded-lg transition-colors duration-300">Lihat proyek saya</a>
          <a href="#kontak" className="border border-teal-500 text-teal-400 hover:bg-teal-500/10 font-bold py-3 px-8 rounded-lg transition-colors duration-300">Hubungi saya</a>
        </div>
      </section>
    </div>
  )
}