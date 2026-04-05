import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1920&q=80"
            alt="Artesão trabalhando"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/50" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Nossa História
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto text-pretty">
            Conheça a história por trás da Gazebo Atelie e nossa missão de valorizar o artesanato
            brasileiro.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-12">
          <Link href="/" className="hover:text-foreground transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-foreground">Sobre</span>
        </nav>

        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Nossa Missão</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              A Gazebo Atelie nasceu da paixão pelo artesanato brasileiro e do desejo de conectar
              artesãos talentosos a pessoas que valorizam peças únicas e autênticas.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Acreditamos que cada peça artesanal carrega consigo uma história, uma tradição e a
              dedicação de quem a criou. Nossa missão é valorizar esse trabalho e levar essas
              histórias para dentro dos lares brasileiros.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Trabalhamos diretamente com comunidades artesãs de todo o Brasil, garantindo preços
              justos e apoiando a preservação de técnicas tradicionais que passam de geração em
              geração.
            </p>
          </div>
          <div className="relative aspect-square rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=80"
              alt="Artesanato brasileiro"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Nossos Valores
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-secondary/30 rounded-lg">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Autenticidade</h3>
              <p className="text-muted-foreground">
                Cada peça em nossa loja é verdadeiramente artesanal, feita à mão por artesãos
                brasileiros com materiais selecionados.
              </p>
            </div>
            <div className="text-center p-8 bg-secondary/30 rounded-lg">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Impacto Social</h3>
              <p className="text-muted-foreground">
                Apoiamos comunidades artesãs em todo o Brasil, garantindo renda justa e ajudando a
                preservar tradições culturais.
              </p>
            </div>
            <div className="text-center p-8 bg-secondary/30 rounded-lg">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Sustentabilidade</h3>
              <p className="text-muted-foreground">
                Priorizamos materiais sustentáveis e práticas que respeitam o meio ambiente,
                valorizando o consumo consciente.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-primary rounded-2xl p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Conheça Nossa Coleção
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Explore peças únicas de artesanato brasileiro e leve uma história para sua casa.
          </p>
          <Button asChild variant="secondary" size="lg">
            <Link href="/produtos">
              Ver Produtos
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
