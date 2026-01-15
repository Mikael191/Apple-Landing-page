'use client';

import { motion } from 'framer-motion';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="relative w-full h-20 md:h-24 flex items-center justify-between px-6 md:px-12 bg-white overflow-hidden z-50">
      {/* Video Background / Intro */}
      <div className="absolute inset-0 w-full h-full z-0 opacity-50 pointer-events-none mix-blend-multiply">
        <video
          src="/videos/video_1.mp4"
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      {/* Logo Area - Assuming Video handles the slide-in, but adding a fallback text just in case, or overlaying it */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
        className="relative z-10 text-2xl font-light tracking-tight text-black"
      >
        <span className="font-semibold">Apple</span>Style
      </motion.div>

      {/* Navigation */}
      <nav className="hidden md:flex gap-8 relative z-10">
        {['Produtos', 'Loja', 'Suporte'].map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
          >
            <Link href="#" className="text-sm font-light text-gray-600 hover:text-black transition-colors">
              {item}
            </Link>
          </motion.div>
        ))}
      </nav>

      {/* Icons */}
      <div className="flex items-center gap-4 relative z-10 text-gray-600">
         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="flex gap-4"
          >
            <Search className="w-5 h-5 cursor-pointer hover:text-black transition-colors" />
            <ShoppingBag className="w-5 h-5 cursor-pointer hover:text-black transition-colors" />
            <Menu className="w-5 h-5 md:hidden cursor-pointer hover:text-black transition-colors" />
         </motion.div>
      </div>
    </header>
  );
}
