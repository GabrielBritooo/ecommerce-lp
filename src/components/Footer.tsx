import { Mail, MessageCircle, Phone } from "lucide-react";

const navLinks = [
  { label: "Produto", href: "#produto" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Newsletter", href: "#newsletter" },
];

const legal = [
  { label: "Política de Privacidade", href: "#" },
  { label: "Termos de Uso", href: "#" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 text-white relative overflow-hidden">
      
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

      {/* Corpo do footer */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-20 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">

        {/* Coluna 1 — Marca */}
        <div className="flex flex-col gap-6 md:col-span-2">
          <span className="text-3xl font-black tracking-tighter uppercase flex items-center gap-2">
            Ear<span className="text-primary-500">Life</span>
          </span>
          <p className="text-base text-slate-400 leading-relaxed max-w-md">
            Proteção auditiva premium para quem escolhe viver com mais calma,
            foco e qualidade. Design premiado e conforto absoluto.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-600 transition-colors">
              <Mail size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-600 transition-colors">
              <MessageCircle size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-600 transition-colors">
              <Phone size={20} />
            </a>
          </div>
        </div>

        {/* Coluna 2 — Links */}
        <div className="flex flex-col gap-6">
          <span className="text-sm font-bold uppercase tracking-widest text-slate-500">
            Links úteis
          </span>
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-medium text-slate-300 hover:text-white transition-colors w-fit"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Coluna 3 — Legal */}
        <div className="flex flex-col gap-6">
          <span className="text-sm font-bold uppercase tracking-widest text-slate-500">
            Legal
          </span>
          <nav className="flex flex-col gap-4">
            {legal.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-base font-medium text-slate-300 hover:text-white transition-colors w-fit"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/10 relative z-10">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-sm font-medium text-slate-500">
            © {new Date().getFullYear()} EarLife. Todos os direitos reservados.
          </span>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
            <span>Desenvolvido com <span className="text-primary-500">❤</span> para você</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
