'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    text: "Absolutamente incrível. Mudou a forma como trabalho.",
    author: "Ana Souza",
    role: "Designer"
  },
  {
    text: "A qualidade e o acabamento são impecáveis.",
    author: "Carlos Lima",
    role: "Arquiteto"
  },
  {
    text: "Vale cada centavo. A experiência é única.",
    author: "Mariana Costa",
    role: "Fotógrafa"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
        {/* Background Video Context */}
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-soft-light">
             <video
                src="/videos/video_5.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
            />
        </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-5xl font-semibold text-center mb-16 text-black">
          O que dizem.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, rotateX: 15, y: 30 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100 flex flex-col justify-between h-64"
            >
              <p className="text-lg md:text-xl font-light italic text-gray-700 leading-relaxed">
                "{t.text}"
              </p>
              <div className="mt-6">
                <p className="font-semibold text-black">{t.author}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
