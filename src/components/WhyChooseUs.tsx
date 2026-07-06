import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  const benefits = [
    { title: "Proprietary Models", text: "Trained on billions of data points." },
    { title: "Predictive Engines", text: "Anticipate algorithmic shifts before they happen." },
    { title: "Automated Scale", text: "On-page optimization across millions of URLs." },
    { title: "Transparent ROI", text: "Real-time telemetry and attribution tracking." }
  ];

  return (
    <section className="py-32 bg-white border-t border-slate-200" id="about">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          <div className="lg:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl md:text-5xl font-bold text-slate-950 mb-6 font-heading tracking-tight"
            >
              The new standard for growth.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg text-slate-500 mb-12 leading-relaxed"
            >
              We engineer growth. By combining computational creativity with mathematical precision, our infrastructure outperforms traditional agencies by an order of magnitude.
            </motion.p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + (index * 0.1), ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col"
                >
                  <span className="text-slate-950 font-bold mb-1 tracking-tight text-sm uppercase">{benefit.title}</span>
                  <span className="text-slate-500 text-sm leading-relaxed">{benefit.text}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/2 w-full"
          >
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-elevated bg-slate-50">
              <img 
                src="https://images.unsplash.com/photo-1618044733300-9472054094ee?q=80&w=2071&auto=format&fit=crop" 
                alt="Abstract AI Data Visualization" 
                className="w-full h-[400px] md:h-[500px] object-cover opacity-90"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
