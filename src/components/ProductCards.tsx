import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { products } from "../data/products";

export default function ProductCards() {
  return (
    <section id="produto" className="w-full bg-white py-24 scroll-mt-20">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        
        <div className="text-center max-w-2xl mx-auto mb-4">
          <p className="text-sm font-semibold text-primary-600 tracking-widest uppercase mb-3">
            Nossos Modelos
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            A coleção EarLife
          </h2>
        </div>

        {products.map((product, index) => {
          const isEven = index % 2 === 0;
          const textColor = product.darkText ? "#0f172a" : "#ffffff";
          const subColor = product.darkText ? "#475569" : "rgba(255,255,255,0.8)";

          return (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              key={product.id}
              className="rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[350px] relative group"
              style={{ backgroundColor: product.bgColor }}
            >
              {/* Texto */}
              <div
                className={`flex flex-col justify-center gap-6 px-10 py-16 md:px-16 ${
                  isEven ? "md:order-1" : "md:order-2"
                } relative z-10`}
              >
                <h3
                  className="text-3xl font-bold tracking-tight"
                  style={{ color: textColor }}
                >
                  {product.name}
                </h3>
                <p
                  className="text-base leading-relaxed text-balance"
                  style={{ color: subColor }}
                >
                  {product.description}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity w-fit mt-2"
                  style={{ color: textColor }}
                >
                  Conheça os detalhes
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Imagem do produto */}
              <div
                className={`flex items-center justify-center py-16 px-10 relative ${
                  isEven ? "md:order-2" : "md:order-1"
                }`}
              >
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  src={product.image} 
                  alt={product.name}
                  className="relative z-10 w-full max-w-[280px] aspect-square object-contain drop-shadow-lg mix-blend-multiply filter"
                  style={{ mixBlendMode: product.darkText ? 'multiply' : 'normal' }}
                />
              </div>

            </motion.div>
          );
        })}

      </div>
    </section>
  );
}
