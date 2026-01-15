'use client';

import { motion } from 'framer-motion';

export default function ProductUsage() {
  return (
    <section className="w-full py-24 bg-white flex flex-col items-center">
      <div className="max-w-7xl mx-auto px-6 w-full text-center mb-12">
        <motion.h2
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           transition={{ duration: 1 }}
           viewport={{ once: true }}
           className="text-3xl md:text-5xl font-semibold mb-6"
        >
          Feito para a vida real.
        </motion.h2>
        <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto">
          Intuitivo. Poderoso. Projetado para se adaptar ao seu fluxo.
        </p>
      </div>

      <div className="w-full max-w-6xl px-6">
        <motion.div
           initial={{ scale: 0.95, opacity: 0 }}
           whileInView={{ scale: 1, opacity: 1 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="rounded-3xl overflow-hidden shadow-2xl"
        >
          <video
            src="/videos/video_4.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
