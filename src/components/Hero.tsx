import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center bg-white overflow-hidden pt-24 pb-16">
      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center z-10">
        
        {/* Coluna de texto */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col gap-6 items-start"
        >
          {/* Social proof */}
          <div className="inline-flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-sm font-medium text-slate-600">
              Amado por +10.000 clientes
            </span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-slate-900">
            Escolha o volume <br />
            <span className="text-primary-600">da sua vida.</span>
          </h1>

          <p className="text-lg text-slate-600 max-w-md leading-relaxed mt-2">
            Com os EarLife, você reduz ruídos, melhora o seu conforto auditivo e 
            vive todos os momentos com mais calma, foco e qualidade.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            <button className="bg-slate-900 text-white text-sm font-semibold px-8 py-4 rounded-full hover:bg-primary-600 transition-colors flex items-center gap-2 group">
              Explorar a coleção
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#beneficios"
              className="px-6 py-4 text-sm text-slate-600 font-medium hover:text-slate-900 transition-colors"
            >
              Descubra os benefícios
            </a>
          </div>
        </motion.div>

        {/* Imagem do produto */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative flex justify-center items-center w-full h-full lg:justify-end"
        >
          <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center">
            
            {/* Decoração sutil de fundo (círculo perfeito cinza claro) */}
            <div className="absolute inset-0 bg-slate-50 rounded-full scale-90"></div>

            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="relative z-10 w-full h-full p-8"
            >
              <img 
                src="/images/hero_custom.png" 
                alt="EarLife Earplugs" 
                className="w-full h-full object-contain drop-shadow-xl scale-125"
              />
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
