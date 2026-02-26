import { motion } from "motion/react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { SCHEDULE } from "../constants";

export default function Schedule() {
  return (
    <section id="schedule" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Nossos Cultos e Atividades
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Junte-se a nós em nossos momentos de adoração, oração e comunhão.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SCHEDULE.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                  <Calendar size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{item.day}</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <Clock size={18} className="text-red-500" />
                  <span className="font-medium">{item.time}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-800">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                  <span className="font-semibold">{item.activity}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
