import Link from "next/link"
import { CheckCircle, Package, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SuccessPage() {
  const orderNumber = `MA${Date.now().toString().slice(-8)}`

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-12 h-12 text-green-600" />
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
        Pedido Confirmado!
      </h1>

      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        Obrigado por sua compra! Seu pedido foi recebido e está sendo processado.
      </p>

      <div className="bg-secondary/50 rounded-lg p-6 mb-8">
        <p className="text-sm text-muted-foreground mb-2">Número do pedido</p>
        <p className="text-2xl font-bold text-foreground">{orderNumber}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-card border border-border rounded-lg p-4 text-left">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-medium text-foreground">Confirmação por E-mail</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Enviamos um e-mail com todos os detalhes do seu pedido e código de rastreamento.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-left">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Package className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-medium text-foreground">Acompanhe seu Pedido</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Você receberá atualizações sobre o status da entrega por e-mail e WhatsApp.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button asChild size="lg">
          <Link href="/produtos">Continuar Comprando</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/">Voltar ao Início</Link>
        </Button>
      </div>

      <div className="mt-12 p-6 bg-primary/5 rounded-lg">
        <h3 className="font-semibold text-foreground mb-2">Precisa de ajuda?</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Nossa equipe está pronta para ajudar você com qualquer dúvida sobre seu pedido.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
          <a href="mailto:contato@maosdearte.com.br" className="text-primary hover:underline">
            contato@maosdearte.com.br
          </a>
          <span className="hidden sm:inline text-muted-foreground">|</span>
          <a href="tel:+5511999999999" className="text-primary hover:underline">
            (11) 99999-9999
          </a>
        </div>
      </div>
    </div>
  )
}
