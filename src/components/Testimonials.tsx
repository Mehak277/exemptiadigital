import { testimonials } from '../data/dummyData';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Testimonials() {
  return (
    <section className="py-32 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl relative z-10">
        <div className="max-w-3xl mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-950 mb-6 font-heading tracking-tight">
            Trusted by industry leaders.
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-normal leading-relaxed max-w-2xl">
            See how visionary marketing teams use our infrastructure to outpace the competition.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white p-8 md:p-10 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full hover:shadow-elevated hover-lift transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-slate-300 mb-6" fill="currentColor" />
              <p className="text-slate-700 text-base leading-relaxed mb-10 flex-grow font-medium">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto border-t border-slate-100 pt-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.author} 
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-sm"
                />
                <div className="flex flex-col">
                  <span className="font-bold text-sm text-slate-950 font-heading">{testimonial.author}</span>
                  <span className="text-xs text-slate-500 font-medium">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
