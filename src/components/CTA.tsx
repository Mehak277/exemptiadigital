import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section className="py-24 bg-white" id="contact">
      <div className="container mx-auto px-6 md:px-8 max-w-5xl">
        <div className="bg-primary-600 rounded-3xl p-10 md:p-16 text-center shadow-elevated relative overflow-hidden">
          {/* Subtle glow effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[1px] bg-gradient-to-r from-transparent via-primary-300 to-transparent opacity-50"></div>
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary-400 rounded-full blur-[80px] opacity-50 pointer-events-none"></div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6 font-heading tracking-tight relative z-10"
          >
            Start scaling today.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-primary-100 mb-10 max-w-xl mx-auto font-normal relative z-10"
          >
            Deploy Exemptia's infrastructure to automate your growth. Connect your domain and see predictive insights in minutes.
          </motion.p>
          
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto relative z-10"
            onSubmit={(e) => e.preventDefault()}
          >
            <input 
              type="url" 
              placeholder="exemptiadigital.online" 
              className="flex-grow px-4 py-3 rounded-lg bg-black/20 border border-primary-500/50 text-white placeholder:text-primary-200 focus:outline-none focus:ring-1 focus:ring-white focus:border-white transition-all text-sm"
              required
            />
            <button 
              type="submit" 
              className="px-6 py-3 bg-white hover:bg-slate-50 text-primary-700 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap h-[46px] hover-lift shadow-sm"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.form>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 text-xs text-primary-200 relative z-10 flex items-center justify-center gap-4"
          >
            <span className="flex items-center gap-1.5"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg> No credit card required</span>
            <span className="flex items-center gap-1.5"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg> 14-day free trial</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
