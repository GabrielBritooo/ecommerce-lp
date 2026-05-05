import { motion } from "framer-motion";
import { ShoppingBag, Menu } from "lucide-react";

const navLinks = [
  { label: "Produto", href: "#produto" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Newsletter", href: "#newsletter" },
];

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <a href="/" className="text-2xl font-black tracking-tighter text-slate-900 uppercase flex items-center gap-2">
          Ear<span className="text-primary-600">Life</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-600 hover:text-primary-600 transition-colors font-semibold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-primary-600 transition-all shadow-lg hover:shadow-primary-500/30 hover:-translate-y-0.5">
            Comprar agora
          </button>
          <button className="p-2 text-slate-800 md:hidden">
            <Menu size={24} />
          </button>
          <button className="p-2 text-slate-800 md:hidden">
            <ShoppingBag size={24} />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
