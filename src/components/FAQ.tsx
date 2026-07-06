import { useState } from 'react';
import { faqs } from '../data/dummyData';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section className="py-32 bg-white" id="faq">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-950 mb-6 font-heading tracking-tight">
              Questions?
            </h2>
            <p className="text-lg text-slate-500 mb-10 leading-relaxed font-normal">
              Everything you need to know about integrating our predictive models into your workflow.
            </p>
            <div className="hidden lg:block">
              <h3 className="font-bold text-slate-950 text-sm mb-2 uppercase tracking-wide">Enterprise Sales</h3>
              <p className="text-slate-500 text-sm mb-6">Need a custom deployment?</p>
              <a href="#contact" className="inline-flex px-5 py-2.5 bg-slate-50 text-slate-950 border border-slate-200 font-medium text-sm rounded-lg hover:bg-slate-100 transition-colors">
                Contact Sales
              </a>
            </div>
          </div>
          
          <div className="lg:w-2/3">
            <div className="border-t border-slate-200">
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div 
                    key={faq.id} 
                    className="border-b border-slate-200"
                  >
                    <button
                      className="w-full py-6 text-left flex justify-between items-center focus:outline-none group"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                    >
                      <span className={cn(
                        "font-bold font-heading text-lg tracking-tight transition-colors pr-8",
                        isOpen ? "text-slate-950" : "text-slate-600 group-hover:text-slate-950"
                      )}>
                        {faq.question}
                      </span>
                      <div className={cn(
                        "w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-300",
                        isOpen ? "border-slate-950 bg-slate-950 text-white" : "border-slate-200 text-slate-400 group-hover:border-slate-400 group-hover:text-slate-600"
                      )}>
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-8 text-slate-500 leading-relaxed text-sm pr-12">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
