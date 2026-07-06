import { statistics } from '../data/dummyData';
import { motion } from 'framer-motion';

export default function Statistics() {
  return (
    <section className="py-20 bg-white border-b border-slate-200 relative">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {statistics.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col border-l border-slate-200 pl-6"
            >
              <div className="text-4xl md:text-5xl font-bold text-slate-950 mb-2 font-heading tracking-tighter">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
