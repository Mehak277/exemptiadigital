import { ArrowRight, Sparkles, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <div className="container mx-auto px-6 md:px-8 max-w-7xl relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600 mb-8 hover:bg-slate-100 transition-colors cursor-pointer group"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-colors" />
            <span>Introducing Exemptia AI Models v2.0</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[80px] font-bold text-slate-950 tracking-tighter leading-[1.05] mb-8 font-heading"
          >
            Predictive infrastructure <br className="hidden md:block" />
            <span className="text-primary-600">for digital growth.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed font-normal"
          >
            Exemptia provides enterprise-grade SEO and analytics powered by advanced machine learning. Outrank competitors with mathematical certainty.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/contact" className="w-full sm:w-auto px-8 py-3.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium text-[15px] transition-all shadow-md hover:shadow-xl hover:shadow-primary-500/30 flex items-center justify-center gap-2 hover-lift">
              Start optimizing
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#services" className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-50 text-slate-700 rounded-lg font-medium text-[15px] transition-all border border-slate-200 shadow-sm flex items-center justify-center hover-lift">
              Read the documentation
            </a>
          </motion.div>
        </div>

        {/* Hero Image/Abstract Visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 md:mt-28 max-w-5xl mx-auto relative rounded-2xl overflow-hidden border border-slate-200 shadow-elevated bg-slate-50"
        >
          <div className="absolute top-0 left-0 w-full h-12 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center px-4 gap-2 z-20">
            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
            <div className="ml-4 w-64 h-6 bg-slate-100 rounded-md border border-slate-200 hidden sm:block"></div>
          </div>
          <div className="relative pt-12 pb-2 px-2 bg-slate-50">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
              alt="Dashboard Interface" 
              className="w-full h-auto object-cover rounded-xl shadow-sm border border-slate-200"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
