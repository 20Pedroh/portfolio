import ScrollReveal from "../ui/ScrollReveal";

export default function About() {
  return (
    <section
      id="sobre"
      className="
        min-h-screen
        bg-[var(--background-secondary)]
        flex items-center justify-center
        py-16
      "
    >
      <div className="max-w-6xl mx-auto px-6 w-full">

        <div className="flex flex-col items-center">

          {/* CARD SOBRE */}
          <div className="z-10 w-full">
            <div className="
              bg-[var(--surface)]/95
              backdrop-blur-xl
              border border-[var(--border)]
              shadow-[0_8px_30px_var(--shadow)]
              rounded-xl
              p-8
            ">
              <h2 className="text-3xl font-bold text-[var(--foreground)] mb-4">
                Sobre mim
              </h2>

              <p className="text-[var(--muted)] leading-relaxed">
                Sou um desenvolvedor Full Stack empenhado em criar soluções
                digitais modernas, funcionais e criativas. Com experiência em
                Next.js, PHP, JAVA, React, Rust e .NET, busco transformar ideias
                em produtos que impactem positivamente a vida das pessoas.
                Possuo habilidades em desenvolvimento web, design de interfaces
                e integração de sistemas, sempre buscando aprender novas
                tecnologias e aprimorar minhas competências.
              </p>
            </div>
          </div>

          {/* FORMAÇÃO ACADÊMICA */}
          <div className="w-full mt-10">
     
            <ScrollReveal>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-[var(--border)]"></div>

                <div className="text-center">
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--foreground)]">
                    Formação Acadêmica
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    Minha trajetória de aprendizado e evolução
                  </p>
                </div>

                <div className="flex-1 h-px bg-[var(--border)]"></div>
              </div>
            </ScrollReveal>

            <div className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
              gap-4
              items-stretch
            ">
              <ScrollReveal>
              {/* IFMG */}
                <div className="
                  w-full
                  h-full
                  flex
                  flex-col
                  bg-[var(--surface)]
                  border border-[var(--border)]
                  shadow-[0_4px_20px_var(--shadow)]
                  rounded-xl
                  p-4
                  hover:-translate-y-1
                  transition-all duration-300
                ">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-[var(--background-secondary)] flex items-center justify-center">
                      <img
                        src="/instituicoes/ifmg.png"
                        alt="IFMG"
                        className="w-8 h-8 object-contain"
                      />
                    </div>

                    <h4 className="font-semibold text-sm text-[var(--foreground)]">
                      Instituto Federal Minas Gerais
                    </h4>
                  </div>

                  <p className="text-sm text-[var(--foreground)] font-medium mb-2 min-h-[50px]">
                    Sistemas de Informação
                  </p>

                  <span className="inline-block self-start bg-[var(--accent)] text-[var(--background)] text-xs font-bold px-2 py-1 rounded-full">
                    Graduação
                  </span>

                  <p className="text-xs text-[var(--muted)] mt-2">
                    2026 – Atual
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
              {/* DESCOMPLICA - MULTIPLATAFORMA */}
                <div className="
                  w-full
                  h-full
                  flex
                  flex-col
                  bg-[var(--surface)]
                  border border-[var(--border)]
                  shadow-[0_4px_20px_var(--shadow)]
                  rounded-xl
                  p-4
                  hover:-translate-y-1
                  transition-all duration-300
                ">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-[var(--background-secondary)] flex items-center justify-center">
                      <img
                        src="/instituicoes/descomplica.png"
                        alt="Descomplica"
                        className="w-8 h-8 object-contain"
                      />
                    </div>

                    <h4 className="font-semibold text-sm text-[var(--foreground)]">
                      Descomplica
                    </h4>
                  </div>

                  <p className="text-sm text-[var(--foreground)] font-medium mb-2 min-h-[50px]">
                    Desenvolvimento de Aplicações Multiplataforma
                  </p>

                  <span className="inline-block self-start bg-[var(--accent)] text-[var(--background)] text-xs font-bold px-2 py-1 rounded-full">
                    Pós-Graduação
                  </span>

                  <p className="text-xs text-[var(--muted)] mt-2">
                    2024 – 2025
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
              {/* DESCOMPLICA - ENGENHARIA */}
                <div className="
                  w-full
                  h-full
                  flex
                  flex-col
                  bg-[var(--surface)]
                  border border-[var(--border)]
                  shadow-[0_4px_20px_var(--shadow)]
                  rounded-xl
                  p-4
                  hover:-translate-y-1
                  transition-all duration-300
                ">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-[var(--background-secondary)] flex items-center justify-center">
                      <img
                        src="/instituicoes/descomplica.png"
                        alt="Descomplica"
                        className="w-8 h-8 object-contain"
                      />
                    </div>

                    <h4 className="font-semibold text-sm text-[var(--foreground)]">
                      Descomplica
                    </h4>
                  </div>

                  <p className="text-sm text-[var(--foreground)] font-medium mb-2 min-h-[50px]">
                    Engenharia de Software
                  </p>

                  <span className="inline-block self-start bg-[var(--accent)] text-[var(--background)] text-xs font-bold px-2 py-1 rounded-full">
                    Pós-Graduação
                  </span>

                  <p className="text-xs text-[var(--muted)] mt-2">
                    2023 – 2024
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
              {/* CRUZEIRO DO SUL */}
                <div className="
                  w-full
                  h-full
                  flex
                  flex-col
                  bg-[var(--surface)]
                  border border-[var(--border)]
                  shadow-[0_4px_20px_var(--shadow)]
                  rounded-xl
                  p-4
                  hover:-translate-y-1
                  transition-all duration-300
                ">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-[var(--background-secondary)] flex items-center justify-center">
                      <img
                        src="/instituicoes/cruzeiro_do_sul.png"
                        alt="Cruzeiro do Sul"
                        className="w-8 h-8 object-contain"
                      />
                    </div>

                    <h4 className="font-semibold text-sm text-[var(--foreground)]">
                      Cruzeiro do Sul
                    </h4>
                  </div>

                  <p className="text-sm text-[var(--foreground)] font-medium mb-2 min-h-[50px]">
                    Análise e Desenvolvimento de Sistemas
                  </p>

                  <span className="inline-block self-start bg-[var(--accent)] text-[var(--background)] text-xs font-bold px-2 py-1 rounded-full">
                    Graduação
                  </span>

                  <p className="text-xs text-[var(--muted)] mt-2">
                    2021 – 2023
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* EXPERIÊNCIA PROFISSIONAL */}
          
          <div className="w-full mt-10">
            <ScrollReveal>
              {/* TÍTULO EXPERIÊNCIA PROFISSIONAL */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-[var(--border)]"></div>
                <div className="text-center">
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--foreground)]">
                    Experiência Profissional
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    Minha jornada no mercado de trabalho
                  </p>
                </div>
                <div className="flex-1 h-px bg-[var(--border)]"></div>
              </div>
            </ScrollReveal>
          </div>

          {/* CARDS DE EXPERIÊNCIA PROFISSIONAL */}
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ScrollReveal>
              {/* CARD 1 */}
              <div className="
                w-full
                bg-[var(--surface)]
                border border-[var(--border)]
                shadow-[0_4px_20px_var(--shadow)]
                rounded-xl
                p-4
                hover:-translate-y-1
                transition-all duration-300
              ">
                <div className="flex items-center gap-3 mb-3">
                  <h4 className="font-semibold text-sm text-[var(--foreground)]">
                    Transsat
                  </h4>
                </div>
                <p className="text-sm text-[var(--foreground)] font-medium mb-2">
                  Desenvolvedor Júnior
                </p>
                <span className="inline-block bg-[var(--accent)] text-[var(--background)] text-xs font-bold px-2 py-1 rounded-full">
                  2023 – 2025
                </span>
                <p className="text-xs text-[var(--muted)] mt-2">
                  Desenvolvimento de aplicações web e manutenção de sistemas existentes.
                </p>
              </div>
            </ScrollReveal>
            </div>

        </div>
      </div>
    </section>
  );
}
