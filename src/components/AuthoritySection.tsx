export default function AuthoritySection() {
  return (
    <section className="w-full bg-white py-28">
      <div className="w-full max-w-7xl mx-auto px-8 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

        {/* Foto placeholder */}
        <div className="flex justify-center">
          <div
            className="w-full max-w-sm aspect-square rounded-3xl bg-[#F5F5F5] flex items-center justify-center"
            aria-label="Foto do especialista"
          >
            <span className="text-[#A8A8A8] text-sm">Foto do especialista</span>
          </div>
        </div>

        {/* Texto */}
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl md:text-5xl font-black leading-tight text-[#0B0708]">
            Confiável por especialistas.{" "}
            <span className="text-[#A8A8A8]">Respaldado pela ciência.</span>
          </h2>

          <p className="text-[#666666] leading-relaxed text-base md:text-lg">
            Matt Wallert, neurocientista e autor testado nas melhores áreas do sono,
            explica por que os protetores auriculares são essenciais para um melhor
            descanso e por que o Ear Life é sua principal escolha.
          </p>

          <p className="text-[#666666] leading-relaxed text-base md:text-lg">
            A ciência mostra que os protetores auriculares melhoram a qualidade do sono
            ao reduzir as interrupções auditivas durante a noite — proporcionando um
            descanso mais profundo, mais energia e mais foco ao longo do dia.
          </p>
        </div>

      </div>
    </section>
  );
}
