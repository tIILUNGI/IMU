import { motion } from "motion/react";
import { CHURCH_NAME, HERO_IMAGE } from "../constants";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Church Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>


      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="inline-block text-red-500 font-bold tracking-[0.3em] uppercase text-xs mb-6">
            Comunidade de Fé
          </span>
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-8 tracking-tighter leading-[0.9]">
            IMU <br />
            <span className="text-red-600">REDENTOR</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
            Um lugar de fé, esperança e amor no coração do Bairro Prenda. <br className="hidden md:block" />
            Juntos, construindo o Reino de Deus.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="#schedule"
              className="group relative px-10 py-4 bg-red-600 text-white rounded-full font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-red-600/20"
            >
              <span className="relative z-10">Nossos Cultos</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a
              href="#location"
              className="px-10 py-4 bg-white/5 backdrop-blur-xl text-white border border-white/20 rounded-full font-bold hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
            >
              Como Chegar
            </a>
          </div>
        </motion.div>
      </div>


      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
