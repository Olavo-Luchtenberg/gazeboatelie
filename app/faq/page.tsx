"use client"

import Link from "next/link"
import { HelpCircle } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Como faço para comprar na Gazebo Atelie?",
    answer:
      "Para comprar, basta navegar pelos nossos produtos, adicionar os itens desejados ao carrinho e finalizar a compra preenchendo seus dados de entrega e pagamento. Aceitamos cartão de crédito parcelado em até 12x sem juros e PIX.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "Aceitamos cartão de crédito (Visa, Mastercard, Elo, American Express) com parcelamento em até 12x sem juros, e PIX. Para pagamentos via PIX, você recebe 5% de desconto.",
  },
  {
    question: "Qual o prazo de entrega?",
    answer:
      "O prazo de entrega varia de acordo com a modalidade de frete escolhida e a região de destino. PAC: 8 a 12 dias úteis, SEDEX: 3 a 5 dias úteis, Expresso: 1 a 2 dias úteis. O prazo começa a contar após a confirmação do pagamento.",
  },
  {
    question: "Como funciona o frete grátis?",
    answer:
      "Oferecemos frete grátis para compras acima de R$ 299,00 para todo o Brasil. O desconto é aplicado automaticamente no checkout quando o valor mínimo é atingido.",
  },
  {
    question: "Posso rastrear meu pedido?",
    answer:
      "Sim! Assim que seu pedido for despachado, você receberá um e-mail com o código de rastreamento. Você pode acompanhar a entrega diretamente no site dos Correios ou nas transportadoras parceiras.",
  },
  {
    question: "Os produtos são realmente artesanais?",
    answer:
      "Sim, todos os nossos produtos são 100% artesanais, feitos à mão por artesãos brasileiros. Cada peça é única e pode apresentar pequenas variações que fazem parte do charme do trabalho manual.",
  },
  {
    question: "Posso trocar ou devolver um produto?",
    answer:
      "Sim, você tem até 7 dias após o recebimento para solicitar troca ou devolução. Para produtos com defeito, o frete de devolução é por nossa conta. Consulte nossa página de Trocas e Devoluções para mais detalhes.",
  },
  {
    question: "Como cuidar dos produtos artesanais?",
    answer:
      "Cada tipo de artesanato requer cuidados específicos. Em geral, evite exposição direta ao sol, umidade excessiva e contato com produtos químicos. Nas cerâmicas, evite choques térmicos. Nos tecidos, prefira lavar à mão com sabão neutro.",
  },
  {
    question: "Vocês fazem encomendas personalizadas?",
    answer:
      "Sim, trabalhamos com encomendas personalizadas para alguns tipos de produtos. Entre em contato conosco pelo WhatsApp ou e-mail para verificar a disponibilidade e orçamento para sua ideia.",
  },
  {
    question: "Como entro em contato com a Gazebo Atelie?",
    answer:
      "Você pode entrar em contato conosco pelo e-mail contato@gazeboatelie.com.br, pelo WhatsApp (11) 99999-9999 de segunda a sexta das 9h às 18h, ou através da nossa página de Contato.",
  },
]

export default function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-12">
        <Link href="/" className="hover:text-foreground transition-colors">
          Início
        </Link>
        <span>/</span>
        <span className="text-foreground">Perguntas Frequentes</span>
      </nav>

      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <HelpCircle className="w-10 h-10 text-primary" />
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Perguntas Frequentes</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Encontre respostas para as dúvidas mais comuns sobre nossa loja, produtos, entregas e
          muito mais.
        </p>
      </div>

      {/* FAQ Accordion */}
      <Accordion type="single" collapsible className="space-y-4">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border border-border rounded-lg px-6 data-[state=open]:bg-secondary/30"
          >
            <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary hover:no-underline py-4">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-4">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Contact CTA */}
      <div className="mt-12 bg-primary/10 rounded-lg p-8 text-center">
        <h2 className="text-xl font-bold text-foreground mb-4">Ainda tem dúvidas?</h2>
        <p className="text-muted-foreground mb-6">
          Nossa equipe está pronta para ajudar você com qualquer pergunta.
        </p>
        <Link
          href="/contato"
          className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          Entre em Contato
        </Link>
      </div>
    </div>
  )
}
