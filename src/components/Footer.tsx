'use client';

import { motion } from 'framer-motion';
import { Twitter, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-white pt-16 pb-8 overflow-hidden">

      {/* Decorative Video Element at Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-32 opacity-10 pointer-events-none">
         <video
            src="/videos/video_6.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
        />
      </div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 relative z-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-gray-100 pb-12">
           <div>
              <h3 className="font-semibold text-lg mb-4">Loja</h3>
              <ul className="space-y-2 text-sm text-gray-500 font-light">
                 <li><Link href="#" className="hover:text-black hover:underline">Mac</Link></li>
                 <li><Link href="#" className="hover:text-black hover:underline">iPad</Link></li>
                 <li><Link href="#" className="hover:text-black hover:underline">iPhone</Link></li>
              </ul>
           </div>
           <div>
              <h3 className="font-semibold text-lg mb-4">Serviços</h3>
              <ul className="space-y-2 text-sm text-gray-500 font-light">
                 <li><Link href="#" className="hover:text-black hover:underline">Apple Music</Link></li>
                 <li><Link href="#" className="hover:text-black hover:underline">Apple TV+</Link></li>
                 <li><Link href="#" className="hover:text-black hover:underline">iCloud</Link></li>
              </ul>
           </div>
           <div>
              <h3 className="font-semibold text-lg mb-4">Conta</h3>
              <ul className="space-y-2 text-sm text-gray-500 font-light">
                 <li><Link href="#" className="hover:text-black hover:underline">Gerenciar ID Apple</Link></li>
                 <li><Link href="#" className="hover:text-black hover:underline">Conta da Apple Store</Link></li>
                 <li><Link href="#" className="hover:text-black hover:underline">iCloud.com</Link></li>
              </ul>
           </div>
           <div>
              <h3 className="font-semibold text-lg mb-4">Sobre</h3>
              <p className="text-sm text-gray-500 font-light mb-4">
                 Compromisso com a inovação e o design sustentável.
              </p>
              <div className="flex gap-4 text-gray-400">
                 <Twitter className="w-5 h-5 hover:text-black cursor-pointer transition-colors" />
                 <Instagram className="w-5 h-5 hover:text-black cursor-pointer transition-colors" />
                 <Facebook className="w-5 h-5 hover:text-black cursor-pointer transition-colors" />
              </div>
           </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-light">
           <p>Copyright © 2024 Apple Style Inc. Todos os direitos reservados.</p>
           <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:underline">Política de Privacidade</Link>
              <Link href="#" className="hover:underline">Termos de Uso</Link>
              <Link href="#" className="hover:underline">Vendas e Reembolsos</Link>
           </div>
        </div>
      </motion.div>
    </footer>
  );
}
