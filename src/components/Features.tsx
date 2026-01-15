'use client';

import { motion } from 'framer-motion';
import { Cpu, Battery, Wifi } from 'lucide-react';

const features = [
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "Desempenho",
    desc: "Chip de última geração para velocidade incomparável."
  },
  {
    icon: <Battery className="w-8 h-8" />,
    title: "Bateria",
    desc: "Duração para o dia todo, onde quer que você vá."
  },
  {
    icon: <Wifi className="w-8 h-8" />,
    title: "Conectividade",
    desc: "5G ultrarrápido para downloads instantâneos."
  }
];

export default function Features() {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-gray-50 overflow-hidden">

      {/* Video Background / Context */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <video
           src="/videos/video_3.mp4"
           autoPlay
           muted
           loop
           playsInline
           className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-semibold text-center mb-16"
        >
          Potência em cada detalhe.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-blue-600 mb-4 drop-shadow-md">
                {feature.icon}
              </div>
              <h3 className="text-xl font-medium mb-2">{feature.title}</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
