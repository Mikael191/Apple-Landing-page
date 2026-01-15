'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center bg-white overflow-hidden">

      {/* Product Video */}
      <div className="w-full max-w-4xl aspect-video relative">
        <video
          src="/videos/video_2.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-contain"
        />
        {/* Overlay gradient to blend edges if video isn't perfect white */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white opacity-20 pointer-events-none"></div>
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.5 }}
           className="mt-[40vh] text-center"
        >
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter text-black mb-4">
             O Novo Padrão.
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 font-light mb-8">
            Simplesmente revolucionário.
          </p>
        </motion.div>
      </div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2 }} // Delayed to appear after video 'intro'
        className="absolute bottom-20 z-10"
      >
        <button className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95">
          Compre Agora
        </button>
      </motion.div>
    </section>
  );
}
