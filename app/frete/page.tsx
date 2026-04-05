import Link from "next/link"
import { Truck, Package, Clock, MapPin } from "lucide-react"

export default function ShippingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-12">
        <Link href="/" className="hover:text-foreground transition-colors">
          Início
        </Link>
        <span>/</span>
        <span className="text-foreground">Política de Frete</span>
      </nav>

      <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">Política de Frete</h1>

      <div className="prose prose-lg max-w-none">
        {/* Free Shipping */}
        <div className="bg-primary/10 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-foreground m-0">Frete Grátis</h2>
          </div>
          <p className="text-muted-foreground m-0">
            Oferecemos <strong>frete grátis</strong> para todas as compras acima de{" "}
            <strong>R$ 299,00</strong> para todo o Brasil!
          </p>
        </div>

        {/* Shipping Options */}
        <h2 className="text-2xl font-bold text-foreground mb-6">Opções de Entrega</h2>
        <div className="grid gap-4 mb-8">
          <div className="border border-border rounded-lg p-4 flex items-start gap-4">
            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
              <Package className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">PAC</h3>
              <p className="text-muted-foreground text-sm">
                Entrega econômica via Correios. Prazo de 8 a 12 dias úteis.
              </p>
              <p className="text-sm text-primary font-medium mt-1">A partir de R$ 19,90</p>
            </div>
          </div>
          <div className="border border-border rounded-lg p-4 flex items-start gap-4">
            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">SEDEX</h3>
              <p className="text-muted-foreground text-sm">
                Entrega expressa via Correios. Prazo de 3 a 5 dias úteis.
              </p>
              <p className="text-sm text-primary font-medium mt-1">A partir de R$ 34,90</p>
            </div>
          </div>
          <div className="border border-border rounded-lg p-4 flex items-start gap-4">
            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
              <Truck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Expresso</h3>
              <p className="text-muted-foreground text-sm">
                Entrega super rápida para capitais. Prazo de 1 a 2 dias úteis.
              </p>
              <p className="text-sm text-primary font-medium mt-1">A partir de R$ 49,90</p>
            </div>
          </div>
        </div>

        {/* Coverage */}
        <h2 className="text-2xl font-bold text-foreground mb-6">Área de Cobertura</h2>
        <div className="flex items-start gap-4 mb-8">
          <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
          <div>
            <p className="text-muted-foreground">
              Enviamos para <strong>todo o Brasil</strong>. O prazo de entrega pode variar de acordo
              com a região de destino. O cálculo do frete é feito automaticamente no checkout após
              inserir o CEP.
            </p>
          </div>
        </div>

        {/* Important Info */}
        <h2 className="text-2xl font-bold text-foreground mb-6">Informações Importantes</h2>
        <ul className="space-y-3 text-muted-foreground mb-8">
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>
              O prazo de entrega começa a contar após a confirmação do pagamento.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>
              Por se tratar de produtos artesanais, o prazo de produção pode variar de 1 a 3 dias
              úteis antes do envio.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>
              Você receberá um e-mail com o código de rastreamento assim que seu pedido for
              despachado.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>
              Em caso de ausência no momento da entrega, os Correios farão até 3 tentativas.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>
              Não nos responsabilizamos por atrasos causados por greves, intempéries ou outras
              situações fora do nosso controle.
            </span>
          </li>
        </ul>

        {/* Contact */}
        <div className="bg-secondary/50 rounded-lg p-6">
          <p className="text-muted-foreground m-0">
            Tem alguma dúvida sobre frete?{" "}
            <Link href="/contato" className="text-primary hover:underline">
              Entre em contato
            </Link>{" "}
            conosco que teremos prazer em ajudar!
          </p>
        </div>
      </div>
    </div>
  )
}
