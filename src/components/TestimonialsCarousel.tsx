import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "../data/testimonials";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star 
          key={i} 
          size={16} 
          className={i < rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"} 
        />
      ))}
    </div>
  );
}

export default function TestimonialsCarousel() {
  return (
    <section id="avaliacoes" className="w-full bg-slate-900 py-24 overflow-hidden relative scroll-mt-20">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 relative z-10">

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 mb-12 text-center items-center"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Silêncio aprovado por milhares.
          </h2>
          <p className="text-slate-400 text-lg">Veja o que a nossa comunidade diz sobre o EarLife.</p>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-8 -mx-6 px-6 md:-mx-12 md:px-12 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((t, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={t.id}
              className="min-w-[300px] max-w-[300px] bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 flex flex-col snap-center flex-shrink-0"
            >
              <StarRating rating={t.rating} />

              <p className="text-base text-slate-300 leading-relaxed flex-1 mb-6">
                "{t.comment}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-700/50">
                <div
                  className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0"
                >
                  <span className="text-white text-sm font-semibold">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-white">{t.name}</span>
                  <span className="text-xs text-slate-400">Cliente Verificado</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
