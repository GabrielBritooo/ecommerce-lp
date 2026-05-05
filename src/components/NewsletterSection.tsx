import { useState } from "react";
import { motion } from "framer-motion";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitted(true);
    // Simular API
    setTimeout(() => {
      setEmail("");
      setIsSubmitted(false);
    }, 3000);
  }

  return (
    <section id="newsletter" className="w-full bg-white py-24 relative overflow-hidden scroll-mt-20">
      
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Imagem */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img 
            src="/images/product_party.png" 
            alt="EarLife Party Edition" 
            className="w-full max-w-[350px] aspect-square object-contain drop-shadow-xl"
          />
        </motion.div>

        {/* Texto + formulário */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
            Ganhe 10% OFF no seu primeiro pedido
          </h2>

          <p className="text-slate-600 leading-relaxed text-lg">
            Cadastre-se para receber acesso antecipado a lançamentos, cores exclusivas e dicas para proteger a sua audição.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mt-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.melhor@email.com"
              required
              disabled={isSubmitted}
              className="w-full border border-slate-200 rounded-full px-6 py-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-400 focus:bg-slate-50 transition-colors bg-white disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isSubmitted}
              className="w-full sm:w-auto whitespace-nowrap bg-slate-900 text-white text-sm font-semibold px-8 py-4 rounded-full hover:bg-slate-800 transition-colors shadow-sm disabled:opacity-50"
            >
              {isSubmitted ? "Sucesso!" : "Quero meu desconto"}
            </button>
          </form>
          <p className="text-xs text-slate-400 font-medium">Nós nunca enviaremos spam. Cancele quando quiser.</p>
        </motion.div>

      </div>
    </section>
  );
}
