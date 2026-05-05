import { motion } from "framer-motion";
import { ShieldCheck, Award, Truck, VolumeX, Music, Ear } from "lucide-react";
import { benefits, trusts } from "../data/benefits";

function TrustIcon({ icon }: { icon: string }) {
  const icons: Record<string, any> = {
    shield: <ShieldCheck size={32} className="text-primary-600" />,
    award: <Award size={32} className="text-primary-600" />,
    truck: <Truck size={32} className="text-primary-600" />,
  };
  return icons[icon] ?? <ShieldCheck size={32} className="text-primary-600" />;
}

function BenefitIcon({ index }: { index: number }) {
  const icons = [
    <VolumeX size={28} className="text-primary-600" />,
    <Music size={28} className="text-primary-600" />,
    <Ear size={28} className="text-primary-600" />
  ];
  return icons[index % icons.length];
}

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="w-full bg-slate-50 py-24 relative overflow-hidden scroll-mt-20">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Coluna esquerda */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-widest">
              Design Acústico Avançado
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.15] tracking-tight">
              Transforme o ruído em pura calmaria.
            </h2>
            <p className="text-lg text-slate-600 mb-2 max-w-md">
              Desenvolvido com tecnologia de precisão acústica para filtrar o barulho irritante, preservando o som que realmente importa.
            </p>
          </motion.div>

          {/* Coluna direita — benefícios */}
          <div className="flex flex-col gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={benefit.id}
                className="bg-white rounded-2xl p-6 flex gap-6 items-start border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-xl flex-shrink-0 flex items-center justify-center">
                  <BenefitIcon index={index} />
                </div>
                <div className="flex flex-col gap-1 pt-1">
                  <h3 className="text-lg font-bold text-slate-900">{benefit.title}</h3>
                  <p className="text-base text-slate-600 leading-relaxed">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Selos de confiança */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-24 pt-12 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-8"
        >
          {trusts.map((trust) => (
            <div key={trust.id} className="flex flex-col items-center gap-3 text-center">
              <div className="w-14 h-14 rounded-full bg-white border border-slate-100 flex items-center justify-center">
                <TrustIcon icon={trust.icon} />
              </div>
              <span className="text-sm font-semibold text-slate-700">{trust.label}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
