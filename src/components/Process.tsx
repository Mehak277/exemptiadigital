import { motion } from 'framer-motion';

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Data Ingestion",
      description: "Securely connect your historical data, competitor landscape, and market trends to establish a mathematical baseline."
    },
    {
      number: "02",
      title: "Predictive Modeling",
      description: "Our infrastructure forecasts potential outcomes across billions of permutations to isolate the highest probability path."
    },
    {
      number: "03",
      title: "Automated Execution",
      description: "Optimization scripts and dynamic content generation are deployed continuously across our edge network."
    },
    {
      number: "04",
      title: "Continuous Telemetry",
      description: "Models ingest real-time performance feedback, recursively refining their approach to compound ROI."
    }
  ];

  return (
    <section className="py-32 bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="container mx-auto px-6 md:px-8 max-w-7xl relative z-10">
        <div className="max-w-3xl mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 font-heading tracking-tight text-white">
            The Algorithmic Approach.
          </h2>
          <p className="text-lg md:text-xl text-slate-400 font-normal leading-relaxed">
            A systematic, deterministic methodology designed to eliminate human error and maximize computational efficiency.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col"
            >
              <div className="text-sm font-bold text-slate-500 mb-6 font-heading border-b border-slate-800 pb-4 flex justify-between items-end">
                <span>Phase</span>
                <span className="text-white">{step.number}</span>
              </div>
              <h3 className="text-lg font-bold mb-3 font-heading text-white tracking-tight">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
