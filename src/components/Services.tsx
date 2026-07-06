import { services } from '../data/dummyData';
import { motion } from 'framer-motion';

export default function Services() {
  return (
    <section className="py-32 bg-slate-50 border-t border-slate-200" id="services">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="max-w-3xl mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-950 mb-6 font-heading tracking-tight">
            Engineered for precision.
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-normal leading-relaxed max-w-2xl">
            We abstract away the complexity of digital marketing. Deploy powerful ML models across your entire acquisition pipeline with zero configuration.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-elevated hover-lift group"
            >
              <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center mb-8 group-hover:bg-slate-950 group-hover:border-slate-950 transition-colors duration-300 shadow-sm">
                <service.icon className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors duration-300" strokeWidth={2} />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-3 font-heading tracking-tight">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
