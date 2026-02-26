import { motion } from "motion/react";
import { Users, Heart, Zap, Star, Smile } from "lucide-react";
import { ORGANISMS, JUVENTUDE_IMAGE } from "../constants";

const iconMap = {
  Users: Users,
  Heart: Heart,
  Zap: Zap,
  Star: Star,
  Smile: Smile,
};

export default function Organisms() {
  return (
    <section id="organisms" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Organismos Leigos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Nossa igreja é composta por diversos grupos que trabalham juntos para o crescimento do Reino.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {ORGANISMS.map((organism, index) => {
            const isJuventude = organism.name === "Juventude";
            const Icon = iconMap[organism.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative flex flex-col items-center text-center p-4"
              >
                <div className="mb-8 relative">
                  <div className="w-32 h-32 rounded-full overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-xl transition-all duration-500 group-hover:scale-105">
                    {isJuventude ? (
                      <img
                        src={JUVENTUDE_IMAGE}
                        alt="Juventude"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-red-50 group-hover:text-red-600 transition-colors">
                        <Icon size={40} strokeWidth={1.2} />
                      </div>
                    )}
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-red-600 border border-gray-50">
                    <Icon size={18} strokeWidth={2} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">
                  {organism.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                  {organism.description}
                </p>
                <div className="mt-6 w-8 h-px bg-gray-200 group-hover:w-16 group-hover:bg-red-600 transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

