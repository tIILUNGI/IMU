import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { LOCATION, CHURCH_NAME } from "../constants";

export default function Location() {
  return (
    <section id="location" className="py-24 bg-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">
              Onde Estamos
            </h2>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-red-600 rounded-2xl">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Endereço</h4>
                  <p className="text-gray-400 text-lg">
                    {LOCATION.address}<br />
                    {LOCATION.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 bg-white/10 rounded-2xl">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Horário de Atendimento</h4>
                  <p className="text-gray-400 text-lg">
                    Segunda a Sexta: 09h00 - 17h00<br />
                    Sábado: 06h00 - 12h00
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-white/5 rounded-3xl border border-white/10">
              <h4 className="text-xl font-bold mb-4">Venha nos visitar!</h4>
              <p className="text-gray-400 leading-relaxed">
                Estamos localizados no Bairro Prenda, prontos para receber você e sua família com alegria e amor cristão.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Placeholder for a map */}
            <img
              src="https://picsum.photos/seed/map/800/800?grayscale"
              alt="Map Placeholder"
              className="w-full h-full object-cover opacity-50"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-red-600 p-6 rounded-full shadow-lg animate-pulse">
                <MapPin size={48} />
              </div>
            </div>
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/80 backdrop-blur-md rounded-2xl border border-white/10">
              <p className="text-sm font-medium uppercase tracking-widest text-red-500 mb-2">Localização Exata</p>
              <p className="text-white font-bold">{LOCATION.address}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
